(function () {
  "use strict";

  const state = {
    data: null,
    locales: {},
    lang: "en",
    activeView: "explore",
    selectedIso: "GBR",
    calcProcedure: "cabg",
    currency: "USD",
    thyDiscount: false,
    fxRates: { USD: 1, TRY: 36.0, EUR: 0.92, GBP: 0.79 },
    fxLive: false,
    wbLiveMap: {},
    scoreMode: "live",
    newsData: null,
    newsLane: "all",
    newsLang: "all",
    alertsData: null,
    gameFound: new Set(),
    gameLastFeedback: null,
    openMyths: new Set(["fb_unregulated"]),
    oppPerspective: "inbound",
    decreeIsos: ["DEU", "GBR"],
    dossierIso: null,
    dossierTab: "audit",
    map: null,
    mapReady: false,
    gdeltCooldownUntil: 0
  };

  /* ---------------- HELPERS ---------------- */
  const $ = (id) => document.getElementById(id);
  const esc = (v) => v == null ? "" : String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const safeUrl = (u) => typeof u === "string" && /^(https?:\/\/|mailto:)/i.test(u.trim()) ? u.trim() : "#";
  const clip = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const round1 = (n) => Math.round(n * 10) / 10;
  const round2 = (n) => Math.round(n * 100) / 100;

  function toast(msg) {
    const el = $("toastEl");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2500);
  }

  function copyStr(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast("Copied to clipboard"));
    }
  }

  function calcA1(che) {
    if (!che || che <= 0) return 0;
    return round2(clip(((Math.log10(che) - Math.log10(150)) / (Math.log10(12000) - Math.log10(150))) * 100, 0, 100));
  }
  function calcA3(pop65, oop, diab) {
    const p = pop65 != null ? clip((pop65 / 24.0) * 100, 0, 100) : 0;
    const o = oop != null ? clip((oop / 65.0) * 100, 0, 100) : 0;
    const d = diab != null ? clip((diab / 25.6) * 100, 0, 100) : 0;
    return round2(Math.max(p, o, d));
  }
  function tierFrom(s) { return s >= 78 ? 1 : s >= 70 ? 2 : s >= 62 ? 3 : 4; }
  function tierColor(t) { return { 1: "#166B52", 2: "#1F5B8E", 3: "#A36019", 4: "#5A6775" }[t] || "#5A6775"; }

  function fmtMoney(usd, sign) {
    const cur = state.currency;
    const rate = state.fxRates[cur] || 1;
    const sym = { USD: "$", EUR: "€", GBP: "£", TRY: "₺" }[cur] || "$";
    const val = usd * rate;
    const abs = Math.round(Math.abs(val)).toLocaleString("en-US");
    if (sign) return (val > 0 ? "+" : val < 0 ? "−" : "") + sym + abs;
    return (val < 0 ? "−" : "") + sym + abs;
  }

  function L() { return state.locales[state.lang] || state.locales.en; }

  function getComputedCountries() {
    const useLive = state.scoreMode === "live" && Object.keys(state.wbLiveMap).length > 0;
    const rows = state.data.countries.map(c => {
      const b = c.scores;
      const lr = state.wbLiveMap[c.iso3] || {};
      const che = useLive && lr.che != null ? lr.che : c.indicators.chePerCapita2023;
      const oop = useLive && lr.oop != null ? lr.oop : c.indicators.oopPct;
      const pop65 = useLive && lr.pop65 != null ? lr.pop65 : c.indicators.pop65Pct2025;
      const diab = useLive && lr.diab != null ? lr.diab : c.indicators.diabetesPct2024;
      let a1 = b.subPillars.a1, a3 = b.subPillars.a3, pA = b.pillarA, total = b.total, tier = c.tier, live = false;
      if (useLive && (lr.che != null || lr.oop != null || lr.pop65 != null || lr.diab != null)) {
        live = true;
        a1 = calcA1(che);
        a3 = calcA3(pop65, oop, diab);
        pA = round1(0.30 * a1 + 0.45 * b.subPillars.a2 + 0.25 * a3);
        total = round1(0.40 * pA + 0.35 * b.pillarB + 0.25 * b.pillarC);
        tier = tierFrom(total);
      }
      return {
        raw: c, iso3: c.iso3, name: c.name, cluster: c.cluster, ek53: c.ek53,
        che, liveRec: lr, live, a1, a2: b.subPillars.a2, a3,
        pillarA: pA, pillarB: b.pillarB, pillarC: b.pillarC, total, tier, rank: c.rank
      };
    });
    rows.sort((a, b) => b.total - a.total || a.rank - b.rank).forEach((r, i) => { r.effectiveRank = i + 1; });
    return rows;
  }

  /* ---------------- LOCALIZATION ENGINE (EN, TR, DE, AR + TRUE RTL) ---------------- */
  function applyLocale(langCode, autoSwitchCountry) {
    if (!state.locales[langCode]) return;
    state.lang = langCode;
    const loc = L();
    document.documentElement.lang = langCode;
    document.documentElement.dir = loc.dir || "ltr";

    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === langCode));

    if (autoSwitchCountry && loc.defaultCountry) {
      state.selectedIso = loc.defaultCountry;
    }

    // Apply static UI strings
    $("tGovBar").textContent = loc.govBar;
    $("navExplore").textContent = loc.nav.explore;
    $("navSafety").textContent = loc.nav.safety;
    $("navNews").textContent = loc.nav.news;
    $("navAnalyst").textContent = loc.nav.analyst;
    $("openVerifyBtn").textContent = loc.nav.verifyCta;

    $("tHeroEyebrow").textContent = loc.hero.eyebrow;
    $("tHeroTitle").textContent = loc.hero.title;
    $("tHeroLead").textContent = loc.hero.lead;
    $("tHeroCta1").textContent = loc.hero.ctaPrimary;
    $("heroSafetyBtn").textContent = loc.hero.ctaSecondary;
    $("tStatYieldLabel").textContent = loc.hero.statYieldLabel;
    $("tStatYieldSub").textContent = loc.hero.statYieldSub;
    $("tStatJciLabel").textContent = loc.hero.statJciLabel;
    $("tStatJciSub").textContent = loc.hero.statJciSub;
    $("tStatSupLabel").textContent = loc.hero.statSupportLabel;
    $("tStatSupSub").textContent = loc.hero.statSupportSub;

    $("tMapEyebrow").textContent = loc.map.eyebrow;
    $("tMapTitle").textContent = loc.map.title;
    $("tMapSub").textContent = loc.map.subtitle;

    $("tCalcEyebrow").textContent = loc.calc.eyebrow;
    $("tCalcTitle").textContent = loc.calc.title;
    $("tCalcSub").textContent = loc.calc.subtitle;
    $("tCalcCountryLbl").textContent = loc.calc.countryLabel;
    $("tCalcProcLbl").textContent = loc.calc.procLabel;
    $("tThyLabel").textContent = loc.calc.thyLabel;
    $("tThySub").textContent = loc.calc.thySub;

    $("tGameEyebrow").textContent = loc.game.eyebrow;
    $("tGameTitle").textContent = loc.game.title;
    $("tGameSub").textContent = loc.game.subtitle;
    $("tGameSender").textContent = loc.game.msgSender;

    $("tSafetyEyebrow").textContent = loc.safety.eyebrow;
    $("tSafetyTitle").textContent = loc.safety.title;
    $("tSafetySub").textContent = loc.safety.subtitle;
    $("tAlertsTitle").textContent = loc.safety.alertsTitle;
    $("tFirewallTitle").textContent = loc.safety.firewallTitle;
    $("tFirewallBody").textContent = loc.safety.firewallBody;
    $("tMythTitle").textContent = loc.safety.mythTitle;

    $("tNewsEyebrow").textContent = loc.news.eyebrow;
    $("tNewsTitle").textContent = loc.news.title;
    $("tNewsSub").textContent = loc.news.subtitle;
    $("tLaneAll").textContent = loc.news.laneAll;
    $("tLaneTr").textContent = loc.news.laneTr;
    $("tLaneIntl").textContent = loc.news.laneIntl;

    $("tAnalystEyebrow").textContent = loc.analyst.eyebrow;
    $("tAnalystTitle").textContent = loc.analyst.title;
    $("tAnalystSub").textContent = loc.analyst.subtitle;
    $("tPillarATitle").textContent = loc.analyst.pillarATitle;
    $("tPillarADesc").textContent = loc.analyst.pillarADesc;
    $("tPillarBTitle").textContent = loc.analyst.pillarBTitle;
    $("tPillarBDesc").textContent = loc.analyst.pillarBDesc;
    $("tPillarCTitle").textContent = loc.analyst.pillarCTitle;
    $("tPillarCDesc").textContent = loc.analyst.pillarCDesc;
    $("tOppTitle").textContent = loc.analyst.oppTitle;
    $("tInboundBtn").textContent = loc.analyst.inboundBtn;
    $("tOutboundBtn").textContent = loc.analyst.outboundBtn;
    $("tRadarTitle").textContent = loc.analyst.radarTitle;
    $("tVerifyModalTitle").textContent = loc.verifyModal.title;

    renderAll();
    if (state.mapReady) focusMapOnCountry(state.selectedIso);
  }

  /* ---------------- REAL MAPLIBRE GL INTERACTIVE FLIGHT MAP ---------------- */
  function curvedArc(start, end, steps) {
    const pts = [];
    const midLng = (start[0] + end[0]) / 2;
    const midLat = (start[1] + end[1]) / 2 + Math.hypot(end[0] - start[0], end[1] - start[1]) * 0.14;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const lng = (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * midLng + t * t * end[0];
      const lat = (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * midLat + t * t * end[1];
      pts.push([lng, lat]);
    }
    return pts;
  }

  function initInteractiveMap() {
    if (typeof maplibregl === "undefined") {
      $("corridorMap").innerHTML = `<div style="padding:40px; text-align:center; color:var(--ink-500);">Interactive map library offline — use the country selector bar above to inspect flight times &amp; visas.</div>`;
      return;
    }
    try {
      const map = new maplibregl.Map({
        container: "corridorMap",
        style: "https://tiles.openfreemap.org/styles/positron",
        center: [28.9, 40.5],
        zoom: 3.1,
        attributionControl: false
      });
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
      state.map = map;

      map.on("load", () => {
        state.mapReady = true;
        const ist = state.data.turkiyeHubs.istanbul.coords;
        const ank = state.data.turkiyeHubs.ankara.coords;

        const arcFeatures = state.data.countries.map(c => ({
          type: "Feature",
          properties: { iso3: c.iso3, name: c.name, tier: c.tier },
          geometry: { type: "LineString", coordinates: curvedArc(c.coords, ist, 36) }
        }));

        const hubFeatures = state.data.countries.map(c => ({
          type: "Feature",
          properties: { iso3: c.iso3, name: c.name, hub: c.mapHub, tier: c.tier, color: tierColor(c.tier) },
          geometry: { type: "Point", coordinates: c.coords }
        }));

        map.addSource("arcs", { type: "geojson", data: { type: "FeatureCollection", features: arcFeatures } });
        map.addLayer({
          id: "arcs-base", type: "line", source: "arcs",
          paint: { "line-color": "#163A5F", "line-width": 1.6, "line-opacity": 0.28, "line-dasharray": [2, 2] }
        });
        map.addLayer({
          id: "arcs-active", type: "line", source: "arcs",
          filter: ["==", ["get", "iso3"], state.selectedIso],
          paint: { "line-color": "#C22238", "line-width": 3.4, "line-opacity": 0.92 }
        });

        map.addSource("hubs", { type: "geojson", data: { type: "FeatureCollection", features: hubFeatures } });
        map.addLayer({
          id: "hub-circles", type: "circle", source: "hubs",
          paint: {
            "circle-radius": ["case", ["==", ["get", "iso3"], state.selectedIso], 10, 6.5],
            "circle-color": ["get", "color"],
            "circle-stroke-width": 2.5,
            "circle-stroke-color": "#FFFFFF"
          }
        });
        map.addLayer({
          id: "hub-labels", type: "symbol", source: "hubs",
          layout: { "text-field": ["get", "hub"], "text-size": 11.5, "text-offset": [0, 1.3], "text-anchor": "top" },
          paint: { "text-color": "#0F223D", "text-halo-color": "#FFFFFF", "text-halo-width": 1.5 }
        });

        // Türkiye Destination Pins (Istanbul + Ankara)
        map.addSource("tr-dest", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: [
              { type: "Feature", properties: { label: "Istanbul (IST/SAW)" }, geometry: { type: "Point", coordinates: ist } },
              { type: "Feature", properties: { label: "Ankara (ESB)" }, geometry: { type: "Point", coordinates: ank } }
            ]
          }
        });
        map.addLayer({
          id: "tr-pins", type: "circle", source: "tr-dest",
          paint: { "circle-radius": 8, "circle-color": "#C22238", "circle-stroke-width": 3, "circle-stroke-color": "#FFFFFF" }
        });
        map.addLayer({
          id: "tr-pin-labels", type: "symbol", source: "tr-dest",
          layout: { "text-field": ["get", "label"], "text-size": 12, "text-offset": [0, 1.35], "text-anchor": "top" },
          paint: { "text-color": "#9D1A2C", "text-halo-color": "#FFFFFF", "text-halo-width": 2 }
        });

        map.on("click", "hub-circles", (e) => {
          const iso = e.features && e.features[0] && e.features[0].properties.iso3;
          if (iso) selectCountry(iso);
        });
        map.on("mouseenter", "hub-circles", () => { map.getCanvas().style.cursor = "pointer"; });
        map.on("mouseleave", "hub-circles", () => { map.getCanvas().style.cursor = ""; });

        focusMapOnCountry(state.selectedIso);
      });
    } catch (_) {}
  }

  function focusMapOnCountry(iso3) {
    if (!state.mapReady || !state.map) return;
    const c = state.data.countries.find(x => x.iso3 === iso3);
    if (!c) return;
    state.map.setFilter("arcs-active", ["==", ["get", "iso3"], iso3]);
    state.map.setPaintProperty("hub-circles", "circle-radius", ["case", ["==", ["get", "iso3"], iso3], 10.5, 6.5]);
    const ist = state.data.turkiyeHubs.istanbul.coords;
    const midLng = (c.coords[0] + ist[0]) / 2;
    const midLat = (c.coords[1] + ist[1]) / 2;
    state.map.flyTo({ center: [midLng, midLat - 1.5], zoom: 3.4, duration: 950, essential: true });
  }

  function selectCountry(iso3) {
    state.selectedIso = iso3;
    renderMapCountryBar();
    renderMapFloatingCard();
    if ($("calcCountrySelect")) $("calcCountrySelect").value = iso3;
    renderCostEstimator();
    focusMapOnCountry(iso3);
  }

  function renderMapCountryBar() {
    const bar = $("mapCountryBar");
    bar.innerHTML = getComputedCountries().map(item => `
      <button type="button" class="hub-chip ${item.iso3 === state.selectedIso ? "active" : ""}" data-iso="${item.iso3}">
        ${esc(item.name)} · ${esc(item.raw.mapHub)}
      </button>
    `).join("");
    bar.querySelectorAll("button").forEach(b => b.addEventListener("click", () => selectCountry(b.dataset.iso)));
  }

  function renderMapFloatingCard() {
    const loc = L().map;
    const item = getComputedCountries().find(x => x.iso3 === state.selectedIso) || getComputedCountries()[0];
    const c = item.raw;
    $("mapFloatingCard").innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:10px;">
        <div>
          <div style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.07em; color:var(--ink-500);">${esc(c.mapHub)} → Istanbul &amp; Ankara</div>
          <h3 class="serif" style="margin:2px 0 0; font-size:28px; font-weight:400; line-height:1.1;">${esc(c.name)}</h3>
        </div>
        <span class="badge b-t${item.tier} num">${esc(loc.scoreBadge)}: ${item.total.toFixed(1)}/100</span>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:12.5px; margin-bottom:12px;">
        <div style="background:var(--porcelain); padding:9px 11px; border-radius:var(--r-sm);">
          <div style="font-size:10.5px; color:var(--ink-500); font-weight:600;">${esc(loc.flightTime)}</div>
          <div style="font-weight:700; color:var(--navy-900);" class="num">${esc(c.aviation.flightTimeToIstSaw)}</div>
        </div>
        <div style="background:var(--porcelain); padding:9px 11px; border-radius:var(--r-sm);">
          <div style="font-size:10.5px; color:var(--ink-500); font-weight:600;">${esc(loc.ankaraDirect)}</div>
          <div style="font-weight:700; color:var(--navy-900);">${esc(c.aviation.directAnkaraEsb)}</div>
        </div>
      </div>
      <div style="font-size:12.5px; color:var(--ink-700); margin-bottom:14px;">
        <strong>${esc(loc.visaRule)}:</strong> ${esc(c.scores.subPillars.b3Rule)}
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <a class="btn-pill btn-ruby" href="#cost-estimator" style="padding:8px 14px; font-size:12px;">${esc(loc.btnCalc)}</a>
        <button type="button" class="btn-pill btn-outline" id="mapCardDossierBtn" style="padding:8px 14px; font-size:12px;">${esc(loc.btnDossier)}</button>
      </div>
    `;
    $("mapCardDossierBtn").addEventListener("click", () => openDossier(c.iso3, "audit"));
  }

  /* ---------------- COST ESTIMATOR ---------------- */
  function renderCostControls() {
    const sel = $("calcCountrySelect");
    const bench = state.data.countries.filter(c => c.costBenchmarks.status === "benchmarked");
    const gaps = state.data.countries.filter(c => c.costBenchmarks.status !== "benchmarked");
    sel.innerHTML = `
      <optgroup label="Benchmarked Pricing (7 Markets)">
        ${bench.map(c => `<option value="${c.iso3}">${esc(c.name)}${c.costBenchmarks.isCompetitor ? " (Competitor)" : ""}</option>`).join("")}
      </optgroup>
      <optgroup label="WHO Parity Only — Pricing Data Gap (8 Markets)">
        ${gaps.map(c => `<option value="${c.iso3}">${esc(c.name)}</option>`).join("")}
      </optgroup>
    `;
    sel.value = state.selectedIso;

    const plist = $("calcProcList");
    plist.innerHTML = state.data.procedures.catalog.map(p => `
      <button type="button" class="proc-btn ${p.id === state.calcProcedure ? "active" : ""}" data-proc="${p.id}">
        <span>${esc(p.shortName)}</span>
        <span class="num" style="font-size:11.5px; opacity:0.78;">${fmtMoney(p.trMinUsd)}–${fmtMoney(p.trMaxUsd)}</span>
      </button>
    `).join("");
    plist.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      state.calcProcedure = b.dataset.proc;
      renderCostControls();
      renderCostEstimator();
    }));
  }

  function renderCostEstimator() {
    const loc = L().calc;
    const c = state.data.countries.find(x => x.iso3 === state.selectedIso);
    const p = state.data.procedures.catalog.find(x => x.id === state.calcProcedure);
    if (!c || !p) return;
    const cb = c.costBenchmarks;
    const trRef = state.data.turkiyeReference.macroHealthBaseline;

    if (cb.status !== "benchmarked") {
      const ratio = (c.indicators.chePerCapita2023 / trRef.chePerCapitaUsd2023).toFixed(1);
      $("calcStage").innerHTML = `
        <div>
          <div class="note-box warning" style="margin-bottom:18px;">
            <strong>Data-Gap Notice (${esc(c.name)}):</strong> ${esc(cb.notice)}
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:16px;">
            <div style="background:var(--porcelain); padding:18px; border-radius:var(--r-md);">
              <div class="field-lbl">WHO Health Spending Parity</div>
              <div style="font-size:24px; font-weight:700;" class="num">$${c.indicators.chePerCapita2023.toLocaleString()} vs. $${trRef.chePerCapitaUsd2023} TR</div>
              <div style="font-size:12.5px; color:var(--ink-500);">${ratio}× Türkiye · Home OOP: ${c.indicators.oopPct}%</div>
            </div>
            <div style="background:#F2F6FB; padding:18px; border-radius:var(--r-md);">
              <div class="field-lbl">Türkiye Package (${esc(p.shortName)})</div>
              <div style="font-size:24px; font-weight:700;" class="num">${fmtMoney(p.trMinUsd)} – ${fmtMoney(p.trMaxUsd)}</div>
              <div style="font-size:12.5px; color:var(--ink-500);">Plus ${p.ticketsCount}× RT flight ($${c.aviation.fareBandUsdMin}–$${c.aviation.fareBandUsdMax}) + ${fmtMoney(p.lodgingBufferUsd)} stay</div>
            </div>
          </div>
          ${cb.isolatedPublishedRanges && cb.isolatedPublishedRanges.length ? `<div style="font-size:13px; color:var(--ink-700);"><strong>Published Isolated Anchors:</strong> ${esc(cb.isolatedPublishedRanges.join(" · "))}</div>` : ""}
        </div>
        ${renderDisclaimerAccordion(loc.disclaimerBtn, p.trNote)}
      `;
      return;
    }

    const pd = cb.procedures[p.id];
    const ticket = c.aviation.modelTicketUsd * (state.thyDiscount ? 0.90 : 1);
    const flt = ticket * p.ticketsCount;
    const trMin = p.trMinUsd + flt + p.lodgingBufferUsd;
    const trMax = p.trMaxUsd + flt + p.lodgingBufferUsd;
    const trMid = p.trMidUsd + flt + p.lodgingBufferUsd;
    const homeMid = (pd.homeMinUsd + pd.homeMaxUsd) / 2;
    const net = Math.round(homeMid - trMid);
    const pct = Math.round((net / homeMid) * 100);
    const cls = net > 150 ? "pos" : (net < -100 ? "neg" : "warn");
    const headline = net > 150 ? loc.savingsPos : (net < -100 ? loc.savingsNeg : loc.savingsEven);
    const maxV = Math.max(homeMid, trMid, 1);

    $("calcStage").innerHTML = `
      <div>
        <div style="padding-bottom:18px; border-bottom:1px solid var(--hairline); margin-bottom:18px;">
          <div class="field-lbl" style="margin-bottom:4px;">${esc(headline)} · ${esc(c.name)} → Türkiye</div>
          <div class="savings-num ${cls} num">${fmtMoney(net, true)} <span style="font-family:var(--font-sans); font-size:20px; font-weight:700;">(${pct > 0 ? "+" : ""}${pct}%)</span></div>
        </div>
        ${cb.negativeArbitrageWarning ? `<div class="note-box danger" style="margin-bottom:16px;">${esc(cb.negativeArbitrageWarning)}</div>` : ""}
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:20px;">
          <div style="background:var(--porcelain); padding:18px; border-radius:var(--r-md);">
            <div class="field-lbl">${esc(loc.homeLabel)} (${esc(c.name)})</div>
            <div style="font-size:22px; font-weight:700;" class="num">${fmtMoney(pd.homeMinUsd)} – ${fmtMoney(pd.homeMaxUsd)}</div>
            <div style="font-size:12px; color:var(--ink-500); margin-top:4px;">${esc(pd.homeNote)}</div>
          </div>
          <div style="background:#F2F6FB; padding:18px; border-radius:var(--r-md); border:1px solid #CFDDE9;">
            <div class="field-lbl">${esc(loc.trLabel)}</div>
            <div style="font-size:22px; font-weight:700;" class="num">${fmtMoney(trMin)} – ${fmtMoney(trMax)}</div>
            <div style="font-size:12px; color:var(--ink-500); margin-top:4px;">Pkg ${fmtMoney(p.trMidUsd)} + ${p.ticketsCount}× Flight ${fmtMoney(flt)} + Stay ${fmtMoney(p.lodgingBufferUsd)}</div>
          </div>
        </div>
        <div style="display:grid; gap:10px; font-size:12.5px;">
          <div style="display:grid; grid-template-columns:125px 1fr 90px; gap:10px; align-items:center;">
            <strong>${esc(c.name)}</strong>
            <div style="height:13px; background:var(--porcelain); border-radius:99px; overflow:hidden;"><div style="height:100%; width:${(homeMid/maxV*100).toFixed(1)}%; background:#7B8FA6;"></div></div>
            <strong class="num" style="text-align:end;">${fmtMoney(homeMid)}</strong>
          </div>
          <div style="display:grid; grid-template-columns:125px 1fr 90px; gap:10px; align-items:center;">
            <strong>Türkiye All-In</strong>
            <div style="height:13px; background:var(--porcelain); border-radius:99px; overflow:hidden; display:flex;">
              <div style="height:100%; width:${(p.trMidUsd/maxV*100).toFixed(1)}%; background:#163A5F;"></div>
              <div style="height:100%; width:${(flt/maxV*100).toFixed(1)}%; background:#166B52;"></div>
              <div style="height:100%; width:${(p.lodgingBufferUsd/maxV*100).toFixed(1)}%; background:#C28A38;"></div>
            </div>
            <strong class="num" style="text-align:end;">${fmtMoney(trMid)}</strong>
          </div>
        </div>
      </div>
      ${renderDisclaimerAccordion(loc.disclaimerBtn, p.trNote)}
    `;
  }

  function renderDisclaimerAccordion(btnLabel, procNote) {
    return `
      <details style="border-top:1px solid var(--hairline); padding-top:14px; font-size:12px; color:var(--ink-500);">
        <summary style="cursor:pointer; font-weight:600; color:var(--navy-800);">${esc(btnLabel)}</summary>
        <p style="margin:8px 0 6px;"><strong>Scope:</strong> ${esc(procNote)}</p>
        <p style="margin:0 0 6px;"><strong>Oncology Anchor:</strong> ${esc(state.data.procedures.oncologyNote)}</p>
        <p style="margin:0;"><strong>Legal Notice:</strong> ${esc(state.data.procedures.mandatoryDisclaimer)}</p>
      </details>
    `;
  }

  /* ---------------- SPOT-THE-SCAM INTERACTIVE GAME ---------------- */
  function renderScamGame() {
    const g = L().game;
    const foundCount = [...state.gameFound].filter(id => g.lines.find(l => l.id === id && l.isScam)).length;
    $("gameProgressBadge").textContent = `${g.progress}: ${foundCount} / 3`;
    $("gameProgressBadge").className = "badge num " + (foundCount === 3 ? "b-t1" : "b-danger");

    const wrap = $("gameLinesContainer");
    wrap.innerHTML = g.lines.map(line => {
      const clicked = state.gameFound.has(line.id);
      const cls = clicked ? (line.isScam ? "found-scam" : "found-safe") : "";
      return `
        <button type="button" class="chat-bubble ${cls}" data-lid="${line.id}">
          ${esc(line.text)}
          ${clicked ? `<div style="margin-top:6px; font-size:12px; font-weight:600; color:${line.isScam ? "var(--cat-d)" : "var(--t1)"};">${esc(line.explain)}</div>` : ""}
        </button>
      `;
    }).join("");

    wrap.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      state.gameFound.add(b.dataset.lid);
      renderScamGame();
    }));

    $("gameFeedbackBox").innerHTML = foundCount === 3
      ? `<div class="note-box success"><strong>${esc(g.complete)}</strong> <button type="button" class="ext-pill" id="gameOpenVerifyBtn" style="margin-inline-start:8px;">Open Live Registries ↗</button></div>`
      : "";
    if ($("gameOpenVerifyBtn")) $("gameOpenVerifyBtn").addEventListener("click", openVerifyModal);
  }

  /* ---------------- VIEW 2: TRUTH, SAFETY & ACTIVE ALERTS ---------------- */
  function renderSafetyCenter() {
    const loc = L().safety;
    const alerts = (state.alertsData && state.alertsData.activeAlerts) || [];
    $("activeAlertsGrid").innerHTML = alerts.map(a => {
      const title = (a.title && (a.title[state.lang] || a.title.en)) || "";
      const summary = (a.summary && (a.summary[state.lang] || a.summary.en)) || "";
      return `
        <article class="alert-card ${a.category === "Cat B" ? "cat-b" : ""}">
          <div>
            <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
              <span class="badge ${a.category === "Cat B" ? "b-warn" : "b-danger"}">${esc(a.status)}</span>
              <span class="mono" style="font-size:11px; color:var(--ink-500);">${esc(a.languages.join(" · "))}</span>
            </div>
            <h3 style="margin:0 0 8px; font-size:16px; line-height:1.35; color:var(--ink-900);">${esc(title)}</h3>
            <p style="margin:0; font-size:13px; color:var(--ink-700);">${esc(summary)}</p>
          </div>
          <div>
            <a class="ext-pill" href="${safeUrl(a.verifyUrl)}" target="_blank" rel="noopener noreferrer">${esc(a.verifyLabel)} ↗</a>
          </div>
        </article>
      `;
    }).join("");

    const myths = state.data.reputationRadar.factBankAnchors;
    const grid = $("mythCardsGrid");
    grid.innerHTML = myths.map(m => {
      const isOpen = state.openMyths.has(m.id);
      return `
        <div class="myth-card ${isOpen ? "open" : ""}" data-mid="${m.id}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="badge b-danger">${esc(loc.mythLabel)}</span>
            <span style="font-size:12px; color:var(--navy-800); font-weight:600;">${isOpen ? "−" : "+"}</span>
          </div>
          <div class="serif" style="font-size:23px; line-height:1.25; color:var(--ink-900); margin-top:8px;">${esc(m.triggerClaim)}</div>
          <div class="myth-answer">
            <span class="badge b-t1" style="margin-bottom:8px;">${esc(loc.lawLabel)}</span>
            <p style="margin:0 0 10px; font-size:13.5px; color:var(--ink-700);">${esc(m.verifiedFact)}</p>
            <div style="font-size:12px; color:var(--ink-500); background:var(--porcelain); padding:9px 12px; border-radius:var(--r-sm); margin-bottom:12px;">
              <strong>Note:</strong> ${esc(m.disclaimer)}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
              ${m.verificationLinks.map(l => `<a class="ext-pill" href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join("")}
              <button type="button" class="ext-pill copy-myth-btn" data-copy-id="${m.id}">${esc(loc.copyBtn)}</button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".myth-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest("button")) return;
        const id = card.dataset.mid;
        if (state.openMyths.has(id)) state.openMyths.delete(id); else state.openMyths.add(id);
        renderSafetyCenter();
      });
    });
    grid.querySelectorAll(".copy-myth-btn").forEach(btn => btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const m = myths.find(x => x.id === btn.dataset.copyId);
      if (m) copyStr(`${m.triggerClaim}\n\nVERIFIED FACT: ${m.verifiedFact}\n\nLINKS: ${m.verificationLinks.map(l => l.url).join(" | ")}`);
    }));
  }

  /* ---------------- VIEW 3: LIVE TURKISH & INTERNATIONAL NEWSROOM ---------------- */
  function renderNewsroom() {
    const loc = L().news;
    const nd = state.newsData || { items: [], note: "" };
    $("newsMetaBanner").innerHTML = `
      <div class="note-box info" style="font-size:12.5px;">
        <strong>Feed Status:</strong> ${esc(nd.note || "Verified feed active.")}
        ${nd.generatedAt ? ` · Last refresh: <span class="num">${esc(nd.generatedAt.slice(0, 16).replace("T", " "))} UTC</span>` : ""}
      </div>
    `;

    const filtered = (nd.items || []).filter(item => {
      if (state.newsLane !== "all" && item.lane !== state.newsLane) return false;
      if (state.newsLang !== "all" && item.lang !== state.newsLang) return false;
      return true;
    });

    $("newsFeedGrid").innerHTML = filtered.length ? filtered.map(item => `
      <article class="news-card">
        <div>
          <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
            <span class="badge ${item.lane === "turkiye" ? "b-t1" : "b-info"}">${item.lane === "turkiye" ? "Türkiye" : "International"} · ${esc(item.lang)}</span>
            <span class="mono" style="font-size:11px; color:var(--ink-500);">${esc(item.published || "")}</span>
          </div>
          <h3 style="margin:0 0 8px; font-size:16px; line-height:1.35; color:var(--ink-900);">${esc(item.title)}</h3>
          ${item.summary ? `<p style="margin:0; font-size:13px; color:var(--ink-500);">${esc(item.summary)}</p>` : ""}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; padding-top:10px; border-top:1px solid var(--hairline);">
          <span style="font-size:12px; font-weight:600; color:var(--ink-700);">${esc(item.source)}</span>
          <a class="ext-pill" href="${safeUrl(item.url)}" target="_blank" rel="noopener noreferrer">${esc(loc.readMore)}</a>
        </div>
      </article>
    `).join("") : `<div style="padding:36px; text-align:center; color:var(--ink-500);">No news items match the selected filter.</div>`;
  }

  /* ---------------- VIEW 4: USHAŞ & HOSPITAL STRATEGY DESK ---------------- */
  function renderAnalystDesk() {
    const list = getComputedCountries();
    $("analystIndexTbody").innerHTML = list.map(item => {
      const c = item.raw;
      const wA = round1(0.40 * item.pillarA), wB = round1(0.35 * item.pillarB), wC = round1(0.25 * item.pillarC);
      return `
        <tr data-iso="${item.iso3}">
          <td class="num" style="text-align:center; font-weight:700; color:var(--ink-500);">${item.effectiveRank}</td>
          <td>
            <div style="font-weight:700; font-size:15px;">${esc(item.name)} ${item.ek53 ? `<span class="badge b-t1" style="margin-inline-start:5px;">EK-53 70%</span>` : ""}</div>
            <div style="font-size:12px; color:var(--ink-500);">${esc(item.cluster)} · CHE/cap $${Math.round(item.che).toLocaleString()}</div>
          </td>
          <td>
            <div class="serif num" style="font-size:28px; line-height:1; color:var(--navy-900);">${item.total.toFixed(1)}</div>
            <span class="badge b-t${item.tier}" style="margin-top:4px;">Tier ${item.tier}</span>
          </td>
          <td>
            <div style="display:flex; width:150px; height:7px; border-radius:4px; overflow:hidden; background:#E5EBF2; gap:1.5px; margin-bottom:5px;">
              <div style="width:${wA}%; background:#163A5F;"></div>
              <div style="width:${wB}%; background:#2D6F8E;"></div>
              <div style="width:${wC}%; background:#5B8E7D;"></div>
            </div>
            <div class="num" style="font-size:11.5px; color:var(--ink-500);">A <strong>${item.pillarA}</strong> · B <strong>${item.pillarB}</strong> · C <strong>${item.pillarC}</strong></div>
          </td>
          <td style="font-size:13px; color:var(--ink-700); max-width:380px;"><strong>${esc(c.indicators.dominantPush)}:</strong> ${esc(c.rationale)}</td>
          <td><span style="font-weight:600; color:var(--navy-800); font-size:12.5px;">Open →</span></td>
        </tr>
      `;
    }).join("");
    $("analystIndexTbody").querySelectorAll("tr").forEach(tr => tr.addEventListener("click", () => openDossier(tr.dataset.iso, "audit")));

    // Opportunities
    const isIn = state.oppPerspective === "inbound";
    $("analystOppGrid").innerHTML = list.slice(0, 15).map(item => {
      const c = item.raw, opp = c.opportunities;
      return `
        <div style="background:var(--white); border:1px solid var(--hairline); border-top:3.5px solid ${isIn ? "var(--inbound)" : "var(--outbound)"}; border-radius:var(--r-md); padding:18px 20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <strong>${esc(c.name)}</strong>
            <span class="badge ${c.ek53 ? "b-t1" : "b-t4"}">${c.ek53 ? "EK-53 · 70%" : "Base · 50%"}</span>
          </div>
          <ul style="margin:0 0 10px; padding-inline-start:18px; font-size:13px; color:var(--ink-900);">
            ${(isIn ? opp.inboundVerticals : opp.outboundOpportunities).map(v => `<li style="margin-bottom:4px;">${esc(v)}</li>`).join("")}
          </ul>
          <div style="font-size:12px; color:var(--ink-500);">
            ${isIn ? `<strong>Friction:</strong> ${esc(opp.inboundFrictions.insuranceOrPayer)}` : `<strong>Barriers:</strong> ${esc(opp.outboundBarriers)}`}
          </div>
        </div>
      `;
    }).join("");

    // Decree 10962 Ad-Mix Simulator
    const dWrap = $("decreeChipsWrap");
    dWrap.innerHTML = state.data.countries.map(c => {
      const sel = state.decreeIsos.includes(c.iso3);
      return `<button type="button" class="hub-chip ${sel ? "active" : ""}" style="${sel && !c.ek53 ? "background:var(--t3); border-color:var(--t3);" : ""}" data-iso="${c.iso3}">${esc(c.name)} (${c.ek53 ? "70%" : "50%"})</button>`;
    }).join("");
    dWrap.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      const iso = b.dataset.iso;
      state.decreeIsos = state.decreeIsos.includes(iso) ? state.decreeIsos.filter(x => x !== iso) : [...state.decreeIsos, iso];
      renderAnalystDesk();
    }));

    const selC = state.data.countries.filter(c => state.decreeIsos.includes(c.iso3));
    const hasEk = selC.some(c => c.ek53), hasBase = selC.some(c => !c.ek53);
    $("decreeVerdictBox").innerHTML = !selC.length
      ? `<div class="note-box info">Select markets above to test Circular Art. 102/2 eligibility.</div>`
      : (hasEk && hasBase
          ? `<div class="note-box danger"><strong>Circular Art. 102/2 Penalty (70% → 50%):</strong> Combining EK-53 and non-EK-53 countries in one Meta/Google campaign drops the entire reimbursement from 70% to 50%. Segregate ad sets strictly by single country.</div>`
          : (hasEk ? `<div class="note-box success"><strong>70% Annex EK-53 Tier Preserved:</strong> All selected markets qualify for 70% support.</div>`
                   : `<div class="note-box warning"><strong>50% Standard Base Tier:</strong> Selected markets sit outside Annex EK-53.</div>`));

    // 5-Language GDELT Surge Cards
    const surges = (state.alertsData && state.alertsData.surgeMetricsByLang) || {};
    $("analystSurgeRow").innerHTML = state.data.reputationRadar.languages.map(lang => {
      const s = surges[lang.code] || { articleCount: 0, status: "baseline" };
      return `
        <div style="background:var(--porcelain); border:1px solid var(--hairline); border-radius:var(--r-md); padding:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong>${esc(lang.code)} · ${esc(lang.name)}</strong>
            <span class="badge ${s.status === "elevated" ? "b-danger" : "b-info"}">${esc(s.status)}</span>
          </div>
          <div class="num" style="font-size:24px; font-weight:700; color:var(--navy-900);">${s.articleCount} <span style="font-size:12px; font-weight:500; color:var(--ink-500);">recent matches</span></div>
          <button type="button" class="ext-pill gdelt-scan-btn" data-lang="${lang.code}" style="margin-top:10px;">Run Live Scan (${esc(lang.code)})</button>
        </div>
      `;
    }).join("");
    $("analystSurgeRow").querySelectorAll(".gdelt-scan-btn").forEach(b => b.addEventListener("click", () => runLiveGdelt(b.dataset.lang)));
  }

  async function runLiveGdelt(code) {
    const now = Date.now();
    if (now < state.gdeltCooldownUntil) { toast("Respecting GDELT 5s rate limit…"); return; }
    const lang = state.data.reputationRadar.languages.find(x => x.code === code);
    if (!lang) return;
    state.gdeltCooldownUntil = now + 5200;
    const out = $("analystGdeltOutput");
    out.innerHTML = `<div class="note-box info">Scanning GDELT DOC 2.0 for ${esc(lang.name)} (<code>sourcelang:${esc(lang.sourcelang)}</code>)…</div>`;
    const p = new URLSearchParams({ query: lang.gdeltQuery, mode: "ArtList", maxrecords: "12", format: "json", sort: "DateDesc" });
    try {
      const r = await fetch(state.data.apiConfig.gdeltDoc2.endpoint + "?" + p.toString());
      if (r.status === 429) throw new Error("HTTP 429 rate limit — wait 10s and retry.");
      const j = await r.json();
      const arts = j.articles || [];
      out.innerHTML = arts.length ? `
        <div class="news-grid">${arts.slice(0, 6).map(a => `
          <div class="news-card">
            <a href="${safeUrl(a.url)}" target="_blank" rel="noopener noreferrer" style="font-weight:700;">${esc(a.title)} ↗</a>
            <div style="font-size:12px; color:var(--ink-500);">${esc(a.domain || "")} · ${esc((a.seendate || "").slice(0,8))}</div>
          </div>`).join("")}
        </div>` : `<div class="note-box warning">0 live GDELT articles returned for ${esc(lang.name)} in rolling window.</div>`;
    } catch (e) {
      out.innerHTML = `<div class="note-box danger">Live scan error: ${esc(e.message)}</div>`;
    }
  }

  /* ---------------- DOSSIER DRAWER & VERIFY MODAL ---------------- */
  function openDossier(iso3, tab) {
    state.dossierIso = iso3;
    state.dossierTab = tab || "audit";
    $("dossierBackdrop").classList.add("open");
    document.body.style.overflow = "hidden";
    renderDossier();
  }
  function closeDossier() { $("dossierBackdrop").classList.remove("open"); document.body.style.overflow = ""; }

  function renderDossier() {
    const item = getComputedCountries().find(x => x.iso3 === state.dossierIso);
    if (!item) return;
    const c = item.raw;
    $("dossierTitle").textContent = c.name;
    $("dossierSub").textContent = `Rank #${item.effectiveRank} · ${c.cluster} · ${c.dataGapFlag}`;
    $("dossierBadges").innerHTML = `<span class="badge b-t${item.tier} num">${item.total.toFixed(1)}/100 · Tier ${item.tier}</span> ${c.ek53 ? `<span class="badge b-t1">EK-53 70%</span>` : ""}`;
    document.querySelectorAll("#dossierBackdrop [data-dtab]").forEach(b => b.classList.toggle("active", b.dataset.dtab === state.dossierTab));

    const body = $("dossierBody");
    if (state.dossierTab === "audit") {
      body.innerHTML = `
        <div class="note-box info" style="margin-bottom:16px;"><strong>Driver:</strong> ${esc(c.rationale)}</div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-bottom:16px;">
          <div style="background:#FFF; padding:16px; border-radius:var(--r-md); border:1px solid var(--hairline);"><div class="field-lbl">Why Patients Travel (40%)</div><div class="serif num" style="font-size:32px;">${item.pillarA}</div></div>
          <div style="background:#FFF; padding:16px; border-radius:var(--r-md); border:1px solid var(--hairline);"><div class="field-lbl">Savings &amp; Travel (35%)</div><div class="serif num" style="font-size:32px;">${item.pillarB}</div></div>
          <div style="background:#FFF; padding:16px; border-radius:var(--r-md); border:1px solid var(--hairline);"><div class="field-lbl">Readiness (25%)</div><div class="serif num" style="font-size:32px;">${item.pillarC}</div></div>
        </div>
        <div style="background:#FFF; padding:18px; border-radius:var(--r-md); border:1px solid var(--hairline);">
          <div class="field-lbl">Empirical Evidence</div>
          <ul style="margin:0; padding-inline-start:18px; font-size:13.5px;">${c.indicators.empiricalHighlights.map(h => `<li style="margin-bottom:6px;">${esc(h)}</li>`).join("")}</ul>
        </div>`;
    } else if (state.dossierTab === "costs") {
      body.innerHTML = `
        <div style="background:#FFF; padding:18px; border-radius:var(--r-md); border:1px solid var(--hairline); margin-bottom:16px;">
          <div class="field-lbl">Aviation (${esc(c.aviation.primaryHubs.join(", "))})</div>
          <p style="margin:0 0 6px; font-size:13.5px;"><strong>Istanbul Nonstop:</strong> ${esc(c.aviation.flightTimeToIstSaw)} · ${esc(c.aviation.directIstanbulSummary)}</p>
          <p style="margin:0; font-size:13.5px;"><strong>Ankara (ESB):</strong> ${esc(c.aviation.directAnkaraEsb)} — ${esc(c.aviation.directAnkaraDetails)}</p>
        </div>
        <div style="background:#FFF; padding:18px; border-radius:var(--r-md); border:1px solid var(--hairline);">
          <div class="field-lbl">Cost Benchmark Status</div>
          ${c.costBenchmarks.status === "benchmarked"
            ? `<p style="font-size:13px;">Full 6-procedure self-pay benchmarks active in the Cost Estimator. Midpoint airfare assumption: $${c.aviation.modelTicketUsd} RT.</p>`
            : `<div class="note-box warning">${esc(c.costBenchmarks.notice)}</div>`}
        </div>`;
    } else if (state.dossierTab === "channels") {
      const ch = c.officialChannels;
      const sec = (t, arr) => `<div style="background:#FFF; padding:18px; border-radius:var(--r-md); border:1px solid var(--hairline); margin-bottom:14px;"><div class="field-lbl">${esc(t)}</div>${arr.map(l => `<div style="display:flex; justify-content:space-between; gap:10px; padding:8px 0; border-bottom:1px solid var(--hairline); align-items:center;"><span style="font-size:13px; font-weight:600;">${esc(l.label)}</span><a class="ext-pill" href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">Open ↗</a></div>`).join("")}</div>`;
      body.innerHTML = sec("Ministry of Health / Regulator", ch.ministryOfHealth) + sec("Cross-Border / Referral Portal", ch.crossBorderAndReferral) + sec("Bilateral Diplomatic & Trade", ch.bilateralTradeAndDiplomatic);
    } else {
      const opp = c.opportunities;
      body.innerHTML = `
        <div style="background:#FFF; padding:18px; border-radius:var(--r-md); border-inline-start:4px solid var(--inbound); margin-bottom:14px;">
          <div class="field-lbl" style="color:var(--inbound);">Inbound Verticals</div>
          <ol style="margin:0 0 10px; padding-inline-start:18px; font-size:13.5px;">${opp.inboundVerticals.map(v => `<li>${esc(v)}</li>`).join("")}</ol>
          <div style="font-size:12.5px; color:var(--ink-700);"><strong>Visa:</strong> ${esc(opp.inboundFrictions.visa)}<br/><strong>Payer:</strong> ${esc(opp.inboundFrictions.insuranceOrPayer)}</div>
        </div>
        <div style="background:#FFF; padding:18px; border-radius:var(--r-md); border-inline-start:4px solid var(--outbound);">
          <div class="field-lbl" style="color:var(--outbound);">Outbound Expansion</div>
          <ul style="margin:0 0 10px; padding-inline-start:18px; font-size:13.5px;">${opp.outboundOpportunities.map(o => `<li>${esc(o)}</li>`).join("")}</ul>
          <div class="note-box warning"><strong>Barriers:</strong> ${esc(opp.outboundBarriers)}</div>
        </div>`;
    }
  }

  function openVerifyModal() {
    $("verifyBackdrop").classList.add("open");
    document.body.style.overflow = "hidden";
    const loc = L().verifyModal;
    const chs = state.data.turkiyeReference.centralVerificationChannels;
    $("verifyModalBody").innerHTML = `
      <div class="note-box info" style="margin-bottom:16px;">
        <strong>24/7 Official Support (6 Languages):</strong> <strong class="num">+90 850 288 38 38</strong> · support.ht@saglik.gov.tr · SABİM ALO 184
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px,1fr)); gap:14px;">
        ${chs.map(ch => `
          <div style="background:#FFF; padding:16px; border-radius:var(--r-md); border:1px solid var(--hairline);">
            <div class="field-lbl" style="color:var(--navy-800);">${esc(ch.function)}</div>
            <div style="font-weight:700; font-size:13.5px; margin-bottom:6px;">${esc(ch.authority)}</div>
            <p style="font-size:12px; color:var(--ink-500); margin:0 0 10px;">${esc(ch.operationalUse)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">
              ${ch.links.map(l => `<a class="ext-pill" href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join("")}
            </div>
          </div>`).join("")}
      </div>`;
  }
  function closeVerifyModal() { $("verifyBackdrop").classList.remove("open"); document.body.style.overflow = ""; }

  function switchView(v) {
    state.activeView = v;
    document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === v));
    document.querySelectorAll(".view-pane").forEach(p => p.classList.toggle("active", p.id === "pane-" + v));
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (v === "explore" && state.map) setTimeout(() => state.map.resize(), 80);
  }

  function renderAll() {
    renderMapCountryBar();
    renderMapFloatingCard();
    renderCostControls();
    renderCostEstimator();
    renderScamGame();
    renderSafetyCenter();
    renderNewsroom();
    renderAnalystDesk();
  }

  /* ---------------- BOOTSTRAP & LIVE DATA LOADING ---------------- */
  async function boot() {
    // Check URL params (?embed=true&lang=tr)
    const params = new URLSearchParams(window.location.search);
    if (params.get("embed") === "true") document.body.classList.add("embed-mode");
    const initLang = ["en", "tr", "de", "ar"].includes(params.get("lang")) ? params.get("lang") : "en";

    const [pdata, en, tr, de, ar, idxLive, newsLive, alertsLive] = await Promise.all([
      fetch("./data/platform_data.json").then(r => r.json()),
      fetch("./locales/en.json").then(r => r.json()),
      fetch("./locales/tr.json").then(r => r.json()),
      fetch("./locales/de.json").then(r => r.json()),
      fetch("./locales/ar.json").then(r => r.json()),
      fetch("./data/index_live.json").then(r => r.json()).catch(() => null),
      fetch("./data/news_live.json").then(r => r.json()).catch(() => null),
      fetch("./data/alerts_live.json").then(r => r.json()).catch(() => null)
    ]);

    state.data = pdata;
    state.locales = { en, tr, de, ar };
    state.newsData = newsLive;
    state.alertsData = alertsLive;

    if (idxLive && idxLive.indicatorsByIso3 && Object.keys(idxLive.indicatorsByIso3).length) {
      state.wbLiveMap = idxLive.indicatorsByIso3;
      $("liveDot").classList.add("live");
      $("liveStatusText").textContent = "Live Cloud Sync (" + idxLive.generatedAt.slice(0, 10) + ")";
    } else {
      $("liveStatusText").textContent = "Dec 2026 Baseline (Syncing API…)";
    }

    if (idxLive && idxLive.fx && idxLive.fx.rates && idxLive.fx.rates.TRY) {
      state.fxRates = idxLive.fx.rates;
      state.fxLive = true;
      $("fxHeaderText").textContent = `1 USD = ₺${state.fxRates.TRY.toFixed(2)} · €${state.fxRates.EUR.toFixed(2)}`;
    } else {
      // Browser live FX fallback
      fetch("https://open.er-api.com/v6/latest/USD").then(r => r.json()).then(j => {
        if (j && j.rates && j.rates.TRY) {
          state.fxRates = { USD: 1, TRY: j.rates.TRY, EUR: j.rates.EUR, GBP: j.rates.GBP };
          state.fxLive = true;
          $("fxHeaderText").textContent = `Live FX: 1 USD = ₺${j.rates.TRY.toFixed(2)} · €${j.rates.EUR.toFixed(2)}`;
          renderCostControls();
          renderCostEstimator();
        }
      }).catch(() => {});
    }

    // Bind events
    document.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => switchView(b.dataset.view)));
    document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", () => applyLocale(b.dataset.lang, true)));
    $("heroSafetyBtn").addEventListener("click", () => switchView("safety"));
    $("openVerifyBtn").addEventListener("click", openVerifyModal);
    $("openVerifyEmbedBtn").addEventListener("click", openVerifyModal);
    $("safetyVerifyBtn").addEventListener("click", openVerifyModal);
    $("closeVerifyBtn").addEventListener("click", closeVerifyModal);
    $("verifyBackdrop").addEventListener("click", (e) => { if (e.target.id === "verifyBackdrop") closeVerifyModal(); });
    $("closeDossierBtn").addEventListener("click", closeDossier);
    $("dossierBackdrop").addEventListener("click", (e) => { if (e.target.id === "dossierBackdrop") closeDossier(); });
    document.querySelectorAll("#dossierBackdrop [data-dtab]").forEach(b => b.addEventListener("click", () => { state.dossierTab = b.dataset.dtab; renderDossier(); }));

    $("calcCountrySelect").addEventListener("change", (e) => selectCountry(e.target.value));
    $("thyCheck").addEventListener("change", (e) => { state.thyDiscount = e.target.checked; renderCostEstimator(); });
    $("currencyToggle").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      state.currency = b.dataset.cur;
      $("currencyToggle").querySelectorAll("button").forEach(x => x.classList.toggle("active", x.dataset.cur === state.currency));
      renderCostControls();
      renderCostEstimator();
    }));

    $("newsLaneSeg").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      state.newsLane = b.dataset.lane;
      $("newsLaneSeg").querySelectorAll("button").forEach(x => x.classList.toggle("active", x.dataset.lane === state.newsLane));
      renderNewsroom();
    }));
    $("newsLangFilter").addEventListener("change", (e) => { state.newsLang = e.target.value; renderNewsroom(); });

    $("scoreSourceSeg").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      state.scoreMode = b.dataset.src;
      $("scoreSourceSeg").querySelectorAll("button").forEach(x => x.classList.toggle("active", x.dataset.src === state.scoreMode));
      renderAnalystDesk();
    }));
    $("oppPerspSeg").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      state.oppPerspective = b.dataset.p;
      $("oppPerspSeg").querySelectorAll("button").forEach(x => x.classList.toggle("active", x.dataset.p === state.oppPerspective));
      renderAnalystDesk();
    }));

    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDossier(); closeVerifyModal(); } });

    applyLocale(initLang, true);
    initInteractiveMap();
  }

  window.addEventListener("DOMContentLoaded", boot);
})();
