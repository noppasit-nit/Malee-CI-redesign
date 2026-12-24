/* Malee's CI. Every figure is a button with data-evidence. No source, no number. */
(function () {


  const state = {
    lang: "en",
    brands: new Set(),
    channel: "all",
    plats: null,
    from: "",
    to: "",
    types: new Set(),
    presenter: true,
    praise: true,
    priceProduct: "all",
    priceCategory: "all",
    priceMin: "",
    priceMax: "",
    data: null,
    charts: [],
    tab: "overview",
    focus: null,
    lastPosts: [],
    scoreMode: "with",
    feedWindow: "current",
    feedBrand: "all",
    feedPlat: "all",
    feedPublic: false,
    mentionQuery: "",
    mentionSort: "newest",
    keyword: "",
    sentFocus: "",
    openCaps: {},
    trendChannel: "all",
    trendSpan: "recent",
    trendNumbers: false,
    monthSpan: "six",
    monthChannel: "all",
    alertAll: false,
    trendCharts: [],
    overviewCharts: [],
    themeQuery: "",
    themeOn: [],
    presenterTag: false,
    scoreMonth: "all",
    heatKey: "",
    dateStart: "",
    dateEnd: "",
    datePreset: "last30",
    rhythmOff: {},
    dateOpen: false,
    calMonth: "",
    pickPhase: "",
    feedSort: "new",
    analysisId: "",
    insights: {},
    openPost: "",
    drill: null,
    bxpSort: "",
    bxpGroup: "facebook",
    thumbs: {},
    filtersOpen: false,
    drillPosts: null,
    drillOverview: null,
    backNav: null,
    productIds: new Set(),
    productOpen: false,
    pastOpen: false
  };
  /* Signal rule, same constants as data/themes/aggregate.py signal_for_row(). */
  var GAP_RATIO_MAX = 0.5;
  var GAP_DIFF_MIN = 3;
  var GAP_RIVALS_POSTING_MIN = 3;
  var STRONG_RATIO_MIN = 2.0;
  var STRONG_DIFF_MIN = 3;
  var THEME_ROWS = ["trends_culture", "consumer_engagement", "branding_storytelling", "sales_promotion"];
  var FORMAT_ROWS = ["video", "single_photo", "multi_photo", "text"];
  var PAGE_COLORS = {
    malee: "#0072B2",
    cocomax: "#E69F00",
    if: "#7B4FA3",
    unif: "#56B4E9",
    tipco: "#CC79A7",
    tipco_hs: "#CC79A7",
    tipco_wh: "#009E73"
  };
  var PRAISE_TOPICS = [
    ["taste", "topic_taste"],
    ["availability", "topic_availability"],
    ["price", "topic_price"],
    ["packaging", "topic_packaging"],
    ["health", "topic_health"],
    ["promo/giveaway", "topic_promo"]
  ];

  const BRAND_COLORS = {
    malee: "#0072B2",
    cocomax: "#E69F00",
    if: "#7B4FA3",
    unif: "#56B4E9",
    tipco: "#CC79A7"
  };
  const ROLE_KEY = {
    "QA": "role_qa",
    "Customer Care": "role_care",
    "Marketing": "role_mkt",
    "Brand": "role_brand",
    "Sales": "role_sales"
  };

  const MEASUREMENT = /(?<![A-Za-z0-9])\d+(?![A-Za-z0-9-])/;

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }
  function postsWord(n) {
    if (state.lang === "en" && Number(n) === 1) return "post";
    return t("posts_word");
  }
  function itemsWord(n) {
    if (state.lang === "en" && Number(n) === 1) return "item";
    return t("items_word");
  }
  function listedPhrase(n) {
    if (state.lang === "en" && Number(n) === 1) return "1 post";
    return t("listed_n").replace("{n}", groupNum(String(n)));
  }
  function showAllPhrase(n) {
    if (state.lang === "en" && Number(n) === 1) return "Show all 1 post";
    return t("show_all_n").replace("{n}", String(n));
  }
  function pinOffset() {
    var head = document.querySelector(".pin-head");
    var h = head ? head.offsetHeight : 0;
    document.documentElement.style.setProperty("--pin-head", h + "px");
    document.documentElement.style.setProperty("--pin", (h + 12) + "px");
    return h;
  }
  function groupNum(value) {
    var text = String(value ?? "");
    var match = text.match(/^(-?)(\d+)(\.\d+)?$/);
    if (!match) return text;
    var whole = match[2].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return match[1] + whole + (match[3] || "");
  }
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function enc(value) {
    return encodeURIComponent(JSON.stringify(value));
  }
  function hasMeasurement(text) {
    return MEASUREMENT.test(String(text || ""));
  }
  function goodSource(source) {
    return source && String(source.url || "").startsWith("http") && source.collected_at && source.method;
  }
  function nodata() {
    return '<span class="nodata">' + esc(t("no_data")) + "</span>";
  }
  function fmtDate(iso) {
    if (!iso) return "";
    const parts = String(iso).slice(0, 10).split("-");
    if (parts.length !== 3 || parts.some(function (part) { return !/^\d+$/.test(part); })) return "";
    const month = MONTHS[state.lang][Number(parts[1]) - 1];
    if (!month) return "";
    const era = state.lang === "th" ? " ค.ศ." : " CE";
    return Number(parts[2]) + " " + month + " " + parts[0] + era;
  }
  function plainDate(iso) {
    var parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3 || parts.some(function (part) { return !/^\d+$/.test(part); })) return "";
    var month = MONTHS[state.lang][Number(parts[1]) - 1];
    if (!month) return "";
    var year = Number(parts[0]);
    if (state.lang === "th") year += 543;
    return Number(parts[2]) + " " + month + " " + year;
  }
  function fmtShort(iso) {
    var parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3 || parts.some(function (part) { return !/^\d+$/.test(part); })) return "";
    return parts[2].padStart(2, "0") + "/" + parts[1] + "/" + parts[0].slice(2);
  }
  function whenShort(iso) {
    var label = fmtShort(iso);
    if (!label) return nodata();
    return '<time class="when" datetime="' + esc(String(iso).slice(0, 10)) + '">' + esc(label) + "</time>";
  }
  function localizeUnits(display) {
    const text = String(display ?? "").trim();
    const match = text.match(/^(-?\d+(?:\.\d+)?)\s*(หมื่น|แสน)$/);
    if (!match || state.lang === "th") return text;
    const unit = match[2] === "แสน" ? 100000 : 10000;
    const negative = match[1].charAt(0) === "-";
    const digits = match[1].replace("-", "").split(".");
    const whole = digits[0];
    const frac = digits[1] || "";
    const zeros = String(unit).length - 1 - frac.length;
    if (zeros < 0) return text;
    const raw = whole + frac + "0".repeat(zeros);
    const grouped = raw.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (negative ? "-" : "") + grouped;
  }
  function when(iso) {
    const label = fmtDate(iso);
    if (!label) return nodata();
    return '<time class="when" datetime="' + esc(String(iso).slice(0, 10)) + '">' + esc(label) + "</time>";
  }
  function metric(entry, extraClass) {
    if (!entry || !Array.isArray(entry.sources) || !entry.sources.length || !entry.sources.every(goodSource)) {
      return nodata();
    }
    if (String(entry.display ?? "").trim() === "") return nodata();
    return '<button type="button" class="ev metric ' + (extraClass || "") + '" data-evidence="' + enc(entry.sources) + '">' + esc(groupNum(localizeUnits(entry.display))) + "</button>";
  }
  function sourcesLink(sources) {
    var good = (sources || []).filter(goodSource);
    if (!good.length) return "";
    return '<button type="button" class="src-link ev" data-evidence="' + enc(good) + '">' + esc(t("sources_n").replace("{n}", String(good.length))) + "</button>";
  }
  function nMetric(rows) {
    const counted = countMetric(rows, function (item) { return labelSources(item)[0]; });
    return '<span class="pair"><span class="k">n</span> ' + metric(counted, "sentiment-n") + "</span>";
  }
  function sourcedText(text, sources) {
    if (!text) return "";
    if (!hasMeasurement(text)) return esc(text);
    if (!sources || !sources.length || !sources.every(goodSource)) return nodata();
    return '<span class="ev" data-evidence="' + enc(sources) + '">' + esc(text) + "</span>";
  }
  function countMetric(rows, sourceFor) {
    if (!rows.length) return null;
    const sources = rows.map(sourceFor);
    if (!sources.every(goodSource)) return null;
    return { display: String(rows.length), sources: sources };
  }
  function sumMetric(rows, pick) {
    const sources = [];
    let total = 0;
    rows.forEach(function (row) {
      const entry = pick(row);
      if (!entry || !entry.summable || !entry.sources || !entry.sources.every(goodSource)) return;
      total += Number(entry.display);
      entry.sources.forEach(function (source) { sources.push(source); });
    });
    if (!sources.length) return null;
    return { display: String(total), sources: sources };
  }
  function itemSources(item) {
    if (!goodSource(item)) return [];
    return [{ url: item.url, collected_at: item.collected_at, method: item.method, label: String(item.title || "").slice(0, 80) }];
  }
  function quote(text, sources) {
    if (!text) return "";
    if (!sources || !sources.length || !sources.every(goodSource)) {
      if (hasMeasurement(text)) return "";
      return '<p class="plain">' + esc(text) + "</p>";
    }
    return '<a class="ev quote" data-evidence="' + enc(sources) + '" href="' + esc(sources[0].url) + '" target="_blank" rel="noopener">' + esc(text) + "</a>";
  }
  function brandName(id) {
    const brand = (state.data.brands || []).find(function (row) { return row.id === id; });
    return brand ? brand.name : id;
  }
  function i18nHas(key) {
    return !!(I18N[state.lang] && Object.prototype.hasOwnProperty.call(I18N[state.lang], key))
      || !!(I18N.en && Object.prototype.hasOwnProperty.call(I18N.en, key));
  }
  function pageCols() {
    var data = state.data || {};
    var seen = {};
    var out = [];
    function add(id) {
      var key = String(id || "").trim();
      if (!key || seen[key]) return;
      seen[key] = true;
      out.push(key);
    }
    var labels = (data.theme_aggregates && data.theme_aggregates.page_columns) || {};
    Object.keys(labels).forEach(add);
    (data.items || []).forEach(function (item) { add(item && item.page_column); });
    (data.accounts || []).forEach(function (row) { add(row && (row.page_column || row.brand_column)); });
    (data.social_accounts || []).forEach(function (row) { add(row && (row.page_column || row.brand_column)); });
    if (out.indexOf("malee") > 0) out = ["malee"].concat(out.filter(function (id) { return id !== "malee"; }));
    else if (out.indexOf("malee") === -1 && (data.brands || []).some(function (brand) { return brand.id === "malee"; })) out.unshift("malee");
    return out;
  }
  function signalRivals() {
    return pageCols().filter(function (col) { return col !== "malee" && colBrand(col) !== "malee"; });
  }
  function colBrand(col) {
    var found = "";
    (state.data.items || []).some(function (item) {
      if (item && item.page_column === col && item.brand) { found = item.brand; return true; }
      return false;
    });
    if (found) return found;
    (state.data.social_accounts || []).some(function (row) {
      if (row && (row.page_column === col || row.brand_column === col) && row.brand) { found = row.brand; return true; }
      return false;
    });
    if (found) return found;
    (state.data.accounts || []).some(function (row) {
      if (row && (row.page_column === col || row.brand_column === col) && row.brand) { found = row.brand; return true; }
      return false;
    });
    if ((state.data.brands || []).some(function (brand) { return brand.id === col; })) return col;
    return col;
  }
  function brandRecord(id) {
    return (state.data.brands || []).filter(function (row) { return row.id === id; })[0] || null;
  }
  function pageBrand(col) {
    return brandRecord(colBrand(col));
  }
  function pageColor(col) {
    if (PAGE_COLORS[col]) return PAGE_COLORS[col];
    var brandId = colBrand(col);
    if (col === brandId && PAGE_COLORS[brandId]) return PAGE_COLORS[brandId];
    if (col === brandId && BRAND_COLORS[brandId]) return BRAND_COLORS[brandId];
    var hash = 0;
    String(col || "").split("").forEach(function (ch) {
      hash = ((hash << 5) - hash) + ch.charCodeAt(0);
      hash |= 0;
    });
    var hue = Math.abs(hash) % 360;
    return "hsl(" + hue + ", 42%, 38%)";
  }
  function colLabel(col) {
    var key = "col_" + col;
    if (i18nHas(key)) return t(key);
    var labels = (state.data && state.data.theme_aggregates && state.data.theme_aggregates.page_columns) || {};
    if (labels[col]) return labels[col];
    var brand = pageBrand(col);
    if (brand && brand.name) return brand.name;
    return String(col || "").replace(/_/g, " ");
  }
  function pageLogo(col) {
    var brand = pageBrand(col);
    if (!brand) return "";
    var fake = { id: brand.id, name: colLabel(col), color: pageColor(col) };
    return brandLogo(fake);
  }
  function pageUs(col) {
    var brand = pageBrand(col);
    return !!(brand && brand.us);
  }
  function colsForBrand(brandId) {
    return pageCols().filter(function (col) { return colBrand(col) === brandId; });
  }
  function brandOn(brandId) {
    if (state.brands.has(brandId)) return true;
    var cols = colsForBrand(brandId);
    if (!cols.length) return false;
    return cols.some(function (col) { return state.brands.has(col); });
  }
  function pageOn(col) {
    return !!(col && state.brands.has(col));
  }
  function adPageCol(row) {
    if (!row) return "";
    if (row.page_column) return row.page_column;
    var page = String(row.page || "").trim();
    var low = page.toLowerCase();
    var hit = "";
    (state.data.social_accounts || []).forEach(function (acct) {
      if (!acct || (row.brand && acct.brand !== row.brand)) return;
      var names = [acct.handle, acct.name, acct.page].filter(Boolean).map(function (name) { return String(name).toLowerCase(); });
      if (low && names.indexOf(low) !== -1) hit = acct.page_column || acct.brand_column || hit;
    });
    if (hit) return hit;
    (state.data.items || []).some(function (item) {
      if (!item || !item.page_column) return false;
      if (row.brand && item.brand !== row.brand) return false;
      if (page && String(item.page || "").toLowerCase() === low) { hit = item.page_column; return true; }
      return false;
    });
    if (hit) return hit;
    var cols = colsForBrand(row.brand);
    if (cols.length === 1) return cols[0];
    var labels = (state.data.theme_aggregates && state.data.theme_aggregates.page_columns) || {};
    cols.forEach(function (col) {
      var label = String(labels[col] || col).toLowerCase();
      if (!low) return;
      if (label.indexOf(low) !== -1 || low.indexOf(label) !== -1) hit = col;
      else if (/herb/.test(low) && /herb/.test(label + " " + col)) hit = col;
      else if (/health|society|juice/.test(low) && /health|society|juice/.test(label + " " + col)) hit = col;
    });
    return hit || cols[0] || row.brand || "";
  }
  function itemPageCol(item) {
    if (!item) return "";
    if (item.page_column) return item.page_column;
    if (item.brand_column) return item.brand_column;
    if (item.kind === "ad") return adPageCol(item);
    return "";
  }
  function itemPageOn(item) {
    var col = itemPageCol(item);
    if (col) return pageOn(col);
    if (item && item.brand) return brandOn(item.brand);
    return true;
  }
  function selectedPages() {
    return pageCols().filter(pageOn).map(function (col) {
      return { id: col, name: colLabel(col), color: pageColor(col), us: pageUs(col), brand: colBrand(col) };
    });
  }
  function allPagesOn() {
    var cols = pageCols();
    return cols.length > 0 && cols.every(pageOn);
  }
  function colAccounts(col) {
    var out = [];
    function add(channel) {
      if ((channel === "facebook" || channel === "tiktok") && out.indexOf(channel) === -1) out.push(channel);
    }
    (state.data.social_accounts || []).forEach(function (row) {
      var id = row.page_column || row.brand_column || row.brand;
      if (id === col) add(row.channel);
    });
    (state.data.items || []).forEach(function (item) {
      if (item && item.page_column === col) add(item.platform || item.channel);
    });
    return out;
  }
  function channelName(id) {
    const channel = (state.data.channels || []).find(function (row) { return row.id === id; });
    if (!channel) return String(id || "").replace(/_/g, " ");
    return state.lang === "th" ? channel.label_th : channel.label_en;
  }
  function typeName(id) {
    const row = (state.data.types || []).find(function (entry) { return entry.id === id; });
    if (!row) return id;
    return state.lang === "th" ? row.th : row.en;
  }
  function statusLabel(status) {
    const map = {
      complete: "status_complete",
      partial: "status_partial",
      no_data: "no_data",
      on_hold: "status_hold",
      parked: "status_parked",
      active: "status_active"
    };
    return t(map[status] || "no_data");
  }
  function selectedBrands() {
    return state.data.brands.filter(function (brand) { return brandOn(brand.id); });
  }
  function platformOn(id) {
    if (state.channel === "all") return true;
    if (state.channel === "multi") return !!(state.plats && state.plats.has(id));
    return state.channel === id;
  }
  function setPlatforms(ids) {
    var all = ["facebook", "tiktok", "x"];
    var picked = (ids || []).filter(function (id) { return all.indexOf(id) !== -1; });
    if (!picked.length || all.every(function (id) { return picked.indexOf(id) !== -1; })) {
      state.channel = "all";
      state.plats = null;
      return;
    }
    if (picked.length === 1) {
      state.channel = picked[0];
      state.plats = null;
      return;
    }
    state.channel = "multi";
    state.plats = new Set(picked);
  }
  function inDates(date) {
    if (!date) return !(state.from || state.to);
    if (state.from && date < state.from) return false;
    if (state.to && date > state.to) return false;
    return true;
  }
  function itemVisible(item) {
    if (!itemPageOn(item)) return false;
    if (!platformOn(item.channel)) return false;
    if (!inDates(item.date)) return false;
    if (!state.types.has(item.type)) return false;
    if (!state.presenter && (item.type === "fan" || item.presenter)) return false;
    if (!state.praise && (item.presenter_only || (item.label && item.label.presenter_only))) return false;
    return true;
  }
  function snapVisible(row) {
    if (row.brand && !brandOn(row.brand) && !itemPageOn(row)) return false;
    if (row.channel && !platformOn(row.channel)) return false;
    return true;
  }

  function paintStatic() {
    document.documentElement.lang = state.lang === "th" ? "th" : "en";
    document.body.dataset.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-en]").forEach(function (el) {
      el.textContent = el.getAttribute(state.lang === "th" ? "data-th" : "data-en");
    });
    document.getElementById("lang-en").setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    document.getElementById("lang-th").setAttribute("aria-pressed", state.lang === "th" ? "true" : "false");
  }

  function buildFilters() {
    if (!document.getElementById("filters")) return;
    const data = state.data;
    const brands = pageCols().map(function (col) {
      const checked = state.brands.has(col) ? " checked" : "";
      return '<label class="chk"><input type="checkbox" name="brand" value="' + esc(col) + '"' + checked + "> <span>" + esc(colLabel(col)) + "</span></label>";
    }).join("");
    const channelOptions = ['<option value="all">' + esc(t("all")) + "</option>"].concat(data.channels.map(function (channel) {
      const selected = state.channel === channel.id ? " selected" : "";
      const label = state.lang === "th" ? channel.label_th : channel.label_en;
      return '<option value="' + esc(channel.id) + '"' + selected + ">" + esc(label) + "</option>";
    })).join("");
    const types = data.types.map(function (entry) {
      const checked = state.types.has(entry.id) ? " checked" : "";
      const label = state.lang === "th" ? entry.th : entry.en;
      return '<label class="chk"><input type="checkbox" name="type" value="' + esc(entry.id) + '"' + checked + "> <span>" + esc(label) + "</span></label>";
    }).join("");
    document.getElementById("filters").innerHTML =
      '<div class="fblock"><span class="k">' + esc(t("brands")) + '</span><div class="checks">' + brands + "</div></div>" +
      '<label class="fblock"><span class="k">' + esc(t("channel")) + '</span><select id="channel">' + channelOptions + "</select></label>" +
      '<label class="fblock"><span class="k">' + esc(t("from")) + '</span><input id="from" type="date" value="' + esc(state.from) + '"></label>' +
      '<label class="fblock"><span class="k">' + esc(t("to")) + '</span><input id="to" type="date" value="' + esc(state.to) + '"></label>' +
      '<div class="fblock"><span class="k">' + esc(t("type")) + '</span><div class="checks">' + types + "</div></div>" +
      '<button type="button" class="ghost" id="all-dates">' + esc(t("all_dates")) + "</button>" +
      '<button type="button" class="ghost" id="reset">' + esc(t("reset")) + "</button>";
  }

  function readFilters() {
    state.brands = new Set([].map.call(document.querySelectorAll('input[name="brand"]'), function (input) {
      return input.checked ? input.value : "";
    }).filter(Boolean));
    state.types = new Set([].map.call(document.querySelectorAll('input[name="type"]'), function (input) {
      return input.checked ? input.value : "";
    }).filter(Boolean));
    state.channel = document.getElementById("channel").value;
    state.from = document.getElementById("from").value;
    state.to = document.getElementById("to").value;
    state.presenter = true;
    state.praise = true;
  }

  function applyDefaults() {
    const defaults = state.data.meta.defaults || {};
    state.from = defaults.date_from || "";
    state.to = defaults.date_to || "";
    state.presenter = true;
    state.praise = true;
    state.brands = new Set(pageCols());
    state.types = new Set(state.data.types.map(function (entry) { return entry.id; }));
    if (defaults.include_fan === false) state.types.delete("fan");
    state.channel = "all";
    state.productIds = new Set();
    state.productOpen = false;
    state.pastOpen = false;
    state.priceProduct = "all";
    state.priceCategory = "all";
    state.priceMin = "";
    state.priceMax = "";
  }


  function badge(item) {
    if (!state.data.meta.pilot_mode || !item.label) return "";
    const status = item.label.checky_status || "pending";
    const key = status === "agree" ? "checked" : status === "disagree" ? "needs_review" : status === "cant_open" ? "cant_open" : "pending";
    const bits = [];
    if (item.label.checky_batch) bits.push("Batch " + item.label.checky_batch);
    if (item.label.checky_verdict) bits.push("Checky " + item.label.checky_verdict);
    if (item.label.ci_resolution) bits.push(item.label.ci_resolution);
    if (item.label.checky_note) bits.push(item.label.checky_note);
    const collected = item.label.checky_checked_at || item.label.labeled_at;
    const source = {
      url: item.url,
      collected_at: collected,
      method: "labels.checky_status, joined to checky_results_all.csv on item_url + brand",
      label: bits.join(" · ")
    };
    if (!goodSource(source)) {
      return '<span class="pilot badge badge-' + esc(status) + '" data-pilot="1">' + esc(t(key)) + "</span>";
    }
    return '<button type="button" class="pilot ev badge badge-' + esc(status) + '" data-pilot="1" data-evidence="' + enc([source]) + '">' + esc(t(key)) + "</button>";
  }
  function praiseBadge(item) {
    const flagged = item.presenter_only || (item.label && item.label.presenter_only);
    if (!flagged) return "";
    return '<span class="pill presenter-tag">' + esc(t("presenter_tag")) + "</span>";
  }

  function feedbackButton(item) {
    if (!state.data.meta.pilot_mode || !state.data.meta.feedback_url || !item.url) return "";
    return '<button type="button" class="ghost pilot feedback" data-pilot="1" data-item-url="' + esc(item.url) + '" data-brand="' + esc(item.brand) + '" data-channel="' + esc(item.channel) + '">' + esc(t("is_this_right")) + "</button>";
  }

  function moverItems(rows) {
    return (rows || []).map(function (item) {
      var quote = (item.label && item.label.evidence_quote) || item.title || "";
      var src = labelSources(item) || [];
      return {
        date: item.date || "",
        channel: item.channel || "",
        brand: item.brand || "",
        quote: String(quote).slice(0, 500),
        sentiment: (item.label && item.label.sentiment) || "",
        url: item.url || "",
        sources: src.map(function (source) {
          return { url: source.url || "", collected_at: source.collected_at || "", method: source.method || "", label: source.label || "" };
        })
      };
    });
  }
  function labelSources(item) {
    if (!item.label || !item.url || !item.label.labeled_at || !item.label.method) return itemSources(item);
    return [{ url: item.url, collected_at: item.label.labeled_at, method: item.label.method, label: item.label.sentiment || "" }];
  }

  function postCard(item) {
    const bits = [];
    const fields = item.channel === "x"
      ? [["likes", "likes"], ["reposts", "reposts"], ["replies", "replies"], ["quotes", "quotes"], ["impressions", "impressions"]]
      : item.channel === "tiktok"
      ? [["views", "views"], ["likes", "likes"], ["comments", "comments"], ["shares", "shares"]]
      : [["reactions", "reactions"], ["comments", "comments"], ["shares", "shares"]];
    if (item.kind === "post" && item.channel !== "pantip" && item.channel !== "news") {
      fields.forEach(function (pair) {
        const entry = item.metrics ? item.metrics[pair[0]] : null;
        bits.push('<span class="pair"><span class="k">' + esc(t(pair[1])) + "</span> " + (entry ? metric(entry) : nodata()) + "</span>");
      });
    }
    return '<article class="post">' +
      '<div class="post-top"><strong>' + esc(brandName(item.brand)) + "</strong><span>" + esc(channelName(item.channel)) + "</span><span>" + esc(typeName(item.type)) + "</span>" + when(item.datetime || item.date) + praiseBadge(item) + badge(item) + "</div>" +
      quote(item.title, itemSources(item)) +
      (bits.length ? '<div class="mrow">' + bits.join("") + "</div>" : "") +
      feedbackButton(item) +
      "</article>";
  }

  const SCORE_WEIGHT = { new: 1, recent: 0.75, year: 0.4, old: 0.1, unk: 0.1 };
  const LOW_N = 10;

  function dayKey(value) {
    const day = String(value || "").slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : "";
  }
  // Age is measured from the latest collection day on the loaded evidence.
  // generated_at is when a file was written, not when the posts were collected.
  function latestCollectedDay() {
    let latest = "";
    function consider(value) {
      const day = dayKey(value);
      if (day > latest) latest = day;
    }
    const data = state.data || {};
    consider((data.meta || {}).collected_date);
    (data.items || []).forEach(function (item) {
      consider(item.collected_at);
      consider((item.label || {}).labeled_at);
    });
    (data.social_accounts || []).forEach(function (row) {
      consider(row.collected_at);
      consider(row.counts_collected);
      consider(row.followers_collected);
    });
    (data.accounts || []).forEach(function (row) { consider(row.collected_at); });
    (data.coverage || []).forEach(function (row) { consider(row.collected_at); });
    (data.coverage_previous || []).forEach(function (row) { consider(row.collected_at); });
    (data.hold_snapshots || []).forEach(function (row) { consider(row.collected_at); });
    (data.ad_counts || []).forEach(function (row) { consider(row.collected_at); });
    const history = data.history || {};
    consider(history.collected_at);
    (history.snapshots || []).forEach(function (row) { consider(row.collected_at); });
    (((data.alerts || {}).alerts) || []).forEach(function (row) { consider(row.collected); });
    return latest;
  }
  let scoreAsOfCache = { data: null, ms: null };
  function scoreAsOfUtc() {
    const data = state.data;
    if (!data) return null;
    if (scoreAsOfCache.data === data && scoreAsOfCache.ms != null) return scoreAsOfCache.ms;
    const day = latestCollectedDay();
    if (!day) return null;
    const parts = day.split("-");
    const ms = Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    scoreAsOfCache = { data: data, ms: Number.isFinite(ms) ? ms : null };
    return scoreAsOfCache.ms;
  }
  function ageDays(iso) {
    if (!iso || String(iso).length < 10) return null;
    const parts = String(iso).slice(0, 10).split("-");
    if (parts.length !== 3) return null;
    const asOf = scoreAsOfUtc();
    if (asOf == null) return null;
    const day = Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (!Number.isFinite(day)) return null;
    return Math.round((asOf - day) / 86400000);
  }
  function scoreBucket(age) {
    if (age == null || age < 0) return "unk";
    if (age <= 7) return "new";
    if (age <= 30) return "recent";
    if (age <= 365) return "year";
    return "old";
  }
  function sentimentValue(item) {
    const label = item.label || {};
    const sentiment = label.sentiment;
    const severe = sentiment === "negative" && (label.topics || []).indexOf("quality complaint") !== -1;
    if (sentiment === "positive") return { v: 1, m: 1 };
    if (sentiment === "negative") return severe ? { v: -2, m: 2 } : { v: -1, m: 1 };
    if (sentiment === "neutral" || sentiment === "mixed") return { v: 0, m: 1 };
    return null;
  }
  function healthOf(rows) {
    let num = 0;
    let den = 0;
    const used = [];
    rows.forEach(function (row) {
      const value = sentimentValue(row);
      if (!value) return;
      const weight = SCORE_WEIGHT[scoreBucket(ageDays(row.date))];
      num += weight * value.v;
      den += weight * value.m;
      used.push(row);
    });
    const score = den ? Math.round(50 + 50 * num / den) : null;
    return { n: used.length, score: score, num: num, den: den, rows: used };
  }
  function productPool() {
    return state.data.items.filter(function (item) {
      if (!item.label) return false;
      if (!itemPageOn(item)) return false;
      if (!platformOn(item.channel)) return false;
      if (!inDates(item.date)) return false;
      if (item.type === "fan" || item.presenter || item.presenter_only || (item.label && item.label.presenter_only)) return false;
      if (!state.types.has(item.type)) return false;
      return true;
    });
  }
  function labeledPool(dropFans) {
    return state.data.items.filter(function (item) {
      if (!item.label) return false;
      if (!itemPageOn(item)) return false;
      if (!platformOn(item.channel)) return false;
      if (!inDates(item.date)) return false;
      if (!state.types.has(item.type)) return false;
      if (!state.praise && (item.presenter_only || (item.label && item.label.presenter_only))) return false;
      if ((dropFans || !state.presenter) && (item.type === "fan" || item.presenter)) return false;
      return true;
    });
  }
  function scoreSources(rows) {
    return rows.map(function (item) { return labelSources(item)[0]; }).filter(goodSource);
  }
  function scoreButton(health, brand, kind) {
    if (health.score == null || !health.n) return nodata();
    const sources = scoreSources(health.rows);
    if (sources.length !== health.n) return nodata();
    const indicative = health.n < LOW_N ? " indicative" : "";
    return '<button type="button" class="ev metric score-num' + indicative + '" data-brand="' + esc(brand) + '" data-score="' + kind + '" data-evidence="' + enc(sources) + '">' + esc(String(health.score)) + "</button>";
  }
  function nButton(health, brand, kind) {
    if (!health.n) return nodata();
    const sources = scoreSources(health.rows);
    if (sources.length !== health.n) return nodata();
    return '<button type="button" class="ev metric sentiment-n" data-brand="' + esc(brand) + '" data-n="' + kind + '" data-evidence="' + enc(sources) + '">' + esc(String(health.n)) + "</button>";
  }
  function bandOf(score) {
    if (score == null) return ["na", t("no_data")];
    if (score >= 60) return ["ok", t("healthy")];
    if (score >= 40) return ["watch", t("watch")];
    return ["risk", t("risk")];
  }
  function scoreArc(score, color) {
    var value = score == null ? 0 : Math.max(0, Math.min(100, Number(score)));
    var arc = score == null ? "" : '<path d="M14 62 A46 46 0 0 1 106 62" fill="none" stroke="' + esc(color || "#1A1814") + '" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="' + value + ' 100"/>';
    return '<svg viewBox="0 0 120 74" aria-hidden="true">' +
      '<path d="M14 62 A46 46 0 0 1 106 62" fill="none" stroke="#E4E0D6" stroke-width="10" stroke-linecap="round"/>' +
      arc + "</svg>";
  }
  function bandIcon(kind) {
    if (kind === "ok") {
      return '<svg class="band-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
        '<circle cx="9" cy="10" r="1.15" fill="currentColor"/><circle cx="15" cy="10" r="1.15" fill="currentColor"/>' +
        '<path d="M7.6 13.4c1.3 2.5 2.8 3.6 4.4 3.6s3.1-1.1 4.4-3.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    }
    if (kind === "risk") {
      return '<svg class="band-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
        '<circle cx="9" cy="10" r="1.15" fill="currentColor"/><circle cx="15" cy="10" r="1.15" fill="currentColor"/>' +
        '<path d="M7.6 17.2c1.3-2.5 2.8-3.6 4.4-3.6s3.1 1.1 4.4 3.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    }
    if (kind === "watch") {
      return '<svg class="band-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.2" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
        '<path d="M14.6 14.6L20.2 20.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    }
    return "";
  }
  function topicPoints(rows, den) {
    const table = {};
    rows.forEach(function (row) {
      const value = sentimentValue(row);
      if (!value || !value.v || !den) return;
      const weight = SCORE_WEIGHT[scoreBucket(ageDays(row.date))];
      const tags = (row.label.topics && row.label.topics.length) ? row.label.topics : ["other"];
      const share = 50 * weight * value.v / den / tags.length;
      tags.forEach(function (tag) {
        const side = share > 0 ? "up" : "dn";
        const key = side + "|" + tag;
        const entry = table[key] || { tag: tag, side: side, pts: 0, rows: [] };
        entry.pts += share;
        entry.rows.push(row);
        table[key] = entry;
      });
    });
    return Object.keys(table).map(function (key) { return table[key]; });
  }
  function driverLine(rows) {
    const health = healthOf(rows);
    if (!health.n) return t("no_data");
    const points = topicPoints(rows, health.den);
    const up = points.filter(function (row) { return row.side === "up"; }).sort(function (a, b) { return b.pts - a.pts; })[0];
    const down = points.filter(function (row) { return row.side === "dn"; }).sort(function (a, b) { return a.pts - b.pts; })[0];
    const name = function (topic) {
      const configured = (state.data.topics || []).find(function (row) { return row.id === topic; });
      return configured ? (state.lang === "th" ? configured.th : configured.en) : topic;
    };
    if (up && down) return t("lifted") + " " + name(up.tag) + ". " + t("pulled") + " " + name(down.tag) + ".";
    if (up) return t("lifted") + " " + name(up.tag) + ".";
    if (down) return t("pulled") + " " + name(down.tag) + ".";
    return t("no_data");
  }
  function checkyHref() {
    return (state.data.meta && state.data.meta.checky_url) || "https://github.com/noppasit-nit/Malee-s-CI/blob/main/data/checky_results_all.csv";
  }
  function batchBreakdown(rows) {
    const batches = {};
    rows.forEach(function (item) {
      const batch = (item.label && item.label.checky_batch) || "?";
      if (!batches[batch]) batches[batch] = { agree: 0, disagree: 0, n: 0 };
      batches[batch].n += 1;
      if (item.label.checky_status === "agree") batches[batch].agree += 1;
      if (item.label.checky_status === "disagree") batches[batch].disagree += 1;
    });
    return Object.keys(batches).sort().map(function (batch) {
      const bag = batches[batch];
      return "Batch " + batch + ": " + bag.agree + " agree, " + bag.disagree + " disagree (" + bag.n + ")";
    }).join(". ");
  }
  function agreementBar() {
    if (!state.data.meta.pilot_mode) return "";
    const rows = state.data.items.filter(function (item) { return item.label && (item.label.checky_status === "agree" || item.label.checky_status === "disagree"); });
    const agree = rows.filter(function (item) { return item.label.checky_status === "agree"; });
    if (!rows.length) return '<p class="pilot" data-pilot="1">' + nodata() + "</p>";
    const fileName = (state.data.meta && state.data.meta.checky_file) || "checky_results_all.csv";
    const sources = rows.map(function (item) {
      const batch = item.label.checky_batch ? "batch " + item.label.checky_batch : "batch not on the check file";
      return {
        url: item.url,
        collected_at: item.label.labeled_at,
        method: item.label.method + "; labels.checky_status. Independent rows are in " + fileName + ".",
        label: item.label.checky_status + " · " + batch
      };
    });
    sources.unshift({
      url: checkyHref(),
      collected_at: (state.data.meta && state.data.meta.checky_checked_at) || "2026-11-30T16:43:27+07:00",
      method: "Checky independent review in " + fileName + ". The figure is labels.checky_status. Hover shows the per-batch breakdown.",
      label: batchBreakdown(rows)
    });
    const pct = (Math.round(1000 * agree.length / rows.length) / 10).toFixed(1);
    const shown = agree.length + "/" + rows.length + " (" + pct + "%)";
    const ruleRows = rows.filter(function (item) {
      return item.label.checky_status === "disagree" && String(item.label.checky_note || "").indexOf("presenter praise positive") !== -1;
    });
    const ruleSources = ruleRows.map(function (item) {
      return { url: item.url, collected_at: item.label.labeled_at, method: item.label.method, label: item.label.checky_note };
    });
    const ruleBit = ruleRows.length
      ? metric({ display: String(ruleRows.length), sources: ruleSources }) + " " + esc(t("rule_note"))
      : "";
    return '<p class="pilot agree-line" data-pilot="1"><span class="k">' + esc(t("agree")) + "</span> " +
      metric({ display: shown, sources: sources }) +
      ' <span class="unverified">' + esc(t("unverified")) + "</span> " +
      ' <a href="' + esc(checkyHref()) + '">' + esc(t("checky_file")) + "</a> " +
      ruleBit + "</p>";
  }
  function applyTab() {
    ["overview", "scores", "posts", "notes"].forEach(function (id) {
      const panel = document.getElementById("panel-" + id);
      if (panel) panel.hidden = state.tab !== id;
    });
    document.querySelectorAll("#tabs [data-tab]").forEach(function (button) {
      const on = button.dataset.tab === state.tab;
      button.setAttribute("aria-selected", on ? "true" : "false");
      button.tabIndex = on ? 0 : -1;
    });
    var scoreSwitch = document.getElementById("score-switch");
    if (scoreSwitch) scoreSwitch.hidden = state.tab !== "overview" && state.tab !== "scores";
    renderSiteBar();
    if (state.tab === "posts") {
      drawRhythm();
      fitCaptions();
    }
    if (state.tab === "scores") {
      drawSentimentCharts();
      drawTrendCharts();
    }
  }
  function land(target) {
    var node = target || null;
    if (!node) {
      var panel = document.getElementById("panel-" + state.tab);
      node = panel ? (panel.querySelector("h2.panel-title") || panel.querySelector("h2") || panel) : null;
    }
    if (!node) return;
    if (node.tagName === "DETAILS") node.open = true;
    var head = node.matches && node.matches("h1, h2, h3") ? node : (node.querySelector ? node.querySelector("h2, h3") : null);
    var focusNode = head || node;
    focusNode.setAttribute("tabindex", "-1");
    var offset = pinOffset() + 12;
    var top = focusNode.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    focusNode.focus({ preventScroll: true });
  }
  function windowRows(mode, windowName) {
    return state.data.items.filter(function (item) {
      if (!item.label) return false;
      const win = (item.label && item.label.window) || item.window || "";
      if (win !== windowName) return false;
      if (!itemPageOn(item)) return false;
      if (!platformOn(item.channel)) return false;
      if (!state.types.has(item.type)) return false;
      if (mode === "without") {
        if (item.type === "fan" || item.presenter) return false;
        if (item.presenter_only || item.label.presenter_only) return false;
        return true;
      }
      if (!state.praise && (item.presenter_only || item.label.presenter_only)) return false;
      if (!state.presenter && (item.type === "fan" || item.presenter)) return false;
      return true;
    });
  }
  function activeMode() {
    return state.scoreMode === "without" ? "without" : "with";
  }
  function oneDecimal(value) {
    const rounded = Math.round(value * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  }
  function deltaParts(cur, prev) {
    if (!cur || !prev || cur.score == null || prev.score == null) return null;
    const diff = cur.score - prev.score;
    const shown = diff === 0 ? "0" : (diff > 0 ? "+" : "−") + String(Math.abs(diff));
    const sources = scoreSources(cur.rows.concat(prev.rows));
    if (sources.length !== cur.n + prev.n) return null;
    const low = (cur.n > 0 && cur.n < LOW_N) || (prev.n > 0 && prev.n < LOW_N);
    return { diff: diff, shown: shown, sources: sources, low: low };
  }
  function deltaHtml(cur, prev) {
    const part = deltaParts(cur, prev);
    if (!part) return nodata();
    return metric({ display: part.shown, sources: part.sources }) + (part.low ? ' <span class="low">' + esc(t("indicative")) + "</span>" : "");
  }
  function deltaChip(part) {
    const cls = "delta " + (part.diff < 0 ? "down" : part.diff > 0 ? "up" : "") + (part.low ? " low" : "");
    const arrow = part.diff < 0 ? "▼ " : part.diff > 0 ? "▲ " : "";
    const word = part.diff < 0 ? t("word_down") : part.diff > 0 ? t("word_up") : t("word_flat");
    const star = part.low ? ' <span class="star" title="' + esc(t("indicative")) + '">*</span>' : "";
    const flag = part.low ? ' <span class="unverified">' + esc(t("unverified")) + "</span>" : "";
    return '<span class="' + cls + '">' + arrow + metric({ display: part.shown, sources: part.sources }) + " " + esc(word) + star + flag + "</span>";
  }
  function roleName(name) {
    const key = ROLE_KEY[name];
    return key ? t(key) : name;
  }
  function lineFor(line) {
    if (state.lang !== "th") return line;
    return LINE_TH[line] || line;
  }
  function joinNames(models) {
    const names = models.map(function (row) { return row.brand.name; });
    if (names.length <= 1) return names[0] || "";
    if (state.lang === "th") return names.join(" และ ");
    if (names.length === 2) return names[0] + " and " + names[1];
    return names.slice(0, -1).join(", ") + ", and " + names[names.length - 1];
  }
  function mergedPart(models) {
    const sources = [];
    models.forEach(function (row) { row.part.sources.forEach(function (source) { sources.push(source); }); });
    return { diff: models[0].part.diff, shown: models[0].part.shown, sources: sources, low: models[0].part.low };
  }
  function moveSentence(models, mostKey, alsoKey) {
    const groups = [];
    models.forEach(function (row) {
      const key = row.part.diff + (row.part.low ? "*" : "");
      const last = groups[groups.length - 1];
      if (last && last.key === key) last.items.push(row);
      else groups.push({ key: key, items: [row] });
    });
    return groups.map(function (group, index) {
      const part = mergedPart(group.items);
      const note = part.low ? ", " + t("indicative_only") : "";
      const verb = index === 0 ? t(mostKey) : t(alsoKey);
      var arrow = part.diff < 0 ? "▼ " : part.diff > 0 ? "▲ " : "";
      var word = part.diff < 0 ? t("word_down") : part.diff > 0 ? t("word_up") : t("word_flat");
      var bit = arrow + metric({ display: part.shown, sources: part.sources }) + " " + esc(word);
      return esc(joinNames(group.items)) + " " + esc(verb) + " (" + bit + esc(note) + ")";
    }).join("; ") + ".";
  }
  function briefingHtml(models) {
    const fell = models.filter(function (row) { return row.part && row.part.diff < 0; })
      .sort(function (a, b) { return a.part.diff - b.part.diff || a.brand.name.localeCompare(b.brand.name); });
    if (fell.length) return moveSentence(fell, "fell_most", "also_fell");
    const rose = models.filter(function (row) { return row.part && row.part.diff > 0; })
      .sort(function (a, b) { return b.part.diff - a.part.diff || a.brand.name.localeCompare(b.brand.name); });
    if (rose.length) return moveSentence(rose, "rose_most", "also_rose");
    return esc(t("brief_none"));
  }
  function topicName(id) {
    const configured = (state.data.topics || []).find(function (row) { return row.id === id; });
    return configured ? (state.lang === "th" ? configured.th : configured.en) : id;
  }
  function recencyChip(date) {
    const bucket = scoreBucket(ageDays(date));
    const key = { new: "recency_new", recent: "recency_recent", year: "recency_year", old: "recency_old" }[bucket] || "recency_unk";
    return '<span class="rb rb-' + esc(bucket) + '">' + esc(t(key)) + "</span>";
  }
  function addsLine(rows) {
    const health = healthOf(rows);
    if (!health.n || !health.den) return nodata();
    let upW = 0;
    let downW = 0;
    const upRows = [];
    const downRows = [];
    rows.forEach(function (row) {
      const value = sentimentValue(row);
      if (!value) return;
      const weight = SCORE_WEIGHT[scoreBucket(ageDays(row.date))];
      if (value.v > 0) { upW += weight * value.v; upRows.push(row); }
      if (value.v < 0) { downW += weight * Math.abs(value.v); downRows.push(row); }
    });
    const upHtml = upRows.length ? metric({ display: oneDecimal(50 * upW / health.den), sources: scoreSources(upRows) }) : esc(t("none_side"));
    const downHtml = downRows.length ? metric({ display: oneDecimal(50 * downW / health.den), sources: scoreSources(downRows) }) : esc(t("none_side"));
    return '<p class="how">' + esc(t("how_adds")) + ': <span class="formula">' + esc(t("baseline")) + "</span> + " + upHtml + " − " + downHtml + " = " + scoreButton(health, "", "part") + "</p>" +
      '<p class="driver">' + esc(driverLine(rows)) + "</p>";
  }
  function numMetric(entry) {
    if (!entry || !entry.summable) return null;
    const n = Number(entry.display);
    return Number.isFinite(n) ? n : null;
  }
  function engagementOf(item) {
    const metrics = item.metrics || {};
    let score = 0;
    let any = false;
    const sources = [];
    function add(key, factor) {
      const n = numMetric(metrics[key]);
      if (n == null) return false;
      score += n * factor;
      any = true;
      (metrics[key].sources || []).forEach(function (source) { sources.push(source); });
      return true;
    }
    if (!add("views", 0.01)) add("impressions", 0.01);
    if (!add("likes", 1)) add("reactions", 1);
    if (!add("comments", 2)) add("replies", 2);
    if (!add("shares", 1)) { add("reposts", 1); add("quotes", 1); }
    if (!any || !sources.length || !sources.every(goodSource)) return null;
    return { display: oneDecimal(score), sources: sources };
  }
  function evidencePack(urls, collected, method) {
    return (urls || []).filter(function (url) { return String(url || "").indexOf("http") === 0; }).map(function (url) {
      return { url: url, collected_at: collected || "2026-11-30", method: method || "recorded in the evidence file", label: "" };
    });
  }
  function filePack(file, urls) {
    if (!file) return [];
    const collected = file.generated_at || file.collected || "2026-11-30";
    const method = "Draft from the collected files. " + (file.note || "");
    return evidencePack(urls, collected, method);
  }
  function addDays(iso, days) {
    const parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3) return "";
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
    if (!Number.isFinite(date.getTime())) return "";
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  }
  function renderActions(root) {
    const file = state.data.recommendations;
    const recs = ((file && file.recommendations) || []).slice().sort(function (a, b) {
      const rank = { high: 0, medium: 1, low: 2 };
      return (rank[a.severity] == null ? 9 : rank[a.severity]) - (rank[b.severity] == null ? 9 : rank[b.severity]);
    });
    let html = "<h2>" + esc(t("actions_title")) + "</h2>";
    if (!recs.length) {
      html += "<p>" + nodata() + "</p>";
      root.innerHTML = html;
      return;
    }
    const suggested = addDays(state.data.meta.collected_date, 14);
    html += '<p class="fixed-note">' + esc(t("actions_fixed")) + "</p>";
    function actionCard(rec, index) {
      const sources = filePack(file, rec.evidence);
      const custom = ACTION_TITLES[rec.id];
      const title = custom ? (state.lang === "th" ? custom.th : custom.en) : (state.lang === "th" && rec.title_th ? rec.title_th : (rec.title_en || ""));
      const now = ((rec.actions || {}).now) || [];
      const owner = [rec.owner_team].concat(rec.support_teams || []).filter(Boolean).map(roleName).join(", ");
      let card = '<article class="action-box" id="action-' + esc(rec.id) + '"><span class="num-badge">' + String(index + 1) + "</span><h3>" + esc(title) + "</h3>";
      now.slice(0, 2).forEach(function (line) {
        card += '<p class="do">' + sourcedText(lineFor(line), sources) + "</p>";
      });
      card += '<p class="meta">' + esc(t("owner_label")) + " – " + esc(owner || t("no_data")) + " – " + esc(fmtShort(suggested) || t("no_data")) + "</p>";
      card += sources.length
        ? '<p><a class="ev evidence" data-evidence="' + enc(sources) + '" href="' + esc(sources[0].url) + '" target="_blank" rel="noopener">' + esc(t("evidence")) + "</a></p>"
        : "<p>" + nodata() + "</p>";
      const later = ((rec.actions || {}).d30 || []).concat((rec.actions || {}).d90 || []);
      if (later.length || rec.kpi) {
        card += "<details><summary class=\"toggle\" aria-expanded=\"false\">" + esc(t("later")) + "</summary>";
        later.forEach(function (line) {
          card += "<p>" + sourcedText(lineFor(line), sources) + "</p>";
        });
        if (rec.kpi) card += "<p><span class=\"k\">" + esc(t("kpi")) + "</span> " + sourcedText(lineFor(rec.kpi), sources) + "</p>";
        card += "</details>";
      }
      return card + "</article>";
    }
    html += '<div class="actions">' + recs.slice(0, 3).map(actionCard).join("") + "</div>";
    if (recs.length > 3) {
      html += '<details class="more-actions"><summary class="toggle" aria-expanded="false">' + esc(t("more_actions").replace("{n}", String(recs.length - 3))) + "</summary>";
      html += '<div class="actions">' + recs.slice(3).map(function (rec, index) { return actionCard(rec, index + 3); }).join("") + "</div></details>";
    }
    root.innerHTML = html;
  }
  function brandModels() {
    const mode = activeMode();
    const pool = mode === "without" ? productPool() : labeledPool(false);
    return selectedBrands().map(function (brand) {
      const rows = pool.filter(function (item) { return item.brand === brand.id; });
      const all = healthOf(labeledPool(false).filter(function (item) { return item.brand === brand.id; }));
      const bare = healthOf(productPool().filter(function (item) { return item.brand === brand.id; }));
      const headline = mode === "without" ? bare : all;
      const curWin = healthOf(windowRows(mode, "current").filter(function (item) { return item.brand === brand.id; }));
      const prevWin = healthOf(windowRows(mode, "previous").filter(function (item) { return item.brand === brand.id; }));
      return {
        brand: brand,
        rows: rows,
        all: all,
        bare: bare,
        headline: headline,
        cur: curWin,
        prev: prevWin,
        part: deltaParts(curWin, prevWin)
      };
    });
  }
  function scoreFace(health, brand, kind, part, scoreLow, band) {
    var iconKind = !scoreLow && band && (band[0] === "ok" || band[0] === "watch" || band[0] === "risk") ? band[0] : "";
    var label = scoreLow ? t("indicative") : band[1];
    var mark = scoreLow ? ' <span class="star">*</span> <span class="unverified">' + esc(t("unverified")) + "</span>" : "";
    return '<div class="gauge">' + scoreArc(health.score, brand.color) +
      '<div class="gauge-num">' + scoreButton(health, brand.id, kind) + "</div></div>" +
      '<p class="band-face">' + bandIcon(iconKind) + "<span>" + esc(label) + "</span>" + mark + "</p>" +
      '<p class="chip-row">' + (part ? deltaChip(part) : "") + "</p>";
  }
  function fixedScoreModels() {
    var channelNow = state.channel;
    var brandsNow = state.brands;
    state.channel = "all";
    state.brands = new Set(pageCols());
    var models = brandModels();
    state.channel = channelNow;
    state.brands = brandsNow;
    return models;
  }
  function renderBoard() {
    const root = document.getElementById("scoreboard");
    if (root && state.channel === "tiktok") {
      root.innerHTML = '<p class="hint" id="score-channel-note">' + esc(t("score_tiktok_only")) + "</p>";
      var readTik = document.getElementById("score-read-summary");
      if (readTik) readTik.innerHTML = '<span class="chev" aria-hidden="true"></span>' + esc(t("score_read"));
      var fellTik = document.getElementById("verdict-4-line");
      if (fellTik) fellTik.innerHTML = briefingHtml(fixedScoreModels());
      var rangeTik = document.getElementById("score-range-note");
      if (rangeTik) rangeTik.textContent = t("score_chips_note");
      return;
    }
    const mode = activeMode();
    const models = brandModels();
    const brief = document.getElementById("briefing");
    if (brief) brief.innerHTML = briefingHtml(models);
    const note = document.getElementById("presenter-note");
    if (note) {
      note.textContent = mode === "without"
        ? t("view_without_note")
        : (state.praise ? t("view_with_note") : t("view_with_nopraise"));
    }
    const rule = document.getElementById("score-rule");
    if (rule) rule.innerHTML = '<span class="formula">' + esc(t("score_rule")) + "</span>";
    let html = '<div class="board">';
    models.forEach(function (model) {
      const brand = model.brand;
      const headline = model.headline;
      const headlineKind = mode === "without" ? "nofan" : "all";
      const scoreLow = headline.n > 0 && headline.n < LOW_N;
      const band = bandOf(scoreLow ? null : headline.score);
      const part = model.part;
      const low = part ? part.low : false;
      const sources = scoreSources(headline.rows);
      const sourceBtn = sources.length === headline.n && headline.n
        ? sourcesLink(sources)
        : "";
      html += '<article class="bcard' + (brand.us ? " us" : "") + (low ? " change-low" : "") + '" data-brand-card="' + esc(brand.id) + '"' +
        ' data-brand-name="' + esc(brand.name) + '" data-delta="' + (part ? String(part.diff) : "") + '" data-low="' + (low ? "1" : "0") + '">' +
        '<div class="bhead">' + brandLogo(brand) + '<strong>' + esc(brand.name) + "</strong>" + (brand.us ? '<span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</div>" +
        scoreFace(headline, brand, headlineKind, part, scoreLow, band) +
        '<div class="card-foot"><p class="meta">' + esc(t("based_on")) + " " + nButton(headline, brand.id, "items") + " " + esc(itemsWord(headline.n)) + ".</p>" +
        "<p class=\"meta\">" + (sourceBtn || "&nbsp;") + "</p></div>" +
        "</article>";
    });
    html += "</div>";
    root.innerHTML = html;
    var read = document.getElementById("score-read-summary");
    if (read) read.innerHTML = '<span class="chev" aria-hidden="true"></span>' + esc(t("score_read"));
    var rangeNote = document.getElementById("score-range-note");
    if (rangeNote) rangeNote.textContent = t("score_chips_note");
    var fell = document.getElementById("verdict-4-line");
    if (fell) fell.innerHTML = briefingHtml(fixedScoreModels());
    const notes = document.getElementById("footnotes");
    if (notes) {
      notes.innerHTML = '<p class="note"><span class="star">*</span> <span class="caveat">' + esc(t("star_note")) + "</span></p>" +
        '<p class="note">' + esc(t("band_short")) + ' <span class="unverified">' + esc(t("unverified")) + "</span></p>";
    }
  }
  function renderDetail() {
    var root = document.getElementById("detail");
    if (!root) return;
    var id = state.focus || "malee";
    var brand = (state.data.brands || []).find(function (row) { return row.id === id; }) || state.data.brands[0];
    if (!brand) { root.innerHTML = ""; return; }
    var pool = labeledPool(false).filter(function (item) { return item.brand === brand.id; });
    var health = healthOf(pool);
    var html = "<h2>" + esc(t("moved_title").replace("{brand}", brand.name)) + "</h2>";
    if (!health.n || !health.den) {
      root.innerHTML = html + "<p>" + nodata() + "</p>";
      return;
    }
    var points = topicPoints(pool, health.den).sort(function (a, b) { return a.pts - b.pts || a.tag.localeCompare(b.tag); });
    html += '<div class="mover-list">';
    points.forEach(function (entry) {
      var shown = (entry.pts >= 0 ? "+" : "−") + Math.abs(entry.pts).toFixed(1);
      var arrow = entry.pts < 0 ? "▼" : entry.pts > 0 ? "▲" : "";
      var word = entry.pts < 0 ? t("word_down") : entry.pts > 0 ? t("word_up") : t("word_flat");
      var tone = entry.pts < 0 ? "down" : entry.pts > 0 ? "up" : "flat";
      var pack = moverItems(entry.rows);
      var open = pack.length ? ' class="mover" data-mover="' + enc(pack) + '" data-mover-title="' + esc(topicName(entry.tag)) + '"' : ' class="mover"';
      html += '<button type="button"' + open + '><span>' + esc(topicName(entry.tag)) + '</span><span class="delta ' + tone + '">' + arrow + " " + esc(shown) + " " + esc(word) + "</span></button>";
    });
    html += "</div>";
    root.innerHTML = html;
  }
  function noteRange(start, end) {
    function bit(iso, withYear) {
      var parts = String(iso || "").slice(0, 10).split("-");
      if (parts.length !== 3) return "";
      var month = MONTHS[state.lang][Number(parts[1]) - 1] || "";
      var year = Number(parts[0]);
      if (state.lang === "th") year += 543;
      return Number(parts[2]) + " " + month + (withYear ? " " + year : "");
    }
    if (!start || !end) return "";
    var sameYear = String(start).slice(0, 4) === String(end).slice(0, 4);
    return bit(start, !sameYear) + "–" + bit(end, true);
  }
  function dayMonth(iso) {
    var parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3) return "";
    var month = MONTHS[state.lang][Number(parts[1]) - 1] || "";
    return Number(parts[2]) + " " + month;
  }
  function forMaleeText(move) {
    var bag = move.for_malee;
    var en = move.for_malee_en || "";
    var th = move.for_malee_th || "";
    var ai = !!(move.for_malee_ai || move.ai_written);
    if (bag && typeof bag === "object") {
      en = en || bag.en || "";
      th = th || bag.th || "";
      ai = ai || !!(bag.ai_written || bag.ai);
    } else if (typeof bag === "string" && bag) {
      en = en || bag;
    }
    var text = state.lang === "th" ? (th || en) : (en || th);
    if (!text) return null;
    return { text: text, ai: ai };
  }
  function renderSummary(root) {
    if (!root) return;
    var summary = state.data.summary;
    var html = '<section class="sec" id="big-campaigns"><h2><span class="em">🚀</span>' + esc(t("campaigns_title")) + "</h2>";
    if (!state.data.sections.summary || !summary) {
      root.innerHTML = html + "<p>" + nodata() + "</p></section>";
      return;
    }
    var win = summary.window || {};
    var range = noteRange(win.start, win.end);
    html += '<p class="perio">' + esc(t("campaign_period").replace("{range}", range)) + "</p>";
    html += '<p class="note">' + esc(t("campaign_fixed")) + "</p>";
    var moves = summary.moves || [];
    if (!moves.length) {
      root.innerHTML = html + "<p>" + nodata() + "</p></section>";
      return;
    }
    html += '<div class="camps">';
    moves.forEach(function (move) {
      var figures = (move.figures || []).slice(0, 3);
      var brandId = (move.brands || [])[0] || "";
      var brand = (state.data.brands || []).filter(function (row) { return row.id === brandId; })[0];
      var color = brand && brand.color ? brand.color : "#1A1814";
      var note = forMaleeText(move);
      html += '<article class="cc" style="--bc:' + esc(color) + '">';
      html += '<div class="cch">' + (brand ? brandLogo(brand) : "") + "<strong>" + esc(brandName(brandId)) + "</strong>";
      if (move.date) html += '<span class="cd">' + esc(dayMonth(move.date)) + "</span>";
      html += "</div>";
      html += "<h3>" + esc(state.lang === "th" ? move.title_th : move.title_en) + "</h3>";
      html += '<div class="kfs">';
      figures.forEach(function (figure) {
        var label = state.lang === "th" ? figure.label_th : figure.label_en;
        html += '<div class="kf"><strong>' + metric(figure.metric) + '</strong><span class="lab">' + esc(label) + "</span></div>";
      });
      html += "</div>";
      html += '<div class="fm"><h4>🎯 ' + esc(t("rec_malee")) + "</h4>";
      if (note) {
        html += "<p>" + esc(note.text) + "</p>";
        if (note.ai) html += '<p class="unverified">' + esc(t("ai_unverified")) + "</p>";
      } else {
        html += '<p class="ph-ci">' + esc(t("ci_later")) + "</p>";
      }
      html += "</div></article>";
    });
    root.innerHTML = html + "</div></section>";
  }

  function clearCharts() {
    state.charts.splice(0).forEach(function (chart) { chart.destroy(); });
  }

  function drawCharts(posts) {
    clearCharts();
    registerChartTips();
    const host = document.getElementById("charts");
    if (!host || typeof Chart === "undefined") return;
    host.innerHTML = "";
    const channels = [];
    posts.forEach(function (post) {
      if (post.kind === "post" && post.week && channels.indexOf(post.channel) === -1) channels.push(post.channel);
    });
    channels.forEach(function (channelId) {
      const rows = posts.filter(function (post) { return post.kind === "post" && post.channel === channelId && post.week; });
      const weeks = Array.from(new Set(rows.map(function (row) { return row.week; }))).sort();
      const brands = selectedBrands().filter(function (brand) {
        return rows.some(function (row) { return row.brand === brand.id; });
      });
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = "<h3>" + platformIcon(channelId, channelName(channelId)) + esc(channelName(channelId)) + "</h3><p class=\"scale-note\">" + esc(t("scale_shared")) + "</p><div class=\"cv\"><canvas></canvas></div>";
      host.appendChild(card);
      const chart = new Chart(card.querySelector("canvas"), {
        type: "bar",
        data: {
          labels: weeks.map(function (week) { return fmtDate(week); }),
          datasets: brands.map(function (brand) {
            return {
              label: brand.name,
              backgroundColor: brand.color || "#1A1814",
              borderColor: "#1A1814",
              borderWidth: brand.us ? 2 : 1,
              data: weeks.map(function (week) {
                const count = rows.filter(function (row) { return row.brand === brand.id && row.week === week; }).length;
                return count || null;
              })
            };
          })
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: { legend: { position: "bottom" }, tooltip: { enabled: true, displayColors: false, padding: 6, caretSize: 4, cornerRadius: 0, backgroundColor: "#1A1814", titleColor: "#F6F4EF", bodyColor: "#F6F4EF" } },
          scales: {
            x: { ticks: { maxRotation: 0, autoSkip: true } },
            y: { beginAtZero: true, ticks: { precision: 0 } }
          }
        }
      });
      state.charts.push(chart);
    });
  }

  function rhythmPosts() {
    var bounds = contentBounds();
    return (state.data.items || []).filter(function (item) {
      if (!isOwnedPost(item)) return false;
      if (!itemPageOn(item)) return false;
      if (!platformOn(item.channel)) return false;
      if (!state.types.has(item.type)) return false;
      if (!productMatch(item)) return false;
      return dateIn(item.date, bounds.start, bounds.end);
    });
  }
  function rhythmMode(bounds) {
    var days = (!bounds.start || !bounds.end) ? 99999 : daySpan(bounds.start, bounds.end);
    if (days < 30) return "short";
    if (state.datePreset === "year" || state.datePreset === "all" || days > 62) return "month";
    return "week";
  }
  function rhythmBuckets(start, end, mode) {
    var buckets = [];
    if (mode === "month") {
      var cursor = String(start).slice(0, 7);
      var last = String(end).slice(0, 7);
      while (cursor && cursor <= last) {
        var bStart = cursor + "-01";
        var bEnd = monthEnd(cursor);
        buckets.push({ start: bStart < start ? start : bStart, end: bEnd > end ? end : bEnd, fullEnd: bEnd, partial: start > bStart || end < bEnd });
        cursor = shiftMonth(cursor, 1);
      }
      return buckets;
    }
    var week = mondayOf(start);
    var lastWeek = mondayOf(end);
    while (week && week <= lastWeek) {
      var stop = addDays(week, 6);
      buckets.push({ start: week < start ? start : week, end: stop > end ? end : stop, fullEnd: stop, partial: end < stop, labelStart: week });
      week = addDays(week, 7);
    }
    return buckets;
  }
  function bucketFace(bucket, mode) {
    var iso = bucket.labelStart || bucket.start;
    var parts = String(iso).slice(0, 10).split("-");
    var month = MONTHS[state.lang][Number(parts[1]) - 1] || "";
    var text;
    if (mode === "month") {
      var year = Number(parts[0]);
      if (state.lang === "th") year += 543;
      text = month + " " + String(year).slice(-2);
    } else {
      text = Number(parts[2]) + " " + month;
    }
    return text + (bucket.partial ? "*" : "");
  }
  function rhythmHtml() {
    var bounds = contentBounds();
    var html = '<section class="sheet" id="rhythm"><h2><span class="em">📈</span>' + esc(t("rhythm_title")) + "</h2>";
    html += '<p class="takeaway">' + esc(t("rhythm_follows")) + "</p>";
    if (rangeOutsideCollection(bounds.start, bounds.end)) {
      return html + '<p class="empty-line">' + esc(t("empty_range")) + "</p></section>";
    }
    if (rhythmMode(bounds) === "short") return html + '<p class="shortnote">' + esc(t("rhythm_short")) + "</p></section>";
    var off = state.rhythmOff || {};
    var anyOff = selectedPages().some(function (page) { return off[page.id]; });
    html += '<div class="legend" id="rhythm-legend">';
    selectedPages().forEach(function (page) {
      var on = !off[page.id];
      html += '<button type="button" class="lg" data-rhythm-brand="' + esc(page.id) + '" aria-pressed="' + (on ? "true" : "false") + '"><span class="sw" style="background:' + esc(page.color || "#1A1814") + '"></span>' + esc(page.name) + "</button>";
    });
    html += '<button type="button" id="rhythm-reset" class="rst"' + (anyOff ? "" : " hidden") + ">" + esc(t("rhythm_reset")) + "</button></div>";
    html += '<div class="cv"><canvas id="rhythm-chart" role="img"></canvas></div>';
    html += '<p class="note" id="rhythm-note"></p></section>';
    return html;
  }
  function drawRhythm() {
    if (state.tab !== "posts" || typeof Chart === "undefined") return;
    var canvas = document.getElementById("rhythm-chart");
    if (!canvas) return;
    var panel = canvas.closest("[role='tabpanel']");
    if (panel && panel.hidden) return;
    clearCharts();
    var bounds = contentBounds();
    var posts = rhythmPosts();
    var start = bounds.start;
    var end = bounds.end;
    if (!start || !end) {
      posts.forEach(function (item) {
        var day = String(item.date || "").slice(0, 10);
        if (!day) return;
        if (!start || day < start) start = day;
        if (!end || day > end) end = day;
      });
    }
    if (!start || !end) return;
    var mode = rhythmMode(bounds);
    if (mode === "short") return;
    var buckets = rhythmBuckets(start, end, mode);
    if (!buckets.length) return;
    var off = state.rhythmOff || {};
    var chart = new Chart(canvas, {
      type: "line",
      data: {
        labels: buckets.map(function (bucket) { return bucketFace(bucket, mode); }),
        datasets: selectedPages().map(function (page) {
          return {
            label: page.name,
            borderColor: page.color || "#1A1814",
            backgroundColor: "transparent",
            borderWidth: 2,
            pointRadius: 3,
            tension: 0,
            hidden: !!off[page.id],
            data: buckets.map(function (bucket) {
              return posts.filter(function (item) {
                var day = String(item.date || "").slice(0, 10);
                return item.page_column === page.id && day >= bucket.start && day <= bucket.end;
              }).length;
            }),
            segment: {
              borderDash: function (ctx) {
                var bucket = buckets[ctx.p1DataIndex];
                return bucket && bucket.partial ? [5, 4] : undefined;
              }
            }
          };
        })
      },
      options: {
        animation: false,
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: true, displayColors: false }
        },
        scales: { y: { beginAtZero: true, ticks: { precision: 0 } }, x: { ticks: { maxRotation: 0, autoSkip: true } } }
      }
    });
    state.charts.push(chart);
    var lastPartial = null;
    buckets.forEach(function (bucket) { if (bucket.partial) lastPartial = bucket; });
    var note = document.getElementById("rhythm-note");
    if (note) {
      if (!lastPartial) note.textContent = "";
      else {
        var key = mode === "month" ? "rhythm_partial_month" : "rhythm_partial_week";
        var range = mode === "month"
          ? bucketFace({ start: String(lastPartial.end).slice(0, 7) + "-01", partial: false }, "month")
          : dayMonth(lastPartial.labelStart || lastPartial.start) + " – " + dayMonth(lastPartial.end);
        note.textContent = t(key).replace("{range}", range).replace("{end}", dayMonth(end));
      }
    }
  }
  function adsTake(rows) {
    var best = null;
    var maleeN = null;
    rows.forEach(function (row) {
      var official = row.metrics && row.metrics.official_count;
      var n = official && official.display != null && official.display !== "" ? Number(String(official.display).replace(/,/g, "")) : null;
      if (n == null || !isFinite(n)) return;
      if (row.brand === "malee" && maleeN == null) maleeN = groupNum(String(official.display));
      var col = adPageCol(row);
      var pageLabel = row.page && String(row.page).toLowerCase() !== String(colLabel(col) || brandName(row.brand)).toLowerCase() ? row.page : "";
      var name = col ? colLabel(col) : (pageLabel || brandName(row.brand));
      if (!best || n > best.n) best = { n: n, name: name, shown: groupNum(String(official.display)), brand: row.brand };
    });
    if (!best) return t("followers_note");
    if (maleeN != null && best.brand !== "malee") return t("ads_take_malee").replace("{top}", best.name).replace("{n}", best.shown).replace("{m}", maleeN);
    return t("ads_take").replace("{top}", best.name).replace("{n}", best.shown);
  }
  function adsRunningHtml() {
    var rows = (state.data.ad_counts || []).filter(function (row) {
      var col = adPageCol(row);
      return !row.brand || (col ? pageOn(col) : brandOn(row.brand));
    });
    var html = '<section class="sheet" id="ads-running"><h2><span class="em">📣</span>' + esc(t("ads_running")) + "</h2>";
    html += '<p class="takeaway">' + esc(platformOn("facebook") && rows.length ? adsTake(rows) : t("ads_not_here")) + "</p>";
    html += '<details class="what-counts"><summary>' + esc(t("ads_what")) + "</summary><p>" + esc(t("ads_what_body")) + "</p></details>";
    if (!platformOn("facebook")) {
      return html + '<p class="empty-line">' + esc(t("ads_not_here")) + "</p></section>";
    }
    if (!rows.length) return html + "<p>" + nodata() + "</p></section>";
    html += '<div class="table-scroll"><table class="count-table ads-table"><thead><tr><th>' + esc(t("brand")) + "</th><th>" + esc(t("ads_count")) + "</th><th>" + esc(t("note")) + "</th></tr></thead><tbody>";
    rows.forEach(function (row) {
      var col = adPageCol(row);
      var brand = pageBrand(col) || (state.data.brands || []).filter(function (item) { return item.id === row.brand; })[0];
      var shown = col ? colLabel(col) : brandName(row.brand);
      var pageLabel = row.page && String(row.page).toLowerCase() !== String(shown).toLowerCase() ? " · " + row.page : "";
      var official = row.metrics && row.metrics.official_count;
      var listed = row.metrics && row.metrics.listed_ad_ids;
      var offN = official && official.display != null && official.display !== "" ? Number(String(official.display).replace(/,/g, "")) : null;
      var listN = listed && listed.display != null && listed.display !== "" ? Number(String(listed.display).replace(/,/g, "")) : null;
      var extra = offN != null && listN != null && offN > listN ? " · " + metric(listed) + " " + esc(t("ads_listed")) : "";
      var note = "";
      if (row.has_next_page || row.count_complete === false) note = t("ads_partial_page");
      else if (offN === 0) note = t("ads_measured_zero");
      var us = brand && brand.us ? " ads-us" : "";
      html += '<tr class="' + us.trim() + '"><th><span class="bn">' + (col ? pageLogo(col) : (brand ? brandLogo(brand) : "")) + "<span>" + esc(shown + pageLabel) + "</span></span></th><td>" + metric(official) + extra + "</td><td>" + esc(note) + "</td></tr>";
    });
    return html + "</tbody></table></div></section>";
  }
  function renderFrequency() {
    var root = document.getElementById("frequency");
    if (!root) return;
    root.innerHTML = rhythmHtml() + adsRunningHtml();
  }
  function renderActivities(root) {
    if (root) root.innerHTML = "";
  }

  function renderPrices(root) {
    const products = Array.from(new Set((state.data.products || []).map(function (row) { return row.name_en || row.id || ""; }).concat((state.data.prices || []).map(function (row) { return row.product; })).filter(Boolean)));
    const categories = Array.from(new Set((state.data.products || []).map(function (row) { return row.category_en || ""; }).concat((state.data.prices || []).map(function (row) { return row.category; })).filter(Boolean)));
    const productOptions = ['<option value="all">' + esc(t("all")) + "</option>"].concat(products.map(function (name) {
      return '<option value="' + esc(name) + '"' + (state.priceProduct === name ? " selected" : "") + ">" + esc(name) + "</option>";
    })).join("");
    const categoryOptions = ['<option value="all">' + esc(t("all")) + "</option>"].concat(categories.map(function (name) {
      return '<option value="' + esc(name) + '"' + (state.priceCategory === name ? " selected" : "") + ">" + esc(name) + "</option>";
    })).join("");
    let html = "<h2>" + esc(t("prices_yet")) + "</h2><p class=\"hint\">" + esc(t("prices_note")) + "</p>";
    html += '<div class="filters-local">' +
      '<label class="fblock"><span class="k">' + esc(t("product")) + '</span><select id="price-product">' + productOptions + "</select></label>" +
      '<label class="fblock"><span class="k">' + esc(t("category")) + '</span><select id="price-category">' + categoryOptions + "</select></label>" +
      '<label class="fblock"><span class="k">' + esc(t("price_min")) + '</span><input id="price-min" type="number" inputmode="decimal" value="' + esc(state.priceMin) + '"></label>' +
      '<label class="fblock"><span class="k">' + esc(t("price_max")) + '</span><input id="price-max" type="number" inputmode="decimal" value="' + esc(state.priceMax) + '"></label>' +
      "</div>";
    html += '<table class="resp"><thead><tr><th>' + esc(t("brand")) + "</th><th>" + esc(t("product")) + "</th><th>" + esc(t("category")) + "</th><th>" + esc(t("price")) + "</th><th>" + esc(t("channel")) + "</th><th>" + esc(t("date")) + "</th><th>" + esc(t("source")) + "</th></tr></thead><tbody>";
    let rows = state.data.prices || [];
    if (state.data.sections.prices) {
      rows = rows.filter(function (row) {
        if (row.brand && !brandOn(row.brand)) return false;
        if (row.channel && !platformOn(row.channel)) return false;
        if (!inDates(row.date)) return false;
        if (state.priceProduct !== "all" && row.product !== state.priceProduct) return false;
        if (state.priceCategory !== "all" && row.category !== state.priceCategory) return false;
        if (state.priceMin || state.priceMax) {
          if (!row.metric || !row.metric.summable) return false;
          const value = Number(row.metric.display);
          if (state.priceMin && value < Number(state.priceMin)) return false;
          if (state.priceMax && value > Number(state.priceMax)) return false;
        }
        return true;
      });
    } else rows = [];
    if (!rows.length) {
      html += '<tr><td colspan="7">' + nodata() + "</td></tr>";
    } else {
      rows.forEach(function (row) {
        const link = row.metric && row.metric.sources[0]
          ? '<a href="' + esc(row.metric.sources[0].url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>"
          : nodata();
        html += "<tr><td>" + esc(brandName(row.brand)) + "</td><td>" + esc(row.product) + "</td><td>" + esc(row.category) + "</td><td>" + metric(row.metric) + "</td><td>" + esc(channelName(row.channel)) + "</td><td>" + when(row.date) + "</td><td>" + link + "</td></tr>";
      });
    }
    html += "</tbody></table>";
    root.innerHTML = html;
  }

  function renderSentiment(labeled) {
    const root = document.getElementById("sentiment");
    const mode = activeMode();
    const current = windowRows(mode, "current");
    const previous = windowRows(mode, "previous");
    let html = "<h2>" + esc(t("sentiment_title")) + "</h2>";
    var unlabelled = unlabelledCommentCount();
    if (unlabelled) html += "<p class=\"hint\">" + esc(t("unlabelled_note").replace("{n}", String(unlabelled))) + "</p>";
    if (!state.data.sections.sentiment) {
      html += "<p>" + nodata() + " " + esc(t("no_labels")) + "</p>";
      root.innerHTML = html;
      return;
    }
    html += '<details><summary class="toggle" aria-expanded="false">' + esc(t("more_detail")) + '</summary><div class="board sent-board">';
    selectedBrands().forEach(function (brand) {
      const rows = current.filter(function (item) { return item.brand === brand.id; });
      const prevRows = previous.filter(function (item) { return item.brand === brand.id; });
      const health = healthOf(rows);
      const prev = healthOf(prevRows);
      const indicative = health.n > 0 && health.n < LOW_N;
      const band = bandOf(indicative ? null : health.score);
      const open = state.sentFocus === brand.id ? " open" : "";
      const sentPart = deltaParts(health, prev);
      html += '<article class="bcard' + (brand.us ? " us" : "") + (indicative ? " indicative" : "") + '" data-sent-brand="' + esc(brand.id) + '">' +
        '<div class="bhead">' + brandLogo(brand) + '<strong>' + esc(brand.name) + "</strong>" + (brand.us ? '<span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</div>" +
        scoreFace(health, brand, mode === "without" ? "nofan" : "all", sentPart, indicative, band) +
        '<p class="pair"><span class="k">' + esc(t("vs_period")) + ' <span class="formula">' + esc(t("prev_window")) + "</span></span></p>" +
        '<p class="pair"><span class="k">n</span> ' + nButton(health, brand.id, "sent") + ' <span class="k">n</span> ' + nButton(prev, brand.id, "sent-prev") +
        (prev.n > 0 && prev.n < LOW_N ? ' <span class="low">' + esc(t("indicative")) + "</span>" : "") + "</p>" +
        "</article>";
      void open;
    });
    html += "</div></details>";
    html += '<div id="sent-charts" class="grid charts"></div>';
    html += '<p><a href="#posts" data-goto="posts" data-goto-id="praise-wrap">' + esc(t("praise_title")) + "</a></p>";
    html += '<details class="more" id="score-more"><summary class="toggle" aria-expanded="false">' + esc(t("more_charts")) + "</summary>";
    html += kpiStrip(current);
    html += keywordChips(current);
    html += "";
    html += driverBlock(current);
    html += complaintsTable(current);
    html += mentionFeed(current.concat(previous));
    html += "</details>";
    root.innerHTML = html;
  }
  function kpiStrip(rows) {
    if (!rows.length) return "<p>" + nodata() + "</p>";
    const pos = rows.filter(function (item) { return item.label.sentiment === "positive"; });
    const neg = rows.filter(function (item) { return item.label.sentiment === "negative"; });
    const malee = rows.filter(function (item) { return item.brand === "malee"; });
    const net = rows.length ? (pos.length - neg.length) / rows.length : null;
    const comp = rows.length ? neg.length / rows.length : null;
    const topics = {};
    neg.forEach(function (item) {
      const tags = (item.label.topics && item.label.topics.length) ? item.label.topics : ["other"];
      tags.forEach(function (tag) {
        if (!topics[tag]) topics[tag] = [];
        topics[tag].push(item);
      });
    });
    let top = "";
    let topRows = [];
    Object.keys(topics).forEach(function (tag) {
      if (topics[tag].length > topRows.length) { top = tag; topRows = topics[tag]; }
    });
    function pct(value, sourceRows) {
      if (value == null || !sourceRows.length) return nodata();
      const sources = scoreSources(sourceRows);
      if (sources.length !== sourceRows.length) return nodata();
      return metric({ display: oneDecimal(value * 100) + "%", sources: sources });
    }
    const issue = top ? '<span>' + esc(topicName(top)) + '</span> <span class="pair"><span class="k">n</span> ' + nButton(healthOf(topRows), "malee", "issue") + "</span>" : nodata();
    return '<div class="kpis">' +
      kpi(t("kpi_mentions"), nMetric(rows)) +
      kpi(t("kpi_net"), pct(net, rows)) +
      kpi(t("kpi_complaints"), pct(comp, rows)) +
      kpi(t("kpi_issue"), issue) +
      kpi(t("kpi_sov"), pct(rows.length ? malee.length / rows.length : null, rows)) +
      "</div>";
  }
  function kpi(label, valueHtml) {
    return '<article class="kpi"><div class="pair"><span class="k">' + esc(label) + "</span> " + valueHtml + "</div></article>";
  }
  function keywordChips(rows) {
    const topics = {};
    rows.forEach(function (item) {
      (item.label.topics || []).forEach(function (tag) {
        if (!topics[tag]) topics[tag] = [];
        topics[tag].push(item);
      });
    });
    const keys = Object.keys(topics).sort(function (a, b) { return topics[b].length - topics[a].length; }).slice(0, 8);
    if (!keys.length) return "";
    let html = '<div class="chips"><span class="k">' + esc(t("keywords")) + "</span>";
    keys.forEach(function (tag) {
      const on = state.keyword === tag ? " on" : "";
      html += '<button type="button" class="chip' + on + '" data-keyword="' + esc(tag) + '">' + esc(topicName(tag)) + "</button>";
    });
    if (state.keyword) html += '<button type="button" class="chip" data-keyword="">' + esc(t("keyword_clear")) + "</button>";
    return html + "</div>";
  }
  function driverBlock(rows) {
    const brandId = state.sentFocus || (selectedBrands()[0] && selectedBrands()[0].id) || "";
    const mine = rows.filter(function (item) { return item.brand === brandId; });
    let html = "<h3>" + esc(t("drivers")) + "</h3>";
    if (!mine.length) return html + "<p>" + nodata() + " " + esc(t("open_drivers")) + "</p>";
    const health = healthOf(mine);
    const points = topicPoints(mine, health.den).sort(function (a, b) { return Math.abs(b.pts) - Math.abs(a.pts); }).slice(0, 4);
    if (!points.length) return html + "<p>" + nodata() + "</p>";
    html += '<div class="stack">';
    points.forEach(function (entry) {
      const examples = entry.rows.slice().sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); }).slice(0, 2);
      const sources = scoreSources(entry.rows);
      const shown = (entry.pts >= 0 ? "+" : "−") + Math.abs(entry.pts).toFixed(1);
      html += '<article class="card"><div class="post-top"><strong>' + esc(topicName(entry.tag)) + "</strong> " +
        (sources.length ? '<button type="button" class="ev metric" data-evidence="' + enc(sources) + '">' + esc(shown) + "</button>" : nodata()) +
        ' <button type="button" class="ghost" data-keyword="' + esc(entry.tag) + '">' + esc(t("show_in_feed")) + "</button></div>";
      examples.forEach(function (item) {
        const src = labelSources(item);
        html += '<div class="quote-block">' + quote(item.label.evidence_quote || item.title, src) +
          (item.label.translation_en ? '<p class="tr">' + sourcedText(item.label.translation_en, src) + "</p>" : "") +
          '<p class="post-top"><span>' + esc(channelName(item.channel)) + "</span>" + when(item.date) + recencyChip(item.date) + badge(item) +
          (item.url ? ' <a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a>" : "") + "</p></div>";
      });
      html += "</article>";
    });
    return html + "</div>";
  }
  function complaintsTable() {
    return '<p><a href="#all-alerts">' + esc(t("complaints_title")) + "</a>. " + esc(t("dedupe_note")) + "</p>";
  }
  function severityOf(item) {
    const alerts = ((state.data.alerts || {}).alerts) || [];
    const hit = alerts.find(function (alert) { return (alert.evidence || []).indexOf(item.url) !== -1; });
    if (hit && hit.severity) return hit.severity;
    const topics = (item.label && item.label.topics) || [];
    if (topics.indexOf("quality complaint") !== -1) return "high";
    if (item.label.sentiment === "negative") return "medium";
    if (item.label.sentiment === "mixed") return "low";
    return "";
  }
  function mentionFeed(rows) {
    const q = (state.mentionQuery || "").trim().toLowerCase();
    let list = rows.filter(function (item) {
      if (state.keyword && (item.label.topics || []).indexOf(state.keyword) === -1) return false;
      if (!q) return true;
      const blob = ((item.label.evidence_quote || "") + " " + (item.label.translation_en || "") + " " + (item.title || "")).toLowerCase();
      return blob.indexOf(q) !== -1;
    });
    var seen = issueKeySet();
    list = list.filter(function (item) { return !seen[canonicalKey(item.url)]; });
    list = list.slice().sort(function (a, b) {
      if (state.mentionSort === "oldest") return String(a.date || "").localeCompare(String(b.date || ""));
      if (state.mentionSort === "negative") {
        const rank = { negative: 0, mixed: 1, neutral: 2, positive: 3 };
        return (rank[a.label.sentiment] || 9) - (rank[b.label.sentiment] || 9);
      }
      return String(b.date || "").localeCompare(String(a.date || ""));
    });
    state.mentionRows = list;
    let html = '<details class="postbox" id="mention-feed"' + (state.keyword || state.mentionQuery ? " open" : "") + "><summary class=\"toggle\" aria-expanded=\"" + (state.keyword || state.mentionQuery ? "true" : "false") + "\">" + esc(t("mention_feed")) + "</summary>";
    html += '<div class="frow">' +
      '<label class="fblock"><span class="k">' + esc(t("search")) + '</span><input id="mention-q" type="text" value="' + esc(state.mentionQuery) + '"></label>' +
      '<label class="fblock"><span class="k">' + esc(t("f_sort")) + '</span><select id="mention-sort">' +
      option("newest", t("sort_new")) + option("oldest", t("sort_old")) + option("negative", t("sort_neg")) +
      "</select></label>" +
      '<button type="button" class="ghost" id="mention-csv">' + esc(t("export_csv")) + "</button>" +
      '<button type="button" class="ghost" id="mention-print">' + esc(t("print")) + "</button></div>";
    if (!list.length) html += "<p>" + nodata() + "</p>";
    list.forEach(function (item) {
      const src = labelSources(item);
      html += '<article class="post"><div class="post-top"><strong>' + esc(brandName(item.brand)) + "</strong><span>" + esc(channelName(item.channel)) +
        "</span><span>" + esc(typeName(item.type)) + "</span><span>" + esc(sentimentName(item.label.sentiment)) + "</span>" + when(item.date) +
        praiseBadge(item) + badge(item) + "</div>" +
        quote(item.label.evidence_quote || item.title, src) +
        (item.label.translation_en ? '<p class="tr">' + sourcedText(item.label.translation_en, src) + "</p>" : "") +
        (item.label.campaign ? "<p class=\"hint\">" + esc(t("campaign")) + " " + sourcedText(item.label.campaign, src) + "</p>" : "") +
        "</article>";
    });
    return html + "</details>";
  }
  function option(value, label) {
    return '<option value="' + esc(value) + '"' + (state.mentionSort === value ? " selected" : "") + ">" + esc(label) + "</option>";
  }
  function trendMonths() {
    const months = [];
    const start = new Date(Date.UTC(2026, 9, 1));
    for (let i = 0; i < 12; i += 1) {
      const date = new Date(start.getTime());
      date.setUTCMonth(start.getUTCMonth() + i);
      months.push(date.toISOString().slice(0, 7));
    }
    return months;
  }
  function monthLabel(ym) {
    const parts = ym.split("-");
    const name = MONTHS[state.lang][Number(parts[1]) - 1] || parts[1];
    return name + " " + parts[0];
  }
  function windowForMonth(ym) {
    if (ym === "2026-10") return "previous";
    if (ym === "2026-11") return "current";
    const snaps = (state.data.history && state.data.history.snapshots) || [];
    const snap = snaps.find(function (row) { return row.month === ym && row.window; });
    return snap ? snap.window : "";
  }
  function weekMonday(iso) {
    const parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3) return "";
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
    if (!Number.isFinite(date.getTime())) return "";
    const day = date.getUTCDay();
    const delta = day === 0 ? 6 : day - 1;
    date.setUTCDate(date.getUTCDate() - delta);
    return date.toISOString().slice(0, 10);
  }
  function frameEndWeek() {
    return weekMonday("2027-09-30");
  }
  function lastTwelveStart() {
    return weekMonday("2026-10-01");
  }
  function weeksFrom(start, end) {
    const weeks = [];
    let cursor = start;
    while (cursor && end && cursor <= end) {
      weeks.push(cursor);
      cursor = addDays(cursor, 7);
    }
    return weeks;
  }
  function trendChannels() {
    const channel = state.trendChannel || "all";
    if (channel === "facebook" || channel === "tiktok") return [channel];
    return ["facebook", "tiktok"];
  }
  function postsFor(brandId, channels) {
    return state.data.items.filter(function (item) {
      return item.kind === "post" && item.brand === brandId && item.date && channels.indexOf(item.channel) !== -1;
    });
  }
  function axisWeeks(posts, span) {
    const end = frameEndWeek();
    const dates = posts.map(function (item) { return item.date; }).filter(Boolean).sort();
    const earliest = dates.length ? weekMonday(dates[0]) : lastTwelveStart();
    const start = span === "recent" ? lastTwelveStart() : (earliest || lastTwelveStart());
    return weeksFrom(start && start <= end ? start : end, end);
  }
  function postSeries(brands, channels, weeks) {
    const series = {};
    const meta = {};
    const ranges = {};
    brands.forEach(function (brand) {
      const posts = postsFor(brand.id, channels);
      const dates = posts.map(function (item) { return item.date; }).filter(Boolean).sort();
      const min = dates[0] || "";
      const max = dates[dates.length - 1] || "";
      ranges[brand.id] = { min: min, max: max };
      const minWeek = min ? weekMonday(min) : "";
      const maxWeek = max ? weekMonday(max) : "";
      series[brand.id] = [];
      meta[brand.id] = [];
      weeks.forEach(function (week) {
        const rows = posts.filter(function (item) { return weekMonday(item.date) === week; });
        const inRange = !!(minWeek && maxWeek && week >= minWeek && week <= maxWeek);
        const sources = rows.map(function (item) {
          return { url: item.url, collected_at: item.collected_at, method: item.method, label: String(item.title || "").slice(0, 80) };
        }).filter(goodSource);
        if (!inRange) {
          series[brand.id].push(null);
          meta[brand.id].push({ week: week, count: null, inRange: false, sources: [] });
          return;
        }
        if (rows.length && sources.length !== rows.length) {
          series[brand.id].push(null);
          meta[brand.id].push({ week: week, count: null, inRange: true, sources: [] });
          return;
        }
        const bounds = [];
        if (!rows.length && dates.length) {
          const first = posts.find(function (item) { return item.date === min; });
          const last = posts.find(function (item) { return item.date === max; });
          [first, last].forEach(function (item) {
            if (!item) return;
            const source = { url: item.url, collected_at: item.collected_at, method: item.method + "; no dated post in this week inside the collected file", label: "measured zero inside the collected span" };
            if (goodSource(source)) bounds.push(source);
          });
        }
        if (!rows.length && !bounds.length) {
          series[brand.id].push(null);
          meta[brand.id].push({ week: week, count: null, inRange: true, sources: [] });
          return;
        }
        series[brand.id].push(rows.length);
        meta[brand.id].push({ week: week, count: rows.length, inRange: true, sources: rows.length ? sources : bounds });
      });
    });
    return { series: series, meta: meta, ranges: ranges };
  }
  function isQuarterMonth(ym) {
    const month = Number(String(ym).slice(5, 7));
    return month === 1 || month === 4 || month === 7 || month === 10;
  }
  function quarterWeekLabel(week) {
    for (let i = 0; i < 7; i += 1) {
      const day = addDays(week, i);
      const month = Number(day.slice(5, 7));
      const date = Number(day.slice(8, 10));
      if (date === 1 && day <= "2027-09-30" && (month === 1 || month === 4 || month === 7 || month === 10)) {
        return (MONTHS[state.lang][month - 1] || "") + " " + day.slice(2, 4);
      }
    }
    return "";
  }
  function shortMonth(ym) {
    const parts = String(ym).split("-");
    const name = MONTHS[state.lang][Number(parts[1]) - 1] || parts[1];
    return name + " " + String(parts[0]).slice(2);
  }
  function weekTick(iso) {
    const parts = String(iso).split("-");
    const name = MONTHS[state.lang][Number(parts[1]) - 1] || "";
    return Number(parts[2]) + " " + name + " " + parts[0];
  }
  function clearTrendCharts() {
    (state.trendCharts || []).forEach(function (chart) { chart.destroy(); });
    state.trendCharts = [];
  }
  function openSourcesAt(sources, x, y) {
    if (!sources || !sources.length || !sources.every(goodSource)) return;
    let probe = document.getElementById("src-probe");
    if (!probe) {
      probe = document.createElement("button");
      probe.id = "src-probe";
      probe.type = "button";
      probe.setAttribute("tabindex", "-1");
      probe.style.position = "fixed";
      probe.style.width = "1px";
      probe.style.height = "1px";
      probe.style.opacity = "0";
      probe.style.pointerEvents = "none";
      document.body.appendChild(probe);
    }
    probe.dataset.evidence = enc(sources);
    probe.style.left = Math.max(8, x) + "px";
    probe.style.top = Math.max(8, y) + "px";
    showPop(probe, true);
  }
  function brandLogo(brand) {
    const letter = esc(String(brand.name || "?").slice(0, 1));
    var logoId = brand.logo || brand.id;
    if (logoId === "tipco_hs" || logoId === "tipco_wh") logoId = "tipco";
    return '<img class="brand-logo" src="media/logos/' + esc(logoId) + '.webp" alt="' + esc(brand.name) + '" width="28" height="28" data-fallback="' + letter + '" data-color="' + esc(brand.color || "#0A6B38") + '">';
  }
  function focusMonth() {
    const end = (((state.data.meta.windows || {}).current || {}).end) || "2026-12-01";
    return String(end).slice(0, 7);
  }
  function shiftMonth(ym, delta) {
    const parts = String(ym).split("-");
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1 + delta, 1));
    return date.toISOString().slice(0, 7);
  }
  function monthEnd(ym) {
    const parts = String(ym).split("-");
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]), 0));
    return date.toISOString().slice(0, 10);
  }
  function monthSequence(start, end) {
    const months = [];
    let cursor = start;
    while (cursor && cursor <= end) {
      months.push(cursor);
      cursor = shiftMonth(cursor, 1);
    }
    return months;
  }
  function filePosts(channel) {
    return state.data.items.filter(function (item) {
      return item.kind === "post" && item.date && item.channel === channel && String(item.id || "").indexOf("label:") !== 0;
    });
  }
  function accountsFor(brand, channel) {
    return (state.data.social_accounts || []).filter(function (row) {
      return row.brand === brand && row.channel === channel;
    });
  }
  function coverageRow(brand, channel) {
    return (state.data.coverage || []).find(function (row) {
      return row.brand === brand && row.channel === channel;
    }) || null;
  }
  function firstUrl(value) {
    const match = String(value || "").match(/https?:\/\/[^\s+]+/);
    return match ? match[0] : "";
  }
  function parseReach(text) {
    const source = String(text || "");
    const feedBack = source.match(/feed back to (\d{4}-\d{2}-\d{2})/);
    const onlyTo = source.match(/reaches back only to (\d{4}-\d{2}-\d{2})/);
    const reels = source.match(/reels(?: tab)? back to (\d{4}-\d{2}-\d{2})/);
    return { feed: (onlyTo && onlyTo[1]) || (feedBack && feedBack[1]) || "", reels: (reels && reels[1]) || "" };
  }
  function pageMonthStatus(account, ym) {
    const reach = parseReach(account.previous_coverage);
    const start = ym + "-01";
    const end = monthEnd(ym);
    if (reach.feed && reach.feed <= start) return "complete";
    if (reach.feed && reach.feed <= end) return "partial";
    if (reach.reels && reach.reels <= end) return "partial";
    return "nodata";
  }
  function combineStatus(list) {
    if (!list.length) return "nodata";
    if (list.indexOf("partial") !== -1) return "partial";
    if (list.every(function (status) { return status === "complete"; })) return "complete";
    if (list.indexOf("complete") !== -1) return "partial";
    return "nodata";
  }
  function facebookStatus(brand, ym) {
    return combineStatus(accountsFor(brand, "facebook").map(function (account) { return pageMonthStatus(account, ym); }));
  }
  function tiktokStatus(brand, ym) {
    const posts = filePosts("tiktok").filter(function (item) { return item.brand === brand; });
    const account = accountsFor(brand, "tiktok")[0];
    const dates = posts.map(function (item) { return item.date; }).sort();
    const oldest = dates.length ? dates[0].slice(0, 7) : "";
    const note = ((account && account.previous_coverage) || "") + " " + ((account && account.note) || "");
    if (ym > focusMonth()) return "nodata";
    if (!oldest) {
      if ((ym === "2026-10" || ym === focusMonth()) && String((account && account.previous_coverage) || "").toLowerCase().indexOf("complete") === 0) return "complete";
      return "nodata";
    }
    if (ym < oldest) {
      if (ym === "2026-10" && /no posts exist in oct/i.test(note)) return "complete";
      return "nodata";
    }
    if (ym === oldest && posts.length >= 40) return "partial";
    return "complete";
  }
  function xOfficialStatus(brand, ym) {
    const account = accountsFor(brand, "x")[0];
    if (!account || !firstUrl(account.counts_url || account.account_url) || /no official/i.test(account.note || "")) return "nodata";
    if (ym === "2026-10" || ym === focusMonth()) return "complete";
    return "nodata";
  }
  function publicStatus(channel, brand, ym) {
    if (channel === "x") {
      const row = coverageRow(brand, "x");
      if (!row || row.status !== "complete") return "nodata";
      if (ym === "2026-10" || ym === focusMonth()) return "complete";
      return "nodata";
    }
    const any = filePosts(channel).some(function (item) { return String(item.date).slice(0, 7) === ym; });
    if (!any) return "nodata";
    const row = coverageRow(brand, channel);
    if (row && row.status === "partial") return "partial";
    if (row && row.status === "complete") return "complete";
    return "nodata";
  }
  function ownStatus(channel, brand, ym) {
    if (channel === "facebook") return facebookStatus(brand, ym);
    if (channel === "tiktok") return tiktokStatus(brand, ym);
    if (channel === "x") return xOfficialStatus(brand, ym);
    return "nodata";
  }
  function monthPosts(channel, brand, ym, official) {
    return filePosts(channel).filter(function (item) {
      if (item.brand !== brand || String(item.date).slice(0, 7) !== ym) return false;
      if (channel !== "x") return true;
      const isOfficial = item.official === true;
      return official ? isOfficial : !isOfficial;
    });
  }
  function postSource(item) {
    const words = String(item.title || "").replace(/\s+/g, " ").trim().slice(0, 80);
    return {
      url: item.url,
      collected_at: item.collected_at,
      method: item.method,
      label: (item.date || "") + (words ? " · " + words : "")
    };
  }
  function accountSource(brand, channel, label) {
    const account = accountsFor(brand, channel)[0];
    const row = coverageRow(brand, channel);
    const accountUrl = account ? firstUrl(account.counts_url || account.account_url) : "";
    const accountDate = account ? (account.counts_collected || account.collected_at || "") : "";
    const accountMethod = account ? (account.counts_method || account.method || account.previous_coverage || "") : "";
    if (accountUrl && accountDate && accountMethod) {
      return { url: accountUrl, collected_at: accountDate, method: accountMethod, label: label };
    }
    if (row && String(row.evidence_url || "").indexOf("http") === 0 && row.collected_at && row.method) {
      return { url: row.evidence_url, collected_at: row.collected_at, method: row.method, label: label };
    }
    return null;
  }
  function sourcedPosts(posts, fallback) {
    const sources = posts.map(postSource).filter(goodSource);
    if (sources.length === posts.length && sources.length) return sources;
    if (!posts.length && fallback && goodSource(fallback)) return [fallback];
    return sources.length === posts.length ? sources : [];
  }
  // Provisional cutoffs, one place. Month-table colour uses ratioNum/ratioDen (1.5×)
  // and gapOwn posts, or gapPublic for public mentions. shadeMid and shadeHigh
  // are the older versus-Malee bands. They do not colour the heat tables.
  var COMPARE = { ratioNum: 3, ratioDen: 2, gapOwn: 3, gapPublic: 10, shadeMid: 3, shadeHigh: 6 };
  function gapFloor(table) {
    return table === "public" ? COMPARE.gapPublic : COMPARE.gapOwn;
  }
  function formatRatio(bigger, smaller) {
    if (!smaller) return "";
    var tenths = Math.round(bigger * 10 / smaller);
    return Math.floor(tenths / 10) + "." + (tenths % 10);
  }
  function buildCell(table, channel, brand, ym) {
    const status = table === "own" ? ownStatus(channel, brand, ym) : publicStatus(channel, brand, ym);
    const official = table === "own";
    if (status === "nodata") {
      return { status: "nodata", count: null, delta: null, sources: [], deltaSources: [] };
    }
    const posts = monthPosts(channel, brand, ym, official);
    const fallback = accountSource(brand, channel, "0 in " + ym + "; the saved collection for this month is " + status);
    const sources = sourcedPosts(posts, fallback);
    if (posts.length && sources.length !== posts.length) {
      return { status: "nodata", count: null, delta: null, sources: [], deltaSources: [] };
    }
    if (!posts.length && !sources.length) {
      return { status: "nodata", count: null, delta: null, sources: [], deltaSources: [] };
    }
    const prevYm = shiftMonth(ym, -1);
    const prevStatus = table === "own" ? ownStatus(channel, brand, prevYm) : publicStatus(channel, brand, prevYm);
    let delta = null;
    let deltaSources = [];
    if (status === "complete" && prevStatus === "complete") {
      const prevPosts = monthPosts(channel, brand, prevYm, official);
      const prevFallback = accountSource(brand, channel, "0 in " + prevYm + "; the saved collection for this month is complete");
      const prevSources = sourcedPosts(prevPosts, prevFallback);
      if (prevPosts.length === prevSources.length || (!prevPosts.length && prevSources.length)) {
        delta = posts.length - prevPosts.length;
        deltaSources = prevSources;
      }
    }
    return { status: status, count: posts.length, delta: delta, sources: sources, deltaSources: deltaSources };
  }
  function numButton(display, sources, className) {
    const good = (sources || []).filter(goodSource);
    if (!good.length) return esc(display);
    return '<button type="button" class="ev metric ' + className + '" data-evidence="' + enc(good) + '">' + esc(display) + "</button>";
  }
  var PLATFORM_ICONS = {
    facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
    tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
    x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
    instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    pantip: "M20 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3v4l5-4h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z",
    news: "M5 3h11a2 2 0 0 1 2 2v14H6a2 2 0 0 0-2 2V5a2 2 0 0 1 2-2zm3 4h7v1.6H8V7zm0 3.2h7v1.6H8v-1.6zM8 14h5v1.6H8V14z"
  };
  function platformIcon(id, label) {
    const path = PLATFORM_ICONS[id];
    if (!path) return "";
    const name = esc(label || id);
    return '<svg class="plat-icon" viewBox="0 0 24 24" role="img" aria-label="' + name + '" focusable="false"><path fill="currentColor" d="' + path + '"/></svg>';
  }
  function scoreMonthList() {
    var end = focusMonth();
    return monthSequence(shiftMonth(end, -5), end);
  }
  function activeScoreMonth() {
    if (!state.scoreMonth || state.scoreMonth === "all") return "all";
    var months = scoreMonthList();
    if (months.indexOf(state.scoreMonth) !== -1) return state.scoreMonth;
    return "all";
  }
  function monthSeries(table, channel, brandId) {
    return scoreMonthList().map(function (ym) {
      return { ym: ym, cell: buildCell(table, channel, brandId, ym) };
    });
  }
  function rollup(series) {
    var sum = 0;
    var any = false;
    var partial = false;
    series.forEach(function (row) {
      if (!row.cell || row.cell.count == null || row.cell.status === "nodata") return;
      sum += row.cell.count;
      any = true;
      if (row.cell.status === "partial") partial = true;
    });
    return { count: any ? sum : null, status: any ? (partial ? "partial" : "complete") : "nodata", partial: partial };
  }
  function rivalTotals(table, channel) {
    var rows = [];
    state.data.brands.forEach(function (brand) {
      if (brand.us) return;
      var rolled = rollup(monthSeries(table, channel, brand.id));
      if (rolled.count == null) return;
      rows.push({ id: brand.id, name: brand.name, count: rolled.count, status: rolled.status });
    });
    if (!rows.length) return { avg: null, n: 0, partial: false, rows: [] };
    var sum = 0;
    var partial = false;
    rows.forEach(function (row) {
      sum += row.count;
      if (row.status === "partial") partial = true;
    });
    rows.sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
    return { avg: sum / rows.length, n: rows.length, partial: partial, rows: rows };
  }
  function rivalStats(table, channel, ym) {
    var rows = [];
    state.data.brands.forEach(function (brand) {
      if (brand.us) return;
      var cell = buildCell(table, channel, brand.id, ym);
      if (!cell || cell.count == null || cell.status === "nodata") return;
      rows.push({ id: brand.id, name: brand.name, count: cell.count, status: cell.status });
    });
    if (!rows.length) return { avg: null, n: 0, partial: false, rows: [] };
    var sum = 0;
    var partial = false;
    rows.forEach(function (row) {
      sum += row.count;
      if (row.status === "partial") partial = true;
    });
    rows.sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
    return { avg: sum / rows.length, n: rows.length, partial: partial, rows: rows };
  }
  function heatStatsSum(stats) {
    var sum = 0;
    ((stats && stats.rows) || []).forEach(function (row) { sum += row.count; });
    return sum;
  }
  function heatTone(table, count, status, stats) {
    if (status !== "complete" || count == null || !stats || !stats.n || !(stats.avg > 0)) return "";
    var sum = heatStatsSum(stats);
    var n = stats.n;
    if (!(sum > 0) || !(n > 0)) return "";
    var floor = gapFloor(table);
    if (Math.abs(count * n - sum) < floor * n) return "";
    if (count * n > sum) {
      if (count * COMPARE.ratioDen * n < sum * COMPARE.ratioNum) return "";
      return "above";
    }
    if (count * n < sum) {
      if (count > 0 && sum * COMPARE.ratioDen < count * COMPARE.ratioNum * n) return "";
      return "below";
    }
    return "";
  }
  function fillCutoff(key) {
    return t(key)
      .replace(/\{ratio\}/g, formatRatio(COMPARE.ratioNum, COMPARE.ratioDen))
      .replace(/\{posts\}/g, String(COMPARE.gapOwn))
      .replace(/\{mentions\}/g, String(COMPARE.gapPublic));
  }
  function attachRollupSources(series, cell) {
    var sources = [];
    var missing = false;
    series.forEach(function (row) {
      if (!row.cell || row.cell.count == null || row.cell.status === "nodata") return;
      var good = (row.cell.sources || []).filter(goodSource);
      if (!good.length) missing = true;
      good.forEach(function (source) { sources.push(source); });
    });
    if (missing || !sources.length) return { status: "nodata", count: null, sources: [] };
    return { status: cell.status, count: cell.count, sources: sources };
  }
  function heatAttrs(table, cell, stats, us) {
    var status = cell && cell.status ? cell.status : "nodata";
    var count = cell && cell.count != null ? String(cell.count) : "";
    var n = stats && stats.n ? stats.n : 0;
    var sum = n ? String(heatStatsSum(stats)) : "";
    return ' data-heat-cell data-status="' + esc(status) + '" data-count="' + esc(count) + '" data-sum="' + esc(sum) + '" data-n="' + n + '" data-us="' + (us ? "1" : "0") + '" data-table="' + esc(table) + '"';
  }
  function heatDash(table, cell, stats, us) {
    return '<td' + heatAttrs(table, cell, stats, us) + '><span class="heat-dash">' + esc(t("no_data_dash")) + "</span></td>";
  }
  function heatCell(table, channel, brand, ym) {
    var series = monthSeries(table, channel, brand.id);
    var cell = ym === "all" ? rollup(series) : buildCell(table, channel, brand.id, ym);
    if (ym === "all" && cell && cell.count != null && cell.status !== "nodata") cell = attachRollupSources(series, cell);
    var stats = ym === "all" ? rivalTotals(table, channel) : rivalStats(table, channel, ym);
    if (!cell || cell.status === "nodata" || cell.count == null) return heatDash(table, { status: "nodata", count: null }, stats, brand.us);
    var shown = (cell.status === "partial" ? "≥" : "") + String(cell.count);
    var number = numButton(shown, cell.sources, "heat-num");
    if (number === esc(shown)) return heatDash(table, { status: "nodata", count: null }, stats, brand.us);
    var tone = brand.us ? heatTone(table, cell.count, cell.status, stats) : "";
    var cls = tone === "above" ? "heat-above" : (tone === "below" ? "heat-below" : "");
    var flag = "";
    if (brand.us && stats && stats.avg != null && (cell.status === "partial" || stats.partial)) {
      flag = ' <span class="unverified">' + esc(t("unverified")) + "</span>";
    }
    var mini = "";
    if (ym === "all") {
      mini = '<span class="mini">' + series.map(function (row) {
        if (!row.cell || row.cell.count == null || row.cell.status === "nodata") return esc(t("no_data_dash"));
        var bit = (row.cell.status === "partial" ? "≥" : "") + String(row.cell.count);
        var btn = numButton(bit, row.cell.sources, "heat-num");
        return btn === esc(bit) ? esc(t("no_data_dash")) : btn;
      }).join(" · ") + "</span>";
    }
    return '<td class="' + cls + '"' + heatAttrs(table, cell, stats, brand.us) + ">" + number + flag + mini + "</td>";
  }
  function heatTable(table, channels, ym) {
    var brands = state.data.brands.slice().sort(function (a, b) { return (a.us ? 0 : 1) - (b.us ? 0 : 1); });
    var gap = gapFloor(table);
    var html = '<div class="table-scroll"><table class="month-table" data-heat-table="' + esc(table) + '" data-ratio-num="' + COMPARE.ratioNum + '" data-ratio-den="' + COMPARE.ratioDen + '" data-gap="' + gap + '"><thead><tr><th>' + esc(t("brand")) + "</th>";
    channels.forEach(function (channel) {
      html += "<th>" + platformIcon(channel.id, channel.label) + esc(channel.label) + "</th>";
    });
    html += "</tr></thead><tbody>";
    brands.forEach(function (brand) {
      html += "<tr><th>" + brandLogo(brand) + esc(brand.name) + (brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</th>";
      channels.forEach(function (channel) { html += heatCell(table, channel.id, brand, ym); });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    return html;
  }
  function heatLegend() {
    return '<p class="legend-note heat-legend"><span class="heat-swatch above">' + esc(t("legend_malee_above")) + '</span><span class="heat-swatch below">' + esc(t("legend_malee_below")) + '</span><span>' + esc(t("legend_plain")) + '</span><span>' + esc(t("no_data_dash")) + " " + esc(t("legend_dash")) + "</span></p>" +
      '<p class="hint heat-legend">' + esc(fillCutoff("legend_cutoff")) + "</p>";
  }
  function monthSection() {
    var ym = activeScoreMonth();
    var months = scoreMonthList();
    var options = '<option value="all"' + (ym === "all" ? " selected" : "") + ">" + esc(t("all_months")) + "</option>" + months.map(function (month) {
      return '<option value="' + esc(month) + '"' + (month === ym ? " selected" : "") + ">" + esc(monthLabel(month)) + "</option>";
    }).join("");
    var ownChannels = [
      { id: "facebook", label: channelName("facebook") },
      { id: "tiktok", label: channelName("tiktok") },
      { id: "x", label: t("x_official") },
      { id: "instagram", label: channelName("instagram") }
    ];
    return '<div id="month-board">' +
      '<label class="fblock"><span class="k">' + esc(t("month_pick")) + '</span><select id="score-month">' + options + "</select></label>" +
      '<details class="num-fold"><summary class="toggle" aria-expanded="false">' + esc(t("show_numbers")) + "</summary>" +
      "<h3>" + esc(t("month_own")) + "</h3>" +
      '<p class="hint">' + esc(t("window_caption").replace("{w}", ym === "all" ? t("all_months") : monthLabel(ym))) + "</p>" +
      heatTable("own", ownChannels, ym) +
      '<p class="hint">' + esc(t("heat_hint")) + "</p>" +
      heatLegend() +
      "</details></div>";
  }
  function publicNumbersHtml() {
    var ym = activeScoreMonth();
    var publicChannels = [
      { id: "x", label: t("x_public") },
      { id: "pantip", label: channelName("pantip") },
      { id: "news", label: channelName("news") }
    ];
    return '<details class="num-fold"><summary class="toggle" aria-expanded="false">' + esc(t("show_numbers")) + "</summary>" +
      "<h3>" + esc(t("month_public")) + "</h3>" +
      '<p class="hint">' + esc(t("window_caption").replace("{w}", ym === "all" ? t("all_months") : monthLabel(ym))) + "</p>" +
      heatTable("public", publicChannels, ym) +
      '<p class="hint">' + esc(t("heat_hint")) + "</p>" +
      heatLegend() +
      "</details>";
  }
  function collectingLine() {
    const n = ((state.data.history || {}).snapshots || []).length;
    return t("collecting").replace("{n}", String(n));
  }
  function spanLabel(span) {
    if (span === "all") return esc(t("window_all"));
    const months = '<span class="formula">12</span> ' + esc(t("trend_span_months"));
    if (state.lang === "th") return months;
    return esc(t("trend_span_last")) + " " + months;
  }
  function ownNote() {
    const channels = trendChannels();
    if (channels.length === 1 && channels[0] === "facebook") return t("trend_own_fb");
    if (channels.length === 1 && channels[0] === "tiktok") return t("trend_own_tt");
    return t("trend_own_note");
  }
  function renderTrends() {
    const root = document.getElementById("trends");
    if (!root) return;
    clearTrendCharts();
    const channel = trendChannels().length === 1 ? trendChannels()[0] : "all";
    const chips = [["all", t("all")], ["facebook", channelName("facebook")], ["tiktok", channelName("tiktok")]].map(function (pair) {
      const on = channel === pair[0] ? " on" : "";
      return '<button type="button" class="chip' + on + '" data-trend-channel="' + esc(pair[0]) + '">' + esc(pair[1]) + "</button>";
    }).join("");
    const span = state.trendSpan === "recent" ? "recent" : "all";
    const spanChips = [["recent", spanLabel("recent")], ["all", spanLabel("all")]].map(function (pair) {
      const on = span === pair[0] ? " on" : "";
      return '<button type="button" class="chip' + on + '" data-trend-span="' + pair[0] + '">' + pair[1] + "</button>";
    }).join("");
    root.innerHTML = "<h2>" + esc(t("trend_title")) + "</h2>" +
      '<p class="formula">' + esc(t("trend_layout")) + "</p>" +
      '<article class="card trend-card" id="score-sentiment"><h3>' + esc(t("trend_sentiment")) + "</h3>" +
      '<p class="formula">' + esc(collectingLine()) + "</p>" +
      '<p class="scale-note">' + esc(t("scale_shared")) + ", 0–100</p>" +
      '<div class="cv"><canvas id="trend-sentiment"></canvas></div></article>' +
      '<section id="posting-activity"><h2>' + esc(t("posting_activity")) + "</h2>" +
      '<article class="card trend-card" id="weekly-posts"><h3>' + esc(t("trend_posts")) + "</h3>" +
      '<p class="hint">' + esc(ownNote()) + "</p>" +
      '<div class="chips">' + chips + "</div>" +
      '<div class="chips">' + spanChips + "</div>" +
      '<p class="formula">' + esc(collectingLine()) + "</p>" +
      '<div id="trend-posts-host" class="multiples"></div>' +
      '<div id="trend-range"></div>' +
      '<button type="button" class="toggle" data-trend-numbers="1" aria-expanded="' + (state.trendNumbers ? "true" : "false") + '"><span class="chev" aria-hidden="true"></span>' + esc(state.trendNumbers ? t("hide_numbers") : t("show_numbers")) + "</button>" +
      '<div id="trend-numbers"' + (state.trendNumbers ? "" : " hidden") + "></div></article>" +
      "</section>";
  }
  function shadeEmptyPlugin(drawMarker) {
    return {
      id: "shadeEmpty",
      beforeDatasetsDraw: function (chart) {
        const area = chart.chartArea;
        const scale = chart.scales.x;
        if (!area || !scale) return;
        const labels = chart.data.labels || [];
        const ctx = chart.ctx;
        labels.forEach(function (_label, index) {
          const empty = chart.data.datasets.every(function (dataset) {
            const point = dataset.meta && dataset.meta[index];
            if (point && point.count != null) return false;
            return dataset.data[index] == null;
          });
          if (!empty) return;
          const x = scale.getPixelForTick(index);
          const next = index + 1 < labels.length ? scale.getPixelForTick(index + 1) : x + (x - scale.getPixelForTick(Math.max(0, index - 1)));
          const prev = index > 0 ? scale.getPixelForTick(index - 1) : x - (next - x);
          const left = (prev + x) / 2;
          const right = (x + next) / 2;
          const width = Math.max(1, right - left);
          ctx.save();
          ctx.fillStyle = "rgba(27, 36, 30, 0.045)";
          ctx.fillRect(left, area.top, width, area.bottom - area.top);
          if (drawMarker && width >= 10) {
            ctx.beginPath();
            ctx.setLineDash([2, 3]);
            ctx.strokeStyle = "rgba(91, 103, 95, 0.7)";
            ctx.lineWidth = 1.5;
            ctx.arc(x, (area.top + area.bottom) / 2, 4, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        });
      }
    };
  }
  function drawTrendCharts() {
    clearTrendCharts();
    if (typeof Chart === "undefined") return;
    const sentimentCanvas = document.getElementById("trend-sentiment");
    const postsHost = document.getElementById("trend-posts-host");
    if (!sentimentCanvas || !postsHost) return;
    const mode = activeMode();
    const modeKey = mode === "without" ? "without_presenter" : "with_presenter";
    const months = trendMonths();
    const brands = selectedBrands();
    const sentimentSeries = {};
    const sentimentMeta = {};
    brands.forEach(function (brand) {
      sentimentSeries[brand.id] = [];
      sentimentMeta[brand.id] = [];
      months.forEach(function (month) {
        const windowName = windowForMonth(month);
        const rows = windowName ? windowRows(mode, windowName).filter(function (item) { return item.brand === brand.id; }) : [];
        const health = healthOf(rows);
        if (!health.n || health.score == null) {
          sentimentSeries[brand.id].push(null);
          sentimentMeta[brand.id].push({ month: month, score: null, n: 0, low: false, sources: [] });
          return;
        }
        const sources = scoreSources(health.rows);
        sentimentSeries[brand.id].push(sources.length === health.n ? health.score : null);
        sentimentMeta[brand.id].push({
          month: month,
          score: sources.length === health.n ? health.score : null,
          n: health.n,
          low: health.n < LOW_N,
          sources: sources
        });
      });
    });
    const sentimentChart = new Chart(sentimentCanvas, {
      type: "line",
      plugins: [shadeEmptyPlugin(true)],
      data: {
        labels: months.map(monthLabel),
        datasets: brands.map(function (brand) {
          const color = brand.color || "#0c7a43";
          return {
            label: brand.name,
            data: sentimentSeries[brand.id],
            meta: sentimentMeta[brand.id],
            borderColor: color,
            backgroundColor: color,
            borderWidth: brand.us ? 3 : 1.5,
            spanGaps: false,
            tension: 0,
            pointRadius: function (ctx) {
              const point = sentimentMeta[brand.id][ctx.dataIndex];
              return point && point.score != null ? (point.low ? 6 : 4) : 0;
            },
            pointHoverRadius: 7,
            pointBackgroundColor: function (ctx) {
              const point = sentimentMeta[brand.id][ctx.dataIndex];
              if (!point || point.score == null) return "transparent";
              return point.low ? "#fff" : color;
            },
            pointBorderColor: color,
            pointBorderWidth: 2
          };
        })
      },
      options: trendOptions(function (ctx) {
        const point = ctx.dataset.meta[ctx.dataIndex];
        if (!point || point.score == null) return t("no_data_yet");
        return ctx.dataset.label + ": " + point.score + (point.low ? " (" + t("indicative") + ")" : "") + " · n " + point.n;
      }, function (event, elements, chart) {
        if (!elements.length) return;
        const el = elements[0];
        const point = chart.data.datasets[el.datasetIndex].meta[el.index];
        const native = event.native || event;
        if (point && point.sources && point.sources.length) openSourcesAt(point.sources, native.clientX, native.clientY);
      }, false, months, "month")
    });
    const channels = trendChannels();
    const span = state.trendSpan === "recent" ? "recent" : "all";
    const ownPostsAll = [];
    brands.forEach(function (brand) { postsFor(brand.id, channels).forEach(function (item) { ownPostsAll.push(item); }); });
    const ownWeeks = axisWeeks(ownPostsAll, span);
    const owned = postSeries(brands, channels, ownWeeks);
    sentimentChart.options.scales.y.max = 100;
    sentimentChart.options.scales.y.title = { display: true, text: t("scale_shared") + ", 0–100", color: "#1A1814", font: { size: 14 } };
    sentimentChart.update();
    postsHost.innerHTML = "";
    const postCharts = brands.map(function (brand) {
      const values = (owned.series[brand.id] || []).filter(function (value) { return value != null; });
      const max = values.length ? Math.max.apply(null, values) : 0;
      const card = document.createElement("article");
      card.innerHTML = "<h3>" + brandLogo(brand) + esc(brand.name) + (brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</h3>" +
        '<p class="scale-note">' + esc(t("scale_own").replace("{n}", String(max))) + "</p>" +
        '<div class="cv"><canvas></canvas></div>';
      postsHost.appendChild(card);
      const chart = mountBars(card.querySelector("canvas"), ownWeeks, [brand], owned.series, owned.meta);
      chart.options.scales.y.max = max > 0 ? max : 1;
      chart.options.plugins.legend.display = false;
      chart.update();
      return chart;
    });
    state.trendCharts = [sentimentChart].concat(postCharts);
    fillTrendCaption(document.getElementById("trend-range"), ownWeeks, channels, brands);
    renderWeekNumbers(ownWeeks, brands, owned.series, owned.meta);
    const history = state.data.history || {};
    window.__trendAudit = {
      mode: modeKey,
      months: months,
      sentiment: sentimentSeries,
      sentimentMeta: sentimentMeta,
      ownWeeks: ownWeeks,
      ownPosts: owned.series,
      ownMeta: owned.meta,
      ownRanges: owned.ranges,
      ownChannels: channels,
      channel: channels.length === 1 ? channels[0] : "all",
      span: span,
      historyMonths: ((history.snapshots) || []).map(function (row) { return row.month; })
    };
  }
  function fillTrendCaption(root, weeks, channels, brands) {
    if (!root || !weeks.length) return;
    const lines = ['<p class="hint">' + esc(t("trend_axis")) + " " + when(weeks[0]) + " – " + when(weeks[weeks.length - 1]) + ".</p>"];
    channels.forEach(function (channel) {
      const posts = [];
      brands.forEach(function (brand) { postsFor(brand.id, [channel]).forEach(function (item) { posts.push(item); }); });
      const drawn = posts.filter(function (item) {
        const week = weekMonday(item.date);
        return week && week >= weeks[0] && week <= weeks[weeks.length - 1];
      }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      const name = channel === "x" ? "X" : channelName(channel);
      if (!drawn.length) {
        lines.push('<p class="hint">' + esc(name) + ": " + esc(t("no_data_yet")) + "</p>");
        return;
      }
      const ends = [drawn[0], drawn[drawn.length - 1]].map(function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: item.date };
      }).filter(goodSource);
      lines.push('<p class="hint">' + esc(name) + ": " + when(drawn[0].date) + " – " + when(drawn[drawn.length - 1].date) +
        (ends.length ? " " + sourcesLink(ends) : "") +
        "</p>");
    });
    root.innerHTML = lines.join("");
  }
  function mountBars(canvas, weeks, brands, series, meta) {
    return new Chart(canvas, {
      type: "bar",
      plugins: [shadeEmptyPlugin(false)],
      data: {
        labels: weeks,
        datasets: brands.map(function (brand) {
          const color = brand.color || "#0c7a43";
          return {
            label: brand.name,
            data: series[brand.id].map(function (value) { return value ? value : null; }),
            meta: meta[brand.id],
            backgroundColor: color,
            borderWidth: 0,
            maxBarThickness: 28,
            barPercentage: 1,
            categoryPercentage: 0.98
          };
        }).concat(brands.map(function (brand) {
          return {
            type: "line",
            label: brand.name,
            data: series[brand.id].map(function (value) { return value === 0 ? 0 : null; }),
            meta: meta[brand.id],
            showLine: false,
            pointRadius: 0,
            pointHoverRadius: 0,
            pointHitRadius: 6,
            borderWidth: 0,
            pointBorderWidth: 0
          };
        }))
      },
      options: (function () {
        const options = trendOptions(function (ctx) {
          const point = ctx.dataset.meta[ctx.dataIndex];
          if (!point || point.count == null) return ctx.dataset.label + ": " + t("no_data_yet");
          if (point.count === 0) return ctx.dataset.label + ": " + t("trend_zero");
          return ctx.dataset.label + ": " + point.count;
        }, function (event, elements, chart) {
          if (!elements.length) return;
          const el = elements[0];
          const point = chart.data.datasets[el.datasetIndex].meta[el.index];
          const native = event.native || event;
          if (point && point.sources && point.sources.length) openSourcesAt(point.sources, native.clientX, native.clientY);
        }, false, weeks, "week");
        options.plugins.tooltip.callbacks.title = function (items) {
          if (!items.length) return "";
          return weekTick(weeks[items[0].dataIndex]);
        };
        options.interaction = { mode: "index", intersect: false };
        options.plugins.tooltip.filter = function (item) {
          const dataset = item.chart.data.datasets[item.datasetIndex];
          const point = dataset.meta[item.dataIndex];
          if (!point) return false;
          if (dataset.showLine === false) return point.count === 0;
          return point.count > 0;
        };
        return options;
      })()
    });
  }
  function phoneTickIndexes(labels, kind) {
    const marks = [];
    (labels || []).forEach(function (raw, index) {
      if (kind === "month") {
        if (isQuarterMonth(raw) || index === labels.length - 1) marks.push(index);
      } else if (quarterWeekLabel(raw)) marks.push(index);
    });
    const max = 5;
    if (marks.length <= max) return marks;
    const picked = [];
    for (let i = 0; i < max; i += 1) picked.push(marks[Math.round(i * (marks.length - 1) / (max - 1))]);
    return picked.filter(function (index, at, all) { return all.indexOf(index) === at; });
  }
  function isTouchClick(event) {
    var native = event && event.native ? event.native : event;
    if (!native) return false;
    if (native.pointerType === "touch") return true;
    return !!(native.sourceCapabilities && native.sourceCapabilities.firesTouchEvents);
  }
  function registerChartTips() {
    if (typeof Chart === "undefined" || window.__tipKeys) return;
    window.__tipKeys = true;
    Chart.register({
      id: "tipKeys",
      afterInit: function (chart) {
        var canvas = chart.canvas;
        if (!canvas || canvas.dataset.tipKeys) return;
        canvas.dataset.tipKeys = "1";
        canvas.tabIndex = 0;
        canvas.setAttribute("aria-label", t("chart_tip"));
        canvas.addEventListener("keydown", function (event) {
          var step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
          if (!step && event.key !== "Home" && event.key !== "End") return;
          var points = [];
          chart.data.datasets.forEach(function (dataset, datasetIndex) {
            (dataset.data || []).forEach(function (value, index) {
              if (value == null) return;
              points.push({ datasetIndex: datasetIndex, index: index });
            });
          });
          if (!points.length) return;
          event.preventDefault();
          var at = event.key === "End" ? points.length - 1 : event.key === "Home" ? 0 : ((chart.$focus || 0) + step + points.length) % points.length;
          chart.$focus = at;
          chart.setActiveElements([points[at]]);
          if (chart.tooltip) chart.tooltip.setActiveElements([points[at]], { x: 0, y: 0 });
          chart.update();
        });
      }
    });
  }
  function trendOptions(labelFor, onClick, stacked, labels, kind) {
    registerChartTips();
    const phone = window.matchMedia("(max-width: 900px)").matches;
    const shown = phone ? phoneTickIndexes(labels, kind) : null;
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      spanGaps: false,
      interaction: { mode: "nearest", intersect: false },
      onClick: function (event, elements, chart) {
        if (isTouchClick(event) && elements && elements.length) {
          var key = elements[0].datasetIndex + ":" + elements[0].index;
          if (chart.$tap !== key) {
            chart.$tap = key;
            return;
          }
        }
        chart.$tap = "";
        if (typeof onClick === "function") onClick(event, elements, chart);
      },
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            filter: function (item, data) { return data.datasets[item.datasetIndex].showLine !== false; }
          }
        },
        tooltip: {
          enabled: true,
          displayColors: false,
          padding: 6,
          caretSize: 4,
          cornerRadius: 0,
          backgroundColor: "#1A1814",
          titleColor: "#F6F4EF",
          bodyColor: "#F6F4EF",
          titleFont: { size: 14 },
          bodyFont: { size: 14 },
          callbacks: { label: labelFor }
        }
      },
      scales: {
        x: {
          stacked: !!stacked,
          ticks: {
            maxRotation: 0,
            autoSkip: !phone,
            maxTicksLimit: phone ? undefined : 8,
            font: { size: phone ? 11 : 12 },
            callback: function (value, index) {
              const raw = (labels || [])[index];
              if (!raw) return "";
              if (!phone) return kind === "month" ? monthLabel(raw) : weekTick(raw);
              if (shown.indexOf(index) === -1) return "";
              if (kind === "month") return shortMonth(raw);
              return quarterWeekLabel(raw) || shortMonth(String(raw).slice(0, 7));
            }
          }
        },
        y: { beginAtZero: true, ticks: { precision: 0 } }
      }
    };
  }
  function drawSentimentCharts() {
    const host = document.getElementById("sent-charts");
    if (!host || typeof Chart === "undefined") return;
    clearCharts();
    host.innerHTML = "";
    const mode = activeMode();
    const current = windowRows(mode, "current");
    const previous = windowRows(mode, "previous");
    const brands = selectedBrands();
    function card(title) {
      const el = document.createElement("div");
      el.className = "card";
      el.innerHTML = "<h3>" + esc(title) + "</h3><div class=\"cv\"><canvas></canvas></div>";
      host.appendChild(el);
      return el.querySelector("canvas");
    }
    const weeks = [];
    current.concat(previous).forEach(function (item) { if (item.week && weeks.indexOf(item.week) === -1) weeks.push(item.week); });
    weeks.sort();
    var timeCanvas = card(t("chart_time"));
    state.charts.push(new Chart(timeCanvas, {
      type: "line",
      data: {
        labels: weeks.map(function (week) { return fmtDate(week); }),
        datasets: [
          { label: t("window_current"), borderColor: "#1A1814", backgroundColor: "#1A1814", data: weeks.map(function (week) { return current.filter(function (item) { return item.week === week; }).length; }) },
          { label: t("window_previous"), borderColor: "#5C5854", backgroundColor: "#5C5854", data: weeks.map(function (week) { return previous.filter(function (item) { return item.week === week; }).length; }) }
        ]
      },
      options: chartOpts(true)
    }));
    const topicIds = [];
    const negNow = current.filter(function (item) { return item.label.sentiment === "negative" || item.label.sentiment === "mixed"; });
    negNow.forEach(function (item) { (item.label.topics || []).forEach(function (tag) { if (topicIds.indexOf(tag) === -1) topicIds.push(tag); }); });
    state.charts.push(new Chart(card(t("chart_topics")), {
      type: "bar",
      data: {
        labels: topicIds.map(topicName),
        datasets: brands.map(function (brand) {
          return {
            label: brand.name,
            backgroundColor: brand.color,
            borderColor: "#1A1814",
            borderWidth: brand.us ? 2 : 1,
            data: topicIds.map(function (tag) { return negNow.filter(function (item) { return item.brand === brand.id && (item.label.topics || []).indexOf(tag) !== -1; }).length; })
          };
        })
      },
      options: chartOpts(true)
    }));
  }
  function chartOpts(legend) {
    registerChartTips();
    return { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: legend, position: "bottom" }, tooltip: { enabled: true, displayColors: false, padding: 6, caretSize: 4, cornerRadius: 0, backgroundColor: "#1A1814", titleColor: "#F6F4EF", bodyColor: "#F6F4EF", callbacks: { label: function (item) { return item.dataset.label + ": " + item.parsed.y; } } } }, scales: { x: { ticks: { maxRotation: 0, autoSkip: true } }, y: { beginAtZero: true, ticks: { precision: 0 } } } };
  }
  function renderFeed() {
    const root = document.getElementById("competitor-feed");
    if (root) root.innerHTML = "";
  }
  function medianOf(nums) {
    var list = nums.filter(function (n) { return n != null && isFinite(n); }).sort(function (a, b) { return a - b; });
    if (!list.length) return null;
    var mid = Math.floor(list.length / 2);
    return list.length % 2 ? list[mid] : (list[mid - 1] + list[mid]) / 2;
  }
  function metricNumber(item, keys) {
    var metrics = item.metrics || {};
    for (var i = 0; i < keys.length; i++) {
      var n = numMetric(metrics[keys[i]]);
      if (n != null) return n;
    }
    return null;
  }
  function timesPhrase(value, median, n, metricName, platform) {
    if (value == null) return "–";
    if (n < 5) return t("median_low").replace("{n}", String(n));
    if (median == null || median === 0) return "–";
    var x = Math.round((value / median) * 10) / 10;
    return t("median_line").replace("{x}", String(x)).replace("{metric}", metricName).replace("{platform}", platform).replace("{n}", String(n));
  }
  function postKey(item) {
    return String((item && item.id) || "").split(":").pop();
  }
  function postImage(item) {
    if (item.image) return item.image;
    if (item.image_file) return String(item.image_file);
    var extra = state.thumbs && state.thumbs[postKey(item)];
    return extra || "";
  }
  function imgTag(src, wide) {
    var w = wide ? 320 : 240;
    var h = wide ? 180 : 300;
    return '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async" width="' + w + '" height="' + h + '">';
  }
  function compactCount(n) {
    var v = Number(n);
    if (!isFinite(v)) return "–";
    var sign = v < 0 ? "−" : "";
    var abs = Math.abs(v);
    var text = Math.abs(abs - Math.round(abs)) < 1e-9 ? String(Math.round(abs)) : String(abs);
    return sign + groupNum(text);
  }
  function metricBits(item) {
    var bits = [];
    function add(keys, label) {
      var n = metricNumber(item, keys);
      if (n == null) return;
      bits.push(esc(label) + " " + groupNum(String(n)));
    }
    add(["views"], t("views"));
    add(["likes", "reactions"], t("likes"));
    add(["comments", "replies"], t("comments"));
    add(["shares", "reposts"], t("shares"));
    return bits;
  }
  function metricRow(item) {
    var bits = metricBits(item);
    if (!bits.length) return "";
    return '<p class="cw-nums">' + bits.map(function (bit) { return "<span>" + bit + "</span>"; }).join("") + "</p>";
  }
  function gridCard(item) {
    var brand = (state.data.brands || []).filter(function (row) { return row.id === item.brand; })[0] || {};
    var img = postImage(item);
    var play = (item.channel === "tiktok" || item.format === "video") ? '<span class="cw-play" aria-hidden="true"></span>' : "";
    var media = img
      ? imgTag(img, false) + play
      : '<span class="cw-missing">' + platformIcon(item.channel, channelName(item.channel)) + "<span>" + esc(t("no_image")) + "</span></span>";
    var cap = item.title || "";
    var open = !!state.openCaps[item.id];
    return '<article class="cw-card post-card' + (item.brand === "malee" ? " cw-ours" : "") + (img ? "" : " cw-noimg") + '" data-post-id="' + esc(postKey(item)) + '" data-products="' + esc(productIdsOf(item).join(";")) + '">' +
      '<div class="cw-media">' + media + "</div>" +
      '<div class="cw-body">' +
      '<p class="cw-who">' + (item.page_column ? pageLogo(item.page_column) : (brand.id ? brandLogo(brand) : "")) + "<strong>" + esc(item.page_column ? colLabel(item.page_column) : brandName(item.brand)) + "</strong></p>" +
      '<p class="cw-meta">' + whenShort(item.date) + " " + platformIcon(item.channel, channelName(item.channel)) + "</p>" +
      productPill(item) +
      '<p class="cw-cap' + (open ? " open" : "") + '">📝 ' + esc(cap || "–") + "</p>" +
      '<button type="button" class="cw-more text-link" data-more="' + esc(item.id) + '" hidden>' + esc(open ? t("less_bi") : t("more_bi")) + "</button>" +
      metricRow(item) +
      (item.url ? '<p class="cw-link"><a href="' + esc(item.url) + '" target="_blank" rel="noopener">🔗 ' + esc(t("open_post")) + "</a></p>" : "") +
      "</div></article>";
  }
  function sortFeed(posts) {
    var list = posts.slice();
    function value(item, keys) {
      return metricNumber(item, keys);
    }
    if (state.feedSort === "views" || state.feedSort === "likes") {
      var keys = state.feedSort === "views" ? ["views"] : ["likes", "reactions"];
      list.sort(function (a, b) {
        var left = value(a, keys);
        var right = value(b, keys);
        if (left == null && right == null) return 0;
        if (left == null) return 1;
        if (right == null) return -1;
        return right - left;
      });
    } else if (state.feedSort === "eng") {
      list.sort(function (a, b) {
        var left = engagementOf(a);
        var right = engagementOf(b);
        return Number(right ? right.display : -1) - Number(left ? left.display : -1);
      });
    } else {
      list.sort(function (a, b) { return String(b.datetime || b.date || "").localeCompare(String(a.datetime || a.date || "")); });
    }
    return list;
  }
  function insightFor(id) {
    var key = String(id || "").split(":").pop();
    var row = state.insights && (state.insights[key] || state.insights[id]);
    if (!row || (!row.en && !row.th)) return null;
    return row;
  }
  function insightPack(ins) {
    return state.lang === "th" ? (ins.th || ins.en || {}) : (ins.en || ins.th || {});
  }
  function topCard(item, rank) {
    var brand = (state.data.brands || []).filter(function (row) { return row.id === item.brand; })[0] || {};
    var img = postImage(item);
    var key = metricNumber(item, ["views"]);
    var keyLabel = t("views");
    if (key == null) { key = metricNumber(item, ["likes", "reactions"]); keyLabel = t("likes"); }
    var shown = key == null ? "–" : compactCount(key);
    var insight = insightFor(item.id);
    var open = state.analysisId === item.id;
    var play = (item.channel === "tiktok" || item.format === "video") ? '<span class="cw-play" aria-hidden="true"></span>' : "";
    var media = img ? imgTag(img, false) + play : '<span class="cw-missing">' + platformIcon(item.channel, channelName(item.channel)) + "</span>";
    var pack = insight ? insightPack(insight) : null;
    var box = insight
      ? '<button type="button" class="cw-an" data-analysis="' + esc(item.id) + '" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="cw-top-detail"><span class="an-k">' + esc(t("analysis_bi")) + '</span><span class="why-short">' + esc(pack.why_short || pack.why || "") + '</span><span class="an-more">' + esc(open ? t("less_bi") : t("more_bi")) + "</span></button>"
      : '<p class="not-yet">' + esc(t("not_analysed")) + "</p>";
    return '<article class="cw-top-card" data-post-id="' + esc(postKey(item)) + '" data-products="' + esc(productIdsOf(item).join(";")) + '">' +
      '<div class="cw-media">' + media + '<span class="cw-rank">' + String(rank) + "</span></div>" +
      '<div class="cw-body"><p class="cw-who">' + (item.page_column ? pageLogo(item.page_column) : (brand.id ? brandLogo(brand) : "")) + "<strong>" + esc(item.page_column ? colLabel(item.page_column) : brandName(item.brand)) + "</strong></p>" +
      '<p class="cw-meta">' + whenShort(item.date) + " " + platformIcon(item.channel, channelName(item.channel)) + "</p>" +
      productPill(item) +
      '<p class="cw-cap cw-one">' + esc(item.title || "–") + "</p>" +
      '<p class="cw-nums"><span>' + esc(keyLabel) + " " + esc(shown) + "</span></p>" +
      box + "</div></article>";
  }
  function analysisDetail(posts) {
    var ins = insightFor(state.analysisId);
    if (!ins) return "";
    var item = posts.filter(function (row) { return row.id === state.analysisId || postKey(row) === String(state.analysisId).split(":").pop(); })[0];
    if (!item) return "";
    var pack = insightPack(ins);
    var peers = posts.filter(function (row) { return row.brand === item.brand && row.channel === item.channel; });
    var views = metricNumber(item, ["views"]);
    var likes = metricNumber(item, ["likes", "reactions"]);
    var viewPeers = peers.map(function (row) { return metricNumber(row, ["views"]); }).filter(function (n) { return n != null; });
    var likePeers = peers.map(function (row) { return metricNumber(row, ["likes", "reactions"]); }).filter(function (n) { return n != null; });
    var html = '<div id="cw-top-detail">';
    html += "<h3>" + esc(t("analysis_bi")) + "</h3>";
    html += "<p><strong>" + esc(item.page_column ? colLabel(item.page_column) : brandName(item.brand)) + "</strong> · " + esc(channelName(item.channel)) + " · " + when(item.date) + "</p>";
    html += '<p class="unverified">' + esc(t("ai_unverified")) + "</p>";
    if (pack.why || pack.why_short) html += "<h3>💡 " + esc(t("why_worked")) + "</h3><p>" + esc(pack.why || pack.why_short) + "</p>";
    if (views != null) html += "<p>" + esc(timesPhrase(views, medianOf(viewPeers), viewPeers.length, t("views"), channelName(item.channel))) + "</p>";
    html += "<p>" + esc(timesPhrase(likes, medianOf(likePeers), likePeers.length, t("likes"), channelName(item.channel))) + "</p>";
    if (pack.learning) html += "<h3>📌 " + esc(t("key_learning")) + "</h3><p>" + esc(pack.learning) + "</p>";
    if (pack.recommendation) {
      html += "<h3>🎯 " + esc(t("rec_malee")) + "</h3><p>" + esc(pack.recommendation) + "</p>";
      if (/Legal|อย|กฎหมาย/.test(pack.recommendation)) html += '<p class="hint">' + esc(t("why_legal")) + "</p>";
    }
    html += '<p><button type="button" class="text-link" data-analysis="' + esc(item.id) + '" aria-expanded="true" aria-controls="cw-top-detail">' + esc(t("less_bi")) + "</button></p>";
    return html + "</div>";
  }
  function topStrip(posts) {
    var groups = "";
    [["facebook", "no_fb_period"], ["tiktok", "no_tt_period"]].forEach(function (pair) {
      var channel = pair[0];
      if (!platformOn(channel)) return;
      var mine = posts.filter(function (item) { return item.channel === channel; }).slice().sort(function (a, b) {
        var left = engagementOf(a);
        var right = engagementOf(b);
        return Number(right ? right.display : -1) - Number(left ? left.display : -1);
      }).slice(0, 5);
      groups += '<div class="cw-top-group" data-channel="' + channel + '"><h3>' + platformIcon(channel, channelName(channel)) + esc(channelName(channel)) + "</h3>";
      if (!mine.length) {
        groups += '<p class="empty-line">' + esc(t(pair[1])) + "</p></div>";
        return;
      }
      groups += '<div class="cw-top">';
      mine.forEach(function (item, index) { groups += topCard(item, index + 1); });
      groups += "</div>";
      var openedHere = mine.some(function (item) { return item.id === state.analysisId || postKey(item) === String(state.analysisId || "").split(":").pop(); });
      if (openedHere) groups += analysisDetail(posts);
      groups += "</div>";
    });
    return '<section class="sec" id="top-strip"><h2><span class="em">⭐</span>' + esc(t("top_strip")) + "</h2>" + groups + "</section>";
  }
  function feedBlock(posts) {
    var html = '<section class="sec" id="content-feed"><div class="feed-head"><h2><span class="em">🗒️</span>' + esc(t("feed_list")) + "</h2>";
    html += '<label class="feed-sort">' + esc(t("sort_label")) + ' <select id="feed-sort">';
    [["new", "sort_new"], ["views", "sort_views"], ["likes", "sort_likes"], ["eng", "sort_eng"]].forEach(function (pair) {
      html += '<option value="' + pair[0] + '"' + (state.feedSort === pair[0] ? " selected" : "") + ">" + esc(t(pair[1])) + "</option>";
    });
    html += "</select></label></div>";
    var outside = rangeOutsideCollection(contentBounds().start, contentBounds().end);
    html += '<p class="hint" id="feed-count">' + (outside && !posts.length ? esc(t("no_data")) : esc(listedPhrase(posts.length))) + "</p>";
    html += '<div class="cw-feed">';
    if (!posts.length && !outside) html += "<p>–</p>";
    html += posts.map(gridCard).join("");
    return html + "</div></section>";
  }
  function drillPack(where) {
    return where === "overview" ? state.drillOverview : state.drillPosts;
  }
  function drillHtml(where) {
    var pack = drillPack(where);
    if (!pack) return "";
    var posts = (pack.posts || []).slice();
    if (pack.signal && pack.includeOn) posts = posts.concat(pack.maleePosts || []);
    if (pack.signal) posts = sortFeed(posts);
    var id = where === "overview" ? "click-list-overview" : "click-list";
    var html = '<section class="click-list" id="' + id + '">';
    html += '<div class="click-bar"><button type="button" data-drill-back="' + where + '">' + esc(t("back_table")) + '</button><button type="button" data-drill-close="' + where + '">' + esc(t("close")) + "</button></div>";
    html += "<h2>" + esc(pack.title) + "</h2>";
    if (pack.chips && pack.chips.length) {
      html += '<div class="drill-chips">' + pack.chips.map(function (label) { return '<span class="chip">' + esc(label) + "</span>"; }).join("") + "</div>";
    }
    if (pack.signal) html += '<p><button type="button" id="include-malee" aria-pressed="' + (pack.includeOn ? "true" : "false") + '">' + esc(t("include_malee")) + "</button></p>";
    if (pack.note) html += '<p class="hint" id="' + (where === "overview" ? "not-post-based-overview" : "not-post-based") + '">' + esc(pack.note) + "</p>";
    html += '<p class="hint" id="' + (where === "overview" ? "list-count-overview" : "list-count") + '">' + esc(listedPhrase(posts.length)) + "</p>";
    html += '<div class="cw-feed">' + posts.map(gridCard).join("") + "</div></section>";
    return html;
  }
  function originSelector(el) {
    if (!el) return "";
    var cell = el.getAttribute("data-cell");
    if (cell) {
      var safe = cell.replace(/"/g, "");
      if (el.hasAttribute("data-signal")) {
        var phone = window.matchMedia && window.matchMedia("(max-width: 700px)").matches;
        return phone ? '[data-cell="' + safe + '"][data-sig-under]' : '[data-cell="' + safe + '"]:not([data-sig-under])';
      }
      return '[data-cell="' + safe + '"]';
    }
    var gap = el.getAttribute("data-gap");
    if (gap) return '[data-gap="' + gap.replace(/"/g, "") + '"]';
    var mark = el.getAttribute("data-gap-marker");
    if (mark) return '[data-gap-marker="' + mark.replace(/"/g, "") + '"]';
    var bxp = el.getAttribute("data-bxp");
    if (bxp) return '[data-bxp="' + bxp.replace(/"/g, "") + '"]';
    var np = el.getAttribute("data-np");
    if (np) return '[data-np="' + np.replace(/"/g, "") + '"]';
    var verdict = el.getAttribute("data-verdict");
    if (verdict) return '[data-verdict="' + verdict.replace(/"/g, "") + '"]';
    var show = el.getAttribute("data-show-theme");
    if (show) return '[data-show-theme="' + show.replace(/"/g, "") + '"]';
    return "";
  }
  function listMotion() {
    return "auto";
  }
  function reveal(el) {
    if (!el) return;
    var head = el.querySelector("h2, h3") || el;
    head.setAttribute("tabindex", "-1");
    var scrollTarget = el.classList && el.classList.contains("click-list") ? el : head;
    var offset = pinOffset() + 12;
    var top = scrollTarget.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: listMotion() });
    head.focus({ preventScroll: true });
  }
  function openList(where, title, posts, note, origin, extra) {
    extra = extra || {};
    var pack = {
      title: title,
      posts: posts || [],
      note: note || "",
      origin: originSelector(origin),
      y: window.scrollY,
      chips: extra.chips || [],
      signal: !!extra.signal,
      maleePosts: extra.maleePosts || [],
      includeOn: false
    };
    if (where === "overview") state.drillOverview = pack;
    else state.drillPosts = pack;
    renderExplorer();
    if (document.getElementById("bxp")) renderBxp();
    if (where === "overview") renderVerdicts();
    reveal(document.getElementById(where === "overview" ? "click-list-overview" : "click-list"));
  }
  function closeList(where) {
    if (where === "overview") state.drillOverview = null;
    else state.drillPosts = null;
    renderExplorer();
    if (document.getElementById("bxp")) renderBxp();
    if (where === "overview") renderVerdicts();
  }
  function backToOrigin(where) {
    var pack = drillPack(where);
    closeList(where);
    if (!pack) return;
    var el = pack.origin ? document.querySelector(pack.origin) : null;
    if (!el) {
      window.scrollTo({ top: pack.y || 0, behavior: listMotion() });
      return;
    }
    var cell = el.closest ? (el.closest("td, th") || el) : el;
    var scroller = cell.closest ? cell.closest(".table-scroll, .count-scroll") : null;
    if (scroller) {
      var pinW = 0;
      scroller.querySelectorAll(".pin-grp, .pin-name, .pin-malee").forEach(function (pin) {
        if (pin === cell || (pin.contains && pin.contains(el))) return;
        pinW += pin.getBoundingClientRect().width;
      });
      var left = cell.getBoundingClientRect().left - scroller.getBoundingClientRect().left;
      var right = cell.getBoundingClientRect().right;
      var edge = scroller.getBoundingClientRect().right;
      if (left < pinW - 1 || right > edge + 1) scroller.scrollLeft += left - pinW - 8;
    }
    var offset = pinOffset() + 12;
    var top = cell.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: listMotion() });
    cell.classList.add("cell-flash");
    window.setTimeout(function () { cell.classList.remove("cell-flash"); }, 150);
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
  function formatLabel(fmt) {
    const key = { video: "format_video", photo: "format_photo", album: "format_album", carousel: "format_carousel", text: "format_text" }[fmt];
    return key ? t(key) : "";
  }
  function snapshotBoxes() {
    var html = "<h2>" + esc(t("snap_title")) + "</h2><div class=\"snap-grid\">";
    (state.data.coverage || []).forEach(function (row) {
      if (row.brand && !brandOn(row.brand)) return;
      if (row.channel && !platformOn(row.channel)) return;
      var brand = (state.data.brands || []).find(function (item) { return item.id === row.brand; });
      var social = (state.data.social_accounts || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      var hold = (state.data.hold_snapshots || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      var ad = (state.data.ad_counts || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      var figure = "";
      var label = t("followers");
      if (social && social.metrics && social.metrics.followers) { figure = metric(social.metrics.followers); label = t("followers"); }
      else if (hold && hold.metrics && hold.metrics.followers) { figure = metric(hold.metrics.followers); label = t("followers"); }
      else if (ad && ad.metrics && ad.metrics.official_count) { figure = metric(ad.metrics.official_count); label = t("official"); }
      else if (social && social.metrics && social.metrics.posts_current) { figure = metric(social.metrics.posts_current); label = t("posts_now"); }
      else figure = esc(t("no_data_dash"));
      var status = statusLabel(row.status);
      html += '<article class="snap">' +
        '<div class="bhead">' + (brand ? brandLogo(brand) : "") + platformIcon(row.channel, channelName(row.channel)) + "</div>" +
        '<div class="big">' + figure + "</div>" +
        '<div class="lbl">' + esc(label) + "</div>" +
        '<div class="bhead"><strong>' + esc(brand ? brand.name : row.brand) + "</strong>" +
        (brand && brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") +
        ' <span class="hs">' + esc(status) + "</span></div></article>";
    });
    return html + "</div>";
  }
  function renderSnapshots() {
    var root = document.getElementById("snapshots");
    if (root) root.innerHTML = snapshotBoxes();
  }
  function sentimentName(name) {
    const bag = I18N[state.lang] || I18N.en;
    return bag["sent_" + name] || I18N.en["sent_" + name] || name;
  }

  function compareRow(label, builder) {
    const cells = selectedBrands().map(function (brand) {
      const entry = builder(brand.id);
      return '<div class="cell' + (brand.us ? " us" : "") + '"><span class="bn">' + esc(brand.name) + (brand.us ? " · " + esc(t("us")) : "") + "</span>" + (entry ? metric(entry) : nodata()) + "</div>";
    }).join("");
    return '<article class="crow"><div class="cl">' + esc(label) + '</div><div class="cells">' + cells + "</div></article>";
  }

  function compareRowsHtml(posts, comments, ads) {
    if (!selectedBrands().length) return "<p>" + nodata() + "</p>";
    let html = "";
    function of(list, brand, extra) {
      return list.filter(function (item) { return item.brand === brand && (!extra || extra(item)); });
    }
    html += compareRow(t("fb_posts"), function (brand) {
      return countMetric(of(posts, brand, function (item) { return item.kind === "post" && item.channel === "facebook"; }), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: "" };
      });
    });
    html += compareRow(t("x_mentions"), function (brand) {
      return countMetric(of(posts, brand, function (item) { return item.kind === "post" && item.channel === "x"; }), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: "" };
      });
    });
    html += compareRow(t("comments_saved"), function (brand) {
      return countMetric(of(comments, brand), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: String(item.title || "").slice(0, 60) };
      });
    });
    html += compareRow(t("ads_started"), function (brand) {
      return countMetric(of(ads, brand), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: "" };
      });
    });
    html += compareRow(t("reaction_sum"), function (brand) {
      return sumMetric(of(posts, brand, function (item) { return item.channel === "facebook"; }), function (item) {
        return item.metrics && item.metrics.reactions;
      });
    });
    html += compareRow(t("rounded_posts"), function (brand) {
      const rows = of(posts, brand, function (item) {
        return item.channel === "facebook" && item.metrics && item.metrics.reactions && !item.metrics.reactions.summable;
      });
      return countMetric(rows, function (item) {
        return item.metrics.reactions.sources[0];
      });
    });
    html += compareRow(t("x_likes"), function (brand) {
      return sumMetric(of(posts, brand, function (item) { return item.channel === "x"; }), function (item) {
        return item.metrics && item.metrics.likes;
      });
    });
    return html;
  }
  function accountCardsHtml() {
    let html = "";
    const accounts = (state.data.accounts || []).filter(snapVisible);
    if (!accounts.length) html += "<p>" + nodata() + "</p>";
    accounts.forEach(function (account) {
      const roleMap = (state.data.role_labels || {})[account.role] || null;
      const role = roleMap ? (state.lang === "th" ? roleMap.th : roleMap.en) : String(account.role || "").replace(/_/g, " ");
      const handle = account.handle ? "@" + account.handle : "";
      html += '<article class="card"><div class="post-top"><strong>' + esc(brandName(account.brand)) + "</strong><span>" + esc(handle) + "</span><span>" + (hasMeasurement(role) ? "" : esc(role)) + "</span></div>" +
        '<div class="mrow">' +
        '<span class="pair"><span class="k">' + esc(t("followers")) + "</span> " + metric(account.metrics.followers) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("following")) + "</span> " + metric(account.metrics.following) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("account_posts")) + "</span> " + metric(account.metrics.tweet_count) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("nov_posts")) + "</span> " + metric(account.metrics.nov_2026_brand_posts) + "</span>" +
        "</div><p>" + esc(t("last_post")) + " " + (account.last_post_at ? when(account.last_post_at) : nodata()) +
        (account.profile_url ? ' <a href="' + esc(account.profile_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>" : "") +
        "</p></article>";
    });
    return html;
  }
  function renderComparison(posts, comments, ads) {
    const root = document.getElementById("compare");
    if (!root) return;
    void posts;
    void comments;
    void ads;
    root.innerHTML = "<h2>" + esc(t("compare_title")) + "</h2><p class=\"hint\">" + esc(t("compare_hint")) + "</p>" +
      '<p><a href="#posts" data-goto="posts" data-goto-id="compare-rows">' + esc(t("freq_title")) + "</a></p>";
  }

  function renderCoverage(root) {
    let html = "<h2>" + esc(t("coverage_title")) + "</h2><p class=\"hint\">" + esc(t("coverage_note")) + "</p>";
    if (!state.data.sections.coverage || !state.data.coverage) {
      html += "<p>" + nodata() + " " + esc(t("no_coverage")) + "</p>";
      root.innerHTML = html;
      return;
    }
    const rows = state.data.coverage.filter(function (row) {
      if (row.brand && !brandOn(row.brand)) return false;
      if (row.channel && !platformOn(row.channel)) return false;
      return true;
    });
    if (!rows.length) {
      html += "<p>" + nodata() + " " + esc(t("filter_empty")) + "</p>";
      root.innerHTML = html;
      return;
    }
    function coverFigure(row) {
      var social = (state.data.social_accounts || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      var hold = (state.data.hold_snapshots || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      var ad = (state.data.ad_counts || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      if (social && social.metrics && social.metrics.followers) return metric(social.metrics.followers);
      if (hold && hold.metrics && hold.metrics.followers) return metric(hold.metrics.followers);
      if (ad && ad.metrics && ad.metrics.official_count) return metric(ad.metrics.official_count);
      if (social && social.metrics && social.metrics.posts_current) return metric(social.metrics.posts_current);
      return esc(t("no_data_dash"));
    }
    html += '<p class="caveat">' + esc(t("coverage_prev_note")) + "</p>";
    html += '<div class="table-scroll"><table class="resp" id="coverage-table"><thead><tr><th>' + esc(t("period")) + "</th><th>" + esc(t("brand")) + "</th><th>" + esc(t("channel")) + "</th><th>" + esc(t("status")) + "</th><th>" + esc(t("followers")) + "</th><th>" + esc(t("note")) + "</th><th>" + esc(t("source")) + "</th></tr></thead><tbody>";
    rows.forEach(function (row) {
      const reason = state.lang === "th" ? row.reason_th : row.reason_en;
      let reasonHtml = "";
      if (reason && !hasMeasurement(reason)) reasonHtml = esc(reason);
      else if (reason && row.evidence_url && row.collected_at && row.method) {
        reasonHtml = '<span class="ev" data-evidence="' + enc([{ url: row.evidence_url, collected_at: row.collected_at, method: row.method, label: "" }]) + '">' + esc(reason) + "</span>";
      }
      html += "<tr><td>" + esc(t("window_current")) + "</td><td>" + esc(brandName(row.brand)) + "</td><td>" + esc(channelName(row.channel)) + '</td><td><span class="pill ' + esc(row.status) + '">' + esc(statusLabel(row.status)) + "</span></td><td>" + coverFigure(row) + "</td><td>" + reasonHtml + "</td><td>" +
        (row.evidence_url ? '<a href="' + esc(row.evidence_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>" : "") + "</td></tr>";
    });
    const prevRows = (state.data.coverage_previous || []).filter(function (row) {
      if (row.brand && row.brand !== "all" && !brandOn(row.brand)) return false;
      if (row.channel && !platformOn(row.channel)) return false;
      return true;
    });
    prevRows.forEach(function (row) {
      const sources = row.source_url && String(row.source_url).indexOf("http") === 0 && row.collected_at
        ? [{ url: row.source_url, collected_at: row.collected_at, method: "coverage_previous.csv", label: row.status || "" }]
        : [];
      const statusKey = String(row.status || "").toLowerCase();
      const statusText = statusKey === "partial" ? t("status_partial") : statusKey === "complete" ? t("status_complete") : (statusKey === "no data" || statusKey === "no_data") ? t("no_data") : (row.status || t("no_data"));
      html += "<tr><td>" + esc(t("window_previous")) + "</td><td>" + esc(row.brand === "all" ? t("all") : brandName(row.brand)) + "</td><td>" + esc(channelName(row.channel)) + '</td><td><span class="pill ' + (statusKey === "partial" ? "partial" : esc(statusKey.replace(" ", "_"))) + '">' + esc(statusText) + "</span></td><td>" + esc(t("no_data_dash")) + "</td><td>" +
        (row.note ? sourcedText(row.note, sources) : "") + "</td><td>" +
        (row.source_url ? '<a href="' + esc(row.source_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>" : "") + "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += '<details><summary class="toggle" aria-expanded="false">' + esc(t("snapshots")) + "</summary>" + accountCardsHtml() + "</details>";
    root.innerHTML = html;
  }

  function renderTopPosts() {
    const root = document.getElementById("top-posts");
    if (!root) return;
    root.innerHTML = '<p><a href="#posts" data-goto="posts" data-goto-id="top-strip">' + esc(t("top_strip")) + "</a></p>";
  }
  function explorerPosts() {
    var bounds = contentBounds();
    return state.data.items.filter(function (item) {
      if (!countedPost(item)) return false;
      if (!itemPageOn(item)) return false;
      if (!platformOn(item.channel)) return false;
      if (!state.types.has(item.type)) return false;
      if (!productMatch(item)) return false;
      if (!dateIn(item.date, bounds.start, bounds.end)) return false;
      return true;
    });
  }
  function sumEngagement(posts) {
    var total = 0;
    var n = 0;
    var sources = [];
    posts.forEach(function (item) {
      var figure = engagementOf(item);
      if (!figure) return;
      total += Number(figure.display);
      n += 1;
      if (n <= 8) figure.sources.forEach(function (source) { sources.push(source); });
    });
    return { total: n ? oneDecimal(total) : "", n: n, sources: sources, listed: n > 0 && n <= 8 };
  }
  function engagementHtml(sum) {
    if (!sum.n) return nodata();
    if (sum.listed && sum.sources.length && sum.sources.every(goodSource)) {
      return metric({ display: sum.total, sources: sum.sources });
    }
    return "<span>" + esc(sum.total) + "</span>";
  }
  function itemUrlIndex() {
    var map = {};
    state.data.items.forEach(function (item) {
      if (!item.url) return;
      if (!map[item.url]) map[item.url] = [];
      map[item.url].push(item);
    });
    return map;
  }
  function alertDate(alert, index) {
    var best = "";
    (alert.evidence || []).forEach(function (url) {
      (index[url] || []).forEach(function (item) {
        if (item.date && item.date > best) best = item.date;
      });
    });
    if (!best) {
      var found = String(alert.title_en || "").match(/\d{4}-\d{2}-\d{2}/g);
      if (found && found.length) best = found[found.length - 1];
    }
    return best || String(alert.collected || "").slice(0, 10);
  }
  function canonicalKey(url) {
    var raw = String(url || "").split("#")[0];
    try {
      var parsed = new URL(raw);
      var path = parsed.pathname.replace(/\/+$/, "");
      return (parsed.hostname + path).toLowerCase();
    } catch (error) {
      return raw.split("?")[0].toLowerCase();
    }
  }
  function evidenceKeys(urls) {
    var keys = [];
    (urls || []).forEach(function (url) {
      var key = canonicalKey(url);
      if (key && keys.indexOf(key) === -1) keys.push(key);
    });
    return keys;
  }
  function buildIssueGroups() {
    var groups = {};
    function ensure(key) {
      if (!groups[key]) groups[key] = { key: key, alerts: [], items: [], replies: [], brand: "", link: "", severity: "", date: "" };
      return groups[key];
    }
    var rank = { high: 0, medium: 1, low: 2 };
    (((state.data.alerts || {}).alerts) || []).forEach(function (alert) {
      var keys = evidenceKeys(alert.evidence);
      var key = keys.length === 1 ? keys[0] : "alert:" + alert.id;
      var group = ensure(key);
      group.alerts.push(alert);
      group.brand = group.brand || alert.brand;
      group.link = group.link || ((alert.evidence || [])[0] || "");
      if (!group.severity || (rank[alert.severity] != null && rank[alert.severity] < rank[group.severity])) group.severity = alert.severity;
    });
    (state.data.items || []).forEach(function (item) {
      var key = canonicalKey(item.url);
      if (!key) return;
      if (item.type === "brand" && item.kind === "comment") {
        if (groups[key]) groups[key].replies.push(item);
        return;
      }
      if (!(item.label && (item.label.sentiment === "negative" || item.label.sentiment === "mixed"))) return;
      var group = groups[key];
      if (!group) {
        group = ensure(key);
        group.brand = item.brand;
        group.link = item.url;
        group.severity = severityOf(item);
      }
      group.items.push(item);
      if (!group.date || (item.date && item.date > group.date)) group.date = item.date || group.date;
    });
    var index = itemUrlIndex();
    Object.keys(groups).forEach(function (key) {
      var group = groups[key];
      if (!group.date) {
        group.alerts.forEach(function (alert) {
          var when = alertDate(alert, index);
          if (when && when > group.date) group.date = when;
        });
      }
      group.items.forEach(function (item) {
        if (item.date && item.date > group.date) group.date = item.date;
      });
    });
    return groups;
  }
  function issueKeySet() {
    var set = {};
    var groups = buildIssueGroups();
    Object.keys(groups).forEach(function (key) {
      if (key.indexOf("alert:") === 0) return;
      set[key] = true;
    });
    return set;
  }
  function machineTitle(text) {
    return /negative \(|positive \(|\(current,|\(previous,/.test(String(text || ""));
  }
  function alertQuote(group) {
    var i;
    for (i = 0; i < group.alerts.length; i += 1) {
      if (group.alerts[i].quote_th) return { text: group.alerts[i].quote_th, lang: "th" };
    }
    for (i = 0; i < group.items.length; i += 1) {
      var quote = group.items[i].label && group.items[i].label.evidence_quote;
      if (quote) return { text: quote, lang: /[\u0E00-\u0E7F]/.test(quote) ? "th" : "en" };
    }
    for (i = 0; i < group.items.length; i += 1) {
      var title = group.items[i].title || "";
      if (title && !machineTitle(title)) return { text: title, lang: /[\u0E00-\u0E7F]/.test(title) ? "th" : "en" };
    }
    return { text: "", lang: "en" };
  }
  function alertWhy(group, quote) {
    var why = "";
    group.alerts.forEach(function (alert) {
      if (why) return;
      var title = state.lang === "th" && alert.title_th ? alert.title_th : (alert.title_en || "");
      if (!title || machineTitle(title)) return;
      if (alert.translation_en && title.indexOf(alert.translation_en) !== -1) return;
      if (quote && title === quote) return;
      why = title;
    });
    return why;
  }
  function issueCard(group) {
    var urls = [];
    group.alerts.forEach(function (alert) { (alert.evidence || []).forEach(function (url) { urls.push(url); }); });
    if (group.link) urls.push(group.link);
    var sources = filePack(state.data.alerts, urls);
    var quote = alertQuote(group);
    var why = alertWhy(group, quote.text);
    var href = group.link || urls[0] || "";
    var html = '<article class="alert-card">';
    html += '<p class="alert-meta">';
    if (group.severity) html += '<span class="hs">' + esc(t(group.severity) || group.severity) + "</span> ";
    html += (group.date ? whenShort(group.date) : "") + "</p>";
    if (quote.text) html += '<p' + (quote.lang === "th" ? ' lang="th"' : "") + ">" + esc(quote.text) + "</p>";
    if (why) html += "<p>" + esc(why) + "</p>";
    html += '<p class="alert-foot">';
    if (href) html += '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a>";
    if (sources.length) html += sourcesLink(sources);
    html += "</p></article>";
    return html;
  }
  function alertGroups() {
    var groups = buildIssueGroups();
    var rank = { high: 0, medium: 1, low: 2 };
    return Object.keys(groups).map(function (key) { return groups[key]; }).filter(function (group) {
      return group.alerts.length;
    }).sort(function (a, b) {
      var severity = (rank[a.severity] == null ? 9 : rank[a.severity]) - (rank[b.severity] == null ? 9 : rank[b.severity]);
      if (severity) return severity;
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return a.key < b.key ? -1 : 1;
    });
  }
  function complaintOnlyGroups() {
    var groups = buildIssueGroups();
    return Object.keys(groups).map(function (key) { return groups[key]; }).filter(function (group) {
      return !group.alerts.length && group.items.length;
    });
  }
  function alertsByBrand(rows) {
    var order = (state.data.brands || []).map(function (brand) { return brand.id; });
    var html = "";
    order.forEach(function (id) {
      var mine = rows.filter(function (row) { return row.brand === id; });
      if (!mine.length) return;
      var brand = (state.data.brands || []).find(function (item) { return item.id === id; });
      html += '<h3 class="brand-head"><i class="swatch" style="background:' + (brand && brand.color ? brand.color : "#1A1814") + '"></i>' + (brand ? brandLogo(brand) : "") + esc(brand ? brand.name : id) + (brand && brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") + ' <span class="count">' + String(mine.length) + "</span></h3>";
      html += '<div class="alert-grid">' + mine.map(issueCard).join("") + "</div>";
    });
    rows.filter(function (row) { return order.indexOf(row.brand) === -1; }).forEach(function (row) {
      html += issueCard(row);
    });
    return html;
  }
  function renderAttention() {
    var root = document.getElementById("attention");
    if (!root) return;
    var rows = alertGroups();
    var html = "<h2>" + esc(t("alerts_title")) + "</h2>";
    html += "<p class=\"hint\">" + esc(t("alerts_count").replace("{n}", String((((state.data.alerts || {}).alerts) || []).length)).replace("{c}", String(rows.length))) + "</p>";
    if (!rows.length) {
      root.innerHTML = html + "<p>" + nodata() + "</p>";
      return;
    }
    html += alertsByBrand(rows);
    root.innerHTML = html;
  }
  function renderAllAlerts() {
    var root = document.getElementById("all-alerts");
    if (!root) return;
    var rows = alertGroups();
    var raw = (((state.data.alerts || {}).alerts) || []).length;
    var html = "<h2>" + esc(t("alerts_title")) + "</h2>";
    html += "<p>" + esc(t("alerts_count").replace("{n}", String(raw)).replace("{c}", String(rows.length))) + "</p>";
    html += "<p class=\"reading\">" + esc(t("dedupe_note")) + "</p>";
    html += alertsByBrand(rows);
    html += "<h2>" + esc(t("complaints_title")) + "</h2>";
    var complaints = complaintOnlyGroups();
    html += complaints.length ? '<div class="alert-grid">' + complaints.map(issueCard).join("") + "</div>" : "<p>" + nodata() + "</p>";
    root.innerHTML = html;
  }
  function pyRound(n, digits) {
    var factor = Math.pow(10, digits);
    var x = n * factor;
    var neg = x < 0;
    x = Math.abs(x);
    var floor = Math.floor(x + 1e-10);
    var diff = x - floor;
    var out;
    if (diff > 0.5 + 1e-8) out = floor + 1;
    else if (diff < 0.5 - 1e-8) out = floor;
    else out = (floor % 2 === 0) ? floor : floor + 1;
    return (neg ? -1 : 1) * out / factor;
  }
  function collectedDay() {
    return String((state.data.meta && state.data.meta.collected_date) || "").slice(0, 10);
  }
  function collectedSpan() {
    var min = "";
    var max = "";
    (state.data.items || []).forEach(function (item) {
      if (!countedPost(item)) return;
      var day = String(item.date || "").slice(0, 10);
      if (!day) return;
      if (!min || day < min) min = day;
      if (day > max) max = day;
    });
    return { start: min, end: max };
  }
  function rangeOutsideCollection(start, end) {
    var span = collectedSpan();
    if (!span.start || !span.end) return true;
    if (end && end < span.start) return true;
    if (start && start > span.end) return true;
    return false;
  }
  function todayIso() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }
  function addMonths(iso, months) {
    var parts = String(iso || "").slice(0, 10).split("-").map(Number);
    if (parts.length !== 3) return "";
    var date = new Date(Date.UTC(parts[0], parts[1] - 1 + months, parts[2]));
    if (!Number.isFinite(date.getTime())) return "";
    return date.toISOString().slice(0, 10);
  }
  function mondayOf(iso) {
    var p = String(iso).split("-").map(Number);
    var dt = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
    var delta = (dt.getUTCDay() + 6) % 7;
    dt.setUTCDate(dt.getUTCDate() - delta);
    return dt.toISOString().slice(0, 10);
  }
  function presetBounds(preset) {
    var end = collectedDay();
    if (!end) return { start: "", end: "" };
    if (preset === "week") return { start: mondayOf(end), end: end };
    if (preset === "last7") return { start: addDays(end, -6), end: end };
    if (preset === "last30") return { start: addDays(end, -29), end: end };
    if (preset === "year") return { start: addMonths(end, -12), end: end };
    if (preset === "all") return { start: "", end: "" };
    return { start: state.dateStart || "", end: state.dateEnd || "" };
  }
  function oneDate(iso) {
    var parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3) return "";
    var month = MONTHS[state.lang][Number(parts[1]) - 1] || "";
    var year = Number(parts[0]);
    if (state.lang === "th") year += 543;
    var day = String(Number(parts[2]));
    if (day.length < 2) day = "0" + day;
    return day + " " + month + " " + year;
  }
  function pickerLabel(start, end) {
    function one(iso) { return oneDate(iso); }
    if (!start && !end) return t("all_dates");
    if (!start || !end) return one(start || end);
    return one(start) + " – " + one(end);
  }
  function shiftCal(ym, months) {
    var p = String(ym || collectedDay().slice(0, 7)).split("-").map(Number);
    var dt = new Date(Date.UTC(p[0], (p[1] || 1) - 1 + months, 1));
    return dt.getUTCFullYear() + "-" + String(dt.getUTCMonth() + 1).padStart(2, "0");
  }
  function tablePlatform() {
    var fb = platformOn("facebook");
    var tt = platformOn("tiktok");
    if (fb && tt) return "all";
    if (fb) return "facebook";
    if (tt) return "tiktok";
    return "none";
  }
  function countedPost(item) {
    if (!item || item.kind !== "post") return false;
    var flag = String(item.in_tables == null || item.in_tables === "" ? "yes" : item.in_tables).trim().toLowerCase();
    if (flag !== "yes" && flag !== "true") return false;
    var plat = item.platform || "";
    if (plat !== "facebook" && plat !== "tiktok") return false;
    return !!item.page_column;
  }
  function tagYes(value) {
    if (value === true) return true;
    var text = String(value == null ? "" : value).trim().toLowerCase();
    return text === "yes" || text === "true";
  }
  function splitSemi(value) {
    return String(value || "").split(";").map(function (part) { return part.trim(); });
  }
  function productIdsOf(item) {
    return splitSemi(item && item.product_id).filter(Boolean);
  }
  function productMatch(item) {
    var picked = state.productIds;
    if (!picked || !picked.size) return true;
    var ids = productIdsOf(item);
    for (var i = 0; i < ids.length; i++) if (picked.has(ids[i])) return true;
    return false;
  }
  function productPill(item) {
    if (tagYes(item && item.tag_launch)) return '<p class="cw-pills"><span class="np-pill launch">' + esc(t("pill_launch")) + "</span></p>";
    if (tagYes(item && item.tag_new_product)) return '<p class="cw-pills"><span class="np-pill is-new">' + esc(t("pill_new")) + "</span></p>";
    return "";
  }
  var productCache = { data: null, list: null };
  function productCatalog() {
    if (productCache.data === state.data && productCache.list) return productCache.list;
    var map = {};
    (state.data.items || []).forEach(function (item) {
      var ids = splitSemi(item.product_id);
      var en = splitSemi(item.product_name_en);
      var th = splitSemi(item.product_name_th);
      var launch = tagYes(item.tag_launch);
      var day = String(item.date || "").slice(0, 10);
      ids.forEach(function (id, index) {
        if (!id) return;
        var row = map[id];
        if (!row) row = map[id] = { id: id, en: "", th: "", brand: "", launch: "" };
        if (!row.en && en[index]) row.en = en[index];
        if (!row.th && th[index]) row.th = th[index];
        if (!row.brand && item.brand) row.brand = item.brand;
        if (launch && day && (!row.launch || day < row.launch)) row.launch = day;
      });
    });
    var collected = collectedDay();
    var list = Object.keys(map).map(function (id) {
      var row = map[id];
      row.until = row.launch ? addMonths(row.launch, 3) : "";
      row.now = !!(row.launch && collected && row.launch <= collected && row.until >= collected);
      row.days = row.now ? daySpan(collected, row.until) - 1 : null;
      return row;
    }).filter(function (row) { return row.launch; });
    list.sort(function (a, b) {
      if (a.launch !== b.launch) return a.launch < b.launch ? 1 : -1;
      if (a.id < b.id) return -1;
      if (a.id > b.id) return 1;
      return 0;
    });
    productCache = { data: state.data, list: list };
    return list;
  }
  function productById(id) {
    var list = productCatalog();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function productName(row) {
    if (!row) return "";
    if (state.lang === "th") return row.th || row.en || row.id;
    return row.en || row.th || row.id;
  }
  function productButtonText() {
    var ids = state.productIds ? Array.from(state.productIds) : [];
    if (!ids.length) return t("filter_product");
    if (ids.length === 1) {
      var row = productById(ids[0]);
      return row ? productName(row) : ids[0];
    }
    return t("n_products").replace("{n}", String(ids.length));
  }
  function productPosts(id, platform) {
    var bounds = contentBounds();
    return (state.data.items || []).filter(function (item) {
      if (!countedPost(item)) return false;
      if (productIdsOf(item).indexOf(id) === -1) return false;
      if (!dateIn(item.date, bounds.start, bounds.end)) return false;
      if (platform && platform !== "all" && (item.platform || item.channel) !== platform) return false;
      return true;
    });
  }
  function newInRange() {
    var bounds = contentBounds();
    // All dates has no end, so it is judged on the collection date.
    var end = bounds.end || collectedDay();
    var rows = productCatalog().filter(function (row) {
      if (!row.launch || !row.until || !end) return false;
      if (row.launch > end || row.until < end) return false;
      return productPosts(row.id, "all").length >= 1;
    });
    if (state.productIds && state.productIds.size) {
      var live = {};
      rows.forEach(function (row) { live[row.id] = true; });
      Array.from(state.productIds).forEach(function (id) {
        if (!live[id]) state.productIds.delete(id);
      });
    }
    return rows;
  }
  function postIdentity(item) {
    return String((item && (item.id || item.url)) || "");
  }
  // same_content_group is optional CI data. A non-empty string marks one piece of
  // content. The same string on a Facebook post and a TikTok post means those two
  // posts are the same content. Missing or blank means CI has not marked it.
  function sameContentMarked(posts) {
    var groups = {};
    (posts || []).forEach(function (item) {
      if (!item || item.same_content_group == null) return;
      var key = String(item.same_content_group).trim();
      if (!key) return;
      var plat = item.platform || item.channel;
      if (plat !== "facebook" && plat !== "tiktok") return;
      if (!groups[key]) groups[key] = {};
      groups[key][plat] = true;
    });
    return Object.keys(groups).some(function (key) { return groups[key].facebook && groups[key].tiktok; });
  }
  window.__npSameContent = sameContentMarked;
  function countKey(posts, kind, key) {
    return posts.filter(function (item) {
      if (kind === "theme") return themesOf(item).indexOf(key) !== -1;
      return item.format4 === key;
    }).length;
  }
  function breakdownBox(title, kind, posts) {
    var keys = kind === "theme" ? THEME_ROWS : FORMAT_ROWS;
    var html = '<div class="np-box" data-kind="' + kind + '"><h3>' + esc(title) + "</h3><ul>";
    keys.forEach(function (key) {
      var n = countKey(posts, kind, key);
      var label = kind === "theme" ? esc(rowFace(key)) : formatName(key);
      html += '<li data-key="' + esc(key) + '" data-n="' + String(n) + '"><span class="np-lab">' + label + '</span><span class="np-n">' + esc(groupNum(String(n))) + "</span></li>";
    });
    return html + "</ul></div>";
  }
  function pastTimelineHtml(rows) {
    if (!rows.length) return '<p class="empty-line">' + esc(t("np_empty")) + "</p>";
    var min = rows[0].launch;
    var max = rows[0].until || rows[0].launch;
    rows.forEach(function (row) {
      if (row.launch && row.launch < min) min = row.launch;
      if (row.until && row.until > max) max = row.until;
    });
    var total = daySpan(min, max) - 1;
    if (total < 1) total = 1;
    var html = '<div class="np-time" data-from="' + esc(min) + '" data-to="' + esc(max) + '">';
    html += '<div class="np-scale"><span>' + esc(plainDate(min)) + "</span><span>" + esc(plainDate(max)) + "</span></div>";
    rows.forEach(function (row) {
      var brand = (state.data.brands || []).filter(function (entry) { return entry.id === row.brand; })[0];
      var color = (brand && brand.color) || "#1A1814";
      var offset = daySpan(min, row.launch) - 1;
      var dur = daySpan(row.launch, row.until) - 1;
      if (dur < 1) dur = 1;
      var left = (offset / total) * 100;
      var width = (dur / total) * 100;
      html += '<div class="np-time-row" data-product-id="' + esc(row.id) + '" data-launch="' + esc(row.launch) + '" data-until="' + esc(row.until) + '">';
      html += '<div class="np-time-name">' + (brand ? brandLogo(brand) : "") + "<strong>" + esc(productName(row)) + "</strong> <span>" + esc(plainDate(row.launch)) + "</span></div>";
      html += '<div class="np-track"><span class="np-bar" style="left:' + left + "%;width:" + width + "%;background:" + esc(color) + '"><span class="np-dot" style="background:' + esc(color) + '"></span></span></div>';
      html += "</div>";
    });
    return html + "</div>";
  }
  function shareCount(left, right) {
    var seen = {};
    left.forEach(function (id) { seen[id] = true; });
    var n = 0;
    right.forEach(function (id) { if (seen[id]) n += 1; });
    return n;
  }
  function togetherPhrase(name, n, identical) {
    var one = state.lang === "en" && Number(n) === 1;
    var key = identical ? (one ? "np_together_1" : "np_together") : (one ? "np_shared_1" : "np_shared");
    return t(key).replace("{name}", name).replace("{n}", groupNum(String(n)));
  }
  function newProductsHtml() {
    var catalog = productCatalog();
    var now = newInRange();
    var past = catalog.filter(function (row) { return !row.now; });
    var postsById = {};
    now.forEach(function (row) { postsById[row.id] = productPosts(row.id, "all"); });
    var maleeNow = now.some(function (row) { return row.brand === "malee"; });
    var html = "<h2>" + esc(t("np_title")) + "</h2>";
    html += '<p class="takeaway">' + esc(t("np_take")) + "</p>";
    if (!maleeNow) html += '<p class="np-malee" id="np-malee-line">' + esc(t("np_malee_none")) + "</p>";
    if (!now.length) html += '<p class="empty-line" id="np-empty">' + esc(t("np_none")) + "</p>";
    else {
      html += '<div class="np-grid">';
      now.forEach(function (row) {
        var posts = postsById[row.id];
        var keys = posts.map(postIdentity).filter(Boolean).sort();
        var fb = posts.filter(function (item) { return (item.platform || item.channel) === "facebook"; });
        var tt = posts.filter(function (item) { return (item.platform || item.channel) === "tiktok"; });
        var brand = (state.data.brands || []).filter(function (entry) { return entry.id === row.brand; })[0];
        html += '<article class="np-card" data-product-id="' + esc(row.id) + '" data-brand="' + esc(row.brand) + '" data-launch="' + esc(row.launch) + '" data-until="' + esc(row.until) + '" data-posts="' + String(posts.length) + '" data-fb="' + String(fb.length) + '" data-tt="' + String(tt.length) + '" data-post-keys="' + esc(keys.join(",")) + '" data-new="now" style="border-top-color:' + esc((brand && brand.color) || "#1A1814") + '">';
        html += '<div class="np-head">' + (brand ? brandLogo(brand) : "") + "<strong>" + esc(productName(row)) + "</strong></div>";
        html += '<p class="np-date">' + esc(t("np_launched").replace("{date}", plainDate(row.launch))) + "</p>";
        html += '<p class="np-count"><button type="button" class="np-num" data-np="' + esc(row.id + "|all") + '">' + esc(groupNum(String(posts.length))) + "</button> " + esc(postsWord(posts.length)) + "</p>";
        html += '<p class="np-split"><button type="button" class="np-num" data-np="' + esc(row.id + "|facebook") + '">' + esc(channelName("facebook")) + " " + esc(groupNum(String(fb.length))) + '</button><button type="button" class="np-num" data-np="' + esc(row.id + "|tiktok") + '">' + esc(channelName("tiktok")) + " " + esc(groupNum(String(tt.length))) + "</button></p>";
        now.forEach(function (other) {
          if (other.id === row.id) return;
          var otherKeys = (postsById[other.id] || []).map(postIdentity).filter(Boolean).sort();
          var shared = shareCount(keys, otherKeys);
          if (!shared) return;
          var identical = keys.length === otherKeys.length && shared === keys.length;
          html += '<p class="np-together" data-with="' + esc(other.id) + '" data-share="' + (identical ? "same" : "some") + '" data-n="' + String(shared) + '">' + esc(togetherPhrase(productName(other), shared, identical)) + "</p>";
        });
        if (sameContentMarked(posts)) html += '<p class="np-same">' + esc(t("np_same")) + "</p>";
        html += '<div class="np-stack">';
        html += breakdownBox(t("np_themes"), "theme", posts);
        html += breakdownBox(t("np_formats"), "format", posts);
        html += "</div></article>";
      });
      html += "</div>";
    }
    html += '<p class="np-past-row"><button type="button" id="past-toggle" aria-expanded="' + (state.pastOpen ? "true" : "false") + '" aria-controls="past-launches">' + esc(state.pastOpen ? t("np_past_hide") : t("np_past")) + "</button></p>";
    html += '<div id="past-launches"' + (state.pastOpen ? "" : " hidden") + ">" + pastTimelineHtml(past) + "</div>";
    return html;
  }
  function renderNewProducts() {
    var root = document.getElementById("new-products");
    if (!root) return;
    root.hidden = false;
    root.className = "sheet";
    root.innerHTML = newProductsHtml();
  }
  function productFilterHtml() {
    var now = newInRange();
    var open = !!state.productOpen;
    var picked = state.productIds && state.productIds.size;
    var html = '<div class="fg np-filter"><div class="np-drop">';
    html += '<button type="button" class="chip' + (picked ? " on" : "") + '" id="product-filter" aria-haspopup="true" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="product-menu">' + esc(productButtonText()) + " ▾</button>";
    html += '<div id="product-menu" class="np-menu"' + (open ? "" : " hidden") + ' role="group" aria-label="' + esc(t("filter_product")) + '">';
    html += '<button type="button" class="np-all' + (picked ? "" : " on") + '" data-product-all>' + esc(t("all")) + "</button>";
    html += '<div class="np-group" data-group="now">';
    now.forEach(function (row) {
      var on = state.productIds && state.productIds.has(row.id);
      html += '<label class="np-opt"><input type="checkbox" data-product-id="' + esc(row.id) + '" autocomplete="off"' + (on ? " checked" : "") + "> <span>" + esc(productName(row)) + "</span></label>";
    });
    return html + "</div></div></div></div>";
  }
  function themesOf(item) {
    var primary = item.theme4 || "";
    var out = [primary];
    var second = String(item.theme2 || "").trim();
    if (second && second !== primary) out.push(second);
    return out;
  }
  function rowsInRange(start, end, platform) {
    return (state.data.items || []).filter(function (item) {
      if (!countedPost(item)) return false;
      if (platform !== "all" && item.platform !== platform) return false;
      return dateIn(item.date, start, end);
    });
  }
  function facebookCoveragePartial(col) {
    var brandId = colBrand(col);
    var row = (state.data.coverage || []).filter(function (item) {
      return item.brand === brandId && item.channel === "facebook";
    })[0];
    return !row || row.status !== "complete";
  }
  function columnStatus(col, rows, platform) {
    var accounts = colAccounts(col).filter(function (acct) { return platform === "all" || platform === acct; });
    if (!accounts.length) return { status: "not_applicable", note: "no account of this page on this platform" };
    var n = rows.filter(function (item) { return item.page_column === col; }).length;
    var partial = accounts.indexOf("facebook") !== -1 && facebookCoveragePartial(col);
    if (n === 0 && partial) return { status: "no_data", note: "zero posts collected and Facebook coverage is partial, so zero cannot be told from a missed post" };
    return { status: "ok", note: partial ? "Facebook coverage partial: counts are a lower bound" : "" };
  }
  function partialFloors() {
    var floors = {};
    (state.data.coverage_previous || []).forEach(function (row) {
      if (row.channel !== "facebook" || row.status !== "partial") return;
      var match = String(row.note || "").match(/reaches back only to (\d{4}-\d{2}-\d{2})/);
      if (!match) return;
      var col = "";
      (state.data.social_accounts || []).some(function (acct) {
        if (acct.handle === row.handle && (acct.page_column || acct.brand_column)) {
          col = acct.page_column || acct.brand_column;
          return true;
        }
        return false;
      });
      if (!col && row.brand && colsForBrand(row.brand).length === 1) col = colsForBrand(row.brand)[0];
      if (!col && row.brand && pageCols().indexOf(row.brand) !== -1) col = row.brand;
      if (col) floors[col] = match[1];
    });
    return floors;
  }
  function columnPartial(col, start, platform) {
    if (platform !== "all" && platform !== "facebook") return false;
    var floor = partialFloors()[col];
    if (!floor) return false;
    if (!start) return true;
    return start < floor;
  }
  function shownCols() {
    return pageCols().filter(pageOn);
  }
  function avgOfVals(vals) {
    var nums = vals.filter(function (v) { return typeof v === "number"; });
    if (!nums.length) return "no data";
    var sum = 0;
    nums.forEach(function (n) { sum += n; });
    return pyRound(sum / nums.length, 1);
  }
  function signalForRow(malee, rivals, maleeStatus, rivalStatus) {
    var vals = {};
    signalRivals().forEach(function (col) {
      if (rivalStatus[col] === "not_applicable" || rivalStatus[col] === "hidden") return;
      vals[col] = rivals[col];
    });
    var keys = Object.keys(vals);
    var missing = keys.filter(function (col) { return vals[col] == null || rivalStatus[col] === "no_data"; });
    var out = { signal: "none", malee: malee, rivals_avg: null, ratio: null, diff: null, rivals_posting: null };
    if (malee == null || maleeStatus === "no_data" || maleeStatus === "not_applicable" || maleeStatus === "hidden") {
      out.signal = "no_data";
      return out;
    }
    if (missing.length || maleeStatus === "partial") {
      out.signal = "no_data";
      return out;
    }
    var nums = keys.map(function (col) { return vals[col]; });
    if (!nums.length) { out.signal = "no_data"; return out; }
    var sum = 0;
    nums.forEach(function (n) { sum += n; });
    var avg = pyRound(sum / nums.length, 1);
    var posting = nums.filter(function (n) { return n >= 1; }).length;
    out.rivals_avg = avg;
    out.rivals_posting = posting;
    out.diff = pyRound(avg - malee, 1);
    out.ratio = avg ? pyRound(malee / avg, 2) : null;
    if (malee <= GAP_RATIO_MAX * avg && (avg - malee) >= GAP_DIFF_MIN && posting >= GAP_RIVALS_POSTING_MIN) out.signal = "gap";
    else if (malee >= STRONG_RATIO_MIN * avg && (malee - avg) >= STRONG_DIFF_MIN) out.signal = "strong";
    else out.signal = "none";
    return out;
  }
  function buildCountTable(kind, start, end, platform) {
    var keys = kind === "theme" ? THEME_ROWS : FORMAT_ROWS;
    var cols = shownCols();
    if (platform === "none" || rangeOutsideCollection(start, end)) {
      return {
        empty: true,
        cols: cols,
        status: {},
        partial: {},
        rows: keys.concat(kind === "theme" ? ["total", "in_2_themes"] : ["total"]).map(function (key) {
          var cells = {};
          cols.forEach(function (col) { cells[col] = { value: "–", posts: [] }; });
          return { row: key, cells: cells, rivals_avg: "–", signal: { signal: "none" } };
        })
      };
    }
    var rowsAll = rowsInRange(start, end, platform);
    var rows = rowsAll.filter(productMatch);
    var status = {};
    var partial = {};
    pageCols().forEach(function (col) {
      status[col] = columnStatus(col, rowsAll, platform);
      partial[col] = columnPartial(col, start, platform);
    });
    function pick(item, key) {
      if (key === "total") return true;
      if (key === "in_2_themes") return themesOf(item).length === 2;
      if (kind === "theme") return themesOf(item).indexOf(key) !== -1;
      return item.format4 === key;
    }
    function cell(col, key) {
      var st = status[col].status;
      if (st !== "ok") return { value: st === "no_data" ? "no data" : "n/a", posts: [] };
      var posts = rows.filter(function (item) { return item.page_column === col && pick(item, key); });
      return { value: posts.length, posts: posts };
    }
    function add(key) {
      var cells = {};
      cols.forEach(function (col) { cells[col] = cell(col, key); });
      var rivalVals = signalRivals().filter(function (col) { return cols.indexOf(col) !== -1; }).map(function (col) { return cells[col].value; });
      var rivalStatus = {};
      var rivalCounts = {};
      signalRivals().forEach(function (col) {
        if (cols.indexOf(col) === -1) { rivalStatus[col] = "hidden"; rivalCounts[col] = null; return; }
        rivalStatus[col] = status[col].status;
        rivalCounts[col] = cells[col].value === "no data" || cells[col].value === "n/a" ? null : cells[col].value;
      });
      var maleeStatus = cols.indexOf("malee") === -1 ? "hidden" : status.malee.status;
      var maleeVal = cols.indexOf("malee") === -1 || !cells.malee || cells.malee.value === "no data" || cells.malee.value === "n/a" ? null : cells.malee.value;
      var signal = (key === "total" || key === "in_2_themes") ? { signal: "none" } : signalForRow(maleeVal, rivalCounts, maleeStatus, rivalStatus);
      return { row: key, cells: cells, rivals_avg: avgOfVals(rivalVals), signal: signal };
    }
    var outRows = keys.map(add);
    outRows.push(add("total"));
    if (kind === "theme") outRows.push(add("in_2_themes"));
    return { cols: cols, status: status, partial: partial, rows: outRows };
  }
  function maleeTone(count, avg) {
    if (typeof count !== "number" || typeof avg !== "number" || !(avg > 0)) return "";
    var c10 = Math.round(count * 10);
    var a10 = Math.round(avg * 10);
    if (Math.abs(c10 - a10) < COMPARE.gapOwn * 10) return "";
    if (c10 > a10) {
      if (c10 * COMPARE.ratioDen < a10 * COMPARE.ratioNum) return "";
      return "above";
    }
    if (c10 < a10) {
      if (c10 > 0 && a10 * COMPARE.ratioDen < c10 * COMPARE.ratioNum) return "";
      return "below";
    }
    return "";
  }
  function colHead(col) {
    return '<span class="bh">' + pageLogo(col) + "<span>" + esc(colLabel(col)) + "</span></span>";
  }
  function photoCard(x, y, w, h, back) {
    var sky = back || "#3D8FD6";
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="1.6" fill="' + sky + '"/>' +
      '<circle cx="' + (x + w * 0.28) + '" cy="' + (y + h * 0.32) + '" r="' + (h * 0.12) + '" fill="#F6D34A"/>' +
      '<path d="M' + x + " " + (y + h) + " L" + (x + w * 0.34) + " " + (y + h * 0.58) + " L" + (x + w * 0.55) + " " + (y + h * 0.78) + " L" + (x + w * 0.74) + " " + (y + h * 0.5) + " L" + (x + w) + " " + (y + h) + ' Z" fill="#3E9A4A"/>';
  }
  function lineIcon(kind) {
    if (kind !== "single_photo" && kind !== "multi_photo" && kind !== "video" && kind !== "text") return "";
    var body = kind === "multi_photo"
      ? '<rect x="3.2" y="1.4" width="12.2" height="9.2" rx="1.4" fill="#F0B429"/>' +
        '<rect x="1.2" y="4.2" width="12.2" height="9.2" rx="1.4" fill="#D5DEE7"/>' +
        photoCard(5.2, 7.2, 16.2, 14.2)
      : kind === "video"
      ? photoCard(2, 4.2, 20, 15.6) + '<path d="M9.2 8.6 L16.4 12 L9.2 15.4 Z" fill="#fff"/>'
      : kind === "text"
      ? '<rect x="3" y="3" width="18" height="18" rx="2" fill="#F6E7C1"/>' +
        '<rect x="6.2" y="7" width="11.6" height="1.7" rx="0.8" fill="#5C4A32"/>' +
        '<rect x="6.2" y="11" width="11.6" height="1.7" rx="0.8" fill="#C4A46A"/>' +
        '<rect x="6.2" y="15" width="7.4" height="1.7" rx="0.8" fill="#8A6A3B"/>'
      : photoCard(2, 4, 20, 16);
    return '<svg class="format-ico" viewBox="0 0 24 24" aria-hidden="true">' + body + "</svg>";
  }
  function formatName(key) {
    return lineIcon(key) + "<span>" + esc(rowLabel(key)) + "</span>";
  }
  function rowLabel(key) {
    return t("row_" + key);
  }
  var ROW_MARK = {
    trends_culture: "🔥 ",
    consumer_engagement: "💬 ",
    branding_storytelling: "🎬 ",
    sales_promotion: "💰 ",
    video: "🎥 ",
    text: "📝 "
  };
  function rowFace(key) {
    return (ROW_MARK[key] || "") + rowLabel(key);
  }
  function cellText(value) {
    if (value === "no data") return t("no_data");
    if (value === "n/a") return t("na");
    if (typeof value === "number") return groupNum(String(value));
    return groupNum(String(value));
  }
  function avgText(value) {
    if (typeof value !== "number") return cellText(value);
    return groupNum(value.toFixed(1));
  }
  function signalHtml(row, kind, under) {
    var sig = row.signal && row.signal.signal;
    if (sig !== "gap" && sig !== "strong") {
      if (sig === "no_data" && row.row !== "total" && row.row !== "in_2_themes") return '<span class="nodata' + (under ? " sig-under" : "") + '">' + esc(t("no_data")) + "</span>";
      return "";
    }
    var id = kind + "|" + row.row;
    var cls = "signal-pill " + sig + (under ? " sig-under" : "");
    var extra = under ? ' data-sig-under="1"' : "";
    return '<button type="button" class="' + cls + '" data-signal="' + esc(id) + '" data-cell="' + esc(id + "|signal") + '"' + extra + ">" + esc(t(sig === "gap" ? "signal_gap" : "signal_strong")) + "</button>";
  }
  function countCellHtml(kind, row, col, status) {
    var cell = row.cells[col];
    var id = kind + "|" + row.row + "|" + col;
    var cls = col === "malee" ? "pin-malee" : "";
    var inner = typeof cell.value === "number"
      ? '<button type="button" class="gap-num" data-cell="' + esc(id) + '" data-n="' + String(cell.value) + '">' + esc(cellText(cell.value)) + "</button>"
      : esc(cellText(cell.value));
    return '<td class="' + cls.trim() + '" data-cell="' + esc(id) + '" data-value="' + esc(cell.value) + '" data-status="' + esc(status || "") + '">' + inner + "</td>";
  }
  function notesFor(kind) {
    var notes = state.data.theme_notes || {};
    var bag = kind === "theme" ? (notes.themes || {}) : (notes.formats || {});
    var keys = kind === "theme" ? THEME_ROWS.concat(["in_2_themes"]) : FORMAT_ROWS;
    var html = '<details class="what-counts"><summary>📖 ' + esc(t("what_counts")) + "</summary><ul>";
    keys.forEach(function (key) {
      var note = key === "in_2_themes" ? (notes.second_theme || null) : bag[key];
      if (!note) return;
      var text = state.lang === "th" ? (note.th || note.en || "") : (note.en || note.th || "");
      html += "<li><strong>" + (kind === "format" ? esc(rowLabel(key)) : esc(rowFace(key))) + "</strong> " + esc(text);
      if (note.example_url) html += ' <a href="' + esc(note.example_url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a>";
      if (note.also_example_url) html += ' <a href="' + esc(note.also_example_url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a>";
      html += "</li>";
    });
    return html + "</ul></details>";
  }
  function countTableHtml(kind) {
    var bounds = contentBounds();
    var platform = tablePlatform();
    var built = buildCountTable(kind, bounds.start, bounds.end, platform);
    var title = kind === "theme" ? "🧩 " + t("themes_title") : "🗂️ " + t("formats_title");
    var grp = kind === "format" ? "4.75rem" : "0px";
    var nameW = kind === "format" ? "7.5rem" : "9.5rem";
    var tone = "takeaway_none";
    if (built.empty) tone = "empty_range";
    else if (built.rows.some(function (row) { return row.signal && row.signal.signal === "gap"; })) tone = "takeaway_gap";
    else if (built.rows.some(function (row) { return row.signal && row.signal.signal === "strong"; })) tone = "takeaway_strong";
    var html = '<section class="sheet" id="' + kind + '-block"><h2>' + esc(title) + "</h2>";
    html += '<p class="takeaway">' + esc(t(tone)) + "</p>";
    html += '<div class="count-scroll table-scroll"><table class="count-table" id="' + kind + '-table" data-kind="' + kind + '" style="--grp-w:' + grp + ';--name-w:' + nameW + '"><thead><tr>';
    if (kind === "format") html += '<th class="pin-span" colspan="2"></th>';
    else html += '<th class="pin-name"></th>';
    built.cols.forEach(function (col) {
      var note = built.partial[col] ? '<span class="partial-note">' + esc(t("partial")) + "</span>" : "";
      var cls = col === "malee" ? ' class="pin-malee"' : "";
      html += "<th" + cls + ">" + colHead(col) + note + "</th>";
    });
    html += '<th>' + esc(t("col_avg")) + '</th><th class="sig-col">' + esc(t("col_signal")) + "</th></tr></thead><tbody>";
    function rowHtml(row, extra) {
      var thick = row.row === "total" ? " thick" : "";
      var grey = row.row === "in_2_themes" ? " row-extra" : "";
      var bold = row.row === "total" ? " row-total" : "";
      html += '<tr class="' + (extra || "") + thick + grey + bold + '" data-row="' + esc(row.row) + '">';
      if (kind === "format" && row.row === "single_photo") {
        html += '<th class="pin-grp" rowspan="2">' + esc(t("row_photo")) + "</th>";
        html += '<th class="pin-name">' + formatName(row.row) + signalHtml(row, kind, true) + "</th>";
      } else if (kind === "format" && row.row === "multi_photo") {
        html += '<th class="pin-name">' + formatName(row.row) + signalHtml(row, kind, true) + "</th>";
      } else if (kind === "format") {
        html += '<th class="pin-name pin-span" colspan="2">' + formatName(row.row) + signalHtml(row, kind, true) + "</th>";
      } else {
        html += '<th class="pin-name">' + esc(rowFace(row.row)) + signalHtml(row, kind, true) + "</th>";
      }
      built.cols.forEach(function (col) {
        var st = built.status[col] ? built.status[col].status : "no_data";
        html += countCellHtml(kind, row, col, st);
      });
      var avgId = kind + "|" + row.row + "|rivals_avg";
      var avgShown = avgText(row.rivals_avg);
      var avgInner = typeof row.rivals_avg === "number"
        ? '<button type="button" class="gap-num" data-cell="' + esc(avgId) + '" data-n="' + String(row.rivals_avg) + '">' + esc(avgShown) + "</button>"
        : esc(avgShown);
      html += '<td data-cell="' + esc(avgId) + '" data-value="' + esc(row.rivals_avg) + '">' + avgInner + "</td>";
      html += '<td class="sig-col" data-signal-for="' + esc(kind + "|" + row.row) + '" data-signal="' + esc((row.signal && row.signal.signal) || "") + '">' + signalHtml(row, kind, false) + "</td></tr>";
    }
    built.rows.forEach(function (row) {
      if (kind === "format" && row.row === "single_photo") rowHtml(row, "photo");
      else if (kind === "format" && row.row === "multi_photo") rowHtml(row, "photo-2");
      else rowHtml(row, "");
    });
    html += "</tbody></table></div>";
    html += notesFor(kind);
    html += "</section>";
    return html;
  }
  function postsForCount(kind, rowKey, col) {
    var bounds = contentBounds();
    var platform = tablePlatform();
    if (platform === "none") return [];
    var rowsAll = rowsInRange(bounds.start, bounds.end, platform);
    var rows = rowsAll.filter(productMatch);
    function pick(item) {
      if (rowKey === "total") return true;
      if (rowKey === "in_2_themes") return themesOf(item).length === 2;
      if (kind === "theme") return themesOf(item).indexOf(rowKey) !== -1;
      return item.format4 === rowKey;
    }
    return rows.filter(function (item) {
      if (!pick(item)) return false;
      if (col === "rivals_avg" || col === "signal") {
        if (item.page_column === "malee") return false;
        if (!pageOn(item.page_column)) return false;
        var st = columnStatus(item.page_column, rowsAll, platform).status;
        return st === "ok";
      }
      return item.page_column === col;
    });
  }
  function dateIn(date, start, end) {
    if (!start && !end) return true;
    var day = String(date || "").slice(0, 10);
    if (!day) return false;
    if (start && day < start) return false;
    if (end && day > end) return false;
    return true;
  }
  function daySpan(start, end) {
    var a = String(start).split("-").map(Number);
    var b = String(end).split("-").map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000) + 1;
  }
  function contentBounds() {
    if (state.datePreset && state.datePreset !== "custom") {
      var preset = presetBounds(state.datePreset);
      state.dateStart = preset.start;
      state.dateEnd = preset.end;
      return preset;
    }
    return { start: state.dateStart || "", end: state.dateEnd || "" };
  }
  function previousBounds(bounds) {
    if (!bounds.start || !bounds.end) return null;
    var n = daySpan(bounds.start, bounds.end);
    if (!n || n < 1) return null;
    var end = addDays(bounds.start, -1);
    return { start: addDays(end, -(n - 1)), end: end, n: n };
  }
  function rangePhrase(start, end) {
    if (!start && !end) return t("all_dates");
    if (!start || !end) return fmtDate(start || end);
    var a = start.split("-");
    var b = end.split("-");
    var era = state.lang === "th" ? " ค.ศ." : " CE";
    var ma = MONTHS[state.lang][Number(a[1]) - 1];
    var mb = MONTHS[state.lang][Number(b[1]) - 1];
    if (a[0] === b[0] && a[1] === b[1]) return Number(a[2]) + "–" + Number(b[2]) + " " + mb + " " + b[0] + era;
    if (a[0] === b[0]) return Number(a[2]) + " " + ma + "–" + Number(b[2]) + " " + mb + " " + b[0] + era;
    return fmtDate(start) + " – " + fmtDate(end);
  }
  function isOwnedPost(item) {
    return countedPost(item);
  }
  function passContentFilters(item) {
    if (!itemPageOn(item)) return false;
    if (!platformOn(item.channel)) return false;
    if (!state.types.has(item.type)) return false;
    if (!productMatch(item)) return false;
    return true;
  }
  function ownedIn(bounds) {
    return state.data.items.filter(function (item) {
      return isOwnedPost(item) && passContentFilters(item) && dateIn(item.date, bounds.start, bounds.end);
    });
  }
  function fbPartial(brandId) {
    return (state.data.coverage || []).some(function (row) {
      return row.brand === brandId && row.channel === "facebook" && row.status === "partial";
    });
  }
  function fbPartialCol(col) {
    var handles = (state.data.social_accounts || []).filter(function (row) {
      return (row.page_column || row.brand_column || row.brand) === col && row.channel === "facebook";
    }).map(function (row) { return row.handle; });
    if (handles.length) {
      return (state.data.coverage_previous || []).some(function (row) {
        return row.channel === "facebook" && row.status === "partial" && handles.indexOf(row.handle) !== -1;
      });
    }
    return fbPartial(colBrand(col));
  }
  function signedCount(n) {
    if (n > 0) return "+" + String(n);
    if (n < 0) return "−" + String(Math.abs(n));
    return "0";
  }
  function openContentDrawer(title, posts) {
    var shown = posts.slice(0, 80);
    var html = '<div class="pop-h"><strong>' + esc(title) + '</strong><button type="button" class="ghost" id="pop-close">' + esc(t("close")) + "</button></div>";
    html += "<p>" + String(posts.length) + " " + esc(postsWord(posts.length)) + (posts.length > shown.length ? " · " + esc(t("showing_n").replace("{n}", String(shown.length)).replace("{all}", String(posts.length))) : "") + "</p>";
    if (!posts.length) html += "<p>" + esc(t("thin").replace("{n}", "0")) + "</p>";
    shown.forEach(function (item) {
      html += "<article><p>" + esc(brandName(item.brand)) + " · " + esc(channelName(item.channel)) + " · " + esc(fmtShort(item.date) || t("no_data")) + "</p>";
      if (item.title) html += '<p class="pop-title">' + esc(String(item.title).slice(0, 140)) + "</p>";
      if (item.url) html += '<p><a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a></p>";
      html += "<p><span class=\"k\">" + esc(t("collected")) + '</span> <span class="when">' + esc(plainDate(item.collected_at) || t("no_data")) + "</span></p></article>";
    });
    var back = document.getElementById("drawer-back");
    pop.className = "src-pop";
    pop.innerHTML = html;
    pop.hidden = false;
    if (back) back.hidden = false;
    pinned = true;
    var close = document.getElementById("pop-close");
    if (close) close.focus();
  }
  function ownedScoped(bounds, brandId) {
    return state.data.items.filter(function (item) {
      if (!isOwnedPost(item)) return false;
      if (brandId && item.brand !== brandId) return false;
      if (!platformOn(item.channel)) return false;
      if (!state.types.has(item.type)) return false;
      return dateIn(item.date, bounds.start, bounds.end);
    });
  }
  function viewsPhrase(posts) {
    var sum = 0;
    var any = false;
    var facebook = false;
    posts.forEach(function (item) {
      if (item.channel === "facebook") facebook = true;
      var n = metricNumber(item, ["views"]);
      if (n == null) return;
      sum += n;
      any = true;
    });
    if (!any) return "– " + t("views");
    var text = compactCount(sum) + " " + t("views");
    if (facebook) text += " (" + t("views_partial") + ")";
    return text;
  }
  function summarySide(label, posts, rangeEmpty) {
    var likes = 0;
    var anyLikes = false;
    posts.forEach(function (item) {
      var n = metricNumber(item, ["likes", "reactions"]);
      if (n == null) return;
      likes += n;
      anyLikes = true;
    });
    var likeText = anyLikes ? compactCount(likes) : "–";
    var countBit = !posts.length && rangeEmpty ? t("no_data") : String(posts.length) + " " + postsWord(posts.length);
    return label + " " + countBit + " · " + likeText + " " + t("likes") + " · " + viewsPhrase(posts);
  }
  function selectedBrandChip() {
    var ids = pageCols();
    var on = ids.filter(pageOn);
    if (on.length === ids.length) return "all";
    if (on.length === 1) return on[0];
    return "";
  }
  function focusHtml() {
    var bounds = contentBounds();
    var prev = previousBounds(bounds);
    var posts = ownedIn(bounds);
    var prevPosts = prev ? ownedIn(prev) : [];
    var prevKnown = !!(prev && state.data.items.some(function (item) { return isOwnedPost(item) && dateIn(item.date, prev.start, prev.end); }));
    var html = '<section class="sec" id="focus-strip"><h2><span class="em">🏷️</span>' + esc(t("focus_title")) + "</h2>";
    html += '<p class="hint">' + esc(t("focus_change_note")) + "</p>";
    html += '<div class="focus-row">';
    var rangeEmpty = rangeOutsideCollection(bounds.start, bounds.end);
    pageCols().forEach(function (col) {
      var mine = posts.filter(function (item) { return item.page_column === col; });
      var fb = mine.filter(function (item) { return item.channel === "facebook"; }).length;
      var tt = mine.filter(function (item) { return item.channel === "tiktok"; }).length;
      var us = pageUs(col);
      html += '<article class="focus-card" data-brand="' + esc(col) + '" data-total="' + String(mine.length) + '" style="border-top-color:' + esc(pageColor(col)) + '">';
      html += '<div class="bhead">' + pageLogo(col) + "<strong>" + esc(colLabel(col)) + "</strong>" + (us ? '<span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</div>";
      if (rangeEmpty) {
        html += "<p>" + nodata() + "</p>";
      } else if (!mine.length) {
        html += "<p>" + esc(t("focus_zero")) + "</p>";
        if (fbPartialCol(col)) html += '<p class="hint">' + esc(t("focus_partial")) + "</p>";
      } else {
        html += '<p class="big"><strong>' + groupNum(String(mine.length)) + "</strong> " + esc(postsWord(mine.length)) + "</p>";
      }
      if (!rangeEmpty) html += '<p class="split"><span data-plat="facebook" data-n="' + String(fb) + '">' + esc(channelName("facebook")) + " <strong>" + groupNum(String(fb)) + '</strong></span><span data-plat="tiktok" data-n="' + String(tt) + '">' + esc(channelName("tiktok")) + " <strong>" + groupNum(String(tt)) + "</strong></span></p>";
      if (prev && prevKnown) {
        var before = prevPosts.filter(function (item) { return item.page_column === col; }).length;
        var diff = mine.length - before;
        var tone = us ? (diff < 0 ? "down" : diff > 0 ? "up" : "flat") : "neutral";
        var arrow = diff < 0 ? "▼ " : diff > 0 ? "▲ " : "";
        var word = diff < 0 ? t("word_down") : diff > 0 ? t("word_up") : t("word_flat");
        html += '<p class="focus-move"><span class="delta ' + tone + '">' + arrow + esc(signedCount(diff)) + " " + esc(word) + '</span><span class="focus-vs">' + esc(t("focus_vs").replace("{n}", String(prev.n))) + "</span></p>";
      } else if (prev) {
        html += "<p>" + nodata() + "</p>";
      }
      html += "</article>";
    });
    html += "</div></section>";
    return html;
  }
  function praiseBucket(rows) {
    var topicCount = {};
    PRAISE_TOPICS.forEach(function (pair) { topicCount[pair[0]] = 0; });
    var listed = 0;
    var other = 0;
    rows.forEach(function (item) {
      var topics = (item.label && item.label.topics) || [];
      var any = false;
      PRAISE_TOPICS.forEach(function (pair) {
        if (topics.indexOf(pair[0]) !== -1) {
          topicCount[pair[0]] += 1;
          any = true;
        }
      });
      if (any) listed += 1;
      else other += 1;
    });
    return { total: rows.length, listed: listed, other: other, topics: topicCount };
  }
  function praiseTable(title, groups, kind) {
    var html = "<h3>" + esc(title) + "</h3>";
    html += '<div class="table-scroll"><table class="praise-table"><thead><tr><th></th>';
    state.data.brands.forEach(function (brand) {
      html += '<th style="box-shadow:inset 0 -3px 0 ' + esc(brand.color || "#1A1814") + '">' + brandLogo(brand) + " " + esc(brand.name) + "</th>";
    });
    html += "</tr></thead><tbody>";
    function cells(read, tint) {
      var row = "";
      state.data.brands.forEach(function (brand) {
        var bucket = groups[brand.id];
        var n = read(bucket);
        var mark = tint && brand.us && n > 0 ? " praise-own-neg" : "";
        row += '<td class="' + mark + '">' + String(n) + "</td>";
      });
      return row;
    }
    html += "<tr><th>" + esc(kind === "pos" ? t("praise_pos") : t("praise_neg")) + "</th>";
    state.data.brands.forEach(function (brand) {
      var bucket = groups[brand.id];
      var tint = kind === "neg" && brand.us && bucket.total > 0 ? " praise-own-neg" : "";
      html += '<td class="' + tint + '"><span data-total="' + String(bucket.total) + '" data-listed="' + String(bucket.listed) + '" data-other="' + String(bucket.other) + '">' + String(bucket.total) + "</span>";
      if (bucket.total) html += ' <button type="button" class="gap-num" data-praise="' + esc(brand.id + "|" + kind) + '">' + esc(t("evidence")) + "</button>";
      html += "</td>";
    });
    html += "</tr>";
    PRAISE_TOPICS.forEach(function (pair) {
      html += "<tr><th>" + esc(t(pair[1])) + "</th>" + cells(function (bucket) { return bucket.topics[pair[0]]; }, kind === "neg") + "</tr>";
    });
    html += "<tr><th>" + esc(t("praise_other")) + "</th>" + cells(function (bucket) { return bucket.other; }, kind === "neg") + "</tr>";
    html += "</tbody></table></div>";
    return html;
  }
  function praiseHtml() {
    var rows = state.data.items.filter(function (item) {
      return item.label && (item.label.window || item.window) === "current" && itemPageOn(item);
    });
    var posGroups = {};
    var negGroups = {};
    var presenter = {};
    state.data.brands.forEach(function (brand) {
      var mine = rows.filter(function (item) { return item.brand === brand.id; });
      posGroups[brand.id] = praiseBucket(mine.filter(function (item) { return item.label.sentiment === "positive" && !item.label.presenter_only; }));
      negGroups[brand.id] = praiseBucket(mine.filter(function (item) { return item.label.sentiment === "negative"; }));
      presenter[brand.id] = mine.filter(function (item) { return item.label.sentiment === "positive" && item.label.presenter_only; }).length;
    });
    var html = '<section id="praise-block"><h2>' + esc(t("praise_title")) + "</h2>";
    html += '<p class="hint">' + esc(t("praise_window")) + "</p>";
    html += '<p class="hint">' + esc(t("praise_rule")) + "</p>";
    html += praiseTable(t("praise_people"), posGroups, "pos");
    html += praiseTable(t("praise_complain"), negGroups, "neg");
    html += "<h3>" + esc(t("praise_presenter")) + "</h3>";
    html += '<div class="table-scroll"><table class="praise-table"><thead><tr><th></th>';
    state.data.brands.forEach(function (brand) {
      html += '<th style="box-shadow:inset 0 -3px 0 ' + esc(brand.color || "#1A1814") + '">' + brandLogo(brand) + " " + esc(brand.name) + "</th>";
    });
    html += "</tr></thead><tbody><tr><th>" + esc(t("praise_presenter")) + "</th>";
    state.data.brands.forEach(function (brand) { html += "<td>" + String(presenter[brand.id]) + "</td>"; });
    html += "</tr></tbody></table></div></section>";
    return html;
  }

  function placeOuter(id, html) {
    var el = document.getElementById(id);
    if (!el || !html) return;
    el.outerHTML = html;
  }
  function renderExplorer() {
    if (!document.getElementById("focus-strip") && !document.getElementById("explorer")) return;
    var ownedFeed = sortFeed(explorerPosts());
    placeOuter("focus-strip", focusHtml());
    placeOuter("theme-block", countTableHtml("theme"));
    placeOuter("format-block", countTableHtml("format"));
    var drill = document.getElementById("drill-host");
    if (drill) drill.innerHTML = drillHtml("posts");
    placeOuter("top-strip", topStrip(ownedFeed));
    placeOuter("content-feed", feedBlock(ownedFeed));
    renderNewProducts();
    var praise = document.getElementById("praise-host");
    if (praise) praise.innerHTML = '<details id="praise-wrap"><summary class="toggle" aria-expanded="false">' + esc(t("praise_title") || "Praise") + "</summary>" + praiseHtml() + "</details>";
    fitCaptions();
    if (state.scrollAnalysis) {
      reveal(document.getElementById("cw-top-detail"));
      state.scrollAnalysis = false;
    }
  }
  function fitCaptions() {
    document.querySelectorAll(".cw-feed .cw-cap").forEach(function (el) {
      var node = el;
      while (node && node !== document.body) {
        if (node.hidden) return;
        node = node.parentElement;
      }
      var button = el.parentElement && el.parentElement.querySelector(".cw-more");
      if (!button) return;
      if (el.classList.contains("open")) { button.hidden = false; return; }
      button.hidden = el.scrollHeight <= el.clientHeight + 2;
    });
  }
  function renderThemeRules() {
    var root = document.getElementById("theme-rules");
    if (root) root.innerHTML = "";
  }

  function activityBag(brand, windowName) {
    const file = ((state.data.recommendations || {}).activity_by_brand) || {};
    return (file[brand] || {})[windowName] || {};
  }
  function windowPosts(brand, channel, windowName) {
    return state.data.items.filter(function (item) {
      if (item.kind !== "post" || item.brand !== brand || item.channel !== channel) return false;
      if ((item.window || "") !== windowName) return false;
      if (channel === "x" && item.official) return false;
      return true;
    });
  }
  function storedCount(brand, channel, windowName, field) {
    const stored = activityBag(brand, windowName)[field];
    if (stored == null || stored === "") return nodata();
    const rows = windowPosts(brand, channel, windowName);
    if (Number(stored) === rows.length && rows.length) {
      const sources = rows.map(postSource).filter(goodSource);
      if (sources.length === rows.length) return metric({ display: String(stored), sources: sources });
    }
    if (Number(stored) === 0 && !rows.length) {
      const source = accountSource(brand, channel, "0 " + field + " stored for the " + windowName + " window");
      if (source && goodSource(source)) return metric({ display: "0", sources: [source] });
    }
    const rec = ((state.data.recommendations || {}).recommendations || []).find(function (row) { return row.id === "brand-share-of-voice"; });
    const sources = filePack(state.data.recommendations, rec ? rec.evidence : []);
    if (!sources.length) return esc(String(stored)) + ' <span class="unverified">' + esc(t("unverified")) + "</span>";
    return metric({ display: String(stored), sources: sources });
  }
  function storedPlain(brand, windowName, field, recId) {
    const stored = activityBag(brand, windowName)[field];
    if (stored == null || stored === "") return nodata();
    const rec = ((state.data.recommendations || {}).recommendations || []).find(function (row) { return row.id === recId; });
    const sources = filePack(state.data.recommendations, rec ? rec.evidence : []);
    if (!sources.length) return esc(String(stored));
    return metric({ display: String(stored), sources: sources });
  }
  function fillHtml(key, map) {
    return esc(t(key)).replace(/\{(\w+)\}/g, function (_match, name) {
      return map[name] == null ? "" : map[name];
    });
  }
  function clearOverviewCharts() {
    (state.overviewCharts || []).forEach(function (chart) { chart.destroy(); });
    state.overviewCharts = [];
  }
  function renderLegend() {
    const root = document.getElementById("legend");
    if (!root) return;
    let html = '<ul class="legend">';
    pageCols().forEach(function (col) {
      html += "<li>" + pageLogo(col) + '<i class="sw" style="background:' + esc(pageColor(col)) + '"></i><span>' + esc(colLabel(col)) + "</span>" +
        (pageUs(col) ? '<span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</li>";
    });
    html += '</ul><p class="legend-note"><span class="delta up">▲ + ' + esc(t("word_up")) + '</span><span class="delta down">▼ − ' + esc(t("word_down")) + "</span><span>" + esc(t("legend_status")) + "</span></p>";
    root.innerHTML = html;
  }
  function renderWhat() {
    const meta = state.data.meta || {};
    const win = (meta.windows || {}).current || {};
    const label = state.lang === "th" ? (win.label_th || "") : (win.label_en || "");
    const era = state.lang === "th" ? " ค.ศ." : " CE";
    const el = document.getElementById("what");
    if (el) {
      el.textContent = [t("eyebrow"), label + era, t("collected") + " " + fmtDate(meta.collected_date), meta.timezone || ""].filter(Boolean).join(" · ");
    }
  }
  function renderFilterBadge() {
    const defaults = (state.data.meta || {}).defaults || {};
    let n = 0;
    if (!allPagesOn()) n += 1;
    if (state.channel !== "all") n += 1;
    if ((state.from || "") !== (defaults.date_from || "") || (state.to || "") !== (defaults.date_to || "")) n += 1;
    if (state.types.size !== state.data.types.length) n += 1;
    const badge = document.getElementById("filter-badge");
    if (!badge) return;
    badge.hidden = n === 0;
    badge.textContent = String(n);
  }
  function renderVerdicts() {
    const root = document.getElementById("verdicts");
    if (!root || typeof Chart === "undefined") return;
    clearOverviewCharts();
    const names = state.data.brands.map(function (brand) { return brand.name; });
    const fbNow = state.data.brands.map(function (brand) { return activityBag(brand.id, "current").fb_posts; });
    const maleeFb = storedCount("malee", "facebook", "current", "fb_posts");
    const tipcoFb = storedCount("tipco", "facebook", "current", "fb_posts");
    const cocoEng = storedPlain("cocomax", "current", "fb_engagement", "brand-share-of-voice");
    const maleeEng = storedPlain("malee", "current", "fb_engagement", "brand-share-of-voice");
    const maleePrev = storedCount("malee", "facebook", "previous", "fb_posts");
    const cocoFb = storedCount("cocomax", "facebook", "current", "fb_posts");
    const ifFb = storedCount("if", "facebook", "current", "fb_posts");
    const maleeTt = storedCount("malee", "tiktok", "current", "tiktok_posts");
    const tipcoTt = storedCount("tipco", "tiktok", "current", "tiktok_posts");
    const tipcoViews = storedPlain("tipco", "current", "tiktok_views", "brand-share-of-voice");
    const models = fixedScoreModels();
    const maleeModel = models.filter(function (row) { return row.brand.us; })[0];
    const ranked = models.filter(function (row) { return row.headline && row.headline.score != null; })
      .slice().sort(function (a, b) { return b.headline.score - a.headline.score; });
    const leader = ranked[0];
    let html = "";
    html += '<article class="verdict"><div class="reading"><div class="verdict-box flat"><h2>' + esc(t("v1_title")) + "</h2>" +
      '<p><button type="button" data-verdict="1">' + esc(t("show_list")) + "</button></p>" +
      '<p class="keyline">' + tipcoFb + " " + esc(postsWord(tipcoFb)) + " · " + esc(brandName("tipco")) + " / " + maleeFb + " " + esc(postsWord(maleeFb)) + " · " + esc(brandName("malee")) + "</p></div>" +
      "<ul><li>" + fillHtml("v1_find", { tipco: tipcoFb, malee: maleeFb }) + "</li>" +
      "<li>" + fillHtml("v1_why", { coco: cocoEng, maleeEng: maleeEng }) + "</li>" +
      "<li>" + esc(t("v1_act")) + "</li></ul>" +
      '<p><a href="#posts" data-goto="posts" data-goto-id="explorer">' + esc(t("see_evidence")) + "</a></p>" +
      '<p class="fixed-note">' + esc(t("filters_fixed")) + "</p></div></article>";
    html += '<article class="verdict"><div class="reading"><div class="verdict-box flat"><h2>' + esc(t("v2_title")) + "</h2>" +
      '<p><button type="button" data-verdict="2">' + esc(t("show_list")) + "</button></p>" +
      '<p class="keyline">' + maleeFb + " " + esc(t("now_word")) + " · " + maleePrev + " " + esc(t("in_october")) + "</p></div>" +
      "<ul><li>" + fillHtml("v2_find", { now: maleeFb, prev: maleePrev }) + "</li>" +
      "<li>" + fillHtml("v2_why", { tipco: tipcoFb, coco: cocoFb, ifn: ifFb }) + "</li>" +
      "<li>" + esc(t("v2_act")) + "</li></ul>" +
      '<p><a href="#scores" data-goto="scores" data-goto-id="weekly-posts">' + esc(t("see_evidence")) + "</a></p>" +
      '<p class="fixed-note">' + esc(t("filters_fixed")) + "</p></div></article>";
    html += '<article class="verdict"><div class="reading"><div class="verdict-box flat"><h2>' + esc(t("v3_title")) + "</h2>" +
      '<p><button type="button" data-verdict="3">' + esc(t("show_list")) + "</button></p>" +
      '<p class="keyline">' + maleeTt + " " + esc(postsWord(maleeTt)) + " · TikTok / " + tipcoTt + "</p></div>" +
      "<ul><li>" + fillHtml("v3_find", { tt: maleeTt, tipcoTt: tipcoTt, tipcoFb: tipcoFb }) + "</li>" +
      "<li>" + fillHtml("v3_why", { views: tipcoViews }) + "</li>" +
      "<li>" + esc(t("v3_act")) + "</li></ul>" +
      '<p><a href="#scores" data-goto="scores" data-goto-id="weekly-posts">' + esc(t("see_evidence")) + "</a></p>" +
      '<p class="fixed-note">' + esc(t("filters_fixed")) + "</p></div></article>";
    const scoreHtml = maleeModel ? scoreButton(maleeModel.headline, "malee", activeMode() === "without" ? "nofan" : "all") : nodata();
    const deltaHtml = maleeModel && maleeModel.part ? (function () {
      var part = maleeModel.part;
      var arrow = part.diff < 0 ? "▼ " : part.diff > 0 ? "▲ " : "";
      var word = part.diff < 0 ? t("word_down") : part.diff > 0 ? t("word_up") : t("word_flat");
      var star = part.low ? ' <span class="star" title="' + esc(t("indicative")) + '">*</span>' : "";
      var flag = part.low ? ' <span class="unverified">' + esc(t("unverified")) + "</span>" : "";
      return arrow + metric({ display: part.shown, sources: part.sources }) + " " + esc(word) + star + flag;
    })() : nodata();
    const prevScore = maleeModel && maleeModel.prev && maleeModel.prev.score != null ? scoreButton(maleeModel.prev, "malee", "prev") : nodata();
    const highHtml = leader ? scoreButton(leader.headline, leader.brand.id, "high") : nodata();
    var verdictTone = maleeModel && maleeModel.part && maleeModel.part.diff < 0 ? "down" : maleeModel && maleeModel.part && maleeModel.part.diff > 0 ? "up" : "flat";
    html += '<details id="verdict-4-more"><summary class="toggle" aria-expanded="false">' + esc(t("more_detail")) + "</summary>";
    html += '<article class="verdict"><div class="reading"><div class="verdict-box ' + verdictTone + '"><h2>' + briefingHtml(models) + "</h2>" +
      '<p><button type="button" data-verdict="4">' + esc(t("show_list")) + "</button></p>" +
      '<p class="keyline">' + scoreHtml + " " + deltaHtml + "</p></div>" +
      "<ul><li>" + fillHtml("v4_find", { score: scoreHtml, prev: prevScore }) + "</li>" +
      "<li>" + fillHtml("v4_why", { name: leader ? esc(leader.brand.name) : "", high: highHtml }) + "</li>" +
      "<li>" + esc(t("v4_act")) + "</li></ul>" +
      '<p><a href="#scores" data-goto="scores" data-goto-id="score-sentiment">' + esc(t("see_evidence")) + "</a></p>" +
      '<p class="fixed-note">' + esc(t("filters_fixed")) + "</p></div></article></details>";
    html += drillHtml("overview");
    root.innerHTML = html;
  }
  function unlabelledCommentCount() {
    return (state.data.items || []).filter(function (item) {
      return item.kind === "comment" && item.channel === "facebook" && !item.label;
    }).length;
  }
  function renderQa() {
    const root = document.getElementById("qa");
    if (!root) return;
    const caveatTh = [
      "ตัวอย่างคอมเมนต์เฟซบุ๊กถูกจำกัดที่ประมาณ 10 รายการต่อโพสต์ และเฉพาะโพสต์ใน fb_posts.csv ดังนั้นปริมาณคอมเมนต์เฟซบุ๊กเป็นตัวอย่าง ไม่ใช่ยอดทั้งหมด",
      "ปริมาณ X ของมาลีน้อย (ช่วงนี้ 16 ช่วงก่อน 29) การเปลี่ยนความรู้สึกสุทธิบนฐานนี้ไม่มีนัยสำคัญทางสถิติ",
      "เฟซบุ๊กช่วงก่อนของ Tipco Health Society และโคโค่แม็กเก็บได้บางส่วน (ฟีดตั้งแต่วันที่ 27 ต.ค. และ 20 ต.ค.) ดังนั้นตัวอย่างคอมเมนต์ช่วงก่อนจึงบางกว่า"
    ];
    const bag = ((state.data.recommendations || {}).activity_by_brand) || {};
    const partials = [];
    Object.keys(bag).forEach(function (id) {
      const text = ((bag[id] || {}).previous || {}).fb_coverage;
      if (text) partials.push(brandName(id) + ": " + text);
    });
    let html = "<h2>" + esc(t("qa_title")) + "</h2>";
    html += agreementBar();
    html += '<details><summary class="toggle" aria-expanded="false">' + esc(t("how_adds")) + "</summary>";
    html += "<p class=\"reading\">" + esc(t("score_rule")) + "</p>";
    (state.data.brands || []).forEach(function (brand) {
      var rows = windowRows(activeMode(), "current").filter(function (item) { return item.brand === brand.id; });
      html += "<h3>" + esc(brand.name) + "</h3>" + addsLine(rows);
    });
    html += "</details>";
    html += "<h3>" + esc(t("month_title")) + "</h3><p class=\"reading\">" + esc(fillCutoff("heat_rule")) + ' <span class="unverified">' + esc(t("unverified")) + "</span></p>";
    html += "<p class=\"reading\">" + esc(t("window_truth")) + "</p>";
    var unlabelled = unlabelledCommentCount();
    if (unlabelled) html += "<p class=\"reading\">" + esc(t("unlabelled_note").replace("{n}", String(unlabelled))) + ' <span class="unverified">' + esc(t("unverified")) + "</span></p>";
    html += "<p class=\"reading\">" + esc(t("labels_new_note")) + "</p>";
    html += "<p class=\"reading\">" + esc(t("thumbs_note")) + "</p>";
    html += "<p class=\"reading\">" + esc(t("caption_limit")) + "</p>";
    html += "<p class=\"reading\">" + esc(t("dedupe_note")) + "</p>";
    html += "<h3>" + esc(t("derived_title")) + '</h3><p class="prose reading">' + esc(t("derived_body")) + "</p>";
    html += "<h3>" + esc(t("partial_title")) + '</h3><p class="prose reading">' + esc(t("partial_intro")) + "</p>";
    if (partials.length) html += "<ul class=\"reading\">" + partials.map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("") + "</ul>";
    html += "<h3>" + esc(t("caveat_title")) + '</h3><ul class="reading">' +
      "<li>" + esc(t("caveat_x")) + "</li><li>" + esc(t("caveat_comments")) + "</li><li>" + esc(t("caveat_ads")) + "</li><li>" + esc(t("caveat_labels")) + "</li></ul>";
    const caveats = (((state.data.recommendations || {}).sentiment || {}).caveats) || [];
    if (caveats.length) {
      html += '<ul class="reading">' + caveats.map(function (line, index) {
        const shown = state.lang === "th" && caveatTh[index] ? caveatTh[index] : line;
        return "<li>" + esc(shown) + "</li>";
      }).join("") + "</ul>";
    }
    root.innerHTML = html;
  }
  function accountPageCol(row) {
    if (!row) return "";
    return row.page_column || row.brand_column || "";
  }
  function followerSnap(col, channel) {
    var rows = channel === "x"
      ? (state.data.accounts || []).filter(function (row) {
        if (row.channel !== "x") return false;
        var id = accountPageCol(row);
        if (id) return id === col;
        return row.brand === col || (row.brand === colBrand(col) && colsForBrand(row.brand).length === 1);
      })
      : (state.data.social_accounts || []).filter(function (row) {
        if (row.channel !== channel) return false;
        var id = accountPageCol(row);
        if (id) return id === col;
        return row.brand === col || (row.brand === colBrand(col) && colsForBrand(row.brand).length === 1);
      });
    if (!rows.length) return null;
    var sum = 0;
    var any = false;
    rows.forEach(function (row) {
      var n = numMetric(row.metrics && row.metrics.followers);
      if (n != null) { sum += n; any = true; }
    });
    return any ? sum : null;
  }
  function platformPosts(col, channel) {
    if (channel === "instagram") return [];
    var bounds = contentBounds();
    return state.data.items.filter(function (item) {
      var itemCol = item.page_column || item.brand_column || "";
      if (itemCol) {
        if (itemCol !== col) return false;
      } else if (!(item.brand === colBrand(col) && colsForBrand(item.brand).length === 1)) {
        return false;
      }
      if (!dateIn(item.date, bounds.start, bounds.end) || !passContentFilters(item)) return false;
      if (channel === "facebook" || channel === "tiktok") return countedPost(item) && (item.platform || item.channel) === channel;
      if (item.kind !== "post" || item.channel !== channel) return false;
      if (channel === "x" && !item.official) return false;
      return true;
    });
  }
  function sumPresent(posts, keys) {
    var sum = 0;
    var any = false;
    posts.forEach(function (item) {
      keys.forEach(function (key) {
        var n = numMetric(item.metrics && item.metrics[key]);
        if (n != null) { sum += n; any = true; }
      });
    });
    return any ? sum : null;
  }
  function avgOf(posts) {
    if (!posts.length) return null;
    var sum = sumPresent(posts, ["likes", "reactions", "comments", "shares"]);
    if (sum == null) return null;
    return Math.round((sum / posts.length) * 10) / 10;
  }
  function bxpRows() {
    return pageCols().filter(pageOn).map(function (id) {
      var brand = { id: id, name: colLabel(id), us: pageUs(id), color: pageColor(id), logo: colBrand(id) };
      var cells = {};
      ["facebook", "tiktok", "x"].forEach(function (channel) {
        var posts = platformPosts(id, channel);
        cells[channel] = {
          posts: posts,
          fol: followerSnap(id, channel),
          postN: posts.length,
          likes: posts.length ? sumPresent(posts, ["likes", "reactions"]) : 0,
          views: channel === "facebook" || channel === "x" ? null : (posts.length ? sumPresent(posts, ["views"]) : 0),
          avg: avgOf(posts)
        };
      });
      cells.instagram = { fol: followerSnap(id, "instagram"), posts: [] };
      var all = cells.facebook.posts.concat(cells.tiktok.posts, cells.x.posts);
      cells.total = {
        posts: all,
        fol: [cells.facebook.fol, cells.tiktok.fol, cells.x.fol, cells.instagram.fol].reduce(function (sum, n) { return n == null ? sum : (sum || 0) + n; }, null),
        postN: all.length,
        likes: all.length ? sumPresent(all, ["likes", "reactions"]) : 0,
        views: (cells.facebook.views == null || cells.tiktok.views == null || cells.x.views == null) ? null : cells.facebook.views + cells.tiktok.views + cells.x.views,
        avg: avgOf(all)
      };
      return { brand: brand, cells: cells };
    });
  }
  function bxpTake(rows) {
    function best(channel, field) {
      var top = null;
      rows.forEach(function (row) {
        var n = row.cells[channel] && row.cells[channel][field];
        if (typeof n !== "number") return;
        if (!top || n > top.n) top = { n: n, name: row.brand.name };
      });
      return top;
    }
    var fb = best("facebook", "likes");
    var tt = best("tiktok", "views");
    if (!fb || !tt) return t("followers_note");
    var likes = groupNum(String(fb.n));
    var views = groupNum(String(tt.n));
    if (fb.name === tt.name) return t("bxp_take_one").replace("{name}", fb.name).replace("{likes}", likes).replace("{views}", views);
    return t("bxp_take_two").replace("{fb}", fb.name).replace("{likes}", likes).replace("{tt}", tt.name).replace("{views}", views);
  }
  function bxpText(value) {
    if (value == null || value === "") return "–";
    return groupNum(value);
  }
  function renderBxp() {
    var roots = [document.getElementById("bxp"), document.getElementById("bxp-overview")].filter(Boolean);
    if (!roots.length) return;
    var rows = bxpRows();
    var key = state.bxpSort || "";
    if (key) {
      var parts = key.split(":");
      var dir = parts[2] === "asc" ? 1 : -1;
      rows.sort(function (a, b) {
        var left = a.cells[parts[0]][parts[1]];
        var right = b.cells[parts[0]][parts[1]];
        left = left == null ? -1 : left;
        right = right == null ? -1 : right;
        return (left - right) * dir;
      });
    }
    var allGroups = [["facebook", "Facebook"], ["tiktok", "TikTok"], ["x", "X"], ["instagram", "Instagram"], ["total", t("total_h")]];
    var phone = window.matchMedia("(max-width: 800px)").matches;
    var groups = phone ? allGroups.filter(function (group) { return group[0] === (state.bxpGroup || "facebook"); }) : allGroups;
    var html = '<div class="sheet"><h2><span class="em">📊</span>' + esc(t("bxp_title")) + "</h2>";
    html += '<p class="takeaway">' + esc(bxpTake(rows)) + "</p>";
    html += '<p><button type="button" class="bxp-csv">' + esc(t("download")) + "</button></p>";
    html += '<div class="bxp-switch" role="group" aria-label="' + esc(t("filter_platform")) + '">';
    allGroups.forEach(function (group) {
      var on = (state.bxpGroup || "facebook") === group[0];
      html += '<button type="button" data-bxp-group="' + esc(group[0]) + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(group[1]) + "</button>";
    });
    html += "</div>";
    html += '<p class="hint bxp-scroll-hint">' + esc(t("bxp_scroll_hint")) + "</p>";
    html += '<div class="table-wrap"><table class="bxp" data-group="' + esc(phone ? (state.bxpGroup || "facebook") : "all") + '"><thead><tr><th class="sticky">' + esc(t("brand")) + "</th>";
    groups.forEach(function (group) {
      var span = group[0] === "instagram" ? 1 : 5;
      var icon = group[0] === "total" ? "" : platformIcon(group[0], group[1]);
      var wall = group[0] === "facebook" || group[0] === "tiktok" || group[0] === "instagram" ? " block-start" : "";
      html += '<th class="plat grp-start' + wall + '" colspan="' + span + '">' + icon + esc(group[1]) + "</th>";
    });
    html += "</tr><tr><th class=\"sticky\"></th>";
    groups.forEach(function (group) {
      var fields = group[0] === "instagram" ? [["fol", t("fol")]] : [["fol", t("fol")], ["postN", t("col_posts")], ["likes", t("likes_h")], ["views", t("views_h")], ["avg", t("avg_h")]];
      fields.forEach(function (field, index) {
        var token = group[0] + ":" + field[0];
        var active = state.bxpSort.indexOf(token + ":") === 0;
        var dir = active && state.bxpSort.slice(-3) === "asc" ? "ascending" : active ? "descending" : "none";
        var arrow = dir === "ascending" ? "▲" : dir === "descending" ? "▼" : "↕";
        var wall = index === 0 && (group[0] === "facebook" || group[0] === "tiktok" || group[0] === "instagram") ? " block-start" : "";
        html += '<th class="' + (index === 0 ? "grp-start" : "") + wall + '" aria-sort="' + dir + '"><button type="button" data-bxp-sort="' + esc(token) + '">' + esc(field[1]) + ' <span aria-hidden="true">' + arrow + "</span></button></th>";
      });
    });
    html += "</tr></thead><tbody>";
    var outside = rangeOutsideCollection(contentBounds().start, contentBounds().end);
    rows.forEach(function (row) {
      html += '<tr class="' + (row.brand.us ? "bxp-us" : "") + '"><th class="sticky"><span class="bn">' + brandLogo(row.brand) + "<span>" + esc(row.brand.name) + "</span>" + (row.brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</span></th>";
      groups.forEach(function (group) {
        var cell = row.cells[group[0]];
        var fields = group[0] === "instagram" ? ["fol"] : ["fol", "postN", "likes", "views", "avg"];
        fields.forEach(function (field, index) {
          var value = field === "postN" ? cell.postN : cell[field];
          var text = bxpText(field === "fol" ? cell.fol : value);
          var wall = index === 0 && (group[0] === "facebook" || group[0] === "tiktok" || group[0] === "instagram") ? " block-start" : "";
          var edge = (index === 0 ? "grp-start" : "") + wall;
          if (outside && field !== "fol") {
            html += '<td class="' + edge + '">–</td>';
            return;
          }
          html += '<td class="' + edge + '"><button type="button" class="bxp-num" data-bxp="' + esc(row.brand.id + "|" + group[0] + "|" + field) + '">' + esc(text) + "</button></td>";
        });
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    html += '<p class="hint">' + esc(t("window_caption").replace("{w}", rangePhrase(contentBounds().start, contentBounds().end))) + "</p>";
    html += '<p class="hint">' + esc(t("avg_note")) + " " + esc(t("followers_note")) + " " + esc(t("views_partial")) + "</p>";
    html += accountStatusHtml();
    html += "</div>";
    roots.forEach(function (root) { root.innerHTML = html; });
  }
  function accountStatusHtml() {
    var rows = (state.data.coverage || []).filter(function (row) {
      if (row.brand && !brandOn(row.brand)) return false;
      if (row.channel && !platformOn(row.channel)) return false;
      return true;
    });
    if (!rows.length) return "";
    var html = '<details class="account-status"><summary class="toggle" aria-expanded="false">' + esc(t("snap_title")) + "</summary><table class=\"resp\"><thead><tr><th>" + esc(t("brand")) + "</th><th>" + esc(t("channel")) + "</th><th>" + esc(t("status")) + "</th></tr></thead><tbody>";
    rows.forEach(function (row) {
      html += "<tr><td>" + esc(brandName(row.brand)) + "</td><td>" + esc(channelName(row.channel)) + "</td><td>" + esc(statusLabel(row.status)) + "</td></tr>";
    });
    return html + "</tbody></table><p class=\"hint\">" + esc(t("followers_note")) + "</p></details>";
  }
  function renderActionBrief() {
    var root = document.getElementById("action-brief");
    if (!root) return;
    var file = state.data.recommendations;
    var recs = ((file && file.recommendations) || []).slice().sort(function (a, b) {
      var rank = { high: 0, medium: 1, low: 2 };
      return (rank[a.severity] == null ? 9 : rank[a.severity]) - (rank[b.severity] == null ? 9 : rank[b.severity]);
    });
    var html = "<h2>" + esc(t("actions_title")) + "</h2>";
    if (!recs.length) { root.innerHTML = html + "<p>" + nodata() + "</p>"; return; }
    html += '<ol class="action-lines">';
    recs.forEach(function (rec, index) {
      var custom = ACTION_TITLES[rec.id];
      var title = custom ? (state.lang === "th" ? custom.th : custom.en) : (state.lang === "th" && rec.title_th ? rec.title_th : (rec.title_en || ""));
      var now = ((rec.actions || {}).now || [])[0];
      var why = now ? lineFor(now) : "";
      html += "<li><span>" + String(index + 1) + ".</span><span><strong>" + esc(title) + "</strong> " + esc(why) + ' <a href="#notes" data-goto="notes" data-goto-id="action-' + esc(rec.id) + '">' + esc(t("see_detail")) + "</a></span></li>";
    });
    html += "</ol>";
    root.innerHTML = html;
  }
  function datePopHtml(bounds) {
    if (!state.dateOpen) return "";
    var ym = state.calMonth || String(bounds.start || collectedDay()).slice(0, 7);
    state.calMonth = ym;
    var parts = ym.split("-").map(Number);
    var first = new Date(Date.UTC(parts[0], parts[1] - 1, 1));
    var startPad = (first.getUTCDay() + 6) % 7;
    var html = '<div class="date-pop" id="date-pop" role="dialog" aria-label="' + esc(t("filter_date")) + '"><div class="chips">';
    [["week", "preset_week"], ["last7", "preset_last7"], ["last30", "preset_last30"], ["year", "preset_year"]].forEach(function (pair) {
      var on = state.datePreset === pair[0];
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-date-preset="' + pair[0] + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(t(pair[1])) + "</button>";
    });
    html += '</div><div class="cal-nav">';
    html += '<button type="button" data-cal="year-prev" aria-label="' + esc(t("cal_prev_year")) + '">«</button>';
    html += '<button type="button" data-cal="month-prev" aria-label="' + esc(t("cal_prev_month")) + '">‹</button>';
    html += "<strong>" + esc((MONTHS[state.lang][parts[1] - 1] || "") + " " + parts[0]) + "</strong>";
    html += '<button type="button" data-cal="month-next" aria-label="' + esc(t("cal_next_month")) + '">›</button>';
    html += '<button type="button" data-cal="year-next" aria-label="' + esc(t("cal_next_year")) + '">»</button></div><div class="cal-grid">';
    String(t("cal_dow") || "").split(",").forEach(function (name) { html += "<span>" + esc(name) + "</span>"; });
    var cursor = new Date(first.getTime());
    cursor.setUTCDate(cursor.getUTCDate() - startPad);
    var i;
    for (i = 0; i < 42; i += 1) {
      var iso = cursor.toISOString().slice(0, 10);
      var out = cursor.getUTCMonth() !== parts[1] - 1;
      var inRange = bounds.start && bounds.end && iso >= bounds.start && iso <= bounds.end;
      var edge = iso === bounds.start || iso === bounds.end;
      html += '<button type="button" data-day="' + iso + '" class="' + (out ? "out " : "") + (inRange ? "in-range " : "") + (edge ? "is-edge" : "") + '">' + String(cursor.getUTCDate()) + "</button>";
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    return html + "</div></div>";
  }
  function compactLine(bounds) {
    var dates = pickerLabel(bounds.start, bounds.end);
    var presetMap = { week: "preset_week", last7: "preset_last7", last30: "preset_last30", year: "preset_year", all: "preset_all" };
    var preset = presetMap[state.datePreset] ? t(presetMap[state.datePreset]) : "";
    var dateBit = "📅 " + dates + (preset ? " · " + preset : "");
    var ids = pageCols();
    var on = ids.filter(pageOn);
    var brandBit = on.length === ids.length ? t("all") : on.map(colLabel).join(", ");
    var platBit = t("all");
    if (state.channel !== "all") {
      var names = ["facebook", "tiktok", "x"].filter(platformOn).map(channelName);
      platBit = names.join(", ") || t("all");
    }
    var productBit = !state.productIds || !state.productIds.size ? t("all") : productButtonText();
    return '<span class="cs">📅 ' + esc(dates + (preset ? " · " + preset : "")) + '</span><span class="cs"><span class="ck">' + esc(t("filter_brand")) + "</span> " + esc(brandBit) + '</span><span class="cs"><span class="ck">' + esc(t("filter_platform")) + "</span> " + esc(platBit) + '</span><span class="cs"><span class="ck">' + esc(t("filter_product")) + "</span> " + esc(productBit) + "</span>";
  }
  function renderSiteBar() {
    var pin = document.getElementById("filter-pin");
    var root = document.getElementById("site-bar");
    if (!root || !pin) return;
    var bounds = contentBounds();
    var shownDates = state.datePreset === "all" ? collectedSpan() : bounds;
    var pinHtml = '<div class="bar-pin-row">';
    pinHtml += '<button type="button" class="filter-summary" id="filter-summary" aria-expanded="' + (state.filtersOpen ? "true" : "false") + '">' + compactLine(bounds) + "</button>";
    pinHtml += '<button type="button" id="reset">🔄 ' + esc(t("reset")) + "</button>";
    if (state.backNav) pinHtml += '<button type="button" id="back-chip">' + esc(t("back")) + "</button>";
    pinHtml += "</div>";
    pin.innerHTML = pinHtml;
    var brandsAll = allPagesOn();
    var html = '<div class="site-chips"><div class="wrap filter-band">';
    html += '<div class="fg dates" role="group" aria-label="' + esc(t("filter_date")) + '"><span class="fg-k">📅 ' + esc(t("filter_date")) + "</span>";
    html += '<label class="date-box"><span class="sr">' + esc(t("from")) + '</span><input id="date-open" class="dv" type="date" data-preset="' + esc(state.datePreset || "custom") + '" data-start="' + esc(shownDates.start || "") + '" data-end="' + esc(shownDates.end || "") + '" value="' + esc(shownDates.start || "") + '"><span class="dtxt" aria-hidden="true">' + esc(oneDate(shownDates.start)) + "</span></label>";
    html += '<label class="date-box"><span class="sr">' + esc(t("to")) + '</span><input id="date-end" class="dv" type="date" value="' + esc(shownDates.end || "") + '"><span class="dtxt" aria-hidden="true">' + esc(oneDate(shownDates.end)) + "</span></label>";
    html += '<span class="data-asof" id="data-asof">' + esc(t("data_asof").replace("{date}", plainDate(collectedDay()))) + "</span>";
    html += '<div class="join" role="group">';
    [["week", "preset_week"], ["last7", "preset_last7"], ["last30", "preset_last30"], ["year", "preset_year"], ["all", "preset_all"]].forEach(function (pair) {
      var on = state.datePreset === pair[0];
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-date-preset="' + pair[0] + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(t(pair[1])) + "</button>";
    });
    html += "</div>";
    html += '<span id="content-dates" hidden>' + esc(pickerLabel(bounds.start, bounds.end)) + "</span></div>";
    html += '<div class="fg" role="group" aria-label="' + esc(t("filter_brand")) + '"><span class="fg-k">🏷️ ' + esc(t("filter_brand")) + "</span>";
    html += '<button type="button" class="chip' + (brandsAll ? " on" : "") + '" data-content-brand="all" aria-pressed="' + (brandsAll ? "true" : "false") + '">' + esc(t("all")) + "</button>";
    pageCols().forEach(function (col) {
      var on = pageOn(col);
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-content-brand="' + esc(col) + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(colLabel(col)) + "</button>";
    });
    html += "</div>";
    html += '<div class="fg" role="group" aria-label="' + esc(t("filter_platform")) + '"><span class="fg-k">📱 ' + esc(t("filter_platform")) + "</span>";
    html += '<button type="button" class="chip' + (state.channel === "all" ? " on" : "") + '" data-content-platform="all" aria-pressed="' + (state.channel === "all" ? "true" : "false") + '">' + esc(t("all")) + "</button>";
    [["facebook", channelName("facebook")], ["tiktok", channelName("tiktok")]].forEach(function (pair) {
      var on = platformOn(pair[0]);
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-content-platform="' + pair[0] + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(pair[1]) + "</button>";
    });
    html += '<button type="button" class="chip" data-content-platform="instagram" disabled aria-disabled="true">' + esc(channelName("instagram")) + " · " + esc(t("not_collected")) + "</button>";
    var xOn = platformOn("x");
    html += '<button type="button" class="chip' + (xOn ? " on" : "") + '" data-content-platform="x" aria-pressed="' + (xOn ? "true" : "false") + '">' + esc(channelName("x")) + "</button></div>";
    html += productFilterHtml();
    if (state.filtersOpen) html += '<p class="filter-done-row"><button type="button" id="filters-done">' + esc(t("filters_done")) + "</button></p>";
    html += "</div></div>";
    var note = document.getElementById("date-note");
    if (note) note.hidden = true;
    var wasOverlay = root.classList.contains("overlay");
    var held = wasOverlay ? (state.filterSpacerH || 0) : root.offsetHeight;
    if (state.filtersOpen && !wasOverlay) state.filterSpacerH = held;
    if (!state.filtersOpen) state.filterSpacerH = 0;
    root.className = "site-bar" + (state.filtersOpen ? " open overlay" : "");
    root.innerHTML = html;
    var spacer = document.getElementById("filter-spacer");
    var backdrop = document.getElementById("filter-backdrop");
    if (spacer) {
      spacer.hidden = !state.filtersOpen;
      spacer.style.height = state.filtersOpen ? (state.filterSpacerH || 0) + "px" : "0px";
    }
    if (backdrop) backdrop.hidden = !state.filtersOpen;
    pinOffset();
    placeFilterOverlay();
  }
  function placeFilterOverlay() {
    var head = document.querySelector(".pin-head");
    var bar = document.getElementById("site-bar");
    var backdrop = document.getElementById("filter-backdrop");
    if (!bar) return;
    if (!state.filtersOpen || !head) {
      bar.style.top = "";
      bar.style.maxHeight = "";
      if (backdrop) backdrop.style.top = "";
      return;
    }
    var bottom = Math.round(head.getBoundingClientRect().bottom);
    bar.style.top = bottom + "px";
    bar.style.maxHeight = "calc(100vh - " + bottom + "px - 12px)";
    if (backdrop) backdrop.style.top = bottom + "px";
  }
  function closePhoneFilters() {
    if (window.matchMedia && window.matchMedia("(max-width: 800px)").matches) state.filtersOpen = false;
  }
  function clearTransient() {
    state.drillPosts = null;
    state.drillOverview = null;
    state.analysisId = "";
    state.backNav = null;
  }
  function resetView() {
    applyDefaults();
    state.datePreset = "last30";
    state.rhythmOff = {};
    state.dateStart = "";
    state.dateEnd = "";
    state.dateOpen = false;
    state.pickPhase = "";
    state.calMonth = "";
    state.themeQuery = "";
    state.themeOn = [];
    state.presenterTag = false;
    state.openCaps = {};
    state.feedSort = "new";
    state.bxpGroup = "facebook";
    state.filtersOpen = false;
    clearTransient();
    renderSections();
  }
  function renderSections() {
    if (state.data) newInRange();
    clearCharts();
    clearTrendCharts();
    clearOverviewCharts();
    paintStatic();
    renderWhat();
    renderFilterBadge();
    renderLegend();
    const collected = document.getElementById("collected-date");
    collected.textContent = fmtDate(state.data.meta.collected_date);
    collected.setAttribute("datetime", String(state.data.meta.collected_date || "").slice(0, 10));
    const zone = state.data.meta.timezone || "";
    document.getElementById("tz").textContent = zone;
    const footDate = document.getElementById("collected-foot");
    if (footDate) {
      footDate.textContent = fmtDate(state.data.meta.collected_date);
      footDate.setAttribute("datetime", String(state.data.meta.collected_date || "").slice(0, 10));
    }
    const footZone = document.getElementById("tz-foot");
    if (footZone) footZone.textContent = zone;
    document.querySelectorAll("#score-switch [data-score-mode]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-score-mode") === activeMode() ? "true" : "false");
    });
    const range = document.getElementById("range");
    if (range) range.innerHTML = esc(t("showing")) + " " + when(state.from) + " – " + when(state.to);

    const visible = state.data.items.filter(itemVisible);
    const postOnly = visible.filter(function (item) { return item.kind === "post"; });
    const comments = visible.filter(function (item) { return item.kind === "comment"; });
    const ads = visible.filter(function (item) { return item.kind === "ad"; });
    const labeled = visible.filter(function (item) { return item.label; });

    renderBoard();
    renderAttention();
    renderAllAlerts();
    renderVerdicts();
    renderBxp();
    renderActions(document.getElementById("summary"));
    renderActionBrief();
    renderQa();
    renderThemeRules();
    renderExplorer();
    renderTopPosts();
    const notesRoot = document.getElementById("campaign-notes");
    if (notesRoot) renderSummary(notesRoot);
    renderTrends();
    renderDetail();
    renderFrequency(postOnly, comments, ads);
    renderActivities(document.getElementById("timeline"));
    renderPrices(document.getElementById("prices"));
    renderSentiment(labeled);
    renderFeed();
    renderComparison(postOnly, comments, ads);
    renderSnapshots();
    renderCoverage(document.getElementById("coverage"));
    state.lastPosts = postOnly;
    applyTab();
    document.body.dataset.ready = "1";
    document.body.dataset.pilotFlag = state.data.meta.pilot_mode ? "on" : "off";
  }

  const pop = document.getElementById("pop");
  let pinned = false;
  let hideTimer = 0;

  function showMover(el) {
    var rows;
    try { rows = JSON.parse(decodeURIComponent(el.getAttribute("data-mover"))); }
    catch (error) { return; }
    if (!rows || !rows.length) return;
    var title = el.getAttribute("data-mover-title") || t("show_list");
    var html = '<div class="pop-h"><strong>' + esc(title) + " · " + String(rows.length) + " " + esc(itemsWord(rows.length)) + '</strong><button type="button" class="ghost" id="pop-back">' + esc(t("back")) + '</button><button type="button" class="ghost" id="pop-close">' + esc(t("close")) + "</button></div>";
    rows.forEach(function (row) {
      var thai = /[\u0E00-\u0E7F]/.test(row.quote || "");
      html += '<article class="item-card">';
      html += "<p>" + when(row.date) + " " + platformIcon(row.channel, channelName(row.channel)) + " " + esc(brandName(row.brand));
      if (row.sentiment) html += ' <span class="hs">' + esc(sentimentName(row.sentiment)) + "</span>";
      html += "</p>";
      if (row.quote) html += '<p' + (thai ? ' lang="th"' : "") + ">" + esc(row.quote) + "</p>";
      if (row.url) html += '<p><a href="' + esc(row.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a></p>";
      if (row.sources && row.sources.length) {
        html += '<details><summary class="toggle" aria-expanded="false">' + esc(t("details_toggle")) + "</summary>";
        row.sources.forEach(function (source) {
          html += "<p><span class=\"when\">" + esc(plainDate(source.collected_at) || t("no_data")) + "</span> · " + esc(t("method")) + ": " + esc(source.method || "") + "</p>";
        });
        html += "</details>";
      }
      html += "</article>";
    });
    var back = document.getElementById("drawer-back");
    pop.className = "src-pop";
    pop.innerHTML = html;
    pop.hidden = false;
    if (back) back.hidden = false;
    pinned = true;
    var close = document.getElementById("pop-close");
    if (close) close.focus();
  }
  function showPop(el) {
    let sources;
    try { sources = JSON.parse(decodeURIComponent(el.dataset.evidence)); }
    catch (error) { return; }
    if (!sources || !sources.length) return;
    var back = document.getElementById("drawer-back");
    pop.className = "src-pop";
    pop.innerHTML = '<div class="pop-h"><strong>' + esc(t("sources_n").replace("{n}", String(sources.length))) + '</strong><button type="button" class="ghost" id="pop-close">' + esc(t("close")) + "</button></div>" +
      sources.map(function (source) {
        const words = String(source.label || "").trim();
        const title = words ? '<p class="pop-title">' + esc(words.slice(0, 140)) + "</p>" : "";
        return "<article>" + title +
          "<p><a href=\"" + esc(source.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(t("open_post")) + "</a></p>" +
          "<p><span class=\"k\">" + esc(t("collected")) + '</span> <span class="when">' + esc(plainDate(source.collected_at) || t("no_data")) + "</span></p>" +
          '<p class="muted"><span class="k">' + esc(t("technical")) + "</span> " + esc(t("method")) + ": " + esc(source.method) + "</p>" +
          "</article>";
      }).join("");
    pop.hidden = false;
    if (back) back.hidden = false;
    pinned = true;
    var close = document.getElementById("pop-close");
    if (close) close.focus();
  }

  function closePop() {
    pinned = false;
    pop.hidden = true;
    pop.innerHTML = "";
    var back = document.getElementById("drawer-back");
    if (back) back.hidden = true;
  }
  function csvCell(value) {
    const text = String(value == null ? "" : value).replace(/"/g, '""');
    return '"' + text + '"';
  }
  function exportBxp() {
    var rows = bxpRows();
    var en = state.lang === "en";
    var head = [en ? "Brand" : "แบรนด์"];
    ["Facebook", "TikTok", "X"].forEach(function (name) {
      [en ? "Fol." : "ผู้ติดตาม", en ? "Posts" : "โพสต์", en ? "Likes/reactions" : "ถูกใจ/ปฏิกิริยา", en ? "Views" : "ยอดดู", en ? "Avg." : "เฉลี่ย"].forEach(function (field) {
        head.push(name + " " + field);
      });
    });
    head.push((en ? "Instagram" : "อินสตาแกรม") + " " + (en ? "Fol." : "ผู้ติดตาม"));
    ["Fol.", "Posts", "Likes/reactions", "Views", "Avg."].forEach(function (field, index) {
      var th = ["ผู้ติดตาม", "โพสต์", "ถูกใจ/ปฏิกิริยา", "ยอดดู", "เฉลี่ย"][index];
      head.push((en ? "Total" : "รวม") + " " + (en ? field : th));
    });
    var lines = [head.join(",")];
    rows.forEach(function (row) {
      var values = [row.brand.name];
      ["facebook", "tiktok", "x"].forEach(function (channel) {
        var cell = row.cells[channel];
        values.push(cell.fol, cell.postN, cell.likes, cell.views, cell.avg);
      });
      values.push(row.cells.instagram.fol);
      var total = row.cells.total;
      values.push(total.fol, total.postN, total.likes, total.views, total.avg);
      lines.push(values.map(function (value) { return csvCell(value == null ? "" : value); }).join(","));
    });
    var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "brand-platform.csv";
    link.click();
  }
  function exportMentions() {
    const rows = state.mentionRows || [];
    const header = ["date", "brand", "platform", "type", "sentiment", "topics", "window", "quote_th", "translation_en", "url", "checky_status", "checky_batch"];
    const lines = [header.join(",")].concat(rows.map(function (item) {
      return [
        item.date || "",
        item.brand || "",
        item.channel || "",
        item.type || "",
        (item.label && item.label.sentiment) || "",
        ((item.label && item.label.topics) || []).join("|"),
        (item.label && item.label.window) || item.window || "",
        (item.label && item.label.evidence_quote) || item.title || "",
        (item.label && item.label.translation_en) || "",
        item.url || "",
        (item.label && item.label.checky_status) || "",
        (item.label && item.label.checky_batch) || ""
      ].map(csvCell).join(",");
    }));
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "malee-mentions.csv";
    link.click();
  }
  function keepScroll(draw) {
    var y = window.scrollY;
    var active = document.activeElement && document.activeElement.id;
    draw();
    window.scrollTo(0, y);
    if (active) {
      var el = document.getElementById(active);
      if (el && el.focus) el.focus();
    }
  }
  window.__setCiView = function (start, end, platform) {
    state.datePreset = "custom";
    state.dateStart = start || "";
    state.dateEnd = end || "";
    state.dateOpen = false;
    state.pickPhase = "";
    state.channel = platform && platform !== "all" ? platform : "all";
    state.productIds = new Set();
    state.productOpen = false;
    state.brands = new Set(pageCols());
    state.drillPosts = null;
    state.tab = "posts";
    renderSections();
  };
  window.__ciSnapshot = function () {
    function read(id) {
      var table = document.getElementById(id);
      if (!table) return [];
      return [].slice.call(table.querySelectorAll("tbody tr")).map(function (tr) {
        var cells = {};
        [].slice.call(tr.querySelectorAll("td[data-value]")).forEach(function (td) {
          var parts = String(td.getAttribute("data-cell") || "").split("|");
          var key = parts[2] || "";
          var raw = td.getAttribute("data-value");
          cells[key] = raw === "no data" || raw === "n/a" ? raw : Number(raw);
        });
        var sig = tr.querySelector("[data-signal-for]");
        return {
          row: tr.getAttribute("data-row"),
          cells: cells,
          signal: sig ? sig.getAttribute("data-signal") : ""
        };
      });
    }
    return { themes: read("theme-table"), formats: read("format-table") };
  };
  window.applyInsights = function (data) {
    window.__TEST_INSIGHTS__ = data || {};
    state.insights = Object.assign({}, state.insights || {}, data || {});
    renderExplorer();
  };
  document.body.addEventListener("click", function (event) {
    const goto = event.target.closest ? event.target.closest("[data-goto]") : null;
    if (goto) {
      event.preventDefault();
      state.backNav = { tab: state.tab, y: window.scrollY };
      state.tab = goto.getAttribute("data-goto") || "overview";
      if (history.replaceState) history.replaceState(null, "", "#" + state.tab);
      applyTab();
      const target = document.getElementById(goto.getAttribute("data-goto-id") || "");
      land(target);
      return;
    }
    if (event.target.id === "pop-close" || event.target.id === "pop-back") { closePop(); return; }
    if (event.target.id === "score-read-summary" || (event.target.closest && event.target.closest("#score-read-summary"))) {
      var readBtn = document.getElementById("score-read-summary");
      var readPanel = document.getElementById("score-read-panel");
      var expanded = readBtn.getAttribute("aria-expanded") === "true";
      readBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (readPanel) readPanel.hidden = expanded;
      return;
    }
    const moverBtn = event.target.closest ? event.target.closest("[data-mover]") : null;
    if (moverBtn) { showMover(moverBtn); return; }
    if (event.target.id === "reset") { resetView(); return; }
    if (event.target.id === "past-toggle" || (event.target.closest && event.target.closest("#past-toggle"))) {
      state.pastOpen = !state.pastOpen;
      state.productOpen = false;
      keepScroll(function () { renderNewProducts(); renderSiteBar(); });
      return;
    }
    var npBtn = event.target.closest ? event.target.closest("[data-np]") : null;
    if (npBtn) {
      state.productOpen = false;
      var npParts = npBtn.getAttribute("data-np").split("|");
      var npPlat = npParts[1] || "all";
      var npPosts = productPosts(npParts[0], npPlat);
      var npRow = productById(npParts[0]);
      var npName = npRow ? productName(npRow) : npParts[0];
      var npWhere = npPlat === "all" ? t("all") : channelName(npPlat);
      openList("posts", npName + " — " + npPosts.length + " " + postsWord(npPosts.length), npPosts, "", npBtn, { chips: [npName, npWhere] });
      return;
    }
    if (event.target.closest && event.target.closest("#product-filter")) {
      state.productOpen = !state.productOpen;
      var productY = window.scrollY;
      renderSiteBar();
      window.scrollTo(0, productY);
      var productAgain = document.getElementById("product-filter");
      if (productAgain) productAgain.focus();
      return;
    }
    if (event.target.closest && event.target.closest("[data-product-all]")) {
      state.productIds = new Set();
      state.productOpen = true;
      clearTransient();
      keepScroll(function () { renderSections(); });
      return;
    }
    if (state.productOpen && !(event.target.closest && event.target.closest(".np-drop"))) {
      state.productOpen = false;
      renderSiteBar();
    }
    var rhythmBtn = event.target.closest ? event.target.closest("[data-rhythm-brand]") : null;
    if (rhythmBtn) {
      var rid = rhythmBtn.getAttribute("data-rhythm-brand");
      state.rhythmOff = state.rhythmOff || {};
      if (state.rhythmOff[rid]) delete state.rhythmOff[rid];
      else state.rhythmOff[rid] = true;
      renderFrequency();
      drawRhythm();
      return;
    }
    if (event.target.id === "rhythm-reset" || (event.target.closest && event.target.closest("#rhythm-reset"))) {
      state.rhythmOff = {};
      renderFrequency();
      drawRhythm();
      return;
    }
    var summaryHit = event.target.closest && event.target.closest("#filter-summary");
    var closeFilters = event.target.id === "filters-done" || event.target.id === "filter-backdrop";
    if (summaryHit || closeFilters) {
      var filterY = window.scrollY;
      state.filtersOpen = closeFilters ? false : !state.filtersOpen;
      renderSiteBar();
      window.scrollTo(0, filterY);
      return;
    }
    if (event.target.id === "back-chip" && state.backNav) {
      var back = state.backNav;
      state.backNav = null;
      state.tab = back.tab;
      if (history.replaceState) history.replaceState(null, "", "#" + state.tab);
      applyTab();
      window.scrollTo({ top: back.y || 0, behavior: "auto" });
      return;
    }
    const drillBack = event.target.closest ? event.target.closest("[data-drill-back]") : null;
    if (drillBack) { backToOrigin(drillBack.getAttribute("data-drill-back")); return; }
    const drillClose = event.target.closest ? event.target.closest("[data-drill-close]") : null;
    if (drillClose) { closeList(drillClose.getAttribute("data-drill-close")); return; }
    if (event.target.id === "date-open" || event.target.id === "date-end") return;
    const presetBtn = event.target.closest ? event.target.closest("[data-date-preset]") : null;
    if (presetBtn) {
      state.datePreset = presetBtn.getAttribute("data-date-preset") || "week";
      state.dateOpen = false;
      state.pickPhase = "";
      clearTransient();
      keepScroll(function () { renderSections(); });
      return;
    }
    const calBtn = event.target.closest ? event.target.closest("[data-cal]") : null;
    if (calBtn) {
      var whichCal = calBtn.getAttribute("data-cal");
      var calDelta = whichCal === "year-prev" ? -12 : whichCal === "year-next" ? 12 : whichCal === "month-prev" ? -1 : 1;
      state.calMonth = shiftCal(state.calMonth || collectedDay().slice(0, 7), calDelta);
      state.dateOpen = true;
      renderSiteBar();
      return;
    }
    const dayBtn = event.target.closest ? event.target.closest("[data-day]") : null;
    if (dayBtn) {
      var picked = dayBtn.getAttribute("data-day");
      if (state.pickPhase !== "end") {
        state.dateStart = picked;
        state.dateEnd = picked;
        state.pickPhase = "end";
        state.datePreset = "custom";
        state.dateOpen = true;
      } else {
        var fromDay = state.dateStart;
        var toDay = picked;
        if (toDay < fromDay) { var swapDay = fromDay; fromDay = toDay; toDay = swapDay; }
        state.dateStart = fromDay;
        state.dateEnd = toDay;
        state.datePreset = "custom";
        state.pickPhase = "";
        state.dateOpen = false;
        clearTransient();
      }
      keepScroll(function () { renderSections(); });
      return;
    }
    if (state.dateOpen && !(event.target.closest && event.target.closest("#date-pop"))) {
      state.dateOpen = false;
      renderSiteBar();
    }
    if (event.target.id === "include-malee") {
      if (state.drillPosts) state.drillPosts.includeOn = !state.drillPosts.includeOn;
      keepScroll(function () { renderExplorer(); });
      return;
    }
    const sigBtn = event.target.closest ? event.target.closest("[data-signal]") : null;
    if (sigBtn) {
      var sigParts = sigBtn.getAttribute("data-signal").split("|");
      var sigBounds = contentBounds();
      var rivalPosts = postsForCount(sigParts[0], sigParts[1], "signal");
      var maleePosts = postsForCount(sigParts[0], sigParts[1], "malee");
      var sigChips = [rowLabel(sigParts[1]), t("col_avg"), pickerLabel(sigBounds.start, sigBounds.end)];
      if (tablePlatform() === "facebook" || tablePlatform() === "tiktok") sigChips.push(channelName(tablePlatform()));
      openList("posts", rowLabel(sigParts[1]) + " — " + rivalPosts.length + " " + postsWord(rivalPosts.length) + " · " + pickerLabel(sigBounds.start, sigBounds.end), rivalPosts, "", sigBtn, { chips: sigChips, signal: true, maleePosts: maleePosts });
      return;
    }
    const numBtn = event.target.closest ? event.target.closest("button[data-cell]") : null;
    if (numBtn) {
      var numParts = numBtn.getAttribute("data-cell").split("|");
      var numBounds = contentBounds();
      var numPosts = postsForCount(numParts[0], numParts[1], numParts[2]);
      var numName = numParts[2] === "rivals_avg" ? t("col_avg") : colLabel(numParts[2]);
      var numChips = [rowLabel(numParts[1]), numName, pickerLabel(numBounds.start, numBounds.end)];
      if (tablePlatform() === "facebook" || tablePlatform() === "tiktok") numChips.push(channelName(tablePlatform()));
      openList("posts", rowLabel(numParts[1]) + " · " + numName + " — " + numPosts.length + " " + postsWord(numPosts.length) + " · " + pickerLabel(numBounds.start, numBounds.end), numPosts, "", numBtn, { chips: numChips });
      return;
    }
    const focusCard = event.target.closest ? event.target.closest("#focus-strip .focus-card") : null;
    if (focusCard && !(event.target.closest("a") || event.target.closest("button"))) {
      var focusCol = focusCard.getAttribute("data-brand");
      if (focusCol) {
        state.brands = new Set([focusCol]);
        clearTransient();
        keepScroll(function () { renderSections(); });
        return;
      }
    }
    const brandChip = event.target.closest ? event.target.closest("[data-content-brand]") : null;
    if (brandChip) {
      var brandId = brandChip.getAttribute("data-content-brand");
      var ids = pageCols();
      if (brandId === "all") state.brands = new Set(ids);
      else if (state.brands.has(brandId)) state.brands.delete(brandId);
      else state.brands.add(brandId);
      clearTransient();
      keepScroll(function () { renderSections(); });
      return;
    }
    const platChip = event.target.closest ? event.target.closest("[data-content-platform]") : null;
    if (platChip && !platChip.disabled) {
      var platId = platChip.getAttribute("data-content-platform") || "all";
      var platIds = ["facebook", "tiktok", "x"];
      if (platId === "all") setPlatforms(platIds);
      else {
        var current = state.channel === "all" ? platIds.slice() : (state.channel === "multi" ? Array.from(state.plats) : [state.channel]);
        var at = current.indexOf(platId);
        if (at === -1) current.push(platId);
        else current.splice(at, 1);
        setPlatforms(current);
      }
      clearTransient();
      keepScroll(function () { renderSections(); });
      return;
    }
    const analysisBtn = event.target.closest ? event.target.closest("[data-analysis]") : null;
    if (analysisBtn) {
      var analysisId = analysisBtn.getAttribute("data-analysis");
      state.analysisId = state.analysisId === analysisId ? "" : analysisId;
      state.scrollAnalysis = !!state.analysisId;
      renderExplorer();
      return;
    }
    const openPost = event.target.closest ? event.target.closest("[data-open-post]") : null;
    if (openPost) {
      var postId = openPost.getAttribute("data-open-post");
      state.openPost = state.openPost === postId ? "" : postId;
      renderExplorer();
      renderBxp();
      return;
    }
    const verdictBtn = event.target.closest ? event.target.closest("[data-verdict]") : null;
    if (verdictBtn) {
      var which = verdictBtn.getAttribute("data-verdict");
      var bounds = contentBounds();
      var inRange = function (item) { return dateIn(item.date, bounds.start, bounds.end); };
      var listed = [];
      var note = "";
      if (which === "1") listed = state.data.items.filter(function (item) { return item.kind === "post" && item.channel === "facebook" && (item.brand === "malee" || item.brand === "tipco") && inRange(item); });
      else if (which === "2") listed = state.data.items.filter(function (item) { return item.kind === "post" && item.channel === "facebook" && item.brand === "malee" && (item.window === "current" || item.window === "previous"); });
      else if (which === "3") listed = state.data.items.filter(function (item) { return item.kind === "post" && item.channel === "tiktok" && (item.brand === "malee" || item.brand === "tipco") && inRange(item); });
      else {
        note = t("not_post_based");
        listed = state.data.items.filter(function (item) { return item.label && item.brand === "malee" && (item.label.window || item.window) === "current"; });
      }
      openList("overview", t("show_list") + " — " + listed.length + " " + postsWord(listed.length), listed, note, verdictBtn);
      return;
    }
    const bxpNum = event.target.closest ? event.target.closest("[data-bxp]") : null;
    if (bxpNum) {
      var bits = bxpNum.getAttribute("data-bxp").split("|");
      var row = bxpRows().filter(function (entry) { return entry.brand.id === bits[0]; })[0];
      var cell = row && row.cells[bits[1]];
      var posts = bits[2] === "fol" || !cell ? [] : cell.posts;
      var note = bits[2] === "fol" ? t("not_post_based") + " " + t("followers_note") : "";
      openList("posts", colLabel(bits[0]) + " · " + (channelName(bits[1]) || bits[1]) + " — " + posts.length + " " + postsWord(posts.length) + " · " + rangePhrase(contentBounds().start, contentBounds().end), posts, note, bxpNum);
      return;
    }
    const bxpGroup = event.target.closest ? event.target.closest("[data-bxp-group]") : null;
    if (bxpGroup) {
      state.bxpGroup = bxpGroup.getAttribute("data-bxp-group") || "facebook";
      renderBxp();
      return;
    }
    const bxpSort = event.target.closest ? event.target.closest("[data-bxp-sort]") : null;
    if (bxpSort) {
      var sortKey = bxpSort.getAttribute("data-bxp-sort");
      state.bxpSort = state.bxpSort === sortKey + ":desc" ? sortKey + ":asc" : sortKey + ":desc";
      renderBxp();
      return;
    }
    if (event.target.closest && event.target.closest(".bxp-csv")) { exportBxp(); return; }
    const praiseBtn = event.target.closest ? event.target.closest("[data-praise]") : null;
    if (praiseBtn) {
      var praiseParts = praiseBtn.getAttribute("data-praise").split("|");
      var praisePosts = state.data.items.filter(function (item) {
        if (!item.label || (item.label.window || item.window) !== "current" || item.brand !== praiseParts[0]) return false;
        if (praiseParts[1] === "pos") return item.label.sentiment === "positive" && !item.label.presenter_only;
        return item.label.sentiment === "negative";
      });
      openContentDrawer(brandName(praiseParts[0]) + " · " + t(praiseParts[1] === "pos" ? "praise_pos" : "praise_neg"), praisePosts);
      return;
    }
    const modeBtn = event.target.closest ? event.target.closest("[data-score-mode]") : null;
    if (modeBtn) { state.scoreMode = modeBtn.getAttribute("data-score-mode"); renderSections(); return; }
    const trendBtn = event.target.closest ? event.target.closest("[data-trend-channel]") : null;
    if (trendBtn) { state.trendChannel = trendBtn.getAttribute("data-trend-channel") || "all"; state.tab = "scores"; renderSections(); return; }
    const spanBtn = event.target.closest ? event.target.closest("[data-trend-span]") : null;
    if (spanBtn) { state.trendSpan = spanBtn.getAttribute("data-trend-span") === "recent" ? "recent" : "all"; state.tab = "scores"; renderSections(); return; }
    const numbersBtn = event.target.closest ? event.target.closest("[data-trend-numbers]") : null;
    if (numbersBtn) { state.trendNumbers = !state.trendNumbers; state.tab = "scores"; renderSections(); return; }
    const monthSpanBtn = event.target.closest ? event.target.closest("[data-month-span]") : null;
    if (monthSpanBtn) { state.monthSpan = monthSpanBtn.getAttribute("data-month-span") === "all" ? "all" : "six"; state.tab = "scores"; renderSections(); return; }
    const monthChannelBtn = event.target.closest ? event.target.closest("[data-month-channel]") : null;
    if (monthChannelBtn) { state.monthChannel = monthChannelBtn.getAttribute("data-month-channel") || "all"; state.tab = "scores"; renderSections(); return; }
    const alertMore = event.target.closest ? event.target.closest("[data-alert-more]") : null;
    if (alertMore) { state.alertAll = !state.alertAll; state.tab = "scores"; renderSections(); return; }
    const feedBrand = event.target.closest ? event.target.closest("[data-feed-brand]") : null;
    if (feedBrand) { state.feedBrand = feedBrand.getAttribute("data-feed-brand"); renderSections(); return; }
    const feedPlat = event.target.closest ? event.target.closest("[data-feed-plat]") : null;
    if (feedPlat) { state.feedPlat = feedPlat.getAttribute("data-feed-plat"); renderSections(); return; }
    const feedWindow = event.target.closest ? event.target.closest("[data-feed-window]") : null;
    if (feedWindow) { state.feedWindow = feedWindow.getAttribute("data-feed-window"); renderSections(); return; }
    const more = event.target.closest ? event.target.closest("[data-more]") : null;
    if (more) {
      const id = more.getAttribute("data-more");
      state.openCaps[id] = !state.openCaps[id];
      keepScroll(function () { renderExplorer(); });
      return;
    }
    const keyword = event.target.closest ? event.target.closest("[data-keyword]") : null;
    if (keyword) { state.keyword = keyword.getAttribute("data-keyword") || ""; state.tab = "sentiment"; renderSections(); return; }
    if (event.target.id === "mention-csv") { exportMentions(); return; }
    if (event.target.id === "mention-print") { document.body.dataset.print = "mentions"; window.print(); document.body.dataset.print = ""; return; }
    const sentBrand = event.target.closest ? event.target.closest("[data-sent-brand]") : null;
    if (sentBrand && !(event.target.closest("button") || event.target.closest("a"))) {
      state.sentFocus = state.sentFocus === sentBrand.getAttribute("data-sent-brand") ? "" : sentBrand.getAttribute("data-sent-brand");
      renderSections();
      return;
    }
    const button = event.target.closest ? event.target.closest("button.ev") : null;
    if (button) { showPop(button, true); return; }
    const feedback = event.target.closest ? event.target.closest(".feedback") : null;
    if (feedback && !feedback.dataset.open) {
      feedback.dataset.open = "1";
      const box = document.createElement("span");
      box.className = "pilot";
      box.setAttribute("data-pilot", "1");
      box.innerHTML = '<input class="pilot" data-pilot="1" type="text" id="fb-note" placeholder="' + esc(t("note_placeholder")) + '"> <button type="button" class="solid pilot" data-pilot="1" id="fb-send">' + esc(t("send")) + "</button>";
      feedback.after(box);
      box.querySelector("#fb-send").addEventListener("click", function () {
        const body = new URLSearchParams({
          item_url: feedback.dataset.itemUrl,
          brand: feedback.dataset.brand,
          channel: feedback.dataset.channel,
          note: box.querySelector("#fb-note").value,
          page: location.href,
          submitted_at: new Date().toISOString()
        });
        fetch(state.data.meta.feedback_url, { method: "POST", mode: "no-cors", body: body }).then(function () {
          feedback.textContent = t("sent");
        }).catch(function () {
          feedback.textContent = t("send_failed");
        });
      });
      return;
    }
    const themeChip = event.target.closest ? event.target.closest("[data-theme-id]") : null;
    if (themeChip) {
      var id = themeChip.getAttribute("data-theme-id");
      var list = (state.themeOn || []).slice();
      var at = list.indexOf(id);
      if (at === -1) list.push(id);
      else list.splice(at, 1);
      state.themeOn = list;
      renderExplorer();
      return;
    }
    const presenterChip = event.target.closest ? event.target.closest("[data-presenter-tag]") : null;
    if (presenterChip) {
      state.presenterTag = !state.presenterTag;
      renderExplorer();
      return;
    }
    const brandCard = event.target.closest ? event.target.closest("[data-brand-card]") : null;
    if (brandCard && !(event.target.closest(".ev") || event.target.closest("a") || event.target.closest("button"))) {
      state.focus = brandCard.dataset.brandCard;
      renderDetail();
      return;
    }
    if (event.target.id === "drawer-back") { closePop(); return; }
    if (event.target.closest && event.target.closest("#pop")) return;
    if (pinned && !(event.target.closest && event.target.closest("button.ev"))) closePop();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closePop();
  });

  document.body.addEventListener("toggle", function (event) {
    var summary = event.target.querySelector && event.target.querySelector("summary.toggle");
    if (summary) summary.setAttribute("aria-expanded", event.target.open ? "true" : "false");
  }, true);
  document.body.addEventListener("change", function (event) {
    if (event.target && event.target.hasAttribute && event.target.hasAttribute("data-product-id")) {
      var productId = event.target.getAttribute("data-product-id");
      if (!state.productIds) state.productIds = new Set();
      if (event.target.checked) state.productIds.add(productId);
      else state.productIds.delete(productId);
      state.productOpen = true;
      clearTransient();
      keepScroll(function () { renderSections(); });
      return;
    }
    if (event.target.id === "score-month") {
      state.scoreMonth = event.target.value;
      renderTrends();
      if (state.tab === "scores") { drawTrendCharts(); drawSentimentCharts(); }
    }
    if (event.target.id === "feed-public") { state.feedPublic = event.target.checked; renderSections(); }
    if (event.target.id === "feed-sort") {
      state.feedSort = event.target.value || "new";
      keepScroll(function () { renderExplorer(); });
    }
    if (event.target.id === "mention-sort") { state.mentionSort = event.target.value; renderSections(); }
    if (event.target.id === "date-open" || event.target.id === "date-end") {
      var startInput = document.getElementById("date-open");
      var endInput = document.getElementById("date-end");
      state.datePreset = "custom";
      state.dateStart = startInput ? startInput.value : "";
      state.dateEnd = endInput ? endInput.value : "";
      if (state.dateStart && state.dateEnd && state.dateEnd < state.dateStart) {
        var swap = state.dateStart;
        state.dateStart = state.dateEnd;
        state.dateEnd = swap;
      }
      clearTransient();
      keepScroll(function () { renderSections(); });
    }
  });
  document.body.addEventListener("input", function (event) {
    if (event.target.id === "theme-q") {
      state.themeQuery = event.target.value;
      renderExplorer();
      var themeBox = document.getElementById("theme-q");
      if (themeBox) {
        themeBox.focus();
        themeBox.selectionStart = themeBox.selectionEnd = themeBox.value.length;
      }
      return;
    }
    if (event.target.id !== "mention-q") return;
    state.mentionQuery = event.target.value;
    renderSections();
    const box = document.getElementById("mention-q");
    if (box) { box.focus(); box.selectionStart = box.selectionEnd = box.value.length; }
  });
  const filtersToggle = document.getElementById("filters-toggle");
  if (filtersToggle) {
    filtersToggle.addEventListener("click", function () {
      const panel = document.getElementById("filter-panel");
      const open = panel.hidden;
      panel.hidden = !open;
      filtersToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  var filtersRoot = document.getElementById("filters");
  if (filtersRoot) {
    filtersRoot.addEventListener("change", function () {
      readFilters();
      renderSections();
    });
    filtersRoot.addEventListener("click", function (event) {
      if (event.target.id === "reset") resetView();
    });
  }
  document.getElementById("prices").addEventListener("change", function (event) {
    if (event.target.id === "price-product") state.priceProduct = event.target.value;
    if (event.target.id === "price-category") state.priceCategory = event.target.value;
    if (event.target.id === "price-min") state.priceMin = event.target.value;
    if (event.target.id === "price-max") state.priceMax = event.target.value;
    if (event.target.id && event.target.id.indexOf("price-") === 0) renderSections();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (state.productOpen) {
      state.productOpen = false;
      var menuY = window.scrollY;
      renderSiteBar();
      window.scrollTo(0, menuY);
      var productBtn = document.getElementById("product-filter");
      if (productBtn) productBtn.focus();
      return;
    }
    if (!state.filtersOpen) return;
    var filterY = window.scrollY;
    state.filtersOpen = false;
    renderSiteBar();
    window.scrollTo(0, filterY);
  });
  document.getElementById("tabs").addEventListener("click", function (event) {
    const button = event.target.closest("[data-tab]");
    if (!button) return;
    if (button.dataset.tab === state.tab) {
      window.scrollTo(0, 0);
      return;
    }
    state.tab = button.dataset.tab;
    if (history.replaceState) history.replaceState(null, "", "#" + state.tab);
    applyTab();
    window.scrollTo(0, 0);
  });
  window.addEventListener("scroll", placeFilterOverlay, { passive: true });
  window.addEventListener("resize", placeFilterOverlay);
  document.getElementById("tabs").addEventListener("keydown", function (event) {
    const order = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (order.indexOf(event.key) === -1) return;
    const buttons = [].slice.call(document.querySelectorAll("#tabs [data-tab]"));
    let index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    if (event.key === "Home") index = 0;
    else if (event.key === "End") index = buttons.length - 1;
    else if (event.key === "ArrowRight") index = (index + 1) % buttons.length;
    else index = (index - 1 + buttons.length) % buttons.length;
    event.preventDefault();
    buttons[index].focus();
    buttons[index].click();
  });
  if (window.matchMedia) {
    var bxpMedia = window.matchMedia("(max-width: 800px)");
    if (bxpMedia.addEventListener) bxpMedia.addEventListener("change", function () { renderBxp(); });
  }
  document.getElementById("lang-en").addEventListener("click", function () { setLang("en"); });
  document.getElementById("lang-th").addEventListener("click", function () { setLang("th"); });

  function setLang(lang) {
    state.lang = lang === "th" ? "th" : "en";
    try { localStorage.setItem("malee-lang", state.lang); } catch (error) { /* ignore */ }
    buildFilters();
    renderSections();
  }

  async function init() {
    const params = new URLSearchParams(location.search);
    const saved = params.get("lang") || localStorage.getItem("malee-lang") || "en";
    state.lang = saved === "th" ? "th" : "en";
    const response = await fetch("data/data.json");
    if (!response.ok) throw new Error("data/data.json");
    state.data = await response.json();
    (state.data.brands || []).forEach(function (brand) {
      if (BRAND_COLORS[brand.id]) brand.color = BRAND_COLORS[brand.id];
    });
    const hash = String(location.hash || "").replace("#", "");
    if (["overview", "scores", "posts", "notes"].indexOf(hash) !== -1) state.tab = hash;
    applyDefaults();
    buildFilters();
    renderSections();
    fetch("data/thumbs.csv").then(function (res) {
      if (!res.ok) return "";
      return res.text();
    }).then(function (text) {
      var map = {};
      String(text || "").split("\n").slice(1).forEach(function (line) {
        var bits = line.split(",");
        if (bits[0] && bits[1]) map[bits[0].trim()] = bits[1].trim();
      });
      state.thumbs = map;
      if (document.body.dataset.ready) renderExplorer();
    }).catch(function () {});
    fetch("data/insights.json").then(function (res) {
      if (!res.ok) return null;
      return res.json();
    }).then(function (data) {
      var merged = Object.assign({}, data || {}, window.__TEST_INSIGHTS__ || {});
      var before = JSON.stringify(state.insights || {});
      state.insights = merged;
      if (JSON.stringify(merged) !== before) renderExplorer();
    }).catch(function () { /* no insights file yet */ });
  }

  document.body.addEventListener("error", function (event) {
    const img = event.target;
    if (!img || !img.classList || !img.classList.contains("brand-logo")) return;
    const badge = document.createElement("span");
    badge.className = "logo-fallback";
    badge.textContent = img.getAttribute("data-fallback") || "";
    badge.style.background = img.getAttribute("data-color") || "#0A6B38";
    img.replaceWith(badge);
  }, true);

  function renderWeekNumbers(weeks, brands, series, meta) {
    const root = document.getElementById("trend-numbers");
    if (!root) return;
    root.hidden = !state.trendNumbers;
    if (!state.trendNumbers) {
      root.innerHTML = "";
      return;
    }
    const indexes = [];
    weeks.forEach(function (_week, index) {
      if (brands.some(function (brand) { return series[brand.id][index] > 0; })) indexes.push(index);
    });
    if (!indexes.length) {
      root.innerHTML = "<p>" + esc(t("no_data_yet")) + "</p>";
      return;
    }
    let html = '<div class="table-scroll"><table class="num-table"><thead><tr><th>' + esc(state.lang === "th" ? "สัปดาห์" : "Week") + "</th>";
    brands.forEach(function (brand) { html += "<th>" + esc(brand.name) + "</th>"; });
    html += "</tr></thead><tbody>";
    indexes.forEach(function (index) {
      html += "<tr><th>" + when(weeks[index]) + "</th>";
      brands.forEach(function (brand) {
        const value = series[brand.id][index];
        const point = meta[brand.id][index];
        if (value > 0 && point && point.sources && point.sources.length) {
          html += '<td><button type="button" class="ev metric" data-week-count data-week="' + weeks[index] + '" data-brand="' + esc(brand.id) + '" data-count="' + value + '" data-evidence="' + enc(point.sources) + '">' + value + "</button></td>";
        } else html += "<td></td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    root.innerHTML = html;
  }

  window.addEventListener("resize", function () { pinOffset(); fitCaptions(); });
  window.addEventListener("pageshow", function (event) {
    if (!event.persisted || !state.data) return;
    renderSections();
  });

  init().catch(function () {
    document.getElementById("summary").innerHTML = "<p>" + nodata() + "</p>";
    document.body.dataset.ready = "error";
  });
})();
