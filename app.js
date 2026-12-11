(function () {
  const D = window.PORTFOLIO_DATA;
  if (!D) return;

  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  // Bind each middot separator to the following token so dots never hang at line ends
  const segs = (items) => items
    .map((s, i) => `<span class="nw">${i ? "· " : ""}${esc(s)}</span>`)
    .join(" ");

  const NS = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  // Single-source values derived from window.PORTFOLIO_DATA
  const rl = D.rlSummary;
  const ct = D.cuimsTelemetry;
  const C = D.contrib;
  const ossFeaturedSum = D.ossRepos.reduce((acc, r) => acc + r.merged, 0);
  const ossTotal = ossFeaturedSum + (D.ossOtherCount || 0);
  const cuimsTotalRatings = ct.cwsRatings + ct.amoRatings;
  const liveHolds = rl.featured.filter((f) => f.status === "hold");
  const retiredCount = rl.retiredScores.length;
  const retiredMinVal = Math.min(...rl.retiredScores);
  const retiredMinStr = Number.isInteger(retiredMinVal) ? String(retiredMinVal) : retiredMinVal.toFixed(1);
  const retiredMaxStr = String(Math.round(Math.max(...rl.retiredScores)));
  const orch = D.honors.find((h) => h.kpiTitle) || D.honors[1];
  const xHandle = "@" + (D.twitter.split("/").filter(Boolean).pop() || "");
  const mergedPrQuery = `https://github.com/pulls?q=is%3Apr+author%3A${encodeURIComponent(D.handle)}+is%3Amerged+-user%3A${encodeURIComponent(D.handle)}`;

  // Live IST clock
  const clockEl = document.getElementById("ist-clock");
  function tick() {
    if (!clockEl) return;
    try {
      clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false
      }).format(new Date());
    } catch (e) {}
  }
  tick();
  setInterval(tick, 30000);

  // Accessible aria-live toast (opacity transition, never toggles display:none)
  const toast = document.getElementById("toast");
  let toastTimer = null;
  let clearTimer = null;
  function showToast(msg) {
    if (!toast) return;
    clearTimeout(toastTimer);
    clearTimeout(clearTimer);
    toast.textContent = "";
    requestAnimationFrame(() => {
      toast.textContent = msg;
      toast.classList.add("is-open");
    });
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-open");
      clearTimer = setTimeout(() => { toast.textContent = ""; }, 200);
    }, 2200);
  }
  function copyEmail() {
    const email = D.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email)
        .then(() => showToast(`Copied ${email}`))
        .catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  }
  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    showToast(ok ? `Copied ${text}` : `Copy failed — email: ${text}`);
  }
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) copyBtn.addEventListener("click", copyEmail);

  const printBtn = document.getElementById("print-btn");
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  // Band 1: 4-Cell KPI Strip
  const kpiStrip = document.getElementById("kpi-strip");
  if (kpiStrip) {
    const top1 = D.ossRepos[0];
    const top2 = D.ossRepos[1];
    const top1Name = top1.repo.split("/")[1] || top1.repo;
    const top2Name = top2.repo.split("/")[1] || top2.repo;
    const restOss = ossTotal - top1.merged - top2.merged;

    kpiStrip.innerHTML = `
      <a class="cell" href="#rl-proof">
        <span class="k"><span>Live holds (Opus 5.5 hi)</span><span class="k-arr" aria-hidden="true">↓</span></span>
        <span class="v hold">${esc(rl.liveRange)}</span>
        <span class="m">${segs([`${liveHolds.length} live`, `${retiredCount}/${rl.scoredTasks} falsified`])}</span>
      </a>
      <a class="cell" href="#oss">
        <span class="k"><span>Merged external OSS</span><span class="k-arr" aria-hidden="true">↓</span></span>
        <span class="v">${ossTotal} PRs</span>
        <span class="m">${segs([`${top1Name} ${top1.merged}`, `${top2Name} ${top2.merged}`, `${restOss} other`])}</span>
      </a>
      <a class="cell" href="#cuims">
        <span class="k"><span>Shipped · CUIMS Clear</span><span class="k-arr" aria-hidden="true">↓</span></span>
        <span class="v">${ct.activeUsers} users</span>
        <span class="m">${segs([`${ct.rating}★ (${cuimsTotalRatings})`, "100% on-device"])}</span>
      </a>
      <a class="cell" href="#honors">
        <span class="k"><span>${esc(orch.kpiTitle)}</span><span class="k-arr" aria-hidden="true">↓</span></span>
        <span class="v">${esc(orch.kpiValue)}</span>
        <span class="m">${segs(orch.ranks || [])}</span>
      </a>
    `;
  }

  // Band 2: RL Environments Full-Width 2-Lane Score Plot (exact 52 scored points from v6)
  const rlCount = document.getElementById("rl-count");
  if (rlCount) rlCount.textContent = `(${rl.totalTasks} tasks · ${rl.domains} domains)`;

  const rlVizLbl = document.getElementById("rl-viz-lbl");
  if (rlVizLbl) rlVizLbl.textContent = `Score distribution (${rl.scoredTasks} scored)`;

  const rlVizSub = document.getElementById("rl-viz-sub");
  if (rlVizSub) rlVizSub.textContent = `lower = harder · ${rl.qualitativeProbes} qual unplotted`;

  const rlReadout = document.getElementById("rl-readout");
  const defaultRlReadout = "Hover or focus a point for run details";
  if (rlReadout) rlReadout.textContent = defaultRlReadout;

  const rlFootMeta = document.getElementById("rl-foot-meta");
  if (rlFootMeta) rlFootMeta.innerHTML = segs([`${rl.staticDrift} static drift`, `${rl.staticMutants} + ${rl.desklineMutants} mutants`]);

  const rlBullets = document.getElementById("rl-bullets");
  if (rlBullets) {
    const holdsLine = liveHolds
      .map((h) => `${esc(h.name)} (${esc(h.spec || h.lang)}) <b>${esc(h.shown)}</b>`)
      .join(" · ");
    rlBullets.innerHTML = `
      <li><b>Live holds (n=1):</b> ${holdsLine}.</li>
      <li><b>Falsification &amp; drift:</b> ${retiredCount} of ${rl.scoredTasks} scored suites killed at ${retiredMinStr}–${retiredMaxStr}% (+${rl.qualitativeProbes} qual probes); ${esc(rl.staticDrift)} static regrade drift (${esc(rl.staticMutants)} mutants) + ${esc(rl.desklineMutants)} Deskline 3 mutants.</li>
    `;
  }

  const rlSrBody = document.getElementById("rl-sr-body");
  if (rlSrBody) {
    rlSrBody.innerHTML = rl.featured.map((f) =>
      `<tr><td>${esc(f.name)}</td><td>${esc(f.lang)}</td><td>${esc(f.shown)}</td><td>${esc(f.note)}</td></tr>`
    ).join("");
  }

  const rlSvg = document.getElementById("rl-svg");
  if (rlSvg) {
    rlSvg.setAttribute(
      "aria-label",
      `RL environment score distribution across ${rl.scoredTasks} scored tasks; ${liveHolds.length} live holds at ${rl.liveRange} and ${retiredCount} retired at ${retiredMinStr} to ${retiredMaxStr} percent`
    );
  }

  let lastRlW = 0;
  function renderRlMini(forceW) {
    if (!rlSvg) return;
    const measuredW = forceW || Math.round(rlSvg.getBoundingClientRect().width) || 850;
    const W = Math.max(296, Math.min(900, measuredW));
    lastRlW = W;
    const narrow = W < 440;
    const L = narrow ? 10 : 14, R = W - (narrow ? 10 : 14);
    const x = (v) => L + ((R - L) * v) / 100;
    const Y1 = narrow ? 56 : 64;
    const sepY = Y1 + 16;
    const Y2 = sepY + 56;
    const H = Y2 + 24;
    rlSvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    rlSvg.innerHTML = "";

    const gx = x(40);
    svgEl("rect", { class: "hold-zone", x: L, y: 4, width: gx - L, height: sepY - 6, rx: 3 }, rlSvg);
    svgEl("line", { class: "gate-line", x1: gx, x2: gx, y1: 4, y2: sepY - 2 }, rlSvg);
    svgEl("text", { class: "lane-lbl", x: L + 4, y: 15 }, rlSvg).textContent = narrow ? "HIGH" : "HIGH-EFFORT";
    svgEl("text", { class: "gate-txt", x: gx + 6, y: 15 }, rlSvg).textContent = "≤40% gate";
    svgEl("text", { class: "lane-lbl", x: L + 4, y: sepY + 13 }, rlSvg).textContent = narrow ? "MED / RETRO" : "MEDIUM / RETRO";
    if (!narrow) {
      svgEl("text", { class: "tick", x: x(84), y: sepY + 13, "text-anchor": "middle" }, rlSvg).textContent =
        `${retiredCount} retired · ${retiredMinStr}–${retiredMaxStr}%`;
    }

    svgEl("line", { class: "ax", x1: L, x2: R, y1: Y1, y2: Y1, "stroke-opacity": "0.35" }, rlSvg);
    svgEl("line", { class: "lane-sep", x1: L, x2: R, y1: sepY, y2: sepY }, rlSvg);
    svgEl("line", { class: "ax", x1: L, x2: R, y1: Y2, y2: Y2 }, rlSvg);

    for (let v = 0; v <= 100; v += 10) {
      const major = v % 20 === 0;
      svgEl("line", {
        class: "ax", x1: x(v), x2: x(v), y1: Y2, y2: Y2 + (major ? 5 : 2.5),
        "stroke-opacity": major ? "1" : "0.55"
      }, rlSvg);
      if (major) {
        const anc = v === 0 ? "start" : v === 100 ? "end" : "middle";
        svgEl("text", { class: "tick", x: x(v), y: Y2 + 17, "text-anchor": anc }, rlSvg).textContent = `${v}%`;
      }
    }

    // 46 retired dots: 2-col 100% stack grows rightward into right padding so bin 99 never collides
    const binSize = W >= 620 ? 1 : 2;
    const bins = new Map();
    rl.retiredScores.forEach((sc) => {
      const b = sc === 100 ? 100 : Math.min(100 - binSize, Math.floor(sc / binSize) * binSize);
      bins.set(b, (bins.get(b) || 0) + 1);
    });
    const rD = narrow ? 1.8 : 2.3, vStep = narrow ? 4.4 : 5.2, stepX = rD * 2 + 1.2;
    bins.forEach((cnt, b) => {
      const cols = b === 100 && cnt > 8 ? 2 : 1;
      const perCol = Math.ceil(cnt / cols);
      for (let k = 0; k < cnt; k++) {
        const colIdx = Math.floor(k / perCol);
        const rowIdx = k % perCol;
        const cx = cols > 1 ? x(100) + colIdx * stepX : x(b);
        const cy = Math.max(sepY + rD + 2, Y2 - rD - 2 - rowIdx * vStep);
        svgEl("circle", { class: "dot-s dead", cx: cx.toFixed(1), cy: cy.toFixed(1), r: rD }, rlSvg);
      }
    });

    const posCfg = narrow
      ? {
          tsgate:    { cy: Y1 - 4,  xAbs: L + 2,  ly: Y1 - 14.5, anc: "start", short: "24.4%", show: true },
          typegate3: { cy: Y1 - 4,  xAbs: gx - 4, ly: Y1 - 28,   anc: "end",   short: "30.9%", show: true, stem: true },
          tscheck2:  { cy: Y1 - 4,  show: false },
          deskline3: { cy: Y1 - 16, show: false },
          rustgate2: { cy: Y2 - 7,  show: false },
          gogate2:   { cy: Y2 - 7,  show: false }
        }
      : {
          tsgate:    { cy: Y1 - 5,  lx: -9,       ly: Y1 - 12,   anc: "end",   show: true },
          typegate3: { cy: Y1 - 5,  lx: 6,        ly: Y1 - 29,   anc: "end",   show: true, stem: true },
          tscheck2:  { cy: Y1 - 5,  xAbs: gx + 8, ly: Y1 - 29,   anc: "start", short: "40.05–62.60%", show: true, stem: "mid" },
          deskline3: { cy: Y1 - 18, lx: 10,       ly: Y1 - 14,   anc: "start", show: true },
          rustgate2: { cy: Y2 - 7,  lx: -10,      ly: Y2 - 18,   anc: "end",   show: true },
          gogate2:   { cy: Y2 - 7,  lx: 10,       ly: Y2 - 18,   anc: "start", show: true }
        };

    rl.featured.forEach((f, idx) => {
      const cx = x(f.score);
      const c = posCfg[f.id];
      const g = svgEl("g", {
        class: "rl-dot", tabindex: idx === 0 ? "0" : "-1", role: "img",
        "aria-label": `${f.name} ${f.shown}: ${f.note}`
      }, rlSvg);

      if (f.rangeMin != null) {
        const wx = x(f.rangeMin);
        svgEl("line", { class: "whisk", x1: wx.toFixed(1), x2: cx.toFixed(1), y1: c.cy, y2: c.cy }, g);
        svgEl("line", { class: "whisk", x1: wx.toFixed(1), x2: wx.toFixed(1), y1: c.cy - 4, y2: c.cy + 4 }, g);
      }

      if (c.show) {
        if (c.stem) {
          const sx = c.stem === "mid" && f.rangeMin != null ? x((f.rangeMin + f.score) / 2) : cx;
          const sy1 = c.stem === "mid" ? c.cy - 1 : c.cy - 6;
          svgEl("line", {
            x1: sx.toFixed(1), x2: sx.toFixed(1), y1: sy1, y2: c.ly + 2,
            stroke: f.status === "hold" ? "var(--hold)" : "var(--med)",
            "stroke-width": "0.9", opacity: "0.55"
          }, g);
        }
        const tx = c.xAbs != null ? c.xAbs : cx + c.lx;
        const lbl = svgEl("text", { class: "ht", x: tx.toFixed(1), y: c.ly, "text-anchor": c.anc }, g);
        svgEl("tspan", {}, lbl).textContent = `${f.name} `;
        svgEl("tspan", { class: `ht-s ${f.status === "hold" ? "hold" : ""}` }, lbl).textContent = c.short || f.shown;
      }

      if (f.status === "med") {
        const d = narrow ? 4.8 : 5.8;
        svgEl("polygon", {
          class: "dot-s med" + (f.regrade ? " regrade" : ""),
          points: `${cx},${c.cy - d} ${cx + d},${c.cy} ${cx},${c.cy + d} ${cx - d},${c.cy}`
        }, g);
      } else {
        svgEl("circle", { class: `dot-s ${f.status}`, cx: cx.toFixed(1), cy: c.cy, r: narrow ? 4.5 : 5.3 }, g);
      }

      const show = () => { if (rlReadout) rlReadout.textContent = `${f.name} ${f.shown} · ${f.note}`; };
      g.addEventListener("mouseenter", show);
      g.addEventListener("focus", show);
      g.addEventListener("click", show);
    });
  }
  renderRlMini();
  if (rlSvg) {
    const resetRl = () => { if (rlReadout) rlReadout.textContent = defaultRlReadout; };
    rlSvg.addEventListener("mouseleave", resetRl);
    rlSvg.addEventListener("focusout", (e) => { if (!rlSvg.contains(e.relatedTarget)) resetRl(); });
    rlSvg.addEventListener("keydown", (e) => {
      const dots = [...rlSvg.querySelectorAll(".rl-dot")];
      const i = dots.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const ni = (i + (e.key === "ArrowRight" ? 1 : -1) + dots.length) % dots.length;
        dots.forEach((d, k) => d.setAttribute("tabindex", k === ni ? "0" : "-1"));
        dots[ni].focus();
      }
    });
  }

  // Band 3: CUIMS Clear Telemetry (real calendar-day x-axis + honest 0..320 y-axis)
  const cuimsVer = document.getElementById("cuims-ver");
  if (cuimsVer) cuimsVer.textContent = `(${ct.version})`;

  const avgWinShort = ct.avgWindow.replace(", 2026", "");
  const cuimsKpis = document.getElementById("cuims-kpis");
  if (cuimsKpis) {
    cuimsKpis.innerHTML = `
      <div class="sub-kpi"><span class="sv">${ct.activeUsers}</span><span class="sk">Active users (${esc(ct.activeAsOf.replace(", 2026", ""))})</span></div>
      <div class="sub-kpi"><span class="sv">${ct.avgWeekly} <span class="dim">${esc(ct.growthPct)}</span></span><span class="sk"><span class="nw">30d avg (${esc(avgWinShort)})</span> <span class="nw">${esc(ct.growthNote)}</span></span></div>
      <div class="sub-kpi"><span class="sv">${esc(ct.rating)}★ (${cuimsTotalRatings})</span><span class="sk">${segs([`${ct.cwsRatings} CWS`, `${ct.amoRatings} AMO`])} <span class="nw">(100% 5★)</span></span></div>
    `;
  }

  const cuimsTech = document.getElementById("cuims-tech-line");
  if (cuimsTech) {
    cuimsTech.innerHTML = segs(["MV3", `${ct.captchaAccuracy} local CAPTCHA`, "0 OCR APIs", `${ct.bundleKb} KiB`, `${ct.testsPassing} tests`]);
  }

  const pts = ct.weeklySeries;
  const cuimsChartLbl = document.getElementById("cuims-chart-lbl");
  if (cuimsChartLbl) cuimsChartLbl.textContent = `Weekly active users (${pts[0].d}–${pts[pts.length - 1].d})`;

  const cuimsHover = document.getElementById("cuims-hover");
  const defaultCuimsHover = `${pts[0].u} → ${pts[pts.length - 1].u}`;
  if (cuimsHover) cuimsHover.textContent = defaultCuimsHover;

  const cuimsSrBody = document.getElementById("cuims-sr-body");
  if (cuimsSrBody) {
    cuimsSrBody.innerHTML = pts.map((p) => `<tr><td>${esc(p.d)}</td><td>${p.u}</td></tr>`).join("");
  }

  const cuimsSvg = document.getElementById("cuims-svg");
  if (cuimsSvg) {
    cuimsSvg.setAttribute(
      "aria-label",
      `CUIMS Clear weekly active users over calendar dates ${pts[0].d} to ${pts[pts.length - 1].d}, rising from ${pts[0].u} to ${pts[pts.length - 1].u}`
    );
  }

  const utcShortDate = (ms) => {
    const dt = new Date(ms);
    const m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][dt.getUTCMonth()];
    const day = String(dt.getUTCDate()).padStart(2, "0");
    return `${m} ${day}`;
  };

  let lastCuimsW = 0;
  function renderCuimsChart(forceW) {
    if (!cuimsSvg) return;
    const t0 = Date.parse(pts[0].iso + "T00:00:00Z");
    const tMax = Date.parse(pts[pts.length - 1].iso + "T00:00:00Z");
    const spanMs = Math.max(1, tMax - t0);

    const measuredW = forceW || Math.round(cuimsSvg.getBoundingClientRect().width) || 500;
    const W = Math.max(296, Math.min(760, measuredW));
    lastCuimsW = W;
    const H = 140, padL = 32, padR = 12, padT = 12, padB = 22;
    const minY = 0, maxY = 320;
    const sxMs = (ms) => padL + ((ms - t0) / spanMs) * (W - padL - padR);
    const sx = (iso) => sxMs(Date.parse(iso + "T00:00:00Z"));
    const sy = (u) => padT + ((maxY - u) / (maxY - minY)) * (H - padT - padB);

    cuimsSvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const coords = pts.map((p) => [sx(p.iso), sy(p.u)]);
    const lineD = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(" ");
    const areaD = `${lineD} L${coords[coords.length - 1][0].toFixed(1)},${H - padB} L${coords[0][0].toFixed(1)},${H - padB} Z`;

    const gridLines = [0, 160, 320].map((v) => {
      const y = sy(v).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--edge)" stroke-dasharray="${v === 0 ? "none" : "3 3"}" stroke-width="1"/>
              <text x="${padL - 6}" y="${Number(y) + 3.5}" text-anchor="end" fill="var(--fg-3)" font-family="var(--mono)" font-size="11">${v}</text>`;
    }).join("");

    const fracs = W < 360 ? [0, 0.5, 1] : [0, 1 / 3, 2 / 3, 1];
    const xTicks = fracs.map((fr, idx) => {
      const ms = t0 + Math.round((spanMs * fr) / 86400000) * 86400000;
      const anc = idx === 0 ? "start" : idx === fracs.length - 1 ? "end" : "middle";
      const lbl = idx === 0 ? pts[0].d : idx === fracs.length - 1 ? pts[pts.length - 1].d : utcShortDate(ms);
      return `<text x="${sxMs(ms).toFixed(1)}" y="${H - 5}" text-anchor="${anc}" fill="var(--fg-3)" font-family="var(--mono)" font-size="11">${lbl}</text>`;
    }).join("");

    const last = coords[coords.length - 1];
    cuimsSvg.innerHTML = `
      <defs>
        <linearGradient id="cuims-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--fg)" stop-opacity="0.11"/>
          <stop offset="100%" stop-color="var(--fg)" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${areaD}" fill="url(#cuims-fade)"/>
      <path d="${lineD}" fill="none" stroke="var(--fg)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
      <line id="cuims-guide" x1="${last[0].toFixed(1)}" y1="${padT}" x2="${last[0].toFixed(1)}" y2="${H - padB}" stroke="var(--edge-2)" stroke-width="1" stroke-dasharray="2 2"/>
      <circle id="cuims-dot" cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3.6" fill="var(--fg)"/>
      ${xTicks}
      <g id="cuims-hits"></g>
    `;

    const hitsEl = cuimsSvg.querySelector("#cuims-hits");
    const guide = cuimsSvg.querySelector("#cuims-guide");
    const dot = cuimsSvg.querySelector("#cuims-dot");

    const focusPoint = (i) => {
      const p = pts[i], c = coords[i];
      guide.setAttribute("x1", c[0].toFixed(1));
      guide.setAttribute("x2", c[0].toFixed(1));
      dot.setAttribute("cx", c[0].toFixed(1));
      dot.setAttribute("cy", c[1].toFixed(1));
      if (cuimsHover) cuimsHover.textContent = `${p.d} · ${p.u} weekly`;
    };

    const hitNodes = pts.map((p, i) => {
      const leftX = i === 0 ? padL : (coords[i - 1][0] + coords[i][0]) / 2;
      const rightX = i === pts.length - 1 ? W - padR : (coords[i][0] + coords[i + 1][0]) / 2;
      const r = svgEl("rect", {
        x: leftX.toFixed(1), y: padT, width: Math.max(4, rightX - leftX).toFixed(1),
        height: H - padT - padB, fill: "transparent", style: "cursor:crosshair",
        tabindex: i === pts.length - 1 ? "0" : "-1", role: "img",
        "aria-label": `${p.d}: ${p.u} weekly active users`
      }, hitsEl);
      r.addEventListener("mouseenter", () => focusPoint(i));
      r.addEventListener("focus", () => focusPoint(i));
      r.addEventListener("click", () => focusPoint(i));
      return r;
    });
    cuimsSvg._focusPoint = focusPoint;
    cuimsSvg._hitNodes = hitNodes;
  }
  renderCuimsChart();
  if (cuimsSvg) {
    const resetCuims = () => {
      if (cuimsSvg._focusPoint) cuimsSvg._focusPoint(pts.length - 1);
      if (cuimsHover) cuimsHover.textContent = defaultCuimsHover;
    };
    cuimsSvg.addEventListener("mouseleave", resetCuims);
    cuimsSvg.addEventListener("focusout", (e) => { if (!cuimsSvg.contains(e.relatedTarget)) resetCuims(); });
    cuimsSvg.addEventListener("keydown", (e) => {
      const hitNodes = cuimsSvg._hitNodes || [];
      const i = hitNodes.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const ni = Math.max(0, Math.min(hitNodes.length - 1, i + (e.key === "ArrowRight" ? 1 : -1)));
        hitNodes.forEach((n, k) => n.setAttribute("tabindex", k === ni ? "0" : "-1"));
        hitNodes[ni].focus();
      }
    });
  }

  const renderBreak = (elId, title, rows) => {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = `<div class="break-head"><span>${esc(title)}</span><span>30d</span></div>` +
      rows.map((r) => `
        <div class="bar-row">
          <span class="bar-lbl">${esc(r.label)}</span>
          <span class="bar-track" aria-hidden="true"><i style="width:${Number(r.pct)}%"></i></span>
          <span class="bar-val">${Number(r.pct)}%</span>
        </div>`).join("");
  };
  renderBreak("cuims-os", "Users by OS", ct.osBreakdown);
  renderBreak("cuims-region", "Users by region", ct.regionBreakdown);

  // Band 4: Open Source (calm scannable rows with clean per-row & global PR toggles)
  const ossTotalLbl = document.getElementById("oss-total-label");
  if (ossTotalLbl) ossTotalLbl.textContent = `(${ossTotal} merged external PRs)`;

  const ossList = document.getElementById("oss-list");
  if (ossList) {
    ossList.innerHTML = D.ossRepos.map((o, idx) => {
      const n = o.highlights.length;
      const listId = `oss-prs-${idx}`;
      const prsHtml = o.highlights.map((p) =>
        `<li><a href="${esc(p.url)}" target="_blank" rel="noopener"><span class="pr-num">#${p.num}</span>${esc(p.title)}</a></li>`
      ).join("");
      return `
        <article class="oss-row">
          <div class="oss-top">
            <a class="oss-name" href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.repo)} ↗</a>
            <span class="oss-meta">${o.merged} merged · ${esc(o.lang)}</span>
          </div>
          <p class="oss-sum">${esc(o.summary)}</p>
          <button class="pr-toggle" type="button" aria-expanded="false" aria-controls="${listId}">
            <svg class="ico" aria-hidden="true"><use href="#i-chev"/></svg>
            <span>${n} highlighted PR${n === 1 ? "" : "s"}</span>
          </button>
          <ul class="pr-list" id="${listId}" hidden>${prsHtml}</ul>
        </article>
      `;
    }).join("");

    const toggleAllBtn = document.getElementById("oss-toggle-all");
    const syncToggleAll = () => {
      if (!toggleAllBtn) return;
      const btns = [...ossList.querySelectorAll(".pr-toggle")];
      const allOpen = btns.length > 0 && btns.every((b) => b.getAttribute("aria-expanded") === "true");
      toggleAllBtn.setAttribute("aria-expanded", String(allOpen));
      toggleAllBtn.textContent = allOpen ? "Collapse all PRs" : "Expand all PRs";
    };

    ossList.addEventListener("click", (e) => {
      const btn = e.target.closest && e.target.closest(".pr-toggle");
      if (!btn) return;
      const ul = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      if (ul) ul.hidden = open;
      syncToggleAll();
    });

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const nextOpen = toggleAllBtn.getAttribute("aria-expanded") !== "true";
        ossList.querySelectorAll(".pr-toggle").forEach((btn) => {
          btn.setAttribute("aria-expanded", String(nextOpen));
          const ul = document.getElementById(btn.getAttribute("aria-controls"));
          if (ul) ul.hidden = !nextOpen;
        });
        syncToggleAll();
      });
    }
  }

  const ossFoot = document.getElementById("oss-foot");
  if (ossFoot) {
    ossFoot.innerHTML = `
      <span>+${D.ossOtherCount} PRs across ${esc(D.ossOtherNote)} = ${ossTotal} total</span>
      <a href="${esc(mergedPrQuery)}" target="_blank" rel="noopener">Verify all ${ossTotal} on GitHub ↗</a>
    `;
  }

  // Band 5: Experience & Honors
  const expWrap = document.getElementById("exp-wrap");
  if (expWrap) {
    expWrap.innerHTML = D.experience.map((e) => `
      <article class="exp-box">
        <div class="exp-top">
          <div><span class="exp-org">${esc(e.org)}</span><span class="exp-role">${esc(e.role)}</span></div>
          <span class="head-meta">${esc(e.period)}</span>
        </div>
        <ul class="exp-bullets">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        <div class="exp-stack">${segs(e.tags)}</div>
      </article>
    `).join("");
  }

  const honorsList = document.getElementById("honors-list");
  if (honorsList) {
    honorsList.innerHTML = D.honors.map((h) => `
      <li>
        <div class="honor-top">
          <span class="honor-title">${esc(h.title)}</span>
          <span class="head-meta nw">${esc(h.date)}</span>
        </div>
        <span class="honor-detail">${esc(h.detail)}</span>
      </li>
    `).join("");
  }

  // Band 6: Selected Systems & ML Projects (calm single-column editorial list, zero pills)
  const projCount = document.getElementById("proj-count");
  if (projCount) projCount.textContent = `(${D.projects.length} builds + 2 flagship above)`;

  const projList = document.getElementById("proj-list");
  if (projList) {
    projList.innerHTML = D.projects.map((p) => `
      <article class="proj-row" id="proj-${esc(p.id)}">
        <div class="proj-top">
          <a class="proj-name" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.name)} ↗</a>
          <div class="proj-right">
            <span class="proj-metric">${esc(p.metric)}</span>
            <span class="head-meta">${esc(p.year)}</span>
          </div>
        </div>
        <p class="proj-sum">${esc(p.summary)}</p>
        <div class="proj-stack">${segs(p.stack)}</div>
      </article>
    `).join("");
  }

  // Band 7: Technical Stack (quiet 4-row typographic table)
  const stackRows = document.getElementById("stack-rows");
  if (stackRows) {
    stackRows.innerHTML = D.stack.map((g) => `
      <div class="stack-row">
        <dt>${esc(g.group)}</dt>
        <dd>${segs(g.items)}</dd>
      </div>
    `).join("");
  }

  // Band 8: Live GitHub Contribution Heatmap (full-width unclipped 53-week grid)
  const activeDays = C.counts.filter((n) => n > 0).length;
  const restDays = C.counts.length - activeDays;
  const weeks = Math.ceil(C.counts.length / 7);
  let maxStreak = 0, curStreak = 0;
  C.counts.forEach((n) => {
    if (n > 0) { curStreak++; if (curStreak > maxStreak) maxStreak = curStreak; }
    else curStreak = 0;
  });
  const activeSorted = C.counts.filter((n) => n > 0).sort((a, b) => a - b);
  const q25 = activeSorted[Math.floor(activeSorted.length * 0.25)] || 1;
  const q50 = activeSorted[Math.floor(activeSorted.length * 0.50)] || 2;
  const q75 = activeSorted[Math.floor(activeSorted.length * 0.75)] || 3;
  const qLevel = (cnt) => (cnt <= 0 ? 0 : cnt <= q25 ? 1 : cnt <= q50 ? 2 : cnt <= q75 ? 3 : 4);

  const hmRange = document.getElementById("hm-range");
  if (hmRange) hmRange.textContent = `(${C.rangeLabel})`;

  const hmReadout = document.getElementById("hm-readout");
  if (hmReadout) hmReadout.textContent = "";

  const tierDesc = `1–${q25} / ${q25 + 1}–${q50} / ${q50 + 1}–${q75} / ${q75 + 1}+`;
  const hmSummary = document.getElementById("hm-summary");
  if (hmSummary) {
    hmSummary.innerHTML = segs([
      `${activeDays} active days`,
      `${restDays} rest days`,
      `median ${q50}/active day`,
      `tiers ${tierDesc}`
    ]);
  }

  const hmLegend = document.querySelector(".hm-legend");
  if (hmLegend) {
    hmLegend.title = `Daily contribution quantiles: 0, ${tierDesc}`;
    hmLegend.innerHTML = `0 <i class="lv0"></i><i class="lv1"></i><i class="lv2"></i><i class="lv3"></i><i class="lv4"></i> ${q75 + 1}+/day`;
  }

  const hmStats = document.getElementById("hm-stats");
  if (hmStats) {
    hmStats.innerHTML = `
      <div class="hm-stat"><span class="v">${C.total.toLocaleString("en-US")}</span><span class="k">Contributions · ${weeks} wks</span></div>
      <div class="hm-stat"><span class="v">${activeDays} / ${C.counts.length}</span><span class="k">Active days (${restDays} rest)</span></div>
      <div class="hm-stat"><span class="v">${maxStreak} days</span><span class="k">Longest active streak</span></div>
    `;
  }

  const hmSrBody = document.getElementById("hm-sr-body");
  if (hmSrBody) {
    hmSrBody.innerHTML = `
      <tr><td>Total contributions</td><td>${C.total} (${esc(C.rangeLabel)})</td></tr>
      <tr><td>Active / rest days</td><td>${activeDays} active, ${restDays} rest (median ${q50}/active)</td></tr>
      <tr><td>Longest streak</td><td>${maxStreak} days</td></tr>
    `;
  }

  const hmDays = document.getElementById("hm-days");
  const hmScroll = document.getElementById("hm-scroll");
  const hmSvg = document.getElementById("hm-svg");
  let hmVbH = 132.5;

  function syncHmAxis() {
    if (!hmDays || !hmSvg) return;
    const h = hmSvg.getBoundingClientRect().height;
    if (h > 0) {
      const sc = h / hmVbH;
      hmDays.style.height = `${h.toFixed(1)}px`;
      hmDays.style.width = `${Math.max(24, 30 * sc).toFixed(1)}px`;
    }
  }
  function alignHmRecent() {
    if (hmScroll && hmScroll.scrollWidth > hmScroll.clientWidth + 2) {
      hmScroll.scrollLeft = hmScroll.scrollWidth;
    }
    syncHmAxis();
  }

  if (hmSvg) {
    hmSvg.setAttribute(
      "aria-label",
      `GitHub contribution heatmap across ${weeks} weeks (${C.rangeLabel}): ${C.total} contributions, ${activeDays} active days`
    );
    const startMs = Date.parse(C.startDate + "T00:00:00Z");
    const cell = 13.5, gap = 3, step = cell + gap;
    const padL = 2, padT = 18;
    const W = padL + weeks * step - gap + 2;
    const H = padT + 7 * step - gap + 2;
    hmVbH = H;
    hmSvg.setAttribute("viewBox", `0 0 ${W.toFixed(1)} ${H.toFixed(1)}`);

    if (hmDays) {
      hmDays.setAttribute("viewBox", `0 0 30 ${H.toFixed(1)}`);
      hmDays.innerHTML = "";
      [[1, "Mon"], [3, "Wed"], [5, "Fri"]].forEach(([row, txt]) => {
        svgEl("text", { x: 0, y: (padT + row * step + cell * 0.78).toFixed(1) }, hmDays).textContent = txt;
      });
    }

    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    let lastM = -1;
    let lastLabelX = -40;
    for (let w = 0; w < weeks; w++) {
      const idx = w * 7;
      if (idx >= C.counts.length) break;
      const dt = new Date(startMs + idx * 86400000);
      const m = dt.getUTCMonth();
      const xPos = padL + w * step;
      if (m !== lastM && xPos - lastLabelX >= 34 && W - xPos >= 24) {
        svgEl("text", { x: xPos.toFixed(1), y: 11 }, hmSvg).textContent = months[m];
        lastM = m;
        lastLabelX = xPos;
      }
    }

    const lvVars = ["var(--lv0)", "var(--lv1)", "var(--lv2)", "var(--lv3)", "var(--lv4)"];
    const cells = [];
    for (let i = 0; i < C.counts.length; i++) {
      const w = Math.floor(i / 7);
      const r = i % 7;
      const dt = new Date(startMs + i * 86400000);
      const label = dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
      const cnt = C.counts[i];
      const lv = qLevel(cnt);
      const msg = `${label} · ${cnt} contribution${cnt === 1 ? "" : "s"}`;
      const rect = svgEl("rect", {
        class: "hm-c",
        x: (padL + w * step).toFixed(1),
        y: (padT + r * step).toFixed(1),
        width: cell, height: cell, rx: 2,
        fill: lvVars[lv],
        tabindex: i === C.counts.length - 1 ? "0" : "-1",
        role: "img",
        "data-msg": msg,
        "aria-label": msg
      }, hmSvg);
      cells.push(rect);
    }

    const showCell = (e) => {
      const cellEl = e.target.closest && e.target.closest(".hm-c");
      if (cellEl && hmReadout) hmReadout.textContent = cellEl.getAttribute("data-msg") || "";
    };
    const clearHm = () => { if (hmReadout) hmReadout.textContent = ""; };
    hmSvg.addEventListener("mouseover", showCell);
    hmSvg.addEventListener("focusin", showCell);
    hmSvg.addEventListener("click", showCell);
    hmSvg.addEventListener("mouseleave", clearHm);
    hmSvg.addEventListener("focusout", (e) => { if (!hmSvg.contains(e.relatedTarget)) clearHm(); });

    hmSvg.addEventListener("keydown", (e) => {
      const i = cells.indexOf(document.activeElement);
      if (i < 0) return;
      let delta = 0;
      if (e.key === "ArrowRight") delta = 7;
      else if (e.key === "ArrowLeft") delta = -7;
      else if (e.key === "ArrowDown") { if (i % 7 === 6) return; delta = 1; }
      else if (e.key === "ArrowUp") { if (i % 7 === 0) return; delta = -1; }
      if (!delta) return;
      e.preventDefault();
      const ni = i + delta;
      if (ni < 0 || ni >= cells.length) return;
      cells[i].setAttribute("tabindex", "-1");
      cells[ni].setAttribute("tabindex", "0");
      cells[ni].focus();
    });
    alignHmRecent();
  }

  let printing = false;
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      if (printing) return;
      if (rlSvg) {
        const w1 = Math.round(rlSvg.getBoundingClientRect().width);
        if (w1 > 0 && Math.abs(w1 - lastRlW) >= 8) renderRlMini(w1);
      }
      if (cuimsSvg) {
        const w2 = Math.round(cuimsSvg.getBoundingClientRect().width);
        if (w2 > 0 && Math.abs(w2 - lastCuimsW) >= 8) renderCuimsChart(w2);
      }
      alignHmRecent();
    });
    if (rlSvg) ro.observe(rlSvg);
    if (cuimsSvg) ro.observe(cuimsSvg);
    if (hmScroll) ro.observe(hmScroll);
    if (hmSvg) ro.observe(hmSvg);
  }

  const footUpdated = document.getElementById("foot-updated");
  if (footUpdated) footUpdated.textContent = D.updated;

  // Theme Toggle (synced 1:1 with rl-environments v6 via data-theme + localStorage("arsh-theme"))
  const themeBtn = document.getElementById("theme-toggle");
  const themeText = document.getElementById("theme-text");
  function syncThemeBtn() {
    const isLight = document.documentElement.dataset.theme === "light";
    if (themeText) themeText.textContent = isLight ? "Light" : "Dark";
    if (themeBtn) themeBtn.setAttribute("aria-label", isLight ? "Light theme, switch to dark" : "Dark theme, switch to light");
  }
  syncThemeBtn();
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("arsh-theme", next); } catch (e) {}
    syncThemeBtn();
  }
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

  const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.userAgent || "";
  if (!/(Mac|iPhone|iPad|iPod|Darwin)/i.test(plat)) {
    const k = document.getElementById("cmd-kbd");
    if (k) k.textContent = "Ctrl K";
  }

  // Accessible Combobox Command Menu (⌘K)
  const dialog = document.getElementById("cmdk");
  const input = document.getElementById("cmdk-input");
  const list = document.getElementById("cmdk-list");
  const openBtn = document.getElementById("cmd-open");
  const countEl = document.getElementById("cmd-count");

  const rlKeywords = rl.featured.map((f) => `${f.name} ${f.lang}`).join(" ") + " opus sol astra falsification";
  const entries = [
    { label: "RL Environments Ledger", meta: `Opus 5.5 hi: ${rl.liveRange} · ${rl.totalTasks} tasks`, kw: rlKeywords, href: D.rlUrl, ext: true },
    { label: "CUIMS Clear Telemetry", meta: `${ct.activeUsers} users · ${ct.rating}★`, kw: "chrome firefox amo captcha extension mv3 vision", href: "#cuims" },
    { label: "Experience — HackerRank", meta: "SWE RL Gym · C++", kw: "contract contributor eval trajectory", href: "#experience" },
    { label: `Open Source (${ossTotal} merged PRs)`, meta: "Section", kw: "oss pull requests", href: "#oss" },
    { label: "Systems & ML Projects", meta: "Section", kw: "builds portfolio", href: "#projects" },
    { label: "GitHub Contributions", meta: `${C.total.toLocaleString("en-US")} (${C.rangeLabel})`, kw: "heatmap activity streak", href: "#contributions" },
    { label: "Technical Stack", meta: "Section", kw: D.stack.map((g) => g.items.join(" ")).join(" "), href: "#stack" },
    { label: "Honors & Rankings", meta: "Section", kw: "orchestrate hackathon top 1% awards", href: "#honors" },
    ...D.projects.map((p) => ({ label: p.name, meta: p.metric, kw: p.stack.join(" "), href: p.url, ext: true })),
    ...D.ossRepos.map((o) => ({ label: o.repo, meta: `${o.merged} merged PRs`, kw: o.lang, href: o.url, ext: true })),
    { label: "Copy email address", meta: D.email, kw: "contact mail", action: copyEmail },
    { label: "Toggle Dark / Light theme", meta: "Action", kw: "theme mode color", action: toggleTheme },
    { label: "Export PDF / Print", meta: "Action", kw: "resume cv dossier", action: () => window.print() },
    { label: "GitHub Profile", meta: `@${D.handle}`, kw: "code repos", href: D.github, ext: true },
    { label: "X / Twitter", meta: xHandle, kw: "social", href: D.twitter, ext: true }
  ];

  let hits = [];
  let activeIdx = 0;

  function syncActive(scroll) {
    const opts = list.querySelectorAll('li[role="option"]');
    opts.forEach((el, i) => {
      const on = i === activeIdx;
      el.setAttribute("aria-selected", String(on));
      if (on) {
        input.setAttribute("aria-activedescendant", el.id);
        if (scroll !== false) el.scrollIntoView({ block: "nearest" });
      }
    });
    if (!opts.length) input.removeAttribute("aria-activedescendant");
  }

  function activateItem(item) {
    if (!item) return;
    dialog.close();
    if (item.action) {
      item.action();
    } else if (item.href) {
      if (item.ext) window.open(item.href, "_blank", "noopener");
      else location.href = item.href;
    }
  }

  function renderCmd(q) {
    const term = (q || "").trim().toLowerCase();
    hits = term
      ? entries.filter((e) => `${e.label} ${e.meta} ${e.kw || ""}`.toLowerCase().includes(term))
      : entries;
    activeIdx = 0;
    input.setAttribute("aria-expanded", String(hits.length > 0));
    if (countEl) countEl.textContent = `${hits.length} item${hits.length === 1 ? "" : "s"}`;
    if (!hits.length) {
      list.innerHTML = `<li class="cmdk-empty" role="presentation">No matching sections, projects, or actions for "${esc(q)}"</li>`;
      syncActive(false);
      return;
    }
    list.innerHTML = hits.map((e, i) => {
      const m = e.meta.length > 42 ? e.meta.slice(0, 41) + "…" : e.meta;
      return `<li id="cmd-opt-${i}" role="option" aria-selected="${i === 0}" data-ci="${i}"><span>${esc(e.label)}</span><span class="head-meta">${esc(m)}</span></li>`;
    }).join("");
    syncActive(false);
  }

  function openCmd() {
    input.value = "";
    renderCmd("");
    dialog.showModal();
    input.focus();
  }

  if (openBtn) openBtn.addEventListener("click", openCmd);
  input.addEventListener("input", () => renderCmd(input.value));
  dialog.addEventListener("close", () => input.setAttribute("aria-expanded", "false"));
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  list.addEventListener("click", (e) => {
    const li = e.target.closest('li[role="option"]');
    if (li) activateItem(hits[Number(li.dataset.ci)]);
  });
  list.addEventListener("pointerover", (e) => {
    const li = e.target.closest('li[role="option"]');
    if (li) { activeIdx = Number(li.dataset.ci); syncActive(false); }
  });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      dialog.close();
      return;
    }
    if (e.target !== input || !hits.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIdx = (activeIdx + 1) % hits.length;
      syncActive(true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIdx = (activeIdx - 1 + hits.length) % hits.length;
      syncActive(true);
    } else if (e.key === "Enter") {
      e.preventDefault();
      activateItem(hits[activeIdx]);
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else openCmd();
    }
  });

  window.addEventListener("beforeprint", () => {
    printing = true;
    if (dialog && dialog.open) dialog.close();
    renderRlMini(900);
    renderCuimsChart(520);
    if (hmDays) { hmDays.style.width = ""; hmDays.style.height = ""; }
  });
  window.addEventListener("afterprint", () => {
    printing = false;
    renderRlMini();
    renderCuimsChart();
    alignHmRecent();
  });
})();
