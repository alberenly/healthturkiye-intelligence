(function () {
  "use strict";

  // 4-Language Care Ecosystem Real-Photo Stage Content (Strict verified report facts)
  const ECO_PILLARS = {
    en: {
      eyebrow: "Inside Türkiye's Clinical Ecosystem",
      title: "Real Hospitals, Thermal Corridors & 24/7 Patient Care",
      sub: "Explore the five institutional pillars powering Türkiye's transition to regulated, high-acuity cross-border care.",
      items: [
        { id: "city", img: "./assets/images/city-hospital.jpg", file: "city-hospital.jpg", badge: "3.05 Beds / 1,000 Residents", title: "Public City Hospitals (Şehir Hastaneleri)", sub: "High-capacity quaternary hubs in Istanbul & Ankara", body: "Türkiye's integrated city hospital campuses anchor quaternary oncology, cardiothoracic surgery, organ transplantation, and pediatric hematology—supported by Ankara Esenboğa's 14M-passenger (+9% YoY) nonstop network and Istanbul's #2 European hub." },
        { id: "private", img: "./assets/images/private-hospital.jpg", file: "private-hospital.jpg", badge: "43 Live JCI + Mandatory TÜSKA", title: "Accredited Private Hospitals & International Desks", sub: "Two-tier statutory quality governance", body: "Every international health provider must hold a Ministry Yetki Belgesi, integrate with HealthTürkiye, and meet compulsory Dec 31, 2026 TÜSKA accreditation (ISQua-accredited SAS) or 32-criterion certification—alongside 43 live JCI-accredited organizations verified Dec 8, 2026." },
        { id: "tech", img: "./assets/images/clinical-tech.jpg", file: "clinical-tech.jpg", badge: "$2,600 / Patient Yield (H1 2026)", title: "Robotic Surgery & Targeted Oncology Infrastructure", sub: "Uninterrupted FDA / EMA-approved protocols", body: "Türkiye's shift from volume to complex tertiary yield ($2,007 in 2024 → $2,600 in H1 2026) is led by robotic CABG, advanced radiotherapy, biologics/immunotherapy, neurosurgery, and 3D DVT-guided restorative dentistry." },
        { id: "thermal", img: "./assets/images/thermal-wellness.jpg", file: "thermal-wellness.jpg", badge: "South Marmara · Phrygia · Aegean", title: "Thermal Medicine & Post-Op Rehabilitation", sub: "Tailored for Europe's aging populations", body: "Combining medical physical therapy with Türkiye's mineral-rich thermal corridors serves high-demand geriatric rehabilitation and orthopedic recovery for Germany (23.7% aged 65+), Austria (21.1%), and Bulgaria (22.2%)." },
        { id: "call", img: "./assets/images/call-center.jpg", file: "call-center.jpg", badge: "24/7 · +90 850 288 38 38", title: "HealthTürkiye Multilingual Call Center", sub: "EN · DE · AR · RU · FA · FR live patient protection", body: "Operating 24/7 in 6 languages alongside Patient Rights Reg. Art. 16 medical-records protections, official Health Visa Codes, and contracted THY 10% flight discounts—ensuring foreign patients never navigate cross-border care alone." }
      ]
    },
    tr: {
      eyebrow: "Türkiye'nin Klinik Ekosistemine Bakış",
      title: "Gerçek Hastaneler, Termal Koridorlar ve 7/24 Hasta Desteği",
      sub: "Türkiye'nin yüksek katma değerli ve denetlenen sağlık turizmi altyapısını oluşturan beş temel sütunu keşfedin.",
      items: [
        { id: "city", img: "./assets/images/city-hospital.jpg", file: "city-hospital.jpg", badge: "1.000 Kişiye 3,05 Yatak", title: "Şehir Hastaneleri", sub: "İstanbul ve Ankara'da üçüncül basamak referans merkezleri", body: "Türkiye'nin entegre şehir hastaneleri onkoloji, kalp-damar cerrahisi, organ nakli ve pediatrik hematolojide yüksek kapasite sunar; Ankara Esenboğa'nın yıllık 14 milyon (+%9) ve İstanbul'un Avrupa 2.'si havayolu ağıyla desteklenir." },
        { id: "private", img: "./assets/images/private-hospital.jpg", file: "private-hospital.jpg", badge: "43 Canlı JCI + Zorunlu TÜSKA", title: "Akredite Özel Hastaneler ve Uluslararası Birimler", sub: "İki kademeli resmî kalite ve denetim mimarisi", body: "Uluslararası hasta kabul eden tüm tesisler Sağlık Turizmi Yetki Belgesi almak, HealthTürkiye'ye entegre olmak ve 31 Aralık 2026'ya kadar zorunlu TÜSKA akreditasyonunu (ISQua onaylı SAS) tamamlamak zorundadır." },
        { id: "tech", img: "./assets/images/clinical-tech.jpg", file: "clinical-tech.jpg", badge: "2.600$ / Hasta Geliri (2026 H1)", title: "Robotik Cerrahi ve İleri Onkoloji Teknolojisi", sub: "FDA / EMA onaylı modern tedavi protokolleri", body: "Kişi başı gelirin 2024'te 2.007$'dan 2026 ilk yarıda 2.600$'a çıkmasını sağlayan temel güç; robotik kalp cerrahisi, hedefe yönelik immünoterapi, beyin cerrahisi ve 3D DVT destekli restoratif diş hekimliğidir." },
        { id: "thermal", img: "./assets/images/thermal-wellness.jpg", file: "thermal-wellness.jpg", badge: "Güney Marmara · Frigya · Ege", title: "Termal Sağlık ve Ameliyat Sonrası Rehabilitasyon", sub: "Avrupa'nın yaşlanan nüfusuna özel iyileşme koridorları", body: "Tıbbi fizik tedavi ile Türkiye'nin doğal termal kaynaklarını birleştiren tesisler; Almanya (%23,7 65+ yaş), Avusturya (%21,1) ve Bulgaristan (%22,2) gibi pazarlarda geriatrik rehabilitasyon talebine yanıt verir." },
        { id: "call", img: "./assets/images/call-center.jpg", file: "call-center.jpg", badge: "7/24 · +90 850 288 38 38", title: "HealthTürkiye Çok Dilli Çağrı Merkezi", sub: "EN · DE · AR · RU · FA · FR dillerinde kesintisiz destek", body: "6 dilde 7/24 çalışan destek hattı, Hasta Hakları Yönetmeliği Md. 16 tıbbi kayıt güvencesi, Sağlık Vizesi Kodu ve sözleşmeli THY %10 indirim koduyla uluslararası hastaların tüm sürecini güvenceye alır." }
      ]
    },
    de: {
      eyebrow: "Einblick in das Klinische Ökosystem der Türkei",
      title: "Echte Kliniken, Thermal-Korridore & 24/7 Patientenbetreuung",
      sub: "Die fünf realen Säulen hinter dem Wandel der Türkei zu regulierter Spitzenmedizin.",
      items: [
        { id: "city", img: "./assets/images/city-hospital.jpg", file: "city-hospital.jpg", badge: "3,05 Betten / 1.000 Einw.", title: "Stadtkrankenhäuser (Şehir Hastaneleri)", sub: "Hochleistungs-Referenzzentren in Istanbul & Ankara", body: "Integrierte Klinik-Campusse bieten Onkologie, Herzchirurgie und Transplantationen auf höchstem Niveau — direkt angebunden an Europas zweitgrößten Hub Istanbul und Ankara (ESB, 14 Mio. Passagiere)." },
        { id: "private", img: "./assets/images/private-hospital.jpg", file: "private-hospital.jpg", badge: "43 Live-JCI + Pflicht-TÜSKA", title: "Akkreditierte Privatkliniken", sub: "Zweistufige staatliche Qualitätsaufsicht", body: "Jede Klinik benötigt eine Yetki-Belgesi-Lizenz, HealthTürkiye-Registrierung und bis 31. Dez. 2026 die verpflichtende TÜSKA-Akkreditierung (ISQua-anerkannte SAS-Standards) — ergänzt durch 43 live geprüfte JCI-Zentren." },
        { id: "tech", img: "./assets/images/clinical-tech.jpg", file: "clinical-tech.jpg", badge: "2.600 $ Ø Wertschöpfung", title: "Robotik-Chirurgie & Moderne Diagnostik", sub: "FDA/EMA-zugelassene Protokolle", body: "Der Anstieg auf 2.600 $ pro Patient (H1 2026) spiegelt komplexe Robotik-Herzchirurgie, Immuntherapie, Neurochirurgie und 3D-DVT-gestützte Implantologie wider." },
        { id: "thermal", img: "./assets/images/thermal-wellness.jpg", file: "thermal-wellness.jpg", badge: "Südmarmara · Phrygien · Ägäis", title: "Thermalmedizin & Reha-Korridore", sub: "Spezialisiert auf geriatrische & orthopädische Reha", body: "Natürliche Thermalquellen kombiniert mit klinischer Physiotherapie bieten attraktive Post-OP- und Senioren-Reha-Programme für Deutschland (23,7% über 65) und Österreich (21,1%)." },
        { id: "call", img: "./assets/images/call-center.jpg", file: "call-center.jpg", badge: "24/7 · +90 850 288 38 38", title: "HealthTürkiye Mehrsprachiges Callcenter", sub: "Deutschsprachige Unterstützung rund um die Uhr", body: "Offizieller 24/7-Support in 6 Sprachen inkl. Deutsch, gesetzliches Akteneinsichtsrecht (Art. 16 Patientenrechte) und offizielle Lizenzprüfung vor Ihrer Reise." }
      ]
    },
    ar: {
      eyebrow: "داخل المنظومة الصحية التركية",
      title: "مستشفيات حقيقية، منتجعات استشفاء ومركز اتصال 24/7",
      sub: "استكشف الركائز الخمس الحقيقية التي تقود تحول تركيا نحو الرعاية التخصصية المنظمة.",
      items: [
        { id: "city", img: "./assets/images/city-hospital.jpg", file: "city-hospital.jpg", badge: "3.05 سرير لكل 1,000 نسمة", title: "مستشفيات المدن (Şehir Hastaneleri)", sub: "مجمعات طبية عملاقة في إسطنبول وأنقرة", body: "توفر مستشفيات المدن رعاية تخصصية متقدمة للأورام وجراحة القلب وزراعة الأعضاء، مدعومة بشبكة طيران مباشرة كثيفة عبر مطاري إسطنبول وأنقرة." },
        { id: "private", img: "./assets/images/private-hospital.jpg", file: "private-hospital.jpg", badge: "43 اعتماد JCI + اعتماد TÜSKA الإلزامي", title: "المستشفيات الخاصة المعتمدة", sub: "رقابة حكومية مزدوجة على الجودة", body: "تُلزم اللوائح كل منشأة بحمل شهادة Yetki Belgesi والاندماج في HealthTürkiye والحصول على اعتماد TÜSKA الإلزامي بحلول 31 ديسمبر 2026، إلى جانب 43 منشأة معتمدة من JCI." },
        { id: "tech", img: "./assets/images/clinical-tech.jpg", file: "clinical-tech.jpg", badge: "2,600$ متوسط العائد (2026)", title: "الجراحة الروبوتية وتقنيات الأورام المتقدمة", sub: "بروتوكولات معتمدة دولياً (FDA / EMA)", body: "يقود التحول نحو الجراحة الروبوتية والعلاج المناعي للأورام وجراحة الأعصاب نمو القيمة السريرية إلى 2,600 دولار للمريض في النصف الأول من 2026." },
        { id: "thermal", img: "./assets/images/thermal-wellness.jpg", file: "thermal-wellness.jpg", badge: "مرمرة · فريجيا · بحر إيجة", title: "الاستشفاء الحراري وإعادة التأهيل", sub: "برامج تعافٍ متكاملة بعد الجراحة", body: "تجمع المنتجعات الطبية الحرارية بين العلاج الطبيعي والمياه المعدنية لإعادة التأهيل بعد عمليات العظام والمفاصل." },
        { id: "call", img: "./assets/images/call-center.jpg", file: "call-center.jpg", badge: "24/7 · +90 850 288 38 38", title: "مركز اتصال HealthTürkiye متعدد اللغات", sub: "دعم رسمي مباشر باللغة العربية على مدار الساعة", body: "يعمل المركز بـ 6 لغات منها العربية على مدار الساعة لمساعدة المرضى في التحقق من التراخيص وحماية حقوق السجلات الطبية وفق المادة 16." }
      ]
    }
  };

  const state = {
    data: null,
    locales: {},
    lang: "en",
    activeView: "explore",
    selectedIso: "GBR",
    activeEcoId: "city",
    calcProcedure: "cabg",
    currency: "USD",
    thyDiscount: false,
    fxRates: { USD: 1, TRY: 36.0, EUR: 0.92, GBP: 0.79 },
    wbLiveMap: {},
    scoreMode: "live",
    newsData: null,
    newsLane: "all",
    newsLang: "all",
    alertsData: null,
    gameFound: new Set(),
    flippedMyths: new Set(),
    oppPerspective: "inbound",
    decreeIsos: ["DEU", "GBR"],
    dossierIso: null,
    dossierTab: "audit",
    lenis: null,
    globe: {
      land: null,
      rot: [-22, -36, 0],
      targetRot: [-22, -36, 0],
      dragging: false,
      lastX: 0, lastY: 0,
      autoSpin: true,
      t: 0,
      hitNodes: []
    },
    gdeltCooldownUntil: 0
  };

  const $ = (id) => document.getElementById(id);
  const esc = (v) => v == null ? "" : String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const safeUrl = (u) => typeof u === "string" && /^(https?:\/\/|mailto:)/i.test(u.trim()) ? u.trim() : "#";
  const clip = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const round1 = (n) => Math.round(n * 10) / 10;
  const round2 = (n) => Math.round(n * 100) / 100;
  const L = () => state.locales[state.lang] || state.locales.en;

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
    return round2(Math.max(
      pop65 != null ? clip((pop65 / 24.0) * 100, 0, 100) : 0,
      oop != null ? clip((oop / 65.0) * 100, 0, 100) : 0,
      diab != null ? clip((diab / 25.6) * 100, 0, 100) : 0
    ));
  }
  function tierFrom(s) { return s >= 78 ? 1 : s >= 70 ? 2 : s >= 62 ? 3 : 4; }
  function tierGlobeColor(t) { return { 1: "#36D199", 2: "#4AA8F5", 3: "#F5AE4A", 4: "#94A3B8" }[t] || "#94A3B8"; }

  function fmtMoney(usd, sign) {
    const cur = state.currency;
    const rate = state.fxRates[cur] || 1;
    const sym = { USD: "$", EUR: "€", GBP: "£", TRY: "₺" }[cur] || "$";
    const val = usd * rate;
    const abs = Math.round(Math.abs(val)).toLocaleString("en-US");
    if (sign) return (val > 0 ? "+" : val < 0 ? "−" : "") + sym + abs;
    return (val < 0 ? "−" : "") + sym + abs;
  }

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

  /* ---------------- CUSTOM WEBGL GLSL SILK AURORA SHADER (HERO) ---------------- */
  function initHeroWebGLShader() {
    const canvas = $("heroShaderCanvas");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const vsSrc = `attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`;
    const fsSrc = `
      precision mediump float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;
      void main() {
        vec2 uv = gl_FragCoord.xy / u_res.xy;
        vec2 p = uv * 2.0 - 1.0;
        p.x *= u_res.x / max(u_res.y, 1.0);
        vec2 m = (u_mouse * 2.0 - 1.0) * 0.25;
        float t = u_time * 0.28;
        float w1 = sin(p.x * 1.8 + t + m.x) * cos(p.y * 1.4 - t * 0.7 + m.y);
        float w2 = sin((p.x + p.y) * 2.4 - t * 0.9) * 0.5;
        float silk = smoothstep(-0.35, 0.85, w1 + w2);
        vec3 navyGlow = vec3(0.08, 0.25, 0.48);
        vec3 rubySilk = vec3(0.78, 0.14, 0.24);
        vec3 emeraldHint = vec3(0.10, 0.48, 0.38);
        vec3 col = mix(navyGlow, rubySilk, smoothstep(0.25, 0.95, silk * uv.x));
        col = mix(col, emeraldHint, smoothstep(0.55, 1.0, sin(t + p.y * 2.0) * 0.5 + 0.5) * 0.28);
        float vig = 1.0 - smoothstep(0.3, 1.45, length(p - m * 0.6));
        gl_FragColor = vec4(col * (0.45 + 0.55 * silk) * vig, 0.85);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    }
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    const locPos = gl.getAttribLocation(prog, "a_pos");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let mx = 0.5, my = 0.5, visible = true;
    window.addEventListener("pointermove", (e) => {
      mx = e.clientX / Math.max(window.innerWidth, 1);
      my = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    }, { passive: true });

    if (typeof IntersectionObserver !== "undefined") {
      new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(canvas);
    }

    const start = performance.now();
    function frame(now) {
      if (visible && state.activeView === "explore") {
        const w = Math.max(canvas.clientWidth * 0.5, 320);
        const h = Math.max(canvas.clientHeight * 0.5, 200);
        if (canvas.width !== Math.round(w) || canvas.height !== Math.round(h)) {
          canvas.width = Math.round(w);
          canvas.height = Math.round(h);
          gl.viewport(0, 0, canvas.width, canvas.height);
        }
        gl.useProgram(prog);
        gl.enableVertexAttribArray(locPos);
        gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, (now - start) * 0.001);
        gl.uniform2f(uMouse, mx, my);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- MORPHING NAV PILL + 3D TILT + GSAP + LENIS ---------------- */
  function updateMorphPill() {
    const nav = $("mainNav");
    const pill = $("navMorphPill");
    if (!nav || !pill) return;
    const active = nav.querySelector(".nav-btn.active");
    if (!active) return;
    const nr = nav.getBoundingClientRect();
    const ar = active.getBoundingClientRect();
    pill.style.width = ar.width + "px";
    pill.style.transform = `translateX(${ar.left - nr.left - 4}px)`;
  }

  function initMotionEngine() {
    window.addEventListener("scroll", () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? clip(window.scrollY / h, 0, 1) : 0;
      const laser = $("scrollLaser");
      if (laser) laser.style.transform = `scaleX(${pct})`;
      const hdr = $("siteHeader");
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 36);
    }, { passive: true });

    window.addEventListener("resize", updateMorphPill);

    if (typeof Lenis !== "undefined") {
      try {
        const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
        state.lenis = lenis;
        function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
        requestAnimationFrame(raf);
      } catch (_) {}
    }

    if (typeof gsap !== "undefined") {
      if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
      gsap.from(".hero-anim", { y: 34, opacity: 0, duration: 0.95, stagger: 0.11, ease: "power3.out", clearProps: "transform" });
      document.querySelectorAll("[data-odometer]").forEach(el => {
        const target = parseFloat(el.dataset.odometer), prefix = el.dataset.prefix || "", suffix = el.dataset.suffix || "";
        const obj = { val: 0 };
        gsap.to(obj, { val: target, duration: 1.6, delay: 0.35, ease: "power2.out", onUpdate: () => { el.textContent = prefix + Math.round(obj.val).toLocaleString("en-US") + suffix; } });
      });
      if (typeof ScrollTrigger !== "undefined") {
        if ($("heroBgParallax")) {
          gsap.to("#heroBgParallax", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".cinema-hero", start: "top top", end: "bottom top", scrub: true } });
        }
        document.querySelectorAll(".reveal-up").forEach(el => {
          gsap.from(el, { y: 32, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } });
        });
        document.querySelectorAll(".clip-reveal").forEach(el => {
          gsap.fromTo(el, { clipPath: "inset(8% 5% 8% 5% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 0.95, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 84%", once: true } });
        });
      }
    }

    // Cursor Spotlight + Gentle Physical 3D Tilt on desktop
    document.addEventListener("pointermove", (e) => {
      const spot = e.target.closest(".spotlight-card");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", (e.clientX - r.left) + "px");
        spot.style.setProperty("--my", (e.clientY - r.top) + "px");
      }
      const tilt = e.target.closest(".tilt-3d");
      if (tilt && window.innerWidth > 960) {
        const r = tilt.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -4.5;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 4.5;
        tilt.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
    }, { passive: true });
    document.addEventListener("pointerout", (e) => {
      const tilt = e.target.closest(".tilt-3d");
      if (tilt) tilt.style.transform = "";
    });
  }

  /* ---------------- 60FPS 3D EARTH GLOBE WITH ELEVATED FLIGHT ARCS ---------------- */
  function init3DGlobe() {
    const canvas = $("globeCanvas");
    if (!canvas || typeof d3 === "undefined") return;
    const ctx = canvas.getContext("2d");

    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json")
      .then(r => r.json())
      .then(world => {
        if (typeof topojson !== "undefined" && world && world.objects && world.objects.land) {
          state.globe.land = topojson.feature(world, world.objects.land);
        }
      }).catch(() => {});

    canvas.addEventListener("pointerdown", (e) => {
      state.globe.dragging = true; state.globe.autoSpin = false;
      state.globe.lastX = e.clientX; state.globe.lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!state.globe.dragging) return;
      const dx = e.clientX - state.globe.lastX, dy = e.clientY - state.globe.lastY;
      state.globe.lastX = e.clientX; state.globe.lastY = e.clientY;
      state.globe.targetRot[0] += dx * 0.35;
      state.globe.targetRot[1] = clip(state.globe.targetRot[1] - dy * 0.3, -65, 65);
    });
    canvas.addEventListener("pointerup", (e) => {
      const moved = Math.hypot(e.clientX - state.globe.lastX, e.clientY - state.globe.lastY);
      state.globe.dragging = false;
      if (moved < 6) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        for (const hn of state.globe.hitNodes) {
          if (Math.hypot(x - hn.x, y - hn.y) < 16) { selectCountry(hn.iso3); break; }
        }
      }
    });

    function renderLoop() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = canvas.clientWidth || 500;
      if (canvas.width !== Math.round(size * dpr)) {
        canvas.width = Math.round(size * dpr); canvas.height = Math.round(size * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      state.globe.t += 0.012;
      if (state.globe.autoSpin && !state.globe.dragging) state.globe.targetRot[0] += 0.055;
      state.globe.rot[0] += (state.globe.targetRot[0] - state.globe.rot[0]) * 0.08;
      state.globe.rot[1] += (state.globe.targetRot[1] - state.globe.rot[1]) * 0.08;

      const r = size * 0.415, cx = size / 2, cy = size / 2;
      const proj = d3.geoOrthographic().scale(r).translate([cx, cy]).rotate(state.globe.rot).clipAngle(90);
      const path = d3.geoPath(proj, ctx);

      // Fresnel atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, r * 0.88, cx, cy, r * 1.18);
      halo.addColorStop(0, "rgba(42, 118, 198, 0.30)");
      halo.addColorStop(0.6, "rgba(200, 30, 55, 0.09)");
      halo.addColorStop(1, "rgba(5, 15, 30, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(cx, cy, r * 1.18, 0, Math.PI * 2); ctx.fill();

      const ocean = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      ocean.addColorStop(0, "#122B4C"); ocean.addColorStop(1, "#061121");
      ctx.fillStyle = ocean;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = "rgba(148, 185, 226, 0.075)"; ctx.lineWidth = 0.8;
      ctx.beginPath(); path(d3.geoGraticule10()); ctx.stroke();

      if (state.globe.land) {
        ctx.fillStyle = "#1D3B61"; ctx.strokeStyle = "rgba(148, 194, 240, 0.28)"; ctx.lineWidth = 0.8;
        ctx.beginPath(); path(state.globe.land); ctx.fill(); ctx.stroke();
      }

      const ist = state.data.turkiyeHubs.istanbul.coords;
      const ank = state.data.turkiyeHubs.ankara.coords;
      const computed = getComputedCountries();
      const centerGeo = [-state.globe.rot[0], -state.globe.rot[1]];
      state.globe.hitNodes = [];

      // Draw elevated 3D parabolic flight arcs
      computed.forEach((item, idx) => {
        const c = item.raw;
        const isSel = c.iso3 === state.selectedIso;
        const interp = d3.geoInterpolate(c.coords, ist);
        const dist = d3.geoDistance(c.coords, ist);
        const peakLift = (isSel ? 0.14 : 0.07) * clip(dist * 1.6, 0.35, 1.3);

        ctx.beginPath();
        let started = false;
        const steps = 32;
        for (let k = 0; k <= steps; k++) {
          const frac = k / steps;
          const pt = interp(frac);
          if (d3.geoDistance(pt, centerGeo) < Math.PI / 2) {
            const lift = 1 + Math.sin(frac * Math.PI) * peakLift;
            const elevated = d3.geoOrthographic().scale(r * lift).translate([cx, cy]).rotate(state.globe.rot)(pt);
            if (elevated) {
              if (!started) { ctx.moveTo(elevated[0], elevated[1]); started = true; }
              else ctx.lineTo(elevated[0], elevated[1]);
            }
          } else { started = false; }
        }
        ctx.strokeStyle = isSel ? "rgba(255, 68, 96, 0.94)" : "rgba(116, 178, 240, 0.24)";
        ctx.lineWidth = isSel ? 2.5 : 1.0;
        ctx.stroke();

        // Moving elevated jet stream dot
        const pFrac = (state.globe.t * (isSel ? 0.54 : 0.28) + idx * 0.13) % 1;
        const pGeo = interp(pFrac);
        if (d3.geoDistance(pGeo, centerGeo) < Math.PI / 2) {
          const lift = 1 + Math.sin(pFrac * Math.PI) * peakLift;
          const pXY = d3.geoOrthographic().scale(r * lift).translate([cx, cy]).rotate(state.globe.rot)(pGeo);
          if (pXY) {
            ctx.fillStyle = isSel ? "#FFFFFF" : "rgba(140, 224, 255, 0.8)";
            ctx.beginPath(); ctx.arc(pXY[0], pXY[1], isSel ? 3.5 : 1.8, 0, Math.PI * 2); ctx.fill();
          }
        }

        // Origin hub dot
        if (d3.geoDistance(c.coords, centerGeo) < Math.PI / 2) {
          const xy = proj(c.coords);
          if (xy) {
            state.globe.hitNodes.push({ iso3: c.iso3, x: xy[0], y: xy[1] });
            const col = tierGlobeColor(item.tier);
            if (isSel) {
              const pr = 9 + Math.sin(state.globe.t * 4) * 3.5;
              ctx.strokeStyle = "rgba(255, 77, 103, 0.7)"; ctx.lineWidth = 1.6;
              ctx.beginPath(); ctx.arc(xy[0], xy[1], pr, 0, Math.PI * 2); ctx.stroke();
            }
            ctx.fillStyle = isSel ? "#FF4D67" : col;
            ctx.beginPath(); ctx.arc(xy[0], xy[1], isSel ? 5.6 : 3.8, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 1.4; ctx.stroke();
            ctx.font = (isSel ? "700 11.5px " : "500 10px ") + "Plus Jakarta Sans, sans-serif";
            ctx.fillStyle = isSel ? "#FFFFFF" : "rgba(220, 236, 252, 0.85)";
            ctx.fillText(c.mapHub, xy[0] + 8, xy[1] + 3);
          }
        }
      });

      // Pulsing Türkiye destination beacons
      [ist, ank].forEach((pt, i) => {
        if (d3.geoDistance(pt, centerGeo) < Math.PI / 2) {
          const xy = proj(pt);
          if (xy) {
            const pRad = 8 + ((state.globe.t * 14 + i * 5) % 14);
            ctx.strokeStyle = `rgba(255, 59, 87, ${(1 - (pRad - 8) / 14) * 0.75})`; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.arc(xy[0], xy[1], pRad, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = "#FF3B57";
            ctx.beginPath(); ctx.arc(xy[0], xy[1], i === 0 ? 5.6 : 4.2, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 1.8; ctx.stroke();
          }
        }
      });

      ctx.strokeStyle = "rgba(155, 200, 245, 0.30)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      requestAnimationFrame(renderLoop);
    }
    requestAnimationFrame(renderLoop);
  }

  function rotateGlobeTo(iso3) {
    const c = state.data.countries.find(x => x.iso3 === iso3);
    if (!c) return;
    state.globe.autoSpin = false;
    const ist = state.data.turkiyeHubs.istanbul.coords;
    state.globe.targetRot = [-(c.coords[0] + ist[0]) / 2, -clip((c.coords[1] + ist[1]) / 2, -45, 52), 0];
  }

  function selectCountry(iso3) {
    state.selectedIso = iso3;
    rotateGlobeTo(iso3);
    renderMapCountryBar();
    renderBoardingCard();
    if ($("calcCountrySelect")) $("calcCountrySelect").value = iso3;
    renderCostEstimator();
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

  function renderBoardingCard() {
    const loc = L().map;
    const item = getComputedCountries().find(x => x.iso3 === state.selectedIso) || getComputedCountries()[0];
    const c = item.raw;
    const hubCode = (c.aviation.primaryHubs && c.aviation.primaryHubs[0]) || c.iso3;
    $("mapFloatingCard").innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
        <span class="badge b-t${item.tier} num">${esc(loc.scoreBadge)}: ${item.total.toFixed(1)} / 100</span>
        ${c.ek53 ? `<span class="badge b-t1">EK-53 · 70%</span>` : `<span class="badge b-t4">Base · 50%</span>`}
      </div>
      <div class="bp-route-header">
        <div>
          <div class="bp-iata">${esc(hubCode)}</div>
          <div style="font-size:12px; color:rgba(255,255,255,0.68); margin-top:3px;">${esc(c.mapHub)}, ${esc(c.name)}</div>
        </div>
        <div class="bp-plane-line"><span class="bp-plane-dot"></span></div>
        <div style="text-align:end;">
          <div class="bp-iata" style="color:#FF5B73;">IST</div>
          <div style="font-size:12px; color:rgba(255,255,255,0.68); margin-top:3px;">Istanbul / Ankara</div>
        </div>
      </div>
      <div class="bp-stat-grid">
        <div class="bp-stat">
          <div style="font-size:10.5px; text-transform:uppercase; color:rgba(255,255,255,0.58);">${esc(loc.flightTime)}</div>
          <div style="font-size:15px; font-weight:700; margin-top:3px;" class="num">${esc(c.aviation.flightTimeToIstSaw)}</div>
        </div>
        <div class="bp-stat">
          <div style="font-size:10.5px; text-transform:uppercase; color:rgba(255,255,255,0.58);">${esc(loc.ankaraDirect)}</div>
          <div style="font-size:15px; font-weight:700; margin-top:3px;">${esc(c.aviation.directAnkaraEsb)}</div>
        </div>
      </div>
      <div style="font-size:13px; color:rgba(255,255,255,0.82); margin-bottom:18px; line-height:1.55;">
        <strong style="color:#FFFFFF;">${esc(loc.visaRule)}:</strong> ${esc(c.scores.subPillars.b3Rule)}
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <a class="btn-pill btn-ruby" href="#cost-estimator" style="padding:9px 16px; font-size:12.5px;">${esc(loc.btnCalc)}</a>
        <button type="button" class="btn-pill btn-glass" id="mapCardDossierBtn" style="padding:9px 16px; font-size:12.5px;">${esc(loc.btnDossier)}</button>
      </div>
    `;
    $("mapCardDossierBtn").addEventListener("click", () => openDossier(c.iso3, "audit"));
  }

  /* ---------------- REAL-PHOTO CARE ECOSYSTEM STAGE ---------------- */
  function renderCareEcosystem() {
    const pack = ECO_PILLARS[state.lang] || ECO_PILLARS.en;
    $("tEcoEyebrow").textContent = pack.eyebrow;
    $("tEcoTitle").textContent = pack.title;
    $("tEcoSub").textContent = pack.sub;

    const rail = $("ecoTabRail");
    rail.innerHTML = pack.items.map((it, idx) => `
      <button type="button" class="eco-tab-btn ${it.id === state.activeEcoId ? "active" : ""}" data-eco="${it.id}">
        <div class="eco-tab-num">0${idx + 1} · ${esc(it.badge)}</div>
        <div class="eco-tab-title">${esc(it.title)}</div>
        <div class="eco-tab-sub">${esc(it.sub)}</div>
      </button>
    `).join("");

    rail.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      state.activeEcoId = b.dataset.eco;
      renderCareEcosystem();
    }));

    const active = pack.items.find(x => x.id === state.activeEcoId) || pack.items[0];
    $("ecoVisualFrame").innerHTML = `
      <img class="eco-visual-img" src="${esc(active.img)}" alt="${esc(active.title)}" onerror="this.style.display='none'" />
      <div class="eco-visual-scrim"></div>
      <span class="eco-filename-hint mono">assets/images/${esc(active.file)}</span>
      <div class="eco-visual-caption">
        <span class="badge b-t1" style="margin-bottom:10px;">${esc(active.badge)}</span>
        <h3 class="serif" style="margin:0 0 8px; font-size:34px; font-weight:400; line-height:1.1; color:#FFFFFF;">${esc(active.title)}</h3>
        <p style="margin:0; font-size:14.5px; color:rgba(255,255,255,0.86); max-width:640px;">${esc(active.body)}</p>
      </div>
    `;
  }

  /* ---------------- LIVE MARQUEE ---------------- */
  function renderMarquee() {
    const items = (state.newsData && state.newsData.items) || [];
    if (!items.length) return;
    const html = items.map(it => `
      <a class="marquee-item" href="${safeUrl(it.url)}" target="_blank" rel="noopener noreferrer">
        <span class="marquee-src">${esc(it.lane === "turkiye" ? "TR" : it.lang)}</span>
        <span>${esc(it.title)}</span>
      </a>
    `).join("");
    $("liveMarqueeTrack").innerHTML = html + html;
  }

  /* ---------------- COST ESTIMATOR + SVG GAUGE ---------------- */
  function renderCostControls() {
    const sel = $("calcCountrySelect");
    const bench = state.data.countries.filter(c => c.costBenchmarks.status === "benchmarked");
    const gaps = state.data.countries.filter(c => c.costBenchmarks.status !== "benchmarked");
    sel.innerHTML = `
      <optgroup label="Benchmarked Pricing (7 Markets)">
        ${bench.map(c => `<option value="${c.iso3}">${esc(c.name)}${c.costBenchmarks.isCompetitor ? " (Competitor)" : ""}</option>`).join("")}
      </optgroup>
      <optgroup label="WHO Parity Only — Data Gap (8 Markets)">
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
          <div class="note-box warning" style="margin-bottom:20px;"><strong>Data-Gap Notice (${esc(c.name)}):</strong> ${esc(cb.notice)}</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
            <div style="background:var(--porcelain); padding:20px; border-radius:var(--r-md);">
              <div class="field-lbl">WHO Health Spend Parity</div>
              <div style="font-size:26px; font-weight:700;" class="num">$${c.indicators.chePerCapita2023.toLocaleString()} vs. $${trRef.chePerCapitaUsd2023} TR</div>
              <div style="font-size:12.5px; color:var(--ink-500); margin-top:4px;">${ratio}× Türkiye · Home OOP: ${c.indicators.oopPct}%</div>
            </div>
            <div style="background:#F2F6FB; padding:20px; border-radius:var(--r-md);">
              <div class="field-lbl">Türkiye Package (${esc(p.shortName)})</div>
              <div style="font-size:26px; font-weight:700;" class="num">${fmtMoney(p.trMinUsd)} – ${fmtMoney(p.trMaxUsd)}</div>
              <div style="font-size:12.5px; color:var(--ink-500); margin-top:4px;">+${p.ticketsCount}× RT flight ($${c.aviation.fareBandUsdMin}–$${c.aviation.fareBandUsdMax}) + ${fmtMoney(p.lodgingBufferUsd)} stay</div>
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
    const gaugeColor = net > 150 ? "#147056" : (net < -100 ? "#A32030" : "#A36019");
    const headline = net > 150 ? loc.savingsPos : (net < -100 ? loc.savingsNeg : loc.savingsEven);
    const maxV = Math.max(homeMid, trMid, 1);
    const arcFill = clip(Math.abs(pct) / 100, 0.05, 1) * 220;

    $("calcStage").innerHTML = `
      <div>
        <div class="gauge-header-split">
          <div>
            <div class="field-lbl" style="margin-bottom:4px;">${esc(headline)} · ${esc(c.name)} → Türkiye</div>
            <div class="savings-num ${cls} num">${fmtMoney(net, true)}</div>
            <div style="font-size:13.5px; color:var(--ink-500); margin-top:6px;">
              Midpoint savings band after <strong class="num">${p.ticketsCount}× RT flights</strong> &amp; <strong class="num">${fmtMoney(p.lodgingBufferUsd)}</strong> lodging buffer
            </div>
          </div>
          <div style="text-align:center;">
            <svg width="176" height="106" viewBox="0 0 176 106">
              <path d="M 18 92 A 70 70 0 0 1 158 92" fill="none" stroke="#E4EAF2" stroke-width="13" stroke-linecap="round" />
              <path id="savingsGaugeArc" d="M 18 92 A 70 70 0 0 1 158 92" fill="none" stroke="${gaugeColor}" stroke-width="13" stroke-linecap="round" stroke-dasharray="220" stroke-dashoffset="220" />
              <text x="88" y="80" text-anchor="middle" font-size="24" font-weight="800" fill="${gaugeColor}" font-family="Plus Jakarta Sans, sans-serif">${pct > 0 ? "+" : ""}${pct}%</text>
              <text x="88" y="98" text-anchor="middle" font-size="10.5" font-weight="600" fill="#607287">${net >= 0 ? "NET ADVANTAGE" : "PRICE GAP"}</text>
            </svg>
          </div>
        </div>
        ${cb.negativeArbitrageWarning ? `<div class="note-box danger" style="margin:16px 0;">${esc(cb.negativeArbitrageWarning)}</div>` : ""}
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin:20px 0;">
          <div style="background:var(--porcelain); padding:18px 20px; border-radius:var(--r-md);">
            <div class="field-lbl">${esc(loc.homeLabel)} (${esc(c.name)})</div>
            <div style="font-size:22px; font-weight:700;" class="num">${fmtMoney(pd.homeMinUsd)} – ${fmtMoney(pd.homeMaxUsd)}</div>
            <div style="font-size:12px; color:var(--ink-500); margin-top:4px;">${esc(pd.homeNote)}</div>
          </div>
          <div style="background:#F2F6FB; padding:18px 20px; border-radius:var(--r-md); border:1px solid #C9D9E8;">
            <div class="field-lbl">${esc(loc.trLabel)}</div>
            <div style="font-size:22px; font-weight:700;" class="num">${fmtMoney(trMin)} – ${fmtMoney(trMax)}</div>
            <div style="font-size:12px; color:var(--ink-500); margin-top:4px;">Pkg ${fmtMoney(p.trMidUsd)} + Flight ${fmtMoney(flt)} + Stay ${fmtMoney(p.lodgingBufferUsd)}</div>
          </div>
        </div>
        <div style="display:grid; gap:12px; font-size:13px;">
          <div style="display:grid; grid-template-columns:125px 1fr 90px; gap:12px; align-items:center;">
            <strong>${esc(c.name)}</strong>
            <div style="height:14px; background:var(--porcelain); border-radius:99px; overflow:hidden;"><div style="height:100%; width:${(homeMid/maxV*100).toFixed(1)}%; background:#788EA6; transition:width 0.55s var(--ease-expo);"></div></div>
            <strong class="num" style="text-align:end;">${fmtMoney(homeMid)}</strong>
          </div>
          <div style="display:grid; grid-template-columns:125px 1fr 90px; gap:12px; align-items:center;">
            <strong>Türkiye All-In</strong>
            <div style="height:14px; background:var(--porcelain); border-radius:99px; overflow:hidden; display:flex;">
              <div style="height:100%; width:${(p.trMidUsd/maxV*100).toFixed(1)}%; background:#133154; transition:width 0.55s var(--ease-expo);"></div>
              <div style="height:100%; width:${(flt/maxV*100).toFixed(1)}%; background:#147056; transition:width 0.55s var(--ease-expo);"></div>
              <div style="height:100%; width:${(p.lodgingBufferUsd/maxV*100).toFixed(1)}%; background:#C48C34; transition:width 0.55s var(--ease-expo);"></div>
            </div>
            <strong class="num" style="text-align:end;">${fmtMoney(trMid)}</strong>
          </div>
        </div>
      </div>
      ${renderDisclaimerAccordion(loc.disclaimerBtn, p.trNote)}
    `;
    requestAnimationFrame(() => {
      const arc = $("savingsGaugeArc");
      if (arc) {
        arc.style.transition = "stroke-dashoffset 0.75s cubic-bezier(0.16, 1, 0.3, 1)";
        arc.style.strokeDashoffset = String(220 - arcFill);
      }
    });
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

  /* ---------------- SPOT-THE-SCAM PHONE GAME ---------------- */
  function renderScamGame() {
    const g = L().game;
    const foundCount = [...state.gameFound].filter(id => g.lines.find(l => l.id === id && l.isScam)).length;
    $("gameProgressBadge").textContent = `${foundCount}/3`;
    const arc = $("gameRingArc");
    if (arc) {
      arc.style.strokeDashoffset = String(106.8 * (1 - foundCount / 3));
      arc.style.stroke = foundCount === 3 ? "#36D199" : "#FF4D67";
    }
    const wrap = $("gameLinesContainer");
    wrap.innerHTML = g.lines.map(line => {
      const clicked = state.gameFound.has(line.id);
      const cls = clicked ? (line.isScam ? "found-scam" : "found-safe") : "";
      return `
        <button type="button" class="chat-bubble ${cls}" data-lid="${line.id}">
          ${esc(line.text)}
          ${clicked ? `<div style="margin-top:8px; padding-top:7px; border-top:1px solid rgba(255,255,255,0.14); font-size:12px; font-weight:600; color:${line.isScam ? "#FF92A1" : "#7EEBC2"};">${esc(line.explain)}</div>` : ""}
        </button>
      `;
    }).join("");
    wrap.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { state.gameFound.add(b.dataset.lid); renderScamGame(); }));

    $("gameFeedbackBox").innerHTML = foundCount === 3
      ? `<div style="margin-top:12px; padding:14px 16px; border-radius:12px; background:rgba(20,112,86,0.28); border:1px solid #36D199; color:#FFFFFF; font-size:13px;">
           <strong>✓ Verified Shield Unlocked!</strong> ${esc(g.complete)}
           <div style="margin-top:10px;"><button type="button" class="btn-pill btn-ruby" id="gameOpenVerifyBtn" style="padding:7px 14px; font-size:12px;">Open Official Verification Registries ↗</button></div>
         </div>`
      : "";
    if ($("gameOpenVerifyBtn")) $("gameOpenVerifyBtn").addEventListener("click", openVerifyModal);
  }

  /* ---------------- TRUTH, SAFETY & 3D FLIP DECK ---------------- */
  function renderSafetyCenter() {
    const loc = L().safety;
    const alerts = (state.alertsData && state.alertsData.activeAlerts) || [];
    $("activeAlertsGrid").innerHTML = alerts.map(a => {
      const title = (a.title && (a.title[state.lang] || a.title.en)) || "";
      const summary = (a.summary && (a.summary[state.lang] || a.summary.en)) || "";
      return `
        <article class="alert-card spotlight-card ${a.category === "Cat B" ? "cat-b" : ""}">
          <div>
            <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
              <span class="badge ${a.category === "Cat B" ? "b-warn" : "b-danger"}">${esc(a.status)}</span>
              <span class="mono" style="font-size:11px; color:var(--ink-500);">${esc(a.languages.join(" · "))}</span>
            </div>
            <h3 style="margin:0 0 8px; font-size:16.5px; line-height:1.35; color:var(--ink-900);">${esc(title)}</h3>
            <p style="margin:0; font-size:13.5px; color:var(--ink-700);">${esc(summary)}</p>
          </div>
          <div><a class="ext-pill" href="${safeUrl(a.verifyUrl)}" target="_blank" rel="noopener noreferrer">${esc(a.verifyLabel)} ↗</a></div>
        </article>
      `;
    }).join("");

    const myths = state.data.reputationRadar.factBankAnchors;
    const grid = $("mythCardsGrid");
    grid.innerHTML = myths.map(m => {
      const flipped = state.flippedMyths.has(m.id);
      return `
        <div class="flip-scene">
          <div class="flip-card ${flipped ? "flipped" : ""}" data-mid="${m.id}">
            <div class="flip-face flip-front">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <span class="badge" style="background:rgba(200,30,55,0.28); color:#FF8A9B;">${esc(loc.mythLabel)}</span>
                  <span style="font-size:11.5px; color:rgba(255,255,255,0.65);">Tap to Flip ↻</span>
                </div>
                <div class="serif" style="font-size:28px; line-height:1.22; color:#FFFFFF; margin-top:20px;">${esc(m.triggerClaim)}</div>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; padding-top:14px; border-top:1px solid rgba(255,255,255,0.12); font-size:12px; color:rgba(255,255,255,0.72);">
                <span>${esc(m.applicableCategories.join(" · "))}</span>
                <span style="color:#FF7B8E; font-weight:700;">See Verified Turkish Law →</span>
              </div>
            </div>
            <div class="flip-face flip-back">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
                  <span class="badge b-t1">${esc(loc.lawLabel)}</span>
                  <span style="font-size:11.5px; color:var(--ink-500);">Flip Back ↺</span>
                </div>
                <p style="margin:0 0 10px; font-size:13px; color:var(--ink-900); line-height:1.55;">${esc(m.verifiedFact)}</p>
                <div style="font-size:11.5px; color:var(--ink-500); background:var(--porcelain); padding:8px 10px; border-radius:8px; margin-bottom:10px;">
                  <strong>Note:</strong> ${esc(m.disclaimer)}
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                ${m.verificationLinks.map(l => `<a class="ext-pill" href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join("")}
                <button type="button" class="ext-pill copy-myth-btn" data-copy-id="${m.id}">${esc(loc.copyBtn)}</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
    grid.querySelectorAll(".flip-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest("button")) return;
        const id = card.dataset.mid;
        if (state.flippedMyths.has(id)) state.flippedMyths.delete(id); else state.flippedMyths.add(id);
        card.classList.toggle("flipped");
      });
    });
    grid.querySelectorAll(".copy-myth-btn").forEach(btn => btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const m = myths.find(x => x.id === btn.dataset.copyId);
      if (m) copyStr(`${m.triggerClaim}\n\nVERIFIED FACT: ${m.verifiedFact}\n\nLINKS: ${m.verificationLinks.map(l => l.url).join(" | ")}`);
    }));
  }

  /* ---------------- NEWSROOM ---------------- */
  function renderNewsroom() {
    const loc = L().news;
    const nd = state.newsData || { items: [], note: "" };
    $("newsMetaBanner").innerHTML = `
      <div class="note-box info" style="font-size:12.5px;">
        <strong>Feed Status:</strong> ${esc(nd.note || "Verified feed active.")}
        ${nd.generatedAt ? ` · Updated: <span class="num">${esc(nd.generatedAt.slice(0, 16).replace("T", " "))} UTC</span>` : ""}
      </div>
    `;
    const filtered = (nd.items || []).filter(item => {
      if (state.newsLane !== "all" && item.lane !== state.newsLane) return false;
      if (state.newsLang !== "all" && item.lang !== state.newsLang) return false;
      return true;
    });
    $("newsFeedGrid").innerHTML = filtered.length ? filtered.map((item, idx) => `
      <article class="news-card spotlight-card ${idx === 0 ? "featured" : ""}">
        <div>
          <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
            <span class="badge ${item.lane === "turkiye" ? "b-t1" : "b-info"}">${item.lane === "turkiye" ? "Türkiye" : "International"} · ${esc(item.lang)}</span>
            <span class="mono" style="font-size:11px; opacity:0.72;">${esc(item.published || "")}</span>
          </div>
          <h3 style="margin:0 0 8px; font-size:17px; line-height:1.35; color:var(--ink-900);">${esc(item.title)}</h3>
          ${item.summary ? `<p style="margin:0; font-size:13.5px; color:var(--ink-500);">${esc(item.summary)}</p>` : ""}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; padding-top:12px; border-top:1px solid ${idx === 0 ? "rgba(255,255,255,0.14)" : "var(--hairline)"};">
          <span style="font-size:12px; font-weight:600; opacity:0.85;">${esc(item.source)}</span>
          <a class="ext-pill" href="${safeUrl(item.url)}" target="_blank" rel="noopener noreferrer">${esc(loc.readMore)}</a>
        </div>
      </article>
    `).join("") : `<div style="padding:40px; text-align:center; color:var(--ink-500);">No news items match the selected filter.</div>`;
  }

  /* ---------------- ANALYST STRATEGY DESK ---------------- */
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
            <div class="serif num" style="font-size:30px; line-height:1; color:var(--navy-900);">${item.total.toFixed(1)}</div>
            <span class="badge b-t${item.tier}" style="margin-top:4px;">Tier ${item.tier}</span>
          </td>
          <td>
            <div style="display:flex; width:160px; height:8px; border-radius:4px; overflow:hidden; background:#E5EBF2; gap:2px; margin-bottom:6px;">
              <div class="pbar-seg-A" style="width:${wA}%; background:#133154; transition:opacity 0.2s;"></div>
              <div class="pbar-seg-B" style="width:${wB}%; background:#266C8E; transition:opacity 0.2s;"></div>
              <div class="pbar-seg-C" style="width:${wC}%; background:#147056; transition:opacity 0.2s;"></div>
            </div>
            <div class="num" style="font-size:11.5px; color:var(--ink-500);">A <strong>${item.pillarA}</strong> · B <strong>${item.pillarB}</strong> · C <strong>${item.pillarC}</strong></div>
          </td>
          <td style="font-size:13px; color:var(--ink-700); max-width:390px;"><strong>${esc(c.indicators.dominantPush)}:</strong> ${esc(c.rationale)}</td>
          <td><span style="font-weight:700; color:var(--ruby); font-size:12.5px;">Open →</span></td>
        </tr>
      `;
    }).join("");
    $("analystIndexTbody").querySelectorAll("tr").forEach(tr => tr.addEventListener("click", () => openDossier(tr.dataset.iso, "audit")));

    document.querySelectorAll("#pillarExplainerCards [data-hl]").forEach(box => {
      box.onmouseenter = () => {
        const k = box.dataset.hl;
        ["A", "B", "C"].forEach(x => document.querySelectorAll(`.pbar-seg-${x}`).forEach(el => { el.style.opacity = x === k ? "1" : "0.2"; }));
      };
      box.onmouseleave = () => ["A", "B", "C"].forEach(x => document.querySelectorAll(`.pbar-seg-${x}`).forEach(el => { el.style.opacity = "1"; }));
    });

    const isIn = state.oppPerspective === "inbound";
    $("analystOppGrid").innerHTML = list.map(item => {
      const c = item.raw, opp = c.opportunities;
      return `
        <div class="spotlight-card" style="background:var(--white); border:1px solid var(--hairline); border-top:3.5px solid ${isIn ? "var(--inbound)" : "var(--outbound)"}; border-radius:var(--r-md); padding:20px 22px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <strong style="font-size:15.5px;">${esc(c.name)}</strong>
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

    const dWrap = $("decreeChipsWrap");
    dWrap.innerHTML = state.data.countries.map(c => {
      const sel = state.decreeIsos.includes(c.iso3);
      return `<button type="button" class="ext-pill" style="${sel ? (c.ek53 ? "background:var(--t1); border-color:var(--t1); color:#FFF;" : "background:var(--t3); border-color:var(--t3); color:#FFF;") : ""}" data-iso="${c.iso3}">${esc(c.name)} (${c.ek53 ? "70%" : "50%"})</button>`;
    }).join("");
    dWrap.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      const iso = b.dataset.iso;
      state.decreeIsos = state.decreeIsos.includes(iso) ? state.decreeIsos.filter(x => x !== iso) : [...state.decreeIsos, iso];
      renderAnalystDesk();
    }));

    const selC = state.data.countries.filter(c => state.decreeIsos.includes(c.iso3));
    const hasEk = selC.some(c => c.ek53), hasBase = selC.some(c => !c.ek53);
    const rb = $("decreeRateBadge");
    if (hasEk && hasBase) {
      rb.textContent = "50% PENALTY"; rb.className = "rate-badge-live penalty";
      $("decreeVerdictBox").innerHTML = `<div class="note-box danger"><strong>Circular Art. 102/2 Penalty Triggered:</strong> Mixing EK-53 and non-EK-53 countries in one Meta/Google ad campaign lowers the entire expenditure's reimbursement from 70% to 50%.</div>`;
    } else if (hasEk) {
      rb.textContent = "70% EK-53"; rb.className = "rate-badge-live";
      $("decreeVerdictBox").innerHTML = `<div class="note-box success"><strong>70% Annex EK-53 Tier Preserved:</strong> All selected markets sit cleanly inside Annex EK-53.</div>`;
    } else {
      rb.textContent = "50% BASE"; rb.className = "rate-badge-live";
      $("decreeVerdictBox").innerHTML = `<div class="note-box warning"><strong>50% Base Tier:</strong> Selected markets sit outside Annex EK-53.</div>`;
    }

    const surges = (state.alertsData && state.alertsData.surgeMetricsByLang) || {};
    $("analystSurgeRow").innerHTML = state.data.reputationRadar.languages.map(lang => {
      const s = surges[lang.code] || { articleCount: 0, status: "baseline" };
      return `
        <div class="spotlight-card" style="background:var(--porcelain); border:1px solid var(--hairline); border-radius:var(--r-md); padding:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong>${esc(lang.code)} · ${esc(lang.name)}</strong>
            <span class="badge ${s.status === "elevated" ? "b-danger" : "b-info"}">${esc(s.status)}</span>
          </div>
          <div class="serif num" style="font-size:32px; line-height:1.1; color:var(--navy-900);">${s.articleCount} <span style="font-family:var(--font-sans); font-size:12px; color:var(--ink-500);">matches</span></div>
          <button type="button" class="ext-pill gdelt-scan-btn" data-lang="${lang.code}" style="margin-top:10px;">Live Scan (${esc(lang.code)})</button>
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
    out.innerHTML = `<div class="note-box info">Scanning GDELT DOC 2.0 for ${esc(lang.name)}…</div>`;
    const p = new URLSearchParams({ query: lang.gdeltQuery, mode: "ArtList", maxrecords: "12", format: "json", sort: "DateDesc" });
    try {
      const r = await fetch(state.data.apiConfig.gdeltDoc2.endpoint + "?" + p.toString());
      if (r.status === 429) throw new Error("HTTP 429 rate limit — wait 10s and retry.");
      const j = await r.json();
      const arts = j.articles || [];
      out.innerHTML = arts.length ? `<div class="news-mag-grid">${arts.slice(0, 6).map(a => `
        <div class="news-card">
          <a href="${safeUrl(a.url)}" target="_blank" rel="noopener noreferrer" style="font-weight:700;">${esc(a.title)} ↗</a>
          <div style="font-size:12px; color:var(--ink-500);">${esc(a.domain || "")} · ${esc((a.seendate || "").slice(0,8))}</div>
        </div>`).join("")}</div>`
        : `<div class="note-box warning">0 live GDELT articles returned for ${esc(lang.name)}.</div>`;
    } catch (e) {
      out.innerHTML = `<div class="note-box danger">Live scan error: ${esc(e.message)}</div>`;
    }
  }

  /* ---------------- SPOTLIGHT COMMAND PALETTE (⌘K / Ctrl+K) ---------------- */
  function openCmd() {
    $("cmdBackdrop").classList.add("open");
    document.body.style.overflow = "hidden";
    if (state.lenis) state.lenis.stop();
    $("cmdInput").value = "";
    renderCmdResults("");
    setTimeout(() => $("cmdInput").focus(), 40);
  }
  function closeCmd() {
    $("cmdBackdrop").classList.remove("open");
    document.body.style.overflow = "";
    if (state.lenis) state.lenis.start();
  }
  function renderCmdResults(q) {
    const term = q.trim().toLowerCase();
    const entries = [
      ...state.data.countries.map(c => ({
        title: `${c.name} (${c.mapHub} → Istanbul)`,
        tag: `Corridor · ${c.scores.total}/100`,
        action: () => { closeCmd(); switchView("explore"); selectCountry(c.iso3); $("journey-map").scrollIntoView({ behavior: "smooth" }); }
      })),
      ...state.data.procedures.catalog.map(p => ({
        title: `${p.name} — Cost Estimator`,
        tag: `Procedure · $${p.trMinUsd.toLocaleString()}–$${p.trMaxUsd.toLocaleString()}`,
        action: () => { closeCmd(); switchView("explore"); state.calcProcedure = p.id; renderCostControls(); renderCostEstimator(); $("cost-estimator").scrollIntoView({ behavior: "smooth" }); }
      })),
      { title: "Verify Clinic / SHGM Yetki Belgesi / TÜSKA / JCI", tag: "Official Registries", action: () => { closeCmd(); openVerifyModal(); } },
      { title: "Active Disinformation & Scam Alerts + 3D Law Flip Cards", tag: "Truth & Safety", action: () => { closeCmd(); switchView("safety"); } },
      { title: "Live Turkish & International Newsroom", tag: "Newsroom", action: () => { closeCmd(); switchView("news"); } },
      { title: "Presidential Decree No. 10962 EK-53 (70% vs 50%) Simulator", tag: "Strategy Desk", action: () => { closeCmd(); switchView("analyst"); } }
    ];
    const matches = entries.filter(e => !term || (e.title + " " + e.tag).toLowerCase().includes(term)).slice(0, 10);
    const wrap = $("cmdResults");
    wrap.innerHTML = matches.length ? matches.map((m, idx) => `
      <button type="button" class="cmd-item" data-cidx="${idx}">
        <strong style="font-size:13.5px; color:var(--ink-900);">${esc(m.title)}</strong>
        <span class="badge b-t4">${esc(m.tag)}</span>
      </button>
    `).join("") : `<div style="padding:20px; text-align:center; color:var(--ink-500); font-size:13px;">No matches found.</div>`;
    wrap.querySelectorAll("button").forEach(b => b.addEventListener("click", () => matches[Number(b.dataset.cidx)].action()));
  }

  /* ---------------- DOSSIER DRAWER & VERIFY MODAL ---------------- */
  function openDossier(iso3, tab) {
    state.dossierIso = iso3; state.dossierTab = tab || "audit";
    $("dossierBackdrop").classList.add("open"); document.body.style.overflow = "hidden";
    if (state.lenis) state.lenis.stop();
    renderDossier();
  }
  function closeDossier() {
    $("dossierBackdrop").classList.remove("open"); document.body.style.overflow = "";
    if (state.lenis) state.lenis.start();
  }
  function svgScoreRing(val, label, color) {
    const dash = 176, off = dash * (1 - clip(val, 0, 100) / 100);
    return `
      <div style="background:#FFF; padding:18px 14px; border-radius:var(--r-md); border:1px solid var(--hairline); text-align:center;">
        <svg width="74" height="74" viewBox="0 0 74 74" style="display:block; margin:0 auto 8px;">
          <circle cx="37" cy="37" r="28" fill="none" stroke="#E5EBF2" stroke-width="6" />
          <circle cx="37" cy="37" r="28" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${dash}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 37 37)" />
          <text x="37" y="42" text-anchor="middle" font-size="16" font-weight="800" fill="#0C1829">${val.toFixed(1)}</text>
        </svg>
        <div style="font-size:11.5px; font-weight:700; color:var(--ink-500);">${esc(label)}</div>
      </div>`;
  }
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
        <div class="note-box info" style="margin-bottom:18px;"><strong>Driver:</strong> ${esc(c.rationale)}</div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-bottom:18px;">
          ${svgScoreRing(item.pillarA, "Why Patients Travel (40%)", "#133154")}
          ${svgScoreRing(item.pillarB, "Savings & Access (35%)", "#266C8E")}
          ${svgScoreRing(item.pillarC, "Readiness (25%)", "#147056")}
        </div>
        <div style="background:#FFF; padding:20px; border-radius:var(--r-md); border:1px solid var(--hairline);">
          <div class="field-lbl">Empirical Highlights</div>
          <ul style="margin:0; padding-inline-start:18px; font-size:13.5px;">${c.indicators.empiricalHighlights.map(h => `<li style="margin-bottom:6px;">${esc(h)}</li>`).join("")}</ul>
        </div>`;
    } else if (state.dossierTab === "costs") {
      body.innerHTML = `
        <div style="background:#FFF; padding:20px; border-radius:var(--r-md); border:1px solid var(--hairline); margin-bottom:14px;">
          <div class="field-lbl">Aviation (${esc(c.aviation.primaryHubs.join(", "))})</div>
          <p style="margin:0 0 6px; font-size:13.5px;"><strong>Istanbul Nonstop:</strong> ${esc(c.aviation.flightTimeToIstSaw)} · ${esc(c.aviation.directIstanbulSummary)}</p>
          <p style="margin:0; font-size:13.5px;"><strong>Ankara (ESB):</strong> ${esc(c.aviation.directAnkaraEsb)} — ${esc(c.aviation.directAnkaraDetails)}</p>
        </div>
        <div style="background:#FFF; padding:20px; border-radius:var(--r-md); border:1px solid var(--hairline);">
          <div class="field-lbl">Pricing Status</div>
          ${c.costBenchmarks.status === "benchmarked"
            ? `<p style="font-size:13.5px;">Full 6-procedure benchmarks active in the Cost Estimator. Model airfare: $${c.aviation.modelTicketUsd} RT.</p>`
            : `<div class="note-box warning">${esc(c.costBenchmarks.notice)}</div>`}
        </div>`;
    } else if (state.dossierTab === "channels") {
      const ch = c.officialChannels;
      const sec = (t, arr) => `<div style="background:#FFF; padding:18px; border-radius:var(--r-md); border:1px solid var(--hairline); margin-bottom:14px;"><div class="field-lbl">${esc(t)}</div>${arr.map(l => `<div style="display:flex; justify-content:space-between; gap:10px; padding:9px 0; border-bottom:1px solid var(--hairline); align-items:center;"><span style="font-size:13px; font-weight:600;">${esc(l.label)}</span><a class="ext-pill" href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">Open ↗</a></div>`).join("")}</div>`;
      body.innerHTML = sec("Ministry of Health / Regulator", ch.ministryOfHealth) + sec("Cross-Border / Referral Portal", ch.crossBorderAndReferral) + sec("Bilateral Diplomatic & Trade", ch.bilateralTradeAndDiplomatic);
    } else {
      const opp = c.opportunities;
      body.innerHTML = `
        <div style="background:#FFF; padding:20px; border-radius:var(--r-md); border-inline-start:4px solid var(--inbound); margin-bottom:14px;">
          <div class="field-lbl" style="color:var(--inbound);">Inbound Verticals</div>
          <ol style="margin:0 0 10px; padding-inline-start:18px; font-size:13.5px;">${opp.inboundVerticals.map(v => `<li>${esc(v)}</li>`).join("")}</ol>
          <div style="font-size:12.5px; color:var(--ink-700);"><strong>Visa:</strong> ${esc(opp.inboundFrictions.visa)}<br/><strong>Payer:</strong> ${esc(opp.inboundFrictions.insuranceOrPayer)}</div>
        </div>
        <div style="background:#FFF; padding:20px; border-radius:var(--r-md); border-inline-start:4px solid var(--outbound);">
          <div class="field-lbl" style="color:var(--outbound);">Outbound Expansion</div>
          <ul style="margin:0 0 10px; padding-inline-start:18px; font-size:13.5px;">${opp.outboundOpportunities.map(o => `<li>${esc(o)}</li>`).join("")}</ul>
          <div class="note-box warning"><strong>Barriers:</strong> ${esc(opp.outboundBarriers)}</div>
        </div>`;
    }
  }

  function openVerifyModal() {
    $("verifyBackdrop").classList.add("open"); document.body.style.overflow = "hidden";
    if (state.lenis) state.lenis.stop();
    const chs = state.data.turkiyeReference.centralVerificationChannels;
    $("verifyModalBody").innerHTML = `
      <div class="note-box info" style="margin-bottom:16px;">
        <strong>24/7 Official Support (6 Languages):</strong> <strong class="num">+90 850 288 38 38</strong> · support.ht@saglik.gov.tr · SABİM ALO 184
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px,1fr)); gap:14px;">
        ${chs.map(ch => `
          <div style="background:#FFF; padding:18px; border-radius:var(--r-md); border:1px solid var(--hairline);">
            <div class="field-lbl" style="color:var(--navy-800);">${esc(ch.function)}</div>
            <div style="font-weight:700; font-size:13.5px; margin-bottom:6px;">${esc(ch.authority)}</div>
            <p style="font-size:12px; color:var(--ink-500); margin:0 0 10px;">${esc(ch.operationalUse)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">
              ${ch.links.map(l => `<a class="ext-pill" href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join("")}
            </div>
          </div>`).join("")}
      </div>`;
  }
  function closeVerifyModal() {
    $("verifyBackdrop").classList.remove("open"); document.body.style.overflow = "";
    if (state.lenis) state.lenis.start();
  }

  /* ---------------- VIEW TRANSITIONS API + GSAP SWITCHING ---------------- */
  function switchView(v) {
    const doSwitch = () => {
      state.activeView = v;
      document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === v));
      document.querySelectorAll(".view-pane").forEach(p => {
        const isTarget = p.id === "pane-" + v;
        p.classList.toggle("active", isTarget);
        if (isTarget && typeof gsap !== "undefined" && !document.startViewTransition) {
          gsap.fromTo(p, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.42, ease: "power3.out", clearProps: "transform" });
        }
      });
      updateMorphPill();
      if (state.lenis) state.lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    };
    if (document.startViewTransition) document.startViewTransition(doSwitch);
    else doSwitch();
  }

  function applyLocale(langCode, autoSwitchCountry) {
    if (!state.locales[langCode]) return;
    state.lang = langCode;
    const loc = L();
    document.documentElement.lang = langCode;
    document.documentElement.dir = loc.dir || "ltr";
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === langCode));
    if (autoSwitchCountry && loc.defaultCountry) state.selectedIso = loc.defaultCountry;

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
    rotateGlobeTo(state.selectedIso);
    requestAnimationFrame(updateMorphPill);
  }

  function renderAll() {
    renderMarquee();
    renderMapCountryBar();
    renderBoardingCard();
    renderCareEcosystem();
    renderCostControls();
    renderCostEstimator();
    renderScamGame();
    renderSafetyCenter();
    renderNewsroom();
    renderAnalystDesk();
  }

  async function boot() {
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

    state.data = pdata; state.locales = { en, tr, de, ar };
    state.newsData = newsLive; state.alertsData = alertsLive;

    if (idxLive && idxLive.indicatorsByIso3 && Object.keys(idxLive.indicatorsByIso3).length) {
      state.wbLiveMap = idxLive.indicatorsByIso3;
      $("liveDot").classList.add("live");
      $("liveStatusText").textContent = "Live Cloud Sync (" + idxLive.generatedAt.slice(0, 10) + ")";
    } else {
      $("liveStatusText").textContent = "Dec 2026 Institutional Baseline";
    }

    if (idxLive && idxLive.fx && idxLive.fx.rates && idxLive.fx.rates.TRY) {
      state.fxRates = idxLive.fx.rates;
      $("fxHeaderText").textContent = `1 USD = ₺${state.fxRates.TRY.toFixed(2)} · €${state.fxRates.EUR.toFixed(2)}`;
    } else {
      fetch("https://open.er-api.com/v6/latest/USD").then(r => r.json()).then(j => {
        if (j && j.rates && j.rates.TRY) {
          state.fxRates = { USD: 1, TRY: j.rates.TRY, EUR: j.rates.EUR, GBP: j.rates.GBP };
          $("fxHeaderText").textContent = `1 USD = ₺${j.rates.TRY.toFixed(2)} · €${j.rates.EUR.toFixed(2)}`;
          renderCostControls(); renderCostEstimator();
        }
      }).catch(() => {});
    }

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

    // Command Palette (⌘K / Ctrl+K)
    $("openCmdBtn").addEventListener("click", openCmd);
    $("openCmdEmbedBtn").addEventListener("click", openCmd);
    $("closeCmdBtn").addEventListener("click", closeCmd);
    $("cmdBackdrop").addEventListener("click", (e) => { if (e.target.id === "cmdBackdrop") closeCmd(); });
    $("cmdInput").addEventListener("input", (e) => renderCmdResults(e.target.value));

    $("calcCountrySelect").addEventListener("change", (e) => selectCountry(e.target.value));
    $("thyCheck").addEventListener("change", (e) => { state.thyDiscount = e.target.checked; renderCostEstimator(); });
    $("currencyToggle").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      state.currency = b.dataset.cur;
      $("currencyToggle").querySelectorAll("button").forEach(x => x.classList.toggle("active", x.dataset.cur === state.currency));
      renderCostControls(); renderCostEstimator();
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

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); }
      if (e.key === "Escape") { closeDossier(); closeVerifyModal(); closeCmd(); }
    });

    applyLocale(initLang, true);
    initHeroWebGLShader();
    init3DGlobe();
    initMotionEngine();
    setTimeout(updateMorphPill, 120);
  }

  window.addEventListener("DOMContentLoaded", boot);
})();
