/**
 * Click smoke for the static dashboard.
 * Run from the repo root while the site is served, for example:
 *   python3 -m http.server 8765 --bind 127.0.0.1
 *   NODE_PATH=/tmp/node_modules node tests/smoke.mjs
 * Chrome: CHROME (default /usr/local/bin/google-chrome)
 * Base URL: BASE (default http://127.0.0.1:8765/)
 */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { mkdir } from "node:fs/promises";

const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER || "puppeteer-core");

const chrome = process.env.CHROME || "/usr/local/bin/google-chrome";
const base = process.env.BASE || "http://127.0.0.1:8765/";
const outDir = process.env.SHOTS || "/opt/cursor/artifacts";
const results = [];

function sameNum(a, b) {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 0.001;
  return a === b;
}

async function matchAggregates(page) {
  const agg = JSON.parse(readFileSync(new URL("../data/themes/aggregates.json", import.meta.url), "utf8"));
  const data = JSON.parse(readFileSync(new URL("../data/data.json", import.meta.url), "utf8"));
  let countFail = "";
  let signalFail = "";
  for (const name of Object.keys(agg.windows)) {
    const win = agg.windows[name];
    for (const platform of ["all", "facebook", "tiktok"]) {
      const block = platform === "all" ? win.combined_all_platforms : win.by_platform_optional[platform];
      const stored = platform === "all" ? data.theme_aggregates.windows[name].combined_all_platforms : null;
      await page.evaluate(function (start, end, plat) { window.__setCiView(start, end, plat); }, win.start, win.end, platform);
      const snap = await page.evaluate(function () { return window.__ciSnapshot(); });
      for (const kind of ["themes", "formats"]) {
        for (const row of snap[kind]) {
          const jr = block[kind].rows.find(function (item) { return item.row === row.row; });
          if (!jr) { countFail = name + " " + platform + " missing " + row.row; break; }
          for (const col of Object.keys(row.cells)) {
            const jv = col === "rivals_avg" ? jr.rivals_avg : jr.cells[col].value;
            if (!sameNum(row.cells[col], jv)) countFail = name + " " + platform + " " + kind + " " + row.row + " " + col + " page " + row.cells[col] + " json " + jv;
            if (stored) {
              const dr = stored[kind].rows.find(function (item) { return item.row === row.row; });
              const dv = col === "rivals_avg" ? dr.rivals_avg : dr.cells[col].value;
              if (!sameNum(row.cells[col], dv)) countFail = name + " data.json " + kind + " " + row.row + " " + col;
            }
          }
          const gap = platform === "all" ? win.gap_check : win.gap_check_by_platform[platform];
          const key = (kind === "themes" ? "theme:" : "format:") + row.row;
          const gr = gap.rows.find(function (item) { return item.row === key; });
          if (gr && row.signal !== gr.signal) signalFail = name + " " + platform + " " + key + " page " + row.signal + " json " + gr.signal;
        }
      }
    }
  }
  record("counts match theme_aggregates for CI windows", !countFail, countFail);
  record("signals match gap_check for CI windows", !signalFail, signalFail);
  await page.evaluate(function () { document.getElementById("reset").click(); });
}

