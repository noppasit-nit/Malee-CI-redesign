/**
 * Click smoke for the static dashboard.
 * Run from the repo root while the site is served, for example:
 *   python3 -m http.server 8765 --bind 127.0.0.1
 *   NODE_PATH=/tmp/node_modules node tests/smoke.mjs
 * Chrome: CHROME (default /usr/local/bin/google-chrome)
 * Base URL: BASE (default http://127.0.0.1:8765/)
 */
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdir } from "node:fs/promises";

const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER || "puppeteer-core");

const chrome = process.env.CHROME || "/usr/local/bin/google-chrome";
const base = process.env.BASE || "http://127.0.0.1:8765/";
const outDir = process.env.SHOTS || "/opt/cursor/artifacts";
const results = [];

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

async function runSuite(browser, width, lang) {
  const tag = width + " " + lang;
  const session = await boot(browser, width, lang);
  const page = session.page;
  record(tag + " loads without console errors", session.errors.length === 0, session.errors.slice(0, 3).join(" | "));

  const title = await page.$eval("h2.panel-title", function (el) { return el.textContent.trim(); });
  record(tag + " overview heading", lang === "th" ? title === "ภาพรวม" : title === "Overview", title);

  const tabs = ["scores", "posts", "notes", "overview"];
  for (const id of tabs) {
    await page.click("#tab-" + id);
    await page.waitForSelector("#panel-" + id + " h2.panel-title");
    const focused = await page.evaluate(function (panelId) {
      const panel = document.getElementById(panelId);
      const active = document.activeElement;
      const head = panel.querySelector("h2.panel-title");
      const top = head.getBoundingClientRect().top;
      var pin = 0;
      [document.querySelector(".bar-pin"), document.querySelector(".site-bar")].forEach(function (el) {
        var pos = el ? getComputedStyle(el).position : "";
        if (pos === "sticky" || pos === "fixed") pin = Math.max(pin, el.getBoundingClientRect().height);
      });
      return { ok: active === head, top: Math.round(top), pin: Math.round(pin), hidden: panel.hidden };
    }, "panel-" + id);
    record(tag + " tab " + id + " focuses heading", focused.ok && !focused.hidden && focused.top >= focused.pin - 4 && focused.top < focused.pin + 80, JSON.stringify(focused));
  }

  await page.evaluate(function (sel) { document.querySelector(sel).click(); }, lang === "en" ? "#lang-th" : "#lang-en");
  await page.waitForFunction(function (next) { return document.documentElement.lang === next; }, {}, lang === "en" ? "th" : "en");
  const flipped = await page.$eval("h2.panel-title", function (el) { return el.textContent.trim(); });
  record(tag + " language toggle", lang === "en" ? flipped === "ภาพรวม" : flipped === "Overview", flipped);
  await page.evaluate(function (sel) { document.querySelector(sel).click(); }, lang === "en" ? "#lang-en" : "#lang-th");
  await page.waitForFunction(function (next) { return document.documentElement.lang === next; }, {}, lang);

  await page.click("#tab-scores");
  const month = await page.$eval("#score-month", function (el) { return el.value; });
  const minis = await page.$$eval(".mini", function (nodes) { return nodes.length; });
  record(tag + " all months is the default", month === "all" && minis > 0, "value=" + month + " minis=" + minis);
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
  await page.select("#score-month", "2026-11");
  await page.waitForFunction(function () { return document.querySelectorAll(".mini").length === 0 && document.getElementById("score-month").value === "2026-11"; });
  record(tag + " single month hides the mini numbers", true, "");
  await page.select("#score-month", "all");
  await page.waitForSelector(".mini");

  const heatCount = await page.$$eval("table.month-table button.ev", function (nodes) { return nodes.length; });
  let heatFail = "";
  let sourceFail = "";
  for (let i = 0; i < heatCount; i += 1) {
    const card = await page.evaluate(function (index) {
      var buttons = document.querySelectorAll("table.month-table button.ev");
      buttons[index].click();
      var pop = document.getElementById("pop");
      var link = pop.querySelector("a[href^='http']");
      var when = pop.querySelector(".when");
      var method = pop.querySelector(".muted");
      var methodText = method ? method.textContent.trim() : "";
      return {
        open: !pop.hidden && pop.textContent.trim().length > 20,
        url: link ? link.getAttribute("href") : "",
        date: when ? when.textContent.trim() : "",
        method: methodText
      };
    }, i);
    if (!card.open) { heatFail = "cell " + i; break; }
    if (!/^https?:\/\//.test(card.url) || card.date.length < 8 || card.method.length < 12) {
      sourceFail = "cell " + i + " " + JSON.stringify(card);
      await closeDrawer(page);
      break;
    }
    await closeDrawer(page);
  }
  record(tag + " every month-table number opens the drawer", !heatFail && heatCount > 0, heatFail || String(heatCount) + " cells");
  record(tag + " every heat number opens a source card", !heatFail && !sourceFail && heatCount > 0, sourceFail || String(heatCount) + " cards");

  const colourMonths = await page.$$eval("#score-month option", function (nodes) { return nodes.map(function (node) { return node.value; }); });
  let colourFail = "";
  let alertFail = "";
  for (const month of colourMonths) {
    await page.select("#score-month", month);
    await page.waitForFunction(function (value) { return document.getElementById("score-month").value === value; }, {}, month);
    const audit = await page.evaluate(function () {
      function toneOf(cell) {
        var status = cell.getAttribute("data-status");
        var table = cell.closest("table");
        var gap = Number(table.getAttribute("data-gap"));
        var num = Number(table.getAttribute("data-ratio-num"));
        var den = Number(table.getAttribute("data-ratio-den"));
        var n = Number(cell.getAttribute("data-n") || "0");
        var sumText = cell.getAttribute("data-sum");
        var countText = cell.getAttribute("data-count");
        var us = cell.getAttribute("data-us") === "1";
        if (status !== "complete" || !us || !n || sumText == null || sumText === "" || countText == null || countText === "") return "";
        var sum = Number(sumText);
        var count = Number(countText);
        if (!(sum > 0)) return "";
        if (Math.abs(count * n - sum) < gap * n) return "";
        if (count * n > sum) {
          if (count * den * n < sum * num) return "";
          return "above";
        }
        if (count * n < sum) {
          if (count > 0 && sum * den < count * num * n) return "";
          return "below";
        }
        return "";
      }
      var badColour = [];
      document.querySelectorAll("table.month-table [data-heat-cell]").forEach(function (cell) {
        var actual = cell.classList.contains("heat-above") ? "above" : (cell.classList.contains("heat-below") ? "below" : "");
        var expect = toneOf(cell);
        var status = cell.getAttribute("data-status");
        if ((status === "nodata" || status === "partial") && actual) badColour.push(status + " coloured");
        if (actual !== expect) badColour.push((cell.getAttribute("data-table") || "") + " " + status + " count " + cell.getAttribute("data-count") + " got " + (actual || "plain") + " want " + (expect || "plain"));
      });
      var alerts = document.querySelectorAll("table.month-table .alert-line, table.month-table [data-alert], table.month-table .heat-mark");
      var arrows = 0;
      document.querySelectorAll("table.month-table td").forEach(function (cell) {
        if (/[▲▼]/.test(cell.textContent || "")) arrows += 1;
      });
      return { badColour: badColour.slice(0, 4), alerts: alerts.length, arrows: arrows };
    });
    if (!colourFail && audit.badColour.length) colourFail = month + " " + audit.badColour.join("; ");
    if (!alertFail && (audit.alerts || audit.arrows)) alertFail = month + " alerts " + audit.alerts + " arrows " + audit.arrows;
  }
  await page.select("#score-month", "all");
  await page.waitForSelector(".mini");
  record(tag + " heat colour stays inside the cutoff", !colourFail, colourFail || colourMonths.join(","));
  record(tag + " month tables have no alert line", !alertFail, alertFail || "none");

  const dash = await page.$$eval(".heat-dash", function (nodes) { return nodes.length; });
  if (dash) {
    await page.click(".heat-dash");
    const still = await page.$eval("#pop", function (el) { return el.hidden; });
    record(tag + " dash cells are not clickable", still, "dashes=" + dash);
  } else {
    record(tag + " dash cells are not clickable", false, "no dash cell on this view");
  }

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
  await page.evaluate(function () { document.querySelector("[data-content-brand='tipco']").click(); });
  await page.waitForFunction(function () { return document.querySelectorAll("#scoreboard .bcard").length === 1; });
  const after = await page.$$eval("#scoreboard .bcard", function (nodes) { return nodes.length; });
  record(tag + " filters hide a brand", filtersOpen && after === 1 && before === 5, before + " to " + after);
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
  const chip = await page.$("[data-theme-id]");
  const beforePressed = await page.evaluate(function (el) { return el.getAttribute("aria-pressed"); }, chip);
  await page.evaluate(function (el) { el.click(); }, chip);
  const afterPressed = await page.evaluate(function () { return document.querySelector("[data-theme-id].on, [data-theme-id][aria-pressed='true']") ? "true" : "false"; });
  record(tag + " theme chip toggles", beforePressed !== "true" && afterPressed === "true", beforePressed + " -> " + afterPressed);
  await page.click("#theme-q");
  await page.type("#theme-q", "coco");
  await page.waitForFunction(function () { return document.getElementById("theme-q").value === "coco"; });
  record(tag + " theme search keeps the query", true, "");

  const thumb = await page.$eval(".cw-card:not(.cw-noimg) .cw-media img", function (img) {
    const box = img.getBoundingClientRect();
    return { w: Math.round(box.width), h: Math.round(box.height) };
  }).catch(function () { return null; });
  record(tag + " post thumbnail fills its card", !!thumb && thumb.w >= 60 && thumb.h >= 60, JSON.stringify(thumb));

  const cardDate = await page.$eval(".cw-card time", function (el) { return el.textContent.trim(); });
  record(tag + " post card date is dd/mm/yy", /^\d{2}\/\d{2}\/\d{2}$/.test(cardDate), cardDate);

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
  await page.evaluate(function () { document.querySelector("#detail .mover").click(); });
  const mover = await page.evaluate(function () {
    var pop = document.getElementById("pop");
    var card = pop.querySelector(".item-card");
    return { open: pop && !pop.hidden, card: !!card, post: card ? card.textContent.indexOf("Open post") !== -1 || card.textContent.indexOf("เปิดโพสต์") !== -1 : false, raw: pop.textContent.indexOf("Technical detail") !== -1 };
  });
  record(tag + " a mover click shows the posts", mover.open && mover.card && mover.post && !mover.raw, JSON.stringify(mover));
  await page.evaluate(function () { var close = document.getElementById("pop-close"); if (close) close.click(); });

  await page.click("#tab-posts");
  await page.waitForSelector("[data-content-range='30']");
  const defDates = await page.$eval("#content-dates", function (el) { return el.textContent; });
  const defMalee = await page.$eval("#focus-strip [data-brand='malee']", function (el) { return el.getAttribute("data-total"); });
  const expectedNow = JSON.parse(execFileSync("python3", ["scripts/content_counts.py", "--json"], { encoding: "utf8" }));
  record(tag + " default range is last 30 days", defMalee === String(expectedNow.last30.counts.malee) && defDates.indexOf(expectedNow.last30.start.slice(8).replace(/^0/, "")) !== -1, defDates + " malee=" + defMalee);
  await page.evaluate(function () { document.querySelector("[data-content-range='7']").click(); });
  await page.waitForFunction(function () {
    var text = document.getElementById("content-dates").textContent;
    return text.indexOf("Dec") !== -1 || text.indexOf("ธ.ค.") !== -1;
  });
  const week = await page.evaluate(function () {
    const dates = document.getElementById("content-dates").textContent;
    const cards = {};
    document.querySelectorAll("#focus-strip .focus-card").forEach(function (card) {
      const parts = [].slice.call(card.querySelectorAll("[data-plat]")).reduce(function (sum, el) { return sum + Number(el.getAttribute("data-n")); }, 0);
      cards[card.getAttribute("data-brand")] = { total: card.getAttribute("data-total"), parts: parts };
    });
    const themes = [].slice.call(document.querySelectorAll("#gap-themes tbody tr")).every(function (row) {
      const sum = [].slice.call(row.querySelectorAll("[data-n]")).reduce(function (n, el) { return n + Number(el.getAttribute("data-n")); }, 0);
      return sum === Number(row.getAttribute("data-row-total"));
    });
    const formats = [].slice.call(document.querySelectorAll("#gap-formats tbody tr")).every(function (row) {
      const sum = [].slice.call(row.querySelectorAll("[data-n]")).reduce(function (n, el) { return n + Number(el.getAttribute("data-n")); }, 0);
      return sum === Number(row.getAttribute("data-row-total"));
    });
    return {
      dates: dates,
      cards: cards,
      themes: themes,
      formats: formats,
      gaps: document.getElementById("gap-themes").getAttribute("data-gaps"),
      markers: document.querySelectorAll("#gap-themes .gap-marker, #gap-formats .gap-marker").length
    };
  });
  const expected = JSON.parse(execFileSync("python3", ["scripts/content_counts.py", "--json"], { encoding: "utf8" }));
  const themeCounts = JSON.parse(execFileSync("python3", ["scripts/theme_counts.py", "--json"], { encoding: "utf8" }));
  const weekCards = week.cards;
  const weekMatch = Object.keys(expected.last7.counts).every(function (id) {
    return weekCards[id] && weekCards[id].total === String(expected.last7.counts[id]);
  });
  const weekSums = Object.keys(weekCards).every(function (id) { return String(weekCards[id].parts) === weekCards[id].total; });
  record(tag + " last 7 days changes the counts and the date label", weekMatch && (week.dates.indexOf("Dec") !== -1 || week.dates.indexOf("ธ.ค.") !== -1), week.dates + " " + JSON.stringify(weekCards));
  record(tag + " focus strip platform counts add up", weekSums, "");
  record(tag + " gap cells add up to the row total", week.themes && week.formats, "");
  record(tag + " a small sample hides gap markers", week.gaps === "off" && week.markers === 0, week.gaps + " markers=" + week.markers);
  await page.evaluate(function () { document.querySelector("[data-content-range='30']").click(); });
  await page.waitForFunction(function () { return document.getElementById("gap-themes").getAttribute("data-gaps") === "on"; });
  const gapN = await page.$eval("#gap-themes [data-gap]", function (el) { return el.getAttribute("data-n"); });
  await page.evaluate(function () { document.querySelector("#gap-themes [data-gap]").click(); });
  const gapList = await page.evaluate(function () {
    var cards = document.querySelectorAll("#click-list .post-card").length;
    var label = document.getElementById("list-count") ? document.getElementById("list-count").textContent : "";
    return { cards: cards, label: label };
  });
  record(tag + " a gap count lists the same number of posts", gapList.cards === Number(gapN) && gapList.label.indexOf(String(gapList.cards)) !== -1, gapN + " " + JSON.stringify(gapList));
  const feed = await page.evaluate(function () {
    var cards = document.querySelectorAll("#content-feed .post-card").length;
    var label = document.getElementById("feed-count") ? document.getElementById("feed-count").textContent : "";
    return { cards: cards, label: label, low: !!document.getElementById("malee-low"), share: document.querySelectorAll("#gap-themes .share").length };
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
  record(tag + " a low volume note shows when Malee has few posts", feed.low, "");
  record(tag + " theme counts show each brand's own share", feed.share > 0, String(feed.share));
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
      expectCols: window.innerWidth >= 1200 ? 5 : window.innerWidth > 700 ? 4 : 2,
      overflow: overflow,
      missing: document.querySelectorAll("#content-feed .cw-noimg").length
    };
  });
  record(tag + " the filter summary names Malee and All", filters.summary.indexOf("Malee") !== -1 && (filters.summary.indexOf("All") !== -1 || filters.summary.indexOf("ทั้งหมด") !== -1), filters.summary);
  record(tag + " a partial view total is labelled TikTok only", filters.summary.indexOf("TikTok only") !== -1 || filters.summary.indexOf("เฉพาะติ๊กต็อก") !== -1 || filters.summary.indexOf("–") !== -1, filters.summary);
  record(tag + " Instagram is shown and disabled", filters.ig, "");
  record(tag + " the feed has a sort control and no analysis panel", filters.sort && filters.panel === 0 && filters.strip > 0 && filters.cols === filters.expectCols, JSON.stringify(filters));
  record(tag + " the page does not scroll sideways", filters.overflow, "");
  await page.evaluate(function () {
    [].slice.call(document.querySelectorAll("[data-theme-id][aria-pressed='true']")).forEach(function (el) { el.click(); });
    var box = document.getElementById("theme-q");
    box.value = "";
    box.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await page.waitForFunction(function () { return document.querySelectorAll("#top-strip .cw-an").length >= 10; });
  const insights = await page.evaluate(function () {
    var known = ["1624297989738534", "1621973326637667", "1619575846877415", "1517478747150292", "1626454062856260", "7708623887772224774", "7707227296565824775", "7704242210035731720", "7711587266124205320", "7709415276839800065"];
    var ids = [].slice.call(document.querySelectorAll("#top-strip [data-analysis]")).map(function (el) { return el.getAttribute("data-analysis").split(":").pop(); });
    var onlyKnown = ids.length === 10 && ids.every(function (id) { return known.indexOf(id) !== -1; });
    var feedBoxes = document.querySelectorAll("#content-feed [data-analysis]").length;
    return { onlyKnown: onlyKnown, feedBoxes: feedBoxes, n: ids.length };
  });
  record(tag + " analysis boxes appear only for the ten insight posts", insights.onlyKnown && insights.feedBoxes === 0, JSON.stringify(insights));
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
  record(tag + " the full filter labels views as TikTok only", thumbs.summary.indexOf("TikTok only") !== -1 || thumbs.summary.indexOf("เฉพาะติ๊กต็อก") !== -1, thumbs.summary);
  await page.evaluate(function () { document.querySelector("[data-content-range='all']").click(); });
  await page.waitForSelector("[data-post-id='1558089416363049']");
  const thirdMissing = await page.$eval("[data-post-id='1558089416363049']", function (el) { return el.classList.contains("cw-noimg"); });
  record(tag + " the older cannot-collect post stays a placeholder", thirdMissing, "");
  await page.evaluate(function () { document.querySelector("[data-content-range='30']").click(); });
  await page.click("#tab-posts");
  const bxpN = await page.$eval("#bxp [data-bxp$='|postN']", function (el) { return el.textContent.trim(); });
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
  var shareOk = themeCounts.max_bucket_share <= 0.36 && themeCounts.buckets.product_general > 0;
  record(tag + " product sub-buckets stay under 36 percent of owned posts", themeCounts.owned_no_theme_old_full === 108 && themeCounts.owned_no_theme_old_first200 === 121 && shareOk, JSON.stringify(themeCounts.buckets) + " share=" + themeCounts.max_bucket_share);
  await page.evaluate(function () { document.querySelector("[data-content-range='30']").click(); });
  await page.waitForFunction(function () { return document.getElementById("content-dates").textContent.indexOf("2") !== -1; });
  var gapMatch = await page.evaluate(function (buckets) {
    return Object.keys(buckets).every(function (id) {
      var cells = [].slice.call(document.querySelectorAll("#gap-themes [data-gap^='" + id + "|']"));
      if (!cells.length) return false;
      var sum = cells.reduce(function (n, el) { return n + Number(el.getAttribute("data-n")); }, 0);
      return sum === buckets[id];
    });
  }, themeCounts.last30 || {});
  record(tag + " last 30 gap rows match the theme script", gapMatch, "");

  const pinned = await page.evaluate(function () {
    var bar = document.querySelector(".site-bar");
    var row = document.querySelector(".bar-pin");
    var header = document.querySelector("header");
    var date = document.querySelector("[data-content-range='30']");
    var note = document.getElementById("date-note");
    var narrow = window.innerWidth <= 800;
    var pinEl = narrow ? row : bar;
    var chips = [].slice.call(bar.querySelectorAll(".chip"));
    var edge = bar.getBoundingClientRect().right;
    var clipped = chips.filter(function (el) {
      var box = el.getBoundingClientRect();
      return box.width > 0 && box.right > edge + 1;
    }).map(function (el) { return el.textContent.trim(); });
    return {
      header: header ? getComputedStyle(header).position : "",
      pinPos: pinEl ? getComputedStyle(pinEl).position : "",
      pinH: pinEl ? Math.round(pinEl.getBoundingClientRect().height) : 0,
      clipped: clipped,
      scroll: document.documentElement.scrollWidth <= window.innerWidth + 1,
      dateDisabled: !!(date && date.disabled),
      note: note && !note.hidden ? note.textContent : "",
      allWide: (document.querySelector("[data-content-range='all']") || { getBoundingClientRect: function () { return { width: 0 }; } }).getBoundingClientRect().width > 0
    };
  });
  var pinLimit = width <= 800 ? 64 : 120;
  record(tag + " the filter bar stays pinned", pinned.header !== "sticky" && pinned.pinPos === "sticky" && pinned.pinH > 0 && pinned.pinH <= pinLimit && pinned.clipped.length === 0 && pinned.scroll && (width < 1280 || pinned.allWide), JSON.stringify(pinned));
  const stuck = await page.evaluate(async function () {
    var tabs = ["overview", "scores", "posts", "notes"];
    var bad = [];
    for (var i = 0; i < tabs.length; i += 1) {
      document.querySelector("#tab-" + tabs[i]).click();
      var stops = [1500, 5000, document.body.scrollHeight];
      for (var s = 0; s < stops.length; s += 1) {
        window.scrollTo(0, stops[s]);
        var pinEl = [].slice.call(document.querySelectorAll(".site-bar, .bar-pin")).filter(function (el) {
          var pos = getComputedStyle(el).position;
          return (pos === "sticky" || pos === "fixed") && el.getBoundingClientRect().height > 0;
        })[0];
        var top = pinEl ? Math.round(pinEl.getBoundingClientRect().top) : -1;
        var visible = pinEl && top >= -1 && top <= 2 && pinEl.getBoundingClientRect().bottom > 0 && pinEl.getBoundingClientRect().height > 0;
        if (!visible) bad.push(tabs[i] + "@" + stops[s] + " top=" + top);
      }
    }
    document.querySelector("#tab-posts").click();
    window.scrollTo(0, 2000);
    var y = window.scrollY;
    var chip = document.querySelector("[data-content-brand='tipco']");
    if (chip) chip.click();
    return { bad: bad, jumped: Math.abs(window.scrollY - y) > 80, y: Math.round(y), now: Math.round(window.scrollY) };
  });
  record(tag + " the filter bar stays visible while scrolling", stuck.bad.length === 0 && !stuck.jumped, JSON.stringify(stuck));
  await page.evaluate(function () { var reset = document.getElementById("reset"); if (reset) reset.click(); });
  if (width <= 800) {
    await page.click("#edit-filters");
    const opened = await page.evaluate(function () {
      var row = document.querySelector(".bar-pin");
      var chips = document.querySelector(".site-chips");
      var edge = window.innerWidth;
      var clipped = [].slice.call(document.querySelectorAll(".site-bar .chip")).filter(function (el) {
        var box = el.getBoundingClientRect();
        return box.width > 0 && box.right > edge + 1;
      }).map(function (el) { return el.textContent.trim(); });
      return {
        pinH: Math.round(row.getBoundingClientRect().height),
        chipsSticky: getComputedStyle(chips).position === "sticky",
        cover: row.getBoundingClientRect().height / window.innerHeight,
        clipped: clipped,
        scroll: document.documentElement.scrollWidth <= window.innerWidth + 1
      };
    });
    record(tag + " open filters do not cover the page", opened.pinH <= 64 && !opened.chipsSticky && opened.cover <= 0.4 && opened.clipped.length === 0 && opened.scroll, JSON.stringify(opened));
    await page.click("#edit-filters");
  }
  await page.click("#tab-overview");
  const grey = await page.evaluate(function () {
    var date = document.querySelector("[data-content-range='30']");
    var note = document.getElementById("date-note");
    return { disabled: !!(date && date.disabled), note: note ? note.textContent : "", hidden: note ? note.hidden : true };
  });
  record(tag + " date chips are greyed off Posts", grey.disabled && !grey.hidden && (grey.note.indexOf("Posts") !== -1 || grey.note.indexOf("โพสต์") !== -1), JSON.stringify(grey));
  await page.click("#tab-posts");
  await page.evaluate(function () { document.querySelector("#gap-themes [data-gap]").click(); });
  await page.waitForFunction(function () {
    var list = document.getElementById("click-list");
    if (!list || !list.querySelector("h2")) return false;
    var pin = 0;
    [document.querySelector(".bar-pin"), document.querySelector(".site-bar")].forEach(function (el) {
      if (el && (getComputedStyle(el).position === "sticky" || getComputedStyle(el).position === "fixed")) pin = Math.max(pin, el.getBoundingClientRect().height);
    });
    var top = list.getBoundingClientRect().top;
    return Math.abs(top - (pin + 12)) <= 16;
  }, { timeout: 5000 });
  const jumped = await page.evaluate(function () {
    var list = document.getElementById("click-list");
    var head = list ? list.querySelector("h2") : null;
    var back = list ? list.querySelector("[data-drill-back]") : null;
    var pin = 0;
    [document.querySelector(".bar-pin"), document.querySelector(".site-bar")].forEach(function (el) {
      if (el && (getComputedStyle(el).position === "sticky" || getComputedStyle(el).position === "fixed")) pin = Math.max(pin, el.getBoundingClientRect().height);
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
    return { gone: !document.getElementById("click-list"), focus: document.activeElement && document.activeElement.hasAttribute("data-gap") };
  });
  record(tag + " back returns to the clicked cell", returned.gone && returned.focus, JSON.stringify(returned));
  const analysis = await page.evaluate(function () {
    var button = document.querySelector("#top-strip .cw-top-group[data-channel='facebook'] [data-analysis]");
    if (!button) return { ok: false };
    button.click();
    var detail = document.getElementById("cw-top-detail");
    var group = detail ? detail.closest("[data-channel]") : null;
    return { ok: !!(detail && group && group.getAttribute("data-channel") === "facebook"), channel: group ? group.getAttribute("data-channel") : "" };
  });
  record(tag + " analysis detail sits under the Facebook row", analysis.ok, JSON.stringify(analysis));
  await page.evaluate(function () {
    var chips = [].slice.call(document.querySelectorAll("#theme-picker [data-theme-id]")).filter(function (el) {
      return el.textContent.indexOf("Gap") === -1 && el.textContent.indexOf("ช่องว่าง") === -1;
    });
    chips[0].click();
  });
  await page.evaluate(function () {
    var chips = [].slice.call(document.querySelectorAll("#theme-picker [data-theme-id]")).filter(function (el) {
      return el.textContent.indexOf("Gap") === -1 && el.textContent.indexOf("ช่องว่าง") === -1 && el.getAttribute("aria-pressed") !== "true";
    });
    chips[0].click();
  });
  const themes = await page.evaluate(function () {
    return { blocks: document.querySelectorAll("#theme-picker .theme-block").length, full: !!document.querySelector("#full-theme-table:not([open])") };
  });
  record(tag + " two picked themes are separate blocks", themes.blocks === 2 && themes.full, JSON.stringify(themes));
  await page.evaluate(function () { document.getElementById("reset").click(); });
  const cleared = await page.evaluate(function () {
    var search = document.getElementById("theme-q");
    return {
      themes: document.querySelectorAll("#theme-picker .theme-block").length,
      search: search ? search.value : "missing",
      drill: !!document.getElementById("click-list") || !!document.getElementById("click-list-overview"),
      detail: !!document.getElementById("cw-top-detail"),
      range: document.querySelector("[data-content-range='30'][aria-pressed='true']") ? "30" : ""
    };
  });
  record(tag + " reset clears picks, search, and open lists", cleared.themes === 0 && cleared.search === "" && !cleared.drill && !cleared.detail && cleared.range === "30", JSON.stringify(cleared));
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
  await page.close();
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
      if (tab === "scores") await page.waitForSelector("#score-month");
      const file = outDir + "/r4-" + tab + "-" + job[1] + "-" + job[2] + ".png";
      await page.screenshot({ path: file, fullPage: true });
      console.log("SHOT " + file);
    }
    await page.close();
  }
}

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
} finally {
  await browser.close();
}
const failed = results.filter(function (row) { return !row.ok; });
console.log("TOTAL " + results.length + " FAIL " + failed.length);
if (failed.length) process.exit(1);