function isoLocal(date) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}
function shiftIso(iso, days) {
  var parts = iso.split("-").map(Number);
  var date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
function anchorRange() {
  const data = JSON.parse(readFileSync(new URL("../data/data.json", import.meta.url), "utf8"));
  const end = String(data.meta.collected_date).slice(0, 10);
  const parts = end.split("-").map(Number);
  const monday = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
  const year = new Date(Date.UTC(parts[0], parts[1] - 1 - 12, parts[2])).toISOString().slice(0, 10);
  return { end: end, week: monday.toISOString().slice(0, 10), last7: shiftIso(end, -6), last30: shiftIso(end, -29), year: year };
}

function record(name, ok, detail) {
  results.push({ name: name, ok: !!ok, detail: detail || "" });
  console.log((ok ? "PASS" : "FAIL") + "  " + name + (detail ? "  " + detail : ""));
}

async function boot(browser, width, lang) {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", function (error) { errors.push(String(error)); });
  page.on("console", function (msg) {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await page.setViewport({ width: width, height: width === 390 ? 844 : 900 });
  await page.goto(base + "?lang=" + lang, { waitUntil: "networkidle0" });
  await page.waitForSelector("#scoreboard .bcard");
  return { page: page, errors: errors };
}

async function popOpen(page) {
  return page.$eval("#pop", function (el) { return !el.hidden && el.textContent.trim().length > 20; });
}

async function closeDrawer(page) {
  const close = await page.$("#pop-close");
  if (close) await close.click();
  await page.waitForFunction(function () { return document.getElementById("pop").hidden; });
}

async function focusMove(page) {
  return page.evaluate(function () {
    var note = document.querySelector("#focus-strip > .hint");
    var cards = [].slice.call(document.querySelectorAll("#focus-strip .focus-card")).map(function (card) {
      var delta = card.querySelector(".delta");
      var vs = card.querySelector(".focus-vs");
      var css = delta ? getComputedStyle(delta) : null;
      return {
        brand: card.getAttribute("data-brand"),
        text: delta ? delta.textContent.replace(/\s+/g, " ").trim() : "",
        cls: delta ? delta.className : "",
        bg: css ? css.backgroundColor : "",
        color: css ? css.color : "",
        radius: css ? css.borderRadius : "",
        pad: css ? css.padding : "",
        display: css ? css.display : "",
        vs: vs ? vs.textContent.trim() : ""
      };
    });
    return { note: note ? note.textContent.trim() : "", cards: cards };
  });
}

function focusMoveOk(view, lang, days) {
  var vs = lang === "th" ? "(เทียบ " + days + " วันก่อนหน้า)" : "(vs " + days + " days)";
  var note = lang === "th"
    ? "จำนวนโพสต์ของคู่แข่งที่เปลี่ยนไปไม่ใช่ดีขึ้นหรือแย่ลง มีสีเฉพาะการเปลี่ยนของมาลี"
    : "A change in a rival's post count is not better or worse. Only Malee's own change is coloured.";
  var pattern = lang === "th" ? /^(▲ \+\d+ ขึ้น|▼ −\d+ ลง|0 เท่าเดิม)$/ : /^(▲ \+\d+ up|▼ −\d+ down|0 flat)$/;
  if (!view || view.note !== note || !view.cards.length) return false;
  var shape = "";
  return view.cards.every(function (card) {
    if (!pattern.test(card.text) || card.vs !== vs) return false;
    if (card.radius !== "4px" || card.pad !== "1px 8px") return false;
    var key = card.radius + "|" + card.pad;
    if (!shape) shape = key;
    if (key !== shape) return false;
    var up = card.cls.indexOf(" up") !== -1 || card.cls.slice(-3) === " up";
    var down = card.cls.indexOf(" down") !== -1;
    if (card.brand === "malee" && up) return card.bg === "rgb(226, 240, 230)" && card.color === "rgb(30, 91, 52)";
    if (card.brand === "malee" && down) return card.bg === "rgb(251, 228, 225)" && card.color === "rgb(138, 36, 24)";
    return card.bg === "rgb(241, 238, 231)" && card.color === "rgb(26, 24, 20)";
  });
}

async function runSuite(browser, width, lang) {
  const tag = width + " " + lang;
  const session = await boot(browser, width, lang);
  const page = session.page;
  record(tag + " loads without console errors", session.errors.length === 0, session.errors.slice(0, 3).join(" | "));
  const skip = await page.$eval(".skip", function (el) { return el.textContent.trim(); });
  record(tag + " skip link follows the language", lang === "th" ? skip === "ข้ามไปที่เนื้อหา" : skip === "Skip to content", skip);

  const title = await page.$eval("h2.panel-title", function (el) { return el.textContent.trim(); });
  record(tag + " overview heading", lang === "th" ? title === "ภาพรวม" : title === "Overview", title);

  const tabs = ["scores", "posts", "notes", "overview"];
  for (const id of tabs) {
    await page.click("#tab-" + id);
    await page.waitForSelector("#panel-" + id + " h2.panel-title");
    const focused = await page.evaluate(function (panelId) {
      const panel = document.getElementById(panelId);
      const date = document.getElementById("date-open");
      return {
        hidden: panel.hidden,
        y: Math.round(window.scrollY),
        preset: date ? date.getAttribute("data-preset") : ""
      };
    }, "panel-" + id);
    record(tag + " tab " + id + " opens at the top", !focused.hidden && focused.y === 0 && focused.preset === "last30", JSON.stringify(focused));
    if (id === "posts") {
      const more = await page.evaluate(function () {
        var buttons = [].slice.call(document.querySelectorAll("#content-feed .cw-more"));
        return { total: buttons.length, shown: buttons.filter(function (el) { return !el.hidden; }).length };
      });
      record(tag + " long captions offer More on first view", more.total > 0 && more.shown > 0, JSON.stringify(more));
    }
  }

  await page.evaluate(function (sel) { document.querySelector(sel).click(); }, lang === "en" ? "#lang-th" : "#lang-en");
  await page.waitForFunction(function (next) { return document.documentElement.lang === next; }, {}, lang === "en" ? "th" : "en");
  const flipped = await page.$eval("h2.panel-title", function (el) { return el.textContent.trim(); });
  record(tag + " language toggle", lang === "en" ? flipped === "ภาพรวม" : flipped === "Overview", flipped);
  await page.evaluate(function (sel) { document.querySelector(sel).click(); }, lang === "en" ? "#lang-en" : "#lang-th");
  await page.waitForFunction(function (next) { return document.documentElement.lang === next; }, {}, lang);

  await page.click("#tab-scores");
  const monthGone = await page.evaluate(function () {
    return { board: !!document.getElementById("month-board"), select: !!document.getElementById("score-month"), heat: document.querySelectorAll("table.month-table").length };
  });
  record(tag + " the month heat table is gone", !monthGone.board && !monthGone.select && monthGone.heat === 0, JSON.stringify(monthGone));
  const drawn = await page.evaluate(function () {
    var bad = [];
    document.querySelectorAll("canvas").forEach(function (canvas) {
      var panel = canvas.closest("[role='tabpanel']");
      if (panel && panel.hidden) return;
      var details = canvas.closest("details");
      if (details && !details.open) return;
      var box = canvas.getBoundingClientRect();
      if (box.width < 2 || box.height < 2) { bad.push("size"); return; }
      var ctx = canvas.getContext("2d");
      var ink = false;
      for (var y = 0; y < canvas.height && !ink; y += 12) {
        var row = ctx.getImageData(0, y, canvas.width, 1).data;
        for (var i = 3; i < row.length; i += 48) { if (row[i] > 0) ink = true; }
      }
      if (!ink) bad.push("blank");
    });
    var host = document.getElementById("sent-charts");
    var text = host ? host.textContent : "";
    return { bad: bad, repeat: text.indexOf("Share of voice") !== -1 || text.indexOf("สัดส่วนการพูดถึง") !== -1 };
  });
  record(tag + " open charts are drawn and the repeated trio is gone", drawn.bad.length === 0 && !drawn.repeat, JSON.stringify(drawn));

  const dash = await page.$$eval(".heat-dash", function (nodes) { return nodes.length; });
  record(tag + " month dashes are gone with the heat table", dash === 0, "dashes=" + dash);

  await page.click("#tab-overview");
  const sourceOpened = await page.evaluate(function () {
    const panel = document.querySelector("[role='tabpanel']:not([hidden])");
    const button = panel ? panel.querySelector("button.src-link") : null;
    if (!button) return "missing";
    button.scrollIntoView({ block: "center" });
    button.click();
    const pop = document.getElementById("pop");
    return !pop.hidden && pop.textContent.trim().length > 20 ? "open" : "closed";
  });
  record(tag + " sources drawer", sourceOpened === "open", sourceOpened);
  if (sourceOpened === "open") await closeDrawer(page);

  const filtersOpen = await page.$eval("#site-bar", function (el) { return !!el.querySelector("[data-content-brand]"); });
  const before = await page.$$eval("#scoreboard .bcard", function (nodes) { return nodes.length; });
  await page.evaluate(function () {
    document.querySelector("[data-content-brand='tipco_hs']").click();
    document.querySelector("[data-content-brand='tipco_wh']").click();
  });
  await page.waitForFunction(function () { return document.querySelectorAll("#scoreboard .bcard").length === 4 && !document.querySelector("#scoreboard [data-brand-card='tipco']"); });
  const after = await page.$$eval("#scoreboard .bcard", function (nodes) { return nodes.length; });
  record(tag + " filters hide a brand", filtersOpen && after === 4 && before === 5, before + " to " + after);
  await page.evaluate(function () { document.getElementById("reset").click(); });
  await page.waitForFunction(function () { return document.querySelectorAll("#scoreboard .bcard").length === 5; });

  const rival = await page.$eval("#detail h2", function (el) { return el.textContent; });
  await page.evaluate(function () { document.querySelector('#scoreboard [data-brand-card="cocomax"] strong').click(); });
  await page.waitForFunction(function () { return document.querySelector("#detail h2").textContent.indexOf("Cocomax") !== -1; });
  record(tag + " scoreboard rival click", true, rival);

  const evidence = await page.$("[data-goto]");
  if (evidence) {
    const id = await page.evaluate(function (el) { return el.getAttribute("data-goto-id"); }, evidence);
    await page.evaluate(function (el) { el.click(); }, evidence);
    const landed = await page.evaluate(function (sectionId) {
      const section = document.getElementById(sectionId);
      const active = document.activeElement;
      const head = section ? section.querySelector("h2, h3") : null;
      return { active: active === head, top: head ? Math.round(head.getBoundingClientRect().top) : null };
    }, id);
    record(tag + " see-evidence lands on the section", landed.active && landed.top >= 0 && landed.top < 420, JSON.stringify(landed));
  } else record(tag + " see-evidence lands on the section", false, "no link");

  await page.click("#tab-notes");
  const moreClosed = await page.$eval(".more-actions", function (el) { return !el.open; });
  await page.evaluate(function () { document.querySelector(".more-actions summary").click(); });
  const moreOpen = await page.$eval(".more-actions", function (el) { return el.open && el.querySelectorAll(".action-box").length >= 1; });
  record(tag + " more actions disclosure", moreClosed && moreOpen, "");
  const laterClosed = await page.$eval(".action-box details", function (el) { return !el.open; });
  await page.evaluate(function () { document.querySelector(".action-box details summary").click(); });
  const laterOpen = await page.$eval(".action-box details", function (el) { return el.open; });
  record(tag + " later steps stays closed until opened", laterClosed && laterOpen, "");

  const shortDate = await page.$eval(".action-box .meta", function (el) { return el.textContent; });
  record(tag + " action date is dd/mm/yy", /\d{2}\/\d{2}\/\d{2}/.test(shortDate), shortDate);

  await page.click("#tab-posts");
  const tables = await page.evaluate(function () {
    return {
      themes: document.querySelectorAll("#theme-table tbody tr").length,
      formats: document.querySelectorAll("#format-table tbody tr").length,
      search: !!document.getElementById("theme-q"),
      rules: !!document.getElementById("theme-rules")
    };
  });
  record(tag + " theme and format tables replace the keyword picker", tables.themes >= 6 && tables.formats >= 5 && !tables.search && !tables.rules, JSON.stringify(tables));

  await page.evaluate(function () { window.__setCiView("2026-11-02", "2026-12-01", "all"); });
  await page.waitForSelector(".cw-card time");
  const thumb = await page.$eval(".cw-card:not(.cw-noimg) .cw-media img", function (img) {
    const box = img.getBoundingClientRect();
    return { w: Math.round(box.width), h: Math.round(box.height) };
  }).catch(function () { return null; });
  record(tag + " post thumbnail fills its card", !!thumb && thumb.w >= 60 && thumb.h >= 60, JSON.stringify(thumb));

  const cardDate = await page.$eval(".cw-card time", function (el) { return el.textContent.trim(); });
  record(tag + " post card date is dd/mm/yy", /^\d{2}\/\d{2}\/\d{2}$/.test(cardDate), cardDate);
  await page.evaluate(function () { document.getElementById("reset").click(); });

  await page.click("#tab-scores");
  await page.waitForSelector("canvas");
  const tip = await page.evaluate(function () {
    const canvas = document.querySelector("#panel-scores canvas");
    const chart = window.Chart && window.Chart.getChart(canvas);
    if (!chart) return { ok: false, why: "no chart" };
    const points = [];
    chart.data.datasets.forEach(function (dataset, datasetIndex) {
      (dataset.data || []).forEach(function (value, index) {
        if (value != null) points.push({ datasetIndex: datasetIndex, index: index });
      });
    });
    if (!points.length) return { ok: false, why: "no points" };
    chart.setActiveElements([points[0]]);
    chart.tooltip.setActiveElements([points[0]], { x: 10, y: 10 });
    chart.update();
    const body = chart.tooltip.body || [];
    return { ok: chart.tooltip.opacity > 0 && body.length > 0, text: body.map(function (row) { return (row.lines || []).join(" "); }).join(" ") };
  });
  record(tag + " chart tooltip shows a number", tip.ok && /\d/.test(tip.text || ""), tip.text || tip.why || "");

  const keyTip = await page.evaluate(function () {
    const canvas = document.querySelector("#panel-scores canvas");
    canvas.focus();
    canvas.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    const chart = window.Chart.getChart(canvas);
    return chart && chart.tooltip && chart.tooltip.opacity > 0;
  });
  record(tag + " chart tooltip on keyboard focus", keyTip, "");

  const tapped = await page.evaluate(function () {
    const canvases = document.querySelectorAll("#panel-scores canvas");
    let chart = null;
    canvases.forEach(function (canvas) {
      const found = window.Chart.getChart(canvas);
      if (found && !chart) chart = found;
    });
    if (!chart || !chart.options.onClick) return false;
    chart.$tap = "";
    const native = new MouseEvent("click", { bubbles: true });
    Object.defineProperty(native, "sourceCapabilities", { value: { firesTouchEvents: true } });
    const elements = chart.getActiveElements();
    chart.options.onClick({ native: native, x: 10, y: 10 }, elements.length ? elements : [{ datasetIndex: 0, index: 0 }], chart);
    return chart.$tap !== "";
  });
  record(tag + " first tap arms the chart tooltip instead of the drawer", tapped, "");
  const drawerAfterTap = await page.$eval("#pop", function (el) { return el.hidden; });
  record(tag + " chart tap does not open the drawer", drawerAfterTap, "");

  await page.click("#tab-overview");
  const grouped = await page.evaluate(function () {
    var heads = [].slice.call(document.querySelectorAll("#attention h3")).map(function (el) { return el.textContent.trim(); });
    return { n: document.querySelectorAll("#attention article, #attention .action").length, first: heads[0] || "", heads: heads.length };
  });
  record(tag + " alerts are grouped under brand headings", grouped.n >= 10 && grouped.heads >= 2 && (grouped.first.indexOf("Malee") !== -1 || grouped.first.indexOf("มาลี") !== -1), JSON.stringify(grouped));
  const cards = await page.evaluate(function () {
    var grid = document.querySelector("#attention .alert-grid");
    if (!grid) return { ok: false };
    var items = [].slice.call(grid.querySelectorAll(".alert-card"));
    var border = items[0] ? getComputedStyle(items[0]).borderTopWidth : "0";
    var heights = items.slice(0, 2).map(function (el) { return el.getBoundingClientRect().height; });
    var cols = getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length;
    var equal = cols < 2 || Math.abs(heights[0] - heights[1]) < 2;
    var machine = items.some(function (el) { return /negative \(/.test(el.textContent); });
    return { border: border, equal: equal, machine: machine, cols: cols };
  });
  var wantCols = width >= 900 ? 2 : 1;
  record(tag + " alert cards are boxed and equal height", cards.border === "1px" && cards.equal && !cards.machine && cards.cols === wantCols, JSON.stringify(cards));
  const actions = await page.evaluate(function () {
    var list = document.querySelectorAll("#action-brief .action-lines li");
    var link = document.querySelector("#action-brief [data-goto-id]");
    return { n: list.length, link: !!(link && link.textContent.trim()) };
  });
  record(tag + " the weekly actions stay on Overview", actions.n >= 3 && actions.link, JSON.stringify(actions));
  const moverReady = await page.evaluate(function () { return !!document.querySelector("#detail .mover"); });
  if (moverReady) {
    await page.evaluate(function () { document.querySelector("#detail .mover").click(); });
    const mover = await page.evaluate(function () {
      var pop = document.getElementById("pop");
      var card = pop.querySelector(".item-card");
      return { open: pop && !pop.hidden, card: !!card, post: card ? card.textContent.indexOf("Open post") !== -1 || card.textContent.indexOf("เปิดโพสต์") !== -1 : false, raw: pop.textContent.indexOf("Technical detail") !== -1 };
    });
    record(tag + " a mover click shows the posts", mover.open && mover.card && mover.post && !mover.raw, JSON.stringify(mover));
    await page.evaluate(function () { var close = document.getElementById("pop-close"); if (close) close.click(); });
  } else {
    const moverEmpty = await page.evaluate(function () {
      var root = document.getElementById("detail");
      var text = root ? root.textContent : "";
      return { text: text.replace(/\s+/g, " ").trim(), movers: document.querySelectorAll("#detail .mover").length };
    });
    record(tag + " score movers say no data when the window has no labelled Malee comments", moverEmpty.movers === 0 && (moverEmpty.text.indexOf("no data") !== -1 || moverEmpty.text.indexOf("ไม่มีข้อมูล") !== -1), JSON.stringify(moverEmpty));
  }

  await page.click("#tab-posts");
  await page.waitForSelector("#date-open");
  const span = anchorRange();
  const defDates = await page.$eval("#date-open", function (el) {
    return { preset: el.getAttribute("data-preset"), start: el.getAttribute("data-start"), end: el.getAttribute("data-end"), asof: (document.getElementById("data-asof") || {}).textContent || "" };
  });
  record(tag + " default range is 30 days from the collection date", defDates.preset === "last30" && defDates.start === span.last30 && defDates.end === span.end && (defDates.asof.indexOf("Data up to") !== -1 || defDates.asof.indexOf("ข้อมูลถึง") !== -1), JSON.stringify(defDates));
  if (width <= 800) await page.click("#filter-summary");
  await page.waitForSelector("[data-date-preset='last7']");
  const presetBtns = await page.$$eval(".join [data-date-preset]", function (nodes) {
    return nodes.map(function (el) { return el.getAttribute("data-date-preset") + ":" + el.textContent.trim(); });
  });
  const wantPresets = lang === "th"
    ? ["week:สัปดาห์นี้", "last7:7 วัน", "last30:30 วัน", "year:1 ปี", "all:ทั้งหมด"]
    : ["week:This week", "last7:7 days", "last30:30 days", "year:1 year", "all:All"];
  record(tag + " the date menu has the four quick buttons", presetBtns.join("|") === wantPresets.join("|"), presetBtns.join("|"));
  await page.evaluate(function () { document.querySelector("[data-date-preset='last7']").click(); });
  await page.waitForFunction(function (start, end) {
    var button = document.getElementById("date-open");
    var text = document.getElementById("content-dates").textContent;
    return button.getAttribute("data-preset") === "last7" && button.getAttribute("data-start") === start && button.getAttribute("data-end") === end && (text.indexOf("Dec") !== -1 || text.indexOf("ธ.ค.") !== -1);
  }, {}, span.last7, span.end);
  if (width <= 800) {
    const done = await page.$("#filters-done");
    if (done) await done.click();
  }
  const week = await page.evaluate(function () {
    const dates = document.getElementById("content-dates").textContent;
    const button = document.getElementById("date-open");
    const cards = {};
    document.querySelectorAll("#focus-strip .focus-card").forEach(function (card) {
      const parts = [].slice.call(card.querySelectorAll("[data-plat]")).reduce(function (sum, el) { return sum + Number(el.getAttribute("data-n")); }, 0);
      cards[card.getAttribute("data-brand")] = { total: card.getAttribute("data-total"), parts: parts };
    });
    function totalOf(id, rowName) {
      var row = document.querySelector("#" + id + " tr[data-row='" + rowName + "']");
      var cell = row ? row.querySelector("[data-cell$='|malee']") : null;
      return cell ? cell.getAttribute("data-value") : "";
    }
    return {
      dates: dates,
      start: button.getAttribute("data-start"),
      end: button.getAttribute("data-end"),
      cards: cards,
      themeTotal: totalOf("theme-table", "total"),
      formatTotal: totalOf("format-table", "total"),
      markers: document.querySelectorAll(".gap-marker").length
    };
  });
  const weekCards = week.cards;
  const weekSums = Object.keys(weekCards).every(function (id) { return String(weekCards[id].parts) === weekCards[id].total; });
  const emptyHonest = week.themeTotal !== "0" && week.formatTotal !== "0";
  record(tag + " last 7 days changes the counts and the date label", week.start === span.last7 && week.end === span.end && emptyHonest && (week.dates.indexOf("Dec") !== -1 || week.dates.indexOf("ธ.ค.") !== -1), week.dates + " " + week.themeTotal);
  record(tag + " focus strip platform counts add up", weekSums, "");
  const weekMove = await focusMove(page);
  record(tag + " brand change at 7 days is a pill and a short comparison", focusMoveOk(weekMove, lang, 7), JSON.stringify(weekMove));
  record(tag + " theme total equals format total", week.themeTotal === week.formatTotal && week.themeTotal !== "" && week.markers === 0, week.themeTotal + " " + week.formatTotal);
  await page.waitForSelector("[data-date-preset='last30']");
  await page.evaluate(function () { document.querySelector("[data-date-preset='last30']").click(); });
  await page.waitForFunction(function () { return document.getElementById("date-open").getAttribute("data-preset") === "last30"; });
  const monthMove = await focusMove(page);
  record(tag + " brand change at 30 days is a pill and a short comparison", focusMoveOk(monthMove, lang, 30), JSON.stringify(monthMove));
  const gapN = await page.evaluate(function () {
    var buttons = [].slice.call(document.querySelectorAll("#theme-table button.gap-num"));
    var btn = buttons.filter(function (el) { return Number(el.getAttribute("data-n")) > 0; })[0];
    if (!btn) return "";
    var n = btn.getAttribute("data-n");
    btn.click();
    return n;
  });
  const gapList = await page.evaluate(function () {
    var cards = document.querySelectorAll("#click-list .post-card").length;
    var label = document.getElementById("list-count") ? document.getElementById("list-count").textContent : "";
    return { cards: cards, label: label };
  });
  record(tag + " a gap count lists the same number of posts", gapList.cards === Number(gapN) && gapList.label.indexOf(String(gapList.cards)) !== -1, gapN + " " + JSON.stringify(gapList));
  const feed = await page.evaluate(function () {
    var cards = document.querySelectorAll("#content-feed .post-card").length;
    var label = document.getElementById("feed-count") ? document.getElementById("feed-count").textContent : "";
    return { cards: cards, label: label };
  });
  record(tag + " the feed count matches the cards", feed.cards > 0 && feed.label.indexOf(String(feed.cards)) !== -1, JSON.stringify(feed));
  const cardFit = await page.evaluate(function () {
    var bad = [];
    document.querySelectorAll(".cw-card").forEach(function (card) {
      var box = card.getBoundingClientRect();
      if (box.width < 2) return;
      card.querySelectorAll(".cw-nums, .cw-nums span").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.width > 0 && (r.right > box.right + 1 || el.scrollWidth > el.clientWidth + 1)) bad.push(el.textContent.trim().slice(0, 48));
      });
    });
    return bad.slice(0, 4);
  });
  record(tag + " card stats stay inside the card", cardFit.length === 0, JSON.stringify(cardFit));
  const filters = await page.evaluate(function () {
    var summary = document.getElementById("filter-summary");
    var ig = document.querySelector("[data-content-platform='instagram']");
    var overflow = document.documentElement.scrollWidth <= window.innerWidth + 1;
    return {
      summary: summary ? summary.textContent : "",
      ig: !!(ig && ig.disabled),
      sort: !!document.getElementById("feed-sort"),
      strip: document.querySelectorAll("#top-strip .cw-top-card").length,
      panel: document.querySelectorAll("#content-feed .post-panel, #content-feed [data-analysis]").length,
      cols: getComputedStyle(document.querySelector("#content-feed .cw-feed")).gridTemplateColumns.split(" ").filter(Boolean).length,
      expectCols: window.innerWidth > 860 ? 5 : 2,
      overflow: overflow,
      missing: document.querySelectorAll("#content-feed .cw-noimg").length
    };
  });
  record(tag + " the compact bar names the range and All", (filters.summary.indexOf("All") !== -1 || filters.summary.indexOf("ทั้งหมด") !== -1) && (filters.summary.indexOf("30") !== -1), filters.summary);
  const viewsNote = await page.$eval("#bxp", function (el) { return el.textContent; });
  record(tag + " a partial view total is labelled TikTok only", viewsNote.indexOf("TikTok only") !== -1 || viewsNote.indexOf("เฉพาะติ๊กต็อก") !== -1, viewsNote.slice(0, 180));
  record(tag + " Instagram is shown and disabled", filters.ig, "");
  record(tag + " the feed has a sort control and no analysis panel", filters.sort && filters.panel === 0 && filters.strip > 0 && filters.cols === filters.expectCols, JSON.stringify(filters));
  record(tag + " the page does not scroll sideways", filters.overflow, "");
  await page.evaluate(function () { window.__setCiView("2026-11-02", "2026-12-01", "all"); });
  await page.waitForFunction(function () { return document.querySelectorAll("#top-strip .cw-an").length >= 7; });
  const insights = await page.evaluate(function () {
    var known = ["1624297989738534", "1621973326637667", "1619575846877415", "1517478747150292", "7708623887772224774", "7707227296565824775", "7704242210035731720", "7711587266124205320", "7709415276839800065"];
    var ids = [].slice.call(document.querySelectorAll("#top-strip [data-analysis]")).map(function (el) { return el.getAttribute("data-analysis").split(":").pop(); });
    var onlyKnown = ids.length === 7 && ids.every(function (id) { return known.indexOf(id) !== -1; });
    var feedBoxes = document.querySelectorAll("#content-feed [data-analysis]").length;
    return { onlyKnown: onlyKnown, feedBoxes: feedBoxes, n: ids.length, ids: ids };
  });
  record(tag + " analysis boxes appear only for known insight posts", insights.onlyKnown && insights.feedBoxes === 0, JSON.stringify(insights));
  const launchPill = await page.evaluate(function () {
    var el = document.querySelector(".np-pill.launch");
    if (!el) return { n: 0, bg: "", ink: "" };
    var css = getComputedStyle(el);
    return { n: document.querySelectorAll(".np-pill.launch").length, bg: css.backgroundColor, ink: css.color };
  });
  record(tag + " a launch pill in 2 Nov–1 Dec keeps its colours", launchPill.n > 0 && launchPill.bg === "rgb(58, 51, 42)" && launchPill.ink === "rgb(255, 255, 255)", JSON.stringify(launchPill));
  const first = await page.evaluate(function () {
    var buttons = [].slice.call(document.querySelectorAll("#top-strip [data-analysis]"));
    buttons[0].click();
    return document.getElementById("cw-top-detail") ? document.getElementById("cw-top-detail").textContent : "";
  });
  const second = await page.evaluate(function () {
    var buttons = [].slice.call(document.querySelectorAll("#top-strip [data-analysis]"));
    buttons[1].click();
    return document.getElementById("cw-top-detail") ? document.getElementById("cw-top-detail").textContent : "";
  });
  record(tag + " More opens the analysis and switches posts", first.length > 40 && second.length > 40 && first !== second && (second.indexOf("Unverified") !== -1 || second.indexOf("ยังไม่ยืนยัน") !== -1), "");
  const thumbs = await page.evaluate(function () {
    var ids = ["1526173379614162", "1172895178578651"];
    var placeholders = ids.every(function (id) {
      var card = document.querySelector("#content-feed [data-post-id='" + id + "']");
      if (!card || !card.classList.contains("cw-noimg")) return false;
      var box = card.querySelector(".cw-media");
      var ratio = box.getBoundingClientRect().width / box.getBoundingClientRect().height;
      return ratio > 1.4;
    });
    var fallback = [].slice.call(document.querySelectorAll("#content-feed img")).some(function (img) { return img.getAttribute("src").indexOf("data/media/") === 0; });
    var summary = document.getElementById("filter-summary").textContent;
    return { placeholders: placeholders, fallback: fallback, summary: summary };
  });
  record(tag + " collected thumbs fill empty pictures and the three missing stays short", thumbs.placeholders && thumbs.fallback, JSON.stringify(thumbs));
  record(tag + " the full filter labels views as TikTok only", viewsNote.indexOf("TikTok only") !== -1 || viewsNote.indexOf("เฉพาะติ๊กต็อก") !== -1, "");
  await page.evaluate(function () { window.__setCiView("", "", "all"); });
  await page.waitForSelector("[data-post-id='1558089416363049']");
  const thirdMissing = await page.$eval("[data-post-id='1558089416363049']", function (el) { return el.classList.contains("cw-noimg"); });
  record(tag + " the older cannot-collect post stays a placeholder", thirdMissing, "");
  await page.evaluate(function () { window.__setCiView("2026-11-02", "2026-12-01", "all"); });
  await page.click("#tab-posts");
  const bxpN = await page.$eval("#bxp [data-bxp$='|postN']", function (el) { return el.textContent.trim().replace(/,/g, ""); });
  await page.evaluate(function () { document.querySelector("#bxp [data-bxp$='|postN']").click(); });
  const bxpList = await page.evaluate(function () {
    var cards = document.querySelectorAll("#click-list .post-card").length;
    var label = document.getElementById("list-count") ? document.getElementById("list-count").textContent : "";
    return { cards: cards, label: label };
  });
  record(tag + " a brand-platform number lists the same number of posts", bxpList.cards === Number(bxpN) && bxpList.label.indexOf(String(bxpList.cards)) !== -1, bxpN + " " + JSON.stringify(bxpList));
  if (width <= 800) {
    const switched = await page.evaluate(function () {
      var button = document.querySelector("[data-bxp-group='tiktok']");
      if (!button) return { ok: false };
      button.click();
      var table = document.querySelector("#bxp table");
      var facebook = document.querySelectorAll("[data-bxp*='|facebook|']").length;
      var tiktok = document.querySelectorAll("[data-bxp*='|tiktok|']").length;
      return { ok: !!button, group: table ? table.getAttribute("data-group") : "", facebook: facebook, tiktok: tiktok };
    });
    record(tag + " the phone table switcher shows one platform", switched.group === "tiktok" && switched.facebook === 0 && switched.tiktok > 0, JSON.stringify(switched));
    const igSwitch = await page.evaluate(function () {
      var button = document.querySelector("#bxp [data-bxp-group='instagram']");
      if (!button) return { ok: false };
      button.scrollIntoView({ block: "center" });
      var box = button.getBoundingClientRect();
      var hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
      button.click();
      var table = document.querySelector("#bxp table");
      return {
        clickable: !!(hit && (hit === button || button.contains(hit))),
        wide: box.right <= window.innerWidth + 1 && box.left >= -1 && box.width > 20,
        group: table ? table.getAttribute("data-group") : "",
        instagram: document.querySelectorAll("#bxp [data-bxp*='|instagram|']").length,
        facebook: document.querySelectorAll("#bxp [data-bxp*='|facebook|']").length
      };
    });
    record(tag + " Instagram is clickable on the phone switcher", igSwitch.clickable && igSwitch.wide && igSwitch.group === "instagram" && igSwitch.instagram > 0 && igSwitch.facebook === 0, JSON.stringify(igSwitch));
    await page.evaluate(function () { document.querySelector("[data-bxp-group='total']").click(); });
  }
  const totalViews = await page.$eval("[data-bxp='malee|total|views']", function (el) { return el.textContent.trim(); });
  record(tag + " total views stay a dash when a platform has no view count", totalViews === "–", totalViews);
  await page.evaluate(function () { document.querySelector("#bxp [data-bxp-sort]").click(); });
  const sorted = await page.$eval("#bxp [aria-sort='ascending'], #bxp [aria-sort='descending']", function (el) { return el.getAttribute("aria-sort"); });
  record(tag + " a brand-platform header shows the sort direction", sorted === "ascending" || sorted === "descending", sorted);
  await page.click("#tab-overview");
  await page.evaluate(function () { document.querySelector("[data-verdict='4']").click(); });
  const verdict = await page.evaluate(function () {
    var root = document.getElementById("click-list-overview");
    var cards = root ? root.querySelectorAll(".post-card").length : 0;
    var label = document.getElementById("list-count-overview") ? document.getElementById("list-count-overview").textContent : "";
    return { cards: cards, label: label, note: !!document.getElementById("not-post-based-overview") };
  });
  record(tag + " a sentiment verdict says it is not a post list and lists its items", verdict.note && verdict.label.indexOf(String(verdict.cards)) !== -1, JSON.stringify(verdict));
  await page.click("#tab-posts");
  const praise = await page.evaluate(function () {
    var nodes = [].slice.call(document.querySelectorAll("#praise-block [data-total]"));
    var reconcile = nodes.length >= 10 && nodes.every(function (el) {
      return Number(el.getAttribute("data-other")) + Number(el.getAttribute("data-listed")) === Number(el.getAttribute("data-total"));
    });
    var maleeNeg = [].slice.call(document.querySelectorAll("#praise-block h3")).filter(function (el) {
      return el.textContent.indexOf("complain") !== -1 || el.textContent.indexOf("ร้องเรียน") !== -1;
    })[0];
    var negTable = maleeNeg ? maleeNeg.nextElementSibling.querySelector("table") : null;
    var own = negTable ? [].slice.call(negTable.querySelectorAll("td.praise-own-neg")).length : 0;
    var rivalTint = negTable ? [].slice.call(negTable.querySelectorAll("tbody tr")).some(function (row) {
      var cells = [].slice.call(row.querySelectorAll("td"));
      return cells.slice(1).some(function (cell) { return cell.classList.contains("praise-own-neg"); });
    }) : true;
    var vsGone = document.getElementById("praise-block").textContent.indexOf("Malee's complaint topics vs") === -1;
    return { reconcile: reconcile, own: own, rivalTint: rivalTint, vsGone: vsGone, n: nodes.length };
  });
  record(tag + " praise totals reconcile", praise.reconcile && praise.vsGone && praise.own > 0 && !praise.rivalTint, JSON.stringify(praise));
  if (width === 1280 && lang === "en") await matchAggregates(page);

  const pinned = await page.evaluate(function () {
    window.scrollTo(0, 0);
    var bar = document.querySelector(".site-bar");
    var header = document.querySelector("header");
    var date = document.getElementById("date-open");
    var note = document.getElementById("date-note");
    var summary = document.getElementById("filter-summary");
    var head = document.querySelector(".pin-head");
    var pinH = 0;
    [".pin-head", ".site-bar"].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      var pos = getComputedStyle(el).position;
      if ((pos === "sticky" || pos === "fixed") && el.getBoundingClientRect().height > 0) pinH += el.getBoundingClientRect().height;
    });
    var pinEl = head;
    var chips = [].slice.call(bar.querySelectorAll(".chip"));
    var edge = window.innerWidth;
    var clipped = chips.filter(function (el) {
      var box = el.getBoundingClientRect();
      return box.width > 0 && box.right > edge + 1;
    }).map(function (el) { return el.textContent.trim(); });
    var style = summary ? getComputedStyle(summary) : null;
    var wrapped = !!(summary && summary.scrollHeight > summary.clientHeight + 2);
    var oneLine = !!(style && style.whiteSpace === "nowrap" && !wrapped);
    var cut = window.innerWidth > 800 ? !oneLine : wrapped;
    return {
      header: header ? getComputedStyle(header).position : "",
      pinPos: pinEl ? getComputedStyle(pinEl).position : "",
      pinH: Math.round(pinH),
      clipped: clipped,
      cut: cut,
      scroll: document.documentElement.scrollWidth <= window.innerWidth + 1,
      dateDisabled: !!(date && date.disabled),
      note: note && !note.hidden ? note.textContent : "",
      allWide: (document.getElementById("date-open") || { getBoundingClientRect: function () { return { width: 0 }; } }).getBoundingClientRect().width > 0
    };
  });
  var pinLimit = width <= 800 ? 280 : 320;
  record(tag + " the filter bar stays pinned", pinned.header !== "sticky" && pinned.pinPos === "sticky" && pinned.pinH > 0 && pinned.pinH <= pinLimit && pinned.clipped.length === 0 && !pinned.cut && pinned.scroll && (width < 1280 || pinned.allWide), JSON.stringify(pinned));
  const stuck = await page.evaluate(async function () {
    var tabs = ["overview", "scores", "posts", "notes"];
    var bad = [];
    for (var i = 0; i < tabs.length; i += 1) {
      document.querySelector("#tab-" + tabs[i]).click();
      var stops = [1500, 5000, document.body.scrollHeight];
      for (var s = 0; s < stops.length; s += 1) {
        window.scrollTo(0, stops[s]);
        var pinEl = document.querySelector(".pin-head");
        var pos = pinEl ? getComputedStyle(pinEl).position : "";
        var top = pinEl ? Math.round(pinEl.getBoundingClientRect().top) : -1;
        var visible = pinEl && (pos === "sticky" || pos === "fixed") && top >= -1 && top <= 2 && pinEl.getBoundingClientRect().bottom > 0 && pinEl.getBoundingClientRect().height > 0;
        if (!visible) bad.push(tabs[i] + "@" + stops[s] + " top=" + top);
      }
    }
    document.querySelector("#tab-posts").click();
    window.scrollTo(0, 2000);
    var y = window.scrollY;
    var chip = document.querySelector("[data-content-brand='tipco_hs']");
    if (chip) chip.click();
    return { bad: bad, jumped: Math.abs(window.scrollY - y) > 80, y: Math.round(y), now: Math.round(window.scrollY) };
  });
  record(tag + " the filter bar stays visible while scrolling", stuck.bad.length === 0 && !stuck.jumped, JSON.stringify(stuck));
  await page.evaluate(function () { var reset = document.getElementById("reset"); if (reset) reset.click(); });
  if (width <= 800) {
    await page.click("#filter-summary");
    const opened = await page.evaluate(function () {
      var head = document.querySelector(".pin-head");
      var chips = document.querySelector(".site-chips");
      var summary = document.getElementById("filter-summary");
      var edge = window.innerWidth;
      var clipped = [].slice.call(document.querySelectorAll(".site-bar .chip")).filter(function (el) {
        var box = el.getBoundingClientRect();
        return box.width > 0 && box.right > edge + 1;
      }).map(function (el) { return el.textContent.trim(); });
      var cut = !!(summary && summary.scrollHeight > summary.clientHeight + 2);
      return {
        pinH: Math.round(head.getBoundingClientRect().height),
        chipsSticky: getComputedStyle(chips).position === "sticky",
        cover: head.getBoundingClientRect().height / window.innerHeight,
        clipped: clipped,
        cut: cut,
        scroll: document.documentElement.scrollWidth <= window.innerWidth + 1
      };
    });
    record(tag + " open filters do not cover the page", opened.pinH <= 280 && !opened.chipsSticky && opened.cover <= 0.5 && opened.clipped.length === 0 && !opened.cut && opened.scroll, JSON.stringify(opened));
    await page.click("#filter-summary");
  }
  await page.click("#tab-overview");
  const grey = await page.evaluate(function () {
    var date = document.getElementById("date-open");
    var note = document.getElementById("date-note");
    return { disabled: !!(date && date.disabled), hidden: note ? note.hidden : true, preset: date ? date.getAttribute("data-preset") : "" };
  });
  record(tag + " the date picker stays available on every tab", grey.preset === "last30" && !grey.disabled && grey.hidden, JSON.stringify(grey));
  await page.click("#tab-posts");
  await page.evaluate(function () {
    var buttons = [].slice.call(document.querySelectorAll("#theme-table button.gap-num")).filter(function (el) {
      return el.getAttribute("data-n") === "1" && el.getAttribute("data-cell").indexOf("rivals_avg") === -1;
    });
    if (!buttons.length) {
      window.__setCiView("2026-11-02", "2026-12-01", "all");
      buttons = [].slice.call(document.querySelectorAll("#theme-table button.gap-num")).filter(function (el) {
        return el.getAttribute("data-n") === "1" && el.getAttribute("data-cell").indexOf("rivals_avg") === -1;
      });
    }
    if (buttons[0]) buttons[0].click();
  });
  await page.waitForFunction(function () {
    var list = document.getElementById("click-list");
    if (!list || !list.querySelector("h2")) return false;
    var pin = 0;
    [".pin-head", ".site-bar"].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      var pos = getComputedStyle(el).position;
      if ((pos === "sticky" || pos === "fixed") && el.getBoundingClientRect().height > 0) pin += el.getBoundingClientRect().height;
    });
    var top = list.getBoundingClientRect().top;
    return Math.abs(top - (pin + 12)) <= 16;
  }, { timeout: 5000 });
  const jumped = await page.evaluate(function () {
    var list = document.getElementById("click-list");
    var head = list ? list.querySelector("h2") : null;
    var back = list ? list.querySelector("[data-drill-back]") : null;
    var pin = 0;
    [".pin-head", ".site-bar"].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      var pos = getComputedStyle(el).position;
      if ((pos === "sticky" || pos === "fixed") && el.getBoundingClientRect().height > 0) pin += el.getBoundingClientRect().height;
    });
    return {
      title: head ? head.textContent : "",
      top: list ? Math.round(list.getBoundingClientRect().top) : null,
      pin: Math.round(pin),
      back: !!(back && back.textContent.length)
    };
  });
  record(tag + " a count click shows a titled list and a way back", jumped.back && jumped.title.indexOf("—") !== -1 && jumped.title.indexOf("1 posts") === -1 && (lang !== "en" || jumped.title.indexOf("1 post") !== -1) && Math.abs(jumped.top - (jumped.pin + 12)) <= 16, JSON.stringify(jumped));
  const listFit = await page.evaluate(function () {
    var bad = [];
    document.querySelectorAll("#click-list .cw-nums span").forEach(function (el) {
      var card = el.closest(".cw-card");
      if (!card) return;
      var r = el.getBoundingClientRect();
      var box = card.getBoundingClientRect();
      if (r.right > box.right + 1 || el.scrollWidth > el.clientWidth + 1) bad.push(el.textContent.trim());
    });
    return bad;
  });
  record(tag + " a result card shows every stat", listFit.length === 0, JSON.stringify(listFit));
  await page.evaluate(function () { document.querySelector("#click-list [data-drill-back]").click(); });
  const returned = await page.evaluate(function () {
    var flash = document.querySelector(".cell-flash");
    return { gone: !document.getElementById("click-list"), focus: document.activeElement && document.activeElement.hasAttribute("data-cell"), flash: !!flash };
  });
  record(tag + " back returns to the clicked cell", returned.gone && returned.focus && returned.flash, JSON.stringify(returned));
  await page.evaluate(function () { window.__setCiView("2026-11-02", "2026-12-01", "all"); });
  const analysis = await page.evaluate(function () {
    var button = document.querySelector("#top-strip .cw-top-group[data-channel='facebook'] [data-analysis]");
    if (!button) return { ok: false };
    button.click();
    var detail = document.getElementById("cw-top-detail");
    var group = detail ? detail.closest("[data-channel]") : null;
    return { ok: !!(detail && group && group.getAttribute("data-channel") === "facebook"), channel: group ? group.getAttribute("data-channel") : "" };
  });
  record(tag + " analysis detail sits under the Facebook row", analysis.ok, JSON.stringify(analysis));
  await page.evaluate(function () { document.getElementById("reset").click(); });
  const cleared = await page.evaluate(function () {
    var date = document.getElementById("date-open");
    return {
      drill: !!document.getElementById("click-list") || !!document.getElementById("click-list-overview"),
      detail: !!document.getElementById("cw-top-detail"),
      range: date ? date.getAttribute("data-preset") : ""
    };
  });
  record(tag + " reset clears open lists and returns to 30 days", !cleared.drill && !cleared.detail && cleared.range === "last30", JSON.stringify(cleared));
  if (width === 1280 && lang === "en") {
    const heights = await page.evaluate(function () {
      var out = {};
      ["overview", "scores", "posts", "notes"].forEach(function (id) {
        var panel = document.getElementById("panel-" + id);
        var hidden = panel.hidden;
        panel.hidden = false;
        out[id] = panel.scrollHeight;
        panel.hidden = hidden;
      });
      return out;
    });
    console.log("HEIGHTS " + JSON.stringify(heights));
    record(tag + " posts is shorter than the old theme flood", heights.posts < 40000 && heights.overview < 8000, JSON.stringify(heights));
  }

  if (width === 1280 && lang === "en") {
    await mkdir(outDir, { recursive: true });
  }

  await page.click("#tab-posts");
  await page.evaluate(function () { document.getElementById("reset").click(); });
  await page.waitForSelector("#new-products .np-card");
  const productView = await page.evaluate(function () {
    function bg(sel) {
      var el = document.querySelector(sel);
      return el ? getComputedStyle(el).backgroundColor : "";
    }
    function edge(sel) {
      var el = document.querySelector(sel);
      return el ? getComputedStyle(el).borderTopColor : "";
    }
    function ink(sel) {
      var el = document.querySelector(sel);
      return el ? getComputedStyle(el).color : "";
    }
    var cards = [].slice.call(document.querySelectorAll("#new-products .np-card"));
    var malee = document.getElementById("np-malee-line");
    var both = [].slice.call(document.querySelectorAll(".post-card, .cw-top-card")).filter(function (card) {
      return card.querySelector(".np-pill.launch") && card.querySelector(".np-pill.is-new");
    }).length;
    var tagged = [].slice.call(document.querySelectorAll(".post-card, .cw-top-card")).filter(function (card) {
      var ids = String(card.getAttribute("data-products") || "");
      var pill = card.querySelector(".np-pill");
      if (!ids && pill) return true;
      if (ids && !pill) return true;
      return false;
    }).length;
    var pink = [].slice.call(document.querySelectorAll("#theme-table td, #format-table td")).filter(function (td) {
      var c = getComputedStyle(td).backgroundColor;
      return c === "rgb(251, 224, 220)" || c === "rgb(251, 228, 225)" || c === "rgb(221, 241, 225)";
    }).length;
    return {
      hidden: document.getElementById("new-products").hidden,
      n: cards.length,
      ids: cards.map(function (card) { return card.getAttribute("data-product-id"); }),
      days: cards.map(function (card) { return card.getAttribute("data-days"); }),
      launch: cards.map(function (card) { return card.getAttribute("data-launch"); }),
      posts: cards.map(function (card) { return card.getAttribute("data-posts"); }),
      fb: cards.map(function (card) { return card.getAttribute("data-fb"); }),
      tt: cards.map(function (card) { return card.getAttribute("data-tt"); }),
      days: cards.map(function (card) { return (card.textContent || "").indexOf("days left") !== -1 || (card.textContent || "").indexOf("วันในฐานะ") !== -1; }),
      mix: document.querySelectorAll("#new-products .np-mix").length,
      names: cards.map(function (card) { return card.querySelector("strong").textContent; }),
      take: (document.querySelector("#new-products .takeaway") || {}).textContent || "",
      malee: malee ? malee.textContent : "",
      empty: !!document.getElementById("np-empty"),
      past: (document.getElementById("past-toggle") || {}).textContent || "",
      launchPills: document.querySelectorAll(".np-pill.launch").length,
      newPills: document.querySelectorAll(".np-pill.is-new").length,
      both: both,
      tagged: tagged,
      feed: document.querySelectorAll("#content-feed .post-card").length,
      camps: document.querySelectorAll("#big-campaigns .cc").length,
      maleeBg: bg("#theme-table td.pin-malee"),
      otherBg: bg("#theme-table tbody td:not(.pin-malee)"),
      formatMalee: bg("#format-table td.pin-malee"),
      formatOther: bg("#format-table tbody td:not(.pin-malee)"),
      pink: pink,
      gap: document.querySelectorAll("#theme-table .signal-pill.gap, #format-table .signal-pill.gap").length,
      launchBg: bg(".np-pill.launch"),
      launchInk: ink(".np-pill.launch"),
      newBg: bg(".np-pill.is-new"),
      newEdge: edge(".np-pill.is-new")
    };
  });
  var maleeLine = lang === "th" ? "มะลิไม่มีสินค้าใหม่ในช่วงนี้" : "Malee has no new product in this period";
  var pastLabel = lang === "th" ? "ดูสินค้าที่เปิดตัวก่อนหน้า" : "Show past launches";
  var cocoName = lang === "th" ? "โคโค่แม็ก น้ำมะพร้าว 100% สูตรพลัสแมกนีเซียม" : "Cocomax Plus Magnesium";
  var sparkName = lang === "th" ? "Cocomax Sparkling น้ำมะพร้าวซ่า" : "Cocomax Sparkling";
  var sheetStyle = await page.evaluate(function () {
    var el = document.getElementById("new-products");
    var css = el ? getComputedStyle(el) : null;
    return css ? { bg: css.backgroundColor, border: css.borderTopColor, width: css.borderTopWidth } : {};
  });
  var rangeIds = "cocomax_plus_magnesium,cocomax_sparkling,just_squeezed_pineapple_hom_suwan,just_squeezed_pomegranate_tunisia";
  var takeLine = lang === "th" ? "สินค้าที่ยังใหม่ ณ วันสุดท้ายของช่วงที่เลือก" : "New on the end date of the chosen period.";
  var gridOk = !productView.hidden && productView.n === 4 && !productView.empty && productView.mix === 0 && !productView.days.some(Boolean) &&
    productView.ids.join(",") === rangeIds &&
    productView.launch.join(",") === "2026-11-14,2026-10-06,2026-10-06,2026-10-06" &&
    productView.posts.join(",") === "11,18,18,18" &&
    productView.fb.join(",") === "10,0,11,11" &&
    productView.tt.join(",") === "1,18,7,7" &&
    productView.take === takeLine &&
    productView.names[0] === cocoName &&
    productView.names[1] === sparkName &&
    sheetStyle.bg === "rgb(255, 255, 255)" && sheetStyle.border === "rgb(231, 227, 217)" && sheetStyle.width === "1px" &&
    productView.malee === maleeLine &&
    productView.past === pastLabel &&
    productView.launchPills === 1 && productView.newPills > 0 && productView.both === 0 && productView.tagged === 0 &&
    productView.newBg === "rgb(255, 255, 255)" && productView.newEdge === "rgb(185, 173, 144)";
  record(tag + " new products grid", gridOk, JSON.stringify({ ids: productView.ids, days: productView.days, posts: productView.posts, names: productView.names, malee: productView.malee, pills: [productView.launchPills, productView.newPills, productView.both, productView.tagged] }));
  var tableOk = productView.maleeBg === "rgb(245, 242, 234)" && productView.otherBg === "rgb(255, 255, 255)" &&
    productView.formatMalee === "rgb(245, 242, 234)" && productView.formatOther === "rgb(255, 255, 255)" &&
    productView.pink === 0 && productView.gap === 4;
  record(tag + " theme and format rows are white with a shaded Malee column", tableOk, JSON.stringify({ malee: productView.maleeBg, other: productView.otherBg, formatMalee: productView.formatMalee, formatOther: productView.formatOther, pink: productView.pink, gap: productView.gap }));

  if (width <= 800) {
    await page.click("#filter-summary");
    await page.waitForSelector(".site-bar.open #product-filter");
  }
  await page.click("#product-filter");
  await page.waitForSelector("#product-menu");
  const menu = await page.evaluate(function () {
    var root = document.getElementById("product-menu");
    var now = [].slice.call(root.querySelectorAll("input[data-product-id]")).map(function (el) { return el.getAttribute("data-product-id"); });
    var ticked = [].slice.call(root.querySelectorAll("input[data-product-id]")).filter(function (el) { return el.checked; }).length;
    return {
      now: now,
      past: root.querySelectorAll("[data-group='past']").length,
      divider: root.querySelectorAll(".np-divider").length,
      all: !!root.querySelector("[data-product-all]"),
      ticked: ticked,
      label: document.getElementById("product-filter").textContent
    };
  });
  var menuLabel = lang === "th" ? "สินค้าใหม่" : "New product";
  record(tag + " new product menu lists the same products as the grid", menu.all && menu.ticked === 0 && menu.past === 0 && menu.divider === 0 && menu.now.join(",") === productView.ids.join(",") && menu.label.indexOf(menuLabel) === 0, JSON.stringify(menu));

  await page.evaluate(function () { document.querySelector("#product-menu input[data-product-id='cocomax_plus_magnesium']").click(); });
  await page.waitForFunction(function () { return document.querySelectorAll("#content-feed .post-card").length === 11; });
  const oneProduct = await page.evaluate(function () {
    var cards = [].slice.call(document.querySelectorAll("#content-feed .post-card"));
    var bad = cards.filter(function (card) {
      return String(card.getAttribute("data-products") || "").split(";").indexOf("cocomax_plus_magnesium") === -1;
    }).length;
    return {
      feed: cards.length,
      bad: bad,
      camps: document.querySelectorAll("#big-campaigns .cc").length,
      grid: document.querySelectorAll("#new-products .np-card").length,
      label: document.getElementById("product-filter").textContent
    };
  });
  record(tag + " one product filters the posts and leaves campaigns", oneProduct.feed === 11 && oneProduct.bad === 0 && oneProduct.camps === productView.camps && oneProduct.camps > 0 && oneProduct.grid === 4 && oneProduct.label.indexOf(cocoName) !== -1, JSON.stringify(oneProduct));

  await page.evaluate(function () { document.querySelector("#product-menu input[data-product-id='just_squeezed_pineapple_hom_suwan']").click(); });
  await page.waitForFunction(function () { return document.querySelectorAll("#content-feed .post-card").length === 29; });
  const twoWord = lang === "th" ? "2 สินค้า" : "2 products";
  const two = await page.evaluate(function () {
    var dual = [].slice.call(document.querySelectorAll("#content-feed .post-card")).some(function (card) {
      var ids = String(card.getAttribute("data-products") || "").split(";");
      return ids.indexOf("just_squeezed_pineapple_hom_suwan") !== -1 && ids.indexOf("just_squeezed_pomegranate_tunisia") !== -1;
    });
    return { feed: document.querySelectorAll("#content-feed .post-card").length, dual: dual, label: document.getElementById("product-filter").textContent };
  });
  record(tag + " several products match any named one", two.feed === 29 && two.dual && two.label.indexOf(twoWord) !== -1, JSON.stringify(two));

  await page.click("[data-product-all]");
  await page.waitForFunction(function (n) { return document.querySelectorAll("#content-feed .post-card").length === n; }, {}, productView.feed);
  const clearedProducts = await page.evaluate(function () {
    return { feed: document.querySelectorAll("#content-feed .post-card").length, label: document.getElementById("product-filter").textContent, grid: document.querySelectorAll("#new-products .np-card").length };
  });
  record(tag + " All clears the product filter", clearedProducts.feed === productView.feed && clearedProducts.grid === 4 && clearedProducts.label.indexOf(menuLabel) === 0, JSON.stringify(clearedProducts));

  if (width <= 800) await page.click("#filters-done");
  await page.click("#past-toggle");
  await page.waitForSelector("#past-launches .np-bar");
  const past = await page.evaluate(function () {
    var box = document.getElementById("past-launches");
    var rows = [].slice.call(box.querySelectorAll(".np-time-row"));
    var first = rows[0];
    var bar = first ? first.querySelector(".np-bar") : null;
    var dot = first ? first.querySelector(".np-dot") : null;
    return {
      hidden: box.hidden,
      bars: box.querySelectorAll(".np-bar").length,
      dots: box.querySelectorAll(".np-dot").length,
      first: first ? first.getAttribute("data-product-id") : "",
      color: bar ? getComputedStyle(bar).backgroundColor : "",
      dot: dot ? getComputedStyle(dot).backgroundColor : ""
    };
  });
  record(tag + " past launches open on a timeline", !past.hidden && past.bars === 13 && past.dots === 13 && past.first === "if_fruits_tea_tamarind" && past.color === "rgb(123, 79, 163)" && past.dot === "rgb(123, 79, 163)", JSON.stringify(past));

  await page.evaluate(function () {
    document.querySelector("#new-products .np-card[data-product-id='cocomax_plus_magnesium'] [data-np$='|all']").click();
  });
  await page.waitForSelector("#click-list");
  const openedPosts = await page.evaluate(function () {
    var list = document.getElementById("click-list");
    var head = list ? list.querySelector("h2") : null;
    return { n: list ? list.querySelectorAll(".post-card").length : 0, title: head ? head.textContent : "" };
  });
  record(tag + " a product count opens its posts", openedPosts.n === 11 && openedPosts.title.indexOf("11") !== -1, JSON.stringify(openedPosts));
  await page.evaluate(function () { document.querySelector("#click-list [data-drill-back]").click(); });

  await page.evaluate(function () { document.getElementById("reset").click(); });
  await page.reload({ waitUntil: "networkidle0" });
  await page.click("#tab-posts");
  await page.waitForSelector("#new-products .np-card");
  const reloaded = await page.evaluate(function () {
    var cards = [].slice.call(document.querySelectorAll("#new-products .np-card"));
    var box = document.getElementById("new-products");
    var css = box ? getComputedStyle(box) : null;
    return {
      n: cards.length,
      ids: cards.map(function (card) { return card.getAttribute("data-product-id"); }).join(","),
      hidden: box ? box.hidden : true,
      ticked: document.querySelectorAll("#product-menu input:checked").length,
      label: (document.getElementById("product-filter") || {}).textContent || "",
      bg: css ? css.backgroundColor : ""
    };
  });
  record(tag + " new products grid stays up with nothing ticked after reload", !reloaded.hidden && reloaded.n === 4 && reloaded.ticked === 0 && reloaded.ids === rangeIds && reloaded.label.indexOf(menuLabel) === 0 && reloaded.bg === "rgb(255, 255, 255)", JSON.stringify(reloaded));
  if (width <= 800) {
    await page.click("#filter-summary");
    await page.waitForSelector(".site-bar.open [data-content-brand='cocomax']");
  }
  await page.evaluate(function () {
    ["cocomax", "if", "unif", "tipco_hs", "tipco_wh"].forEach(function (id) {
      var chip = document.querySelector("[data-content-brand='" + id + "']");
      if (chip) chip.click();
    });
  });
  const narrow = await page.evaluate(function () {
    return {
      cards: [].slice.call(document.querySelectorAll("#new-products .np-card")).map(function (card) {
        return card.getAttribute("data-product-id") + ":" + card.getAttribute("data-posts");
      }).join(","),
      malee: !!document.getElementById("np-malee-line"),
      ticked: document.querySelectorAll("#product-menu input:checked").length,
      menu: [].slice.call(document.querySelectorAll("#product-menu input[data-product-id]")).map(function (el) { return el.getAttribute("data-product-id"); }).join(",")
    };
  });
  record(tag + " brand filter does not change the new products grid", narrow.cards === "cocomax_plus_magnesium:11,cocomax_sparkling:18,just_squeezed_pineapple_hom_suwan:18,just_squeezed_pomegranate_tunisia:18" && narrow.menu === rangeIds && narrow.malee && narrow.ticked === 0, JSON.stringify(narrow));
  await page.evaluate(function () { document.getElementById("reset").click(); });
  const breakdown = await page.evaluate(function () {
    function rows(card, kind) {
      return [].slice.call(card.querySelectorAll(".np-box[data-kind='" + kind + "'] li")).map(function (li) {
        return li.getAttribute("data-key") + ":" + li.getAttribute("data-n");
      }).join(",");
    }
    function stacked(card) {
      var theme = card.querySelector(".np-box[data-kind='theme']");
      var format = card.querySelector(".np-box[data-kind='format']");
      if (!theme || !format) return false;
      var a = theme.getBoundingClientRect();
      var b = format.getBoundingClientRect();
      return b.top >= a.bottom - 1 && b.left < a.right;
    }
    var coco = document.querySelector("#new-products .np-card[data-product-id='cocomax_plus_magnesium']");
    var pine = document.querySelector("#new-products .np-card[data-product-id='just_squeezed_pineapple_hom_suwan']");
    var pom = document.querySelector("#new-products .np-card[data-product-id='just_squeezed_pomegranate_tunisia']");
    var cards = [coco, pine, pom].filter(Boolean);
    var titles = [].slice.call(document.querySelectorAll("#new-products .np-box h3")).map(function (el) { return el.textContent; });
    function keyList(card) {
      return String(card.getAttribute("data-post-keys") || "").split(",").filter(Boolean);
    }
    function overlap(a, b) {
      var seen = {};
      a.forEach(function (id) { seen[id] = true; });
      var n = 0;
      b.forEach(function (id) { if (seen[id]) n += 1; });
      return n;
    }
    var togetherOk = cards.every(function (card) {
      var mine = keyList(card);
      var notes = [].slice.call(card.querySelectorAll(".np-together"));
      var expected = cards.filter(function (other) { return other !== card && overlap(mine, keyList(other)) > 0; });
      if (notes.length !== expected.length) return false;
      return expected.every(function (other) {
        var n = overlap(mine, keyList(other));
        var theirs = keyList(other);
        var identical = mine.length === theirs.length && n === mine.length;
        var note = notes.filter(function (el) { return el.getAttribute("data-with") === other.getAttribute("data-product-id"); })[0];
        if (!note) return false;
        var style = getComputedStyle(note);
        var dateStyle = getComputedStyle(card.querySelector(".np-date"));
        return note.getAttribute("data-n") === String(n) &&
          note.getAttribute("data-share") === (identical ? "same" : "some") &&
          note.textContent.indexOf(String(n)) !== -1 &&
          style.color === dateStyle.color && style.fontSize === dateStyle.fontSize;
      });
    });
    var pineNote = pine ? pine.querySelector(".np-together") : null;
    var pomNote = pom ? pom.querySelector(".np-together") : null;
    var same = document.querySelectorAll("#new-products .np-same").length;
    var marked = window.__npSameContent([
      { platform: "facebook", same_content_group: "group-a" },
      { platform: "tiktok", same_content_group: "group-a" }
    ]);
    var unmarked = window.__npSameContent([
      { platform: "facebook" },
      { platform: "tiktok", same_content_group: "" }
    ]);
    var different = window.__npSameContent([
      { platform: "facebook", same_content_group: "group-a" },
      { platform: "tiktok", same_content_group: "group-b" }
    ]);
    return {
      themes: coco ? rows(coco, "theme") : "",
      formats: coco ? rows(coco, "format") : "",
      pineFormats: pine ? rows(pine, "format") : "",
      pomFormats: pom ? rows(pom, "format") : "",
      stacked: cards.length === 3 && cards.every(stacked),
      icons: coco ? coco.querySelectorAll(".np-box[data-kind='format'] .format-ico").length : 0,
      flame: coco ? coco.querySelector(".np-box[data-kind='theme']").textContent.indexOf("🔥") !== -1 : false,
      titles: titles.slice(0, 2),
      together: document.querySelectorAll("#new-products .np-together").length,
      togetherOk: togetherOk,
      cocoNotes: coco ? coco.querySelectorAll(".np-together").length : -1,
      pineShare: pineNote ? pineNote.getAttribute("data-share") : "",
      pineN: pineNote ? pineNote.getAttribute("data-n") : "",
      pineWith: pineNote ? pineNote.getAttribute("data-with") : "",
      pineText: pineNote ? pineNote.textContent : "",
      pomShare: pomNote ? pomNote.getAttribute("data-share") : "",
      pomN: pomNote ? pomNote.getAttribute("data-n") : "",
      pomWith: pomNote ? pomNote.getAttribute("data-with") : "",
      pomText: pomNote ? pomNote.textContent : "",
      same: same,
      marked: marked,
      unmarked: unmarked,
      different: different
    };
  });
  var themeTitle = lang === "th" ? "ธีม" : "Themes";
  var formatTitle = lang === "th" ? "รูปแบบ" : "Formats";
  record(tag + " product cards list every theme and format", breakdown.stacked && breakdown.icons === 4 && breakdown.flame && breakdown.titles[0] === themeTitle && breakdown.titles[1] === formatTitle && breakdown.themes === "trends_culture:0,consumer_engagement:2,branding_storytelling:8,sales_promotion:1" && breakdown.formats === "video:6,single_photo:5,multi_photo:0,text:0", JSON.stringify(breakdown));
  var pineShared = lang === "th"
    ? "เปิดตัวพร้อมกับ Just Squeezed by TIPCO น้ำทับทิมตูนิเซียผสมน้ำผลไม้รวม 100% ใช้โพสต์ร่วมกัน 16 โพสต์"
    : "Launched together with Just Squeezed by TIPCO Tunisian Pomegranate, 16 shared posts";
  var pomShared = lang === "th"
    ? "เปิดตัวพร้อมกับ Just Squeezed by TIPCO น้ำสับปะรดหอมสุวรรณ 100% ใช้โพสต์ร่วมกัน 16 โพสต์"
    : "Launched together with Just Squeezed by TIPCO Hom Suwan Pineapple, 16 shared posts";
  record(tag + " shared-post note follows the post sets", breakdown.togetherOk && breakdown.cocoNotes === 0 && breakdown.pineShare === "some" && breakdown.pomShare === "some" && breakdown.pineN === "16" && breakdown.pomN === "16" && breakdown.pineWith === "just_squeezed_pomegranate_tunisia" && breakdown.pomWith === "just_squeezed_pineapple_hom_suwan" && breakdown.pineText === pineShared && breakdown.pomText === pomShared, JSON.stringify({ pine: breakdown.pineText, pom: breakdown.pomText, coco: breakdown.cocoNotes }));
  record(tag + " same-content line shows when CI sets same_content_group", breakdown.same === 3 && breakdown.marked === true && breakdown.unmarked === false && breakdown.different === false, JSON.stringify(breakdown));
  await page.evaluate(function () { document.getElementById("reset").click(); });
  await page.evaluate(function () { document.querySelector("#product-menu input[data-product-id='cocomax_plus_magnesium']").click(); });
  await page.evaluate(function () {
    var start = document.getElementById("date-open");
    var end = document.getElementById("date-end");
    start.value = "2026-08-01";
    end.value = "2026-10-15";
    end.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await page.waitForFunction(function () {
    return document.querySelectorAll("#new-products .np-card").length === 4 && !document.querySelector("#new-products .np-card[data-product-id='cocomax_plus_magnesium']");
  });
  const earlier = await page.evaluate(function () {
    return {
      ids: [].slice.call(document.querySelectorAll("#new-products .np-card")).map(function (card) { return card.getAttribute("data-product-id") + ":" + card.getAttribute("data-posts"); }).join(","),
      menu: [].slice.call(document.querySelectorAll("#product-menu input[data-product-id]")).map(function (el) { return el.getAttribute("data-product-id"); }).join(","),
      ticked: document.querySelectorAll("#product-menu input:checked").length,
      label: document.getElementById("product-filter").textContent
    };
  });
  var earlierIds = "cocomax_sparkling:1,just_squeezed_pineapple_hom_suwan:7,just_squeezed_pomegranate_tunisia:7,if_fruits_tea_tamarind:4";
  var earlierMenu = "cocomax_sparkling,just_squeezed_pineapple_hom_suwan,just_squeezed_pomegranate_tunisia,if_fruits_tea_tamarind";
  record(tag + " a range ending 15 Oct lists what was new that day and unticks the rest", earlier.ticked === 0 && earlier.label.indexOf(menuLabel) === 0 && earlier.ids === earlierIds && earlier.menu === earlierMenu, JSON.stringify(earlier));
  await page.evaluate(function () { window.__setCiView("2026-11-25", "2026-12-01", "all"); });
  const weekProducts = await page.evaluate(function () {
    return [].slice.call(document.querySelectorAll("#new-products .np-card")).map(function (card) {
      return card.getAttribute("data-product-id") + ":" + card.getAttribute("data-posts");
    }).join(",");
  });
  record(tag + " 7 days lists the products new on the end date", weekProducts === "cocomax_plus_magnesium:4,just_squeezed_pineapple_hom_suwan:4,just_squeezed_pomegranate_tunisia:4", weekProducts);
  await page.evaluate(function () { window.__setCiView("2026-09-03", "2026-12-01", "all"); });
  const days90 = await page.evaluate(function () {
    return [].slice.call(document.querySelectorAll("#new-products .np-card")).map(function (card) {
      return card.getAttribute("data-product-id") + ":" + card.getAttribute("data-posts");
    }).join(",");
  });
  record(tag + " 90 days lists the products new on the end date", days90 === "cocomax_plus_magnesium:12,cocomax_sparkling:1,just_squeezed_pineapple_hom_suwan:37,just_squeezed_pomegranate_tunisia:36", days90);
  await page.evaluate(function () { window.__setCiView("", "", "all"); });
  const allDates = await page.evaluate(function () {
    var cards = [].slice.call(document.querySelectorAll("#new-products .np-card"));
    var menu = [].slice.call(document.querySelectorAll("#product-menu input[data-product-id]")).map(function (el) { return el.getAttribute("data-product-id"); });
    return {
      n: cards.length,
      ids: cards.map(function (card) { return card.getAttribute("data-product-id"); }).join(","),
      posts: cards.map(function (card) { return card.getAttribute("data-posts"); }).join(","),
      menu: menu.join(","),
      empty: !!document.getElementById("np-empty")
    };
  });
  record(tag + " all dates lists the products new on the collection date", allDates.n === 4 && allDates.ids === rangeIds && allDates.menu === rangeIds && allDates.posts === "21,19,54,53" && !allDates.empty, JSON.stringify(allDates));
  await page.evaluate(function () { window.__setCiView("2020-01-01", "2020-01-07", "all"); });
  const none = await page.evaluate(function () {
    return {
      cards: document.querySelectorAll("#new-products .np-card").length,
      text: (document.getElementById("np-empty") || {}).textContent || ""
    };
  });
  var noneLabel = lang === "th" ? "ไม่มีสินค้าใหม่ในช่วงนี้" : "No new products in this period";
  record(tag + " an empty date range says there are no new products", none.cards === 0 && none.text === noneLabel, JSON.stringify(none));
  await page.evaluate(function () { document.getElementById("reset").click(); });
  await page.close();
}

async function focusShots(browser) {
  await mkdir("docs/review", { recursive: true });
  for (const lang of ["en", "th"]) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(base + "?lang=" + lang + "#posts", { waitUntil: "networkidle0" });
    await page.waitForSelector("#focus-strip .delta");
    await (await page.$("#focus-strip")).screenshot({ path: "docs/review/s3r7-brands-30-" + lang + ".png" });
    await page.evaluate(function () { document.querySelector("[data-date-preset='last7']").click(); });
    await page.waitForFunction(function () { return document.getElementById("date-open").getAttribute("data-preset") === "last7"; });
    await (await page.$("#focus-strip")).screenshot({ path: "docs/review/s3r7-brands-7-" + lang + ".png" });
    await page.close();
  }
}

async function productShots(browser) {
  await mkdir("docs/review", { recursive: true });
  for (const lang of ["en", "th"]) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1400 });
    await page.goto(base + "?lang=" + lang + "#posts", { waitUntil: "networkidle0" });
    await page.waitForSelector("#new-products .np-card");
    await (await page.$("#new-products")).screenshot({ path: "docs/review/s3r6-grid-30-" + lang + ".png" });
    await page.evaluate(function () { window.__setCiView("2026-08-01", "2026-10-15", "all"); });
    await page.waitForSelector("#new-products .np-card[data-product-id='if_fruits_tea_tamarind']");
    await (await page.$("#new-products")).screenshot({ path: "docs/review/s3r6-grid-oct15-" + lang + ".png" });
    await page.close();
  }
}

async function shots(browser) {
  await mkdir(outDir, { recursive: true });
  const jobs = [
    [1280, "en", "desktop"],
    [390, "en", "mobile"],
    [1280, "th", "desktop"],
    [390, "th", "mobile"]
  ];
  const tabs = ["overview", "scores", "posts"];
  for (const job of jobs) {
    const page = await browser.newPage();
    await page.setViewport({ width: job[0], height: job[0] === 390 ? 844 : 900 });
    await page.goto(base + "?lang=" + job[1], { waitUntil: "networkidle0" });
    await page.waitForSelector("#scoreboard .bcard");
    for (const tab of tabs) {
      await page.click("#tab-" + tab);
      await page.waitForSelector("#panel-" + tab + " h2.panel-title");
      if (tab === "posts") await page.waitForSelector("#theme-table");
      const file = outDir + "/r4-" + tab + "-" + job[1] + "-" + job[2] + ".png";
      await page.screenshot({ path: file, fullPage: true });
      console.log("SHOT " + file);
    }
    await page.close();
  }
}

const dataCheck = JSON.parse(readFileSync(new URL("../data/data.json", import.meta.url), "utf8"));
record("collected_date is 2026-12-29", String(dataCheck.meta.collected_date).slice(0, 10) === "2026-12-29", String(dataCheck.meta.collected_date));
record("default window is 30 Nov-29 Dec 2026", dataCheck.meta.windows.current.start === "2026-11-30" && dataCheck.meta.windows.current.end === "2026-12-29", JSON.stringify(dataCheck.meta.windows.current));
const missingUrl = (dataCheck.items || []).filter(function (item) { return !String(item.url || "").startsWith("http"); });
record("every item has a source URL", missingUrl.length === 0, "missing " + missingUrl.length);
const newImages = [
  "media/malee/facebook_1588509116645770.webp",
  "media/cocomax/facebook_1674104124757920.webp",
  "media/if/facebook_1571481761749990.webp",
  "media/tipco/facebook_1593213356173344.webp",
  "media/tipco/facebook_1203123258889176.webp",
  "media/unif/facebook_1549881420517182.webp",
  "media/cocomax/tiktok_7723139269371481352.webp",
  "media/if/tiktok_7722335735914843410.webp",
  "media/tipco/tiktok_7722396855501360436.webp",
  "media/malee/facebook_1467734228723260.webp",
  "media/cocomax/facebook_1543009474534053.webp",
  "media/if/facebook_1411553811076120.webp",
  "media/tipco/facebook_1424662806361734.webp"
];
const missingImages = newImages.filter(function (rel) {
  try { readFileSync(new URL("../" + rel, import.meta.url)); return false; }
  catch (err) { return true; }
});
record("new image files exist", missingImages.length === 0, missingImages.join(", "));
const fbCount = (dataCheck.items || []).filter(function (item) { return item.kind === "post" && item.channel === "facebook" && item.type === "brand"; }).length;
const ttCount = (dataCheck.items || []).filter(function (item) { return item.kind === "post" && item.channel === "tiktok" && item.type === "brand"; }).length;
record("Facebook brand posts count is 457", fbCount === 457, String(fbCount));
record("TikTok brand posts count is 348", ttCount === 348, String(ttCount));

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"]
});
try {
  for (const width of [1536, 1366, 1280, 768, 390]) {
    for (const lang of ["en", "th"]) await runSuite(browser, width, lang);
  }
  await shots(browser);
  await productShots(browser);
  await focusShots(browser);
} finally {
  await browser.close();
}
const failed = results.filter(function (row) { return !row.ok; });
console.log("TOTAL " + results.length + " FAIL " + failed.length);
if (failed.length) process.exit(1);
