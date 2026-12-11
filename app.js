(function () {
  const D = window.PORTFOLIO_DATA;
  if (!D) return;

  // Live IST clock
  const clockEl = document.getElementById("ist-clock");
  function tick() {
    try {
      const now = new Date();
      clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(now);
    } catch (e) {}
  }
  tick();
  setInterval(tick, 30000);

  // Copy email with subtle toast
  const copyBtn = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  let toastTimer = null;
  copyBtn.addEventListener("click", () => {
    if (navigator.clipboard) navigator.clipboard.writeText(D.email).catch(() => {});
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
  });

  // 365-day monochrome heatmap with exact date hover readout
  const hmGrid = document.getElementById("hm-grid");
  const hmReadout = document.getElementById("hm-readout");
  const defaultReadout = hmReadout.textContent;
  const startDate = new Date("2025-11-23T00:00:00Z");
  const levelLabels = ["Rest day", "Light activity", "Moderate activity", "Heavy sprint", "Peak sprint"];

  D.contribLevels.forEach((lv, i) => {
    const dt = new Date(startDate.getTime() + i * 86400000);
    const label = dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
    const cell = document.createElement("span");
    cell.className = `hm-cell lv${lv}`;
    cell.addEventListener("mouseenter", () => {
      hmReadout.textContent = `${label} · ${levelLabels[lv]}`;
    });
    hmGrid.appendChild(cell);
  });
  hmGrid.addEventListener("mouseleave", () => {
    hmReadout.textContent = defaultReadout;
  });

  // Experience flush expandable rows
  const expWrap = document.getElementById("exp-entries");
  if (expWrap && D.experience) {
    D.experience.forEach((e) => {
      const det = document.createElement("details");
      det.className = "entry";
      det.open = true;
      det.innerHTML = `
        <summary>
          <div class="entry-main">
            <div class="entry-title-row">
              <span class="entry-title">${e.org}</span>
              <span class="entry-meta">${e.role}</span>
            </div>
            <span class="entry-sub">${e.summary}</span>
          </div>
          <div class="entry-right">
            <span class="mono-meta">${e.period}</span>
            <svg class="icon entry-chev" aria-hidden="true"><use href="#i-chev"/></svg>
          </div>
        </summary>
        <div class="entry-body">
          <ul class="entry-bullets">${e.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
          <div class="entry-foot">
            <div class="tags">${e.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          </div>
        </div>
      `;
      expWrap.appendChild(det);
    });
  }

  // CUIMS Clear Interactive Monochrome Telemetry SVG + Breakdowns
  const svgEl = document.getElementById("cuims-svg");
  const hoverEl = document.getElementById("cuims-hover");
  if (svgEl && D.cuimsTelemetry) {
    const T = D.cuimsTelemetry;
    const pts = T.weeklySeries;
    const W = 420, H = 132, padL = 28, padR = 12, padT = 14, padB = 22;
    const minY = 140, maxY = 300;
    const sx = (i) => padL + ((W - padL - padR) * i) / (pts.length - 1);
    const sy = (v) => padT + ((maxY - v) / (maxY - minY)) * (H - padT - padB);

    const coords = pts.map((p, i) => [sx(i), sy(p.u)]);
    const lineD = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(" ");
    const areaD = `${lineD} L${coords[coords.length - 1][0].toFixed(1)},${H - padB} L${coords[0][0].toFixed(1)},${H - padB} Z`;

    const gridLines = [150, 225, 300].map((v) => {
      const y = sy(v).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--edge)" stroke-dasharray="3 3" stroke-width="1"/>
              <text x="${padL - 5}" y="${Number(y) + 3}" text-anchor="end" fill="var(--muted-fg)" font-family="var(--font-mono)" font-size="9.5">${v}</text>`;
    }).join("");

    const xTicks = [0, 6, 13, pts.length - 1].map((idx) => {
      const x = sx(idx).toFixed(1);
      return `<text x="${x}" y="${H - 5}" text-anchor="${idx === 0 ? "start" : idx === pts.length - 1 ? "end" : "middle"}" fill="var(--muted-fg)" font-family="var(--font-mono)" font-size="9.5">${pts[idx].d}</text>`;
    }).join("");

    const last = coords[coords.length - 1];
    svgEl.innerHTML = `
      <defs>
        <linearGradient id="cuims-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--fg)" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="var(--fg)" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${areaD}" fill="url(#cuims-fade)"/>
      <path d="${lineD}" fill="none" stroke="var(--fg)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
      <line id="cuims-guide" x1="${last[0].toFixed(1)}" y1="${padT}" x2="${last[0].toFixed(1)}" y2="${H - padB}" stroke="var(--faint)" stroke-width="1" stroke-dasharray="2 2"/>
      <circle id="cuims-dot" cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3.2" fill="var(--fg)"/>
      ${xTicks}
      <g id="cuims-hits"></g>
    `;

    const hits = svgEl.querySelector("#cuims-hits");
    const guide = svgEl.querySelector("#cuims-guide");
    const dot = svgEl.querySelector("#cuims-dot");
    const stepW = (W - padL - padR) / pts.length;

    pts.forEach((p, i) => {
      const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      r.setAttribute("x", (coords[i][0] - stepW / 2).toFixed(1));
      r.setAttribute("y", padT);
      r.setAttribute("width", stepW.toFixed(1));
      r.setAttribute("height", H - padT - padB);
      r.setAttribute("fill", "transparent");
      r.style.cursor = "crosshair";
      r.addEventListener("mouseenter", () => {
        guide.setAttribute("x1", coords[i][0].toFixed(1));
        guide.setAttribute("x2", coords[i][0].toFixed(1));
        dot.setAttribute("cx", coords[i][0].toFixed(1));
        dot.setAttribute("cy", coords[i][1].toFixed(1));
        hoverEl.textContent = `${p.d} · ${p.u} weekly users`;
      });
      hits.appendChild(r);
    });

    const renderBreak = (elId, title, rows) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.innerHTML = `<div class="break-title"><span>${title}</span><span class="mono-meta">30d</span></div>` +
        rows.map((r) => `<div class="bar-row"><span class="bar-lbl">${r.label}</span><span class="bar-track"><i style="width:${r.pct}%"></i></span><span class="bar-val">${r.pct}%</span></div>`).join("");
    };
    renderBreak("cuims-os", "Weekly users by OS", T.osBreakdown);
    renderBreak("cuims-region", "Weekly users by region", T.regionBreakdown);
  }

  // Open Source flush expandable rows
  const ossWrap = document.getElementById("oss-entries");
  D.ossRepos.forEach((o, i) => {
    const det = document.createElement("details");
    det.className = "entry";
    if (i === 0) det.open = true;
    const prs = o.highlights.length
      ? `<ul class="pr-links">${o.highlights
          .map((p) => `<li><a href="${p.url}" target="_blank" rel="noopener"><span class="pr-id">#${p.num}</span>${p.title}</a></li>`)
          .join("")}</ul>`
      : "";
    det.innerHTML = `
      <summary>
        <div class="entry-main">
          <div class="entry-title-row">
            <span class="entry-title">${o.repo}</span>
            <span class="entry-meta">${o.merged} merged · ${o.lang}</span>
          </div>
          <span class="entry-sub">${o.summary}</span>
        </div>
        <div class="entry-right">
          <svg class="icon entry-chev" aria-hidden="true"><use href="#i-chev"/></svg>
        </div>
      </summary>
      <div class="entry-body">
        ${prs}
        <div class="entry-foot">
          <span class="mono-meta">${o.merged} pull request${o.merged > 1 ? "s" : ""} merged</span>
          <div class="ext-links">
            <a href="${o.url}" target="_blank" rel="noopener">View on GitHub ↗</a>
          </div>
        </div>
      </div>
    `;
    ossWrap.appendChild(det);
  });

  // Projects flush expandable rows
  const projWrap = document.getElementById("project-entries");
  D.projects.forEach((p, i) => {
    const det = document.createElement("details");
    det.className = "entry";
    if (i === 0 || i === 3) det.open = true;
    const storeLink = p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener">${p.liveLabel || "Live ↗"}</a>` : "";
    det.innerHTML = `
      <summary>
        <div class="entry-main">
          <div class="entry-title-row">
            <span class="entry-title">${p.name}</span>
            <span class="entry-meta">${p.metric}</span>
          </div>
          <span class="entry-sub">${p.summary}</span>
        </div>
        <div class="entry-right">
          <span class="mono-meta">${p.year}</span>
          <svg class="icon entry-chev" aria-hidden="true"><use href="#i-chev"/></svg>
        </div>
      </summary>
      <div class="entry-body">
        <ul class="entry-bullets">
          <li><strong>Problem:</strong> ${p.silentFailure}</li>
          <li><strong>Architecture:</strong> ${p.invariant}</li>
        </ul>
        <div class="entry-foot">
          <div class="tags">${p.stack.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <div class="ext-links">
            ${storeLink}
            <a href="${p.url}" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
        </div>
      </div>
    `;
    projWrap.appendChild(det);
  });

  // Stack
  const stackWrap = document.getElementById("stack-groups");
  D.stack.forEach((g) => {
    const div = document.createElement("div");
    div.className = "stack-group";
    div.innerHTML = `<h3>${g.group}</h3><div class="tags">${g.items.map((x) => `<span class="tag">${x}</span>`).join("")}</div>`;
    stackWrap.appendChild(div);
  });

  // Honors
  const honorsWrap = document.getElementById("honors-list");
  D.honors.forEach((h) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="honor-title">${h.title}</span>
      <span class="mono-meta">${h.date}</span>
      <span class="honor-detail">${h.detail}</span>
    `;
    honorsWrap.appendChild(li);
  });

  // Two-state system-aware theme toggle
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeBtn = document.getElementById("theme-toggle");
  const mqDark = window.matchMedia("(prefers-color-scheme: dark)");

  function resolved() {
    if (metaScheme.content === "dark" || metaScheme.content === "light") return metaScheme.content;
    return mqDark.matches ? "dark" : "light";
  }
  themeBtn.addEventListener("click", () => {
    const next = resolved() === "dark" ? "light" : "dark";
    const sys = mqDark.matches ? "dark" : "light";
    if (next === sys) {
      try { localStorage.removeItem("arsh-theme"); } catch (e) {}
      metaScheme.content = "light dark";
    } else {
      try { localStorage.setItem("arsh-theme", next); } catch (e) {}
      metaScheme.content = next;
    }
  });

  // Command menu (⌘K)
  const dialog = document.getElementById("cmdk");
  const input = document.getElementById("cmdk-input");
  const list = document.getElementById("cmdk-list");
  const openBtn = document.getElementById("cmd-open");

  const entries = [
    { label: "RL Environments Portfolio", meta: "Opus 5.5 high: 24–31%", href: "https://arshgill01.github.io/rl-environments/", ext: true },
    { label: "About", meta: "Section", href: "#about", ext: false },
    { label: "Open Source (41 merged)", meta: "Section", href: "#oss", ext: false },
    { label: "Projects", meta: "Section", href: "#projects", ext: false },
    { label: "Honors & Rankings", meta: "Section", href: "#honors", ext: false },
    ...D.projects.map((p) => ({ label: p.name, meta: p.metric, href: p.url, ext: true })),
    ...D.ossRepos.map((o) => ({ label: o.repo, meta: `${o.merged} merged`, href: o.url, ext: true })),
    { label: "GitHub Profile", meta: "@Arshgill01", href: D.github, ext: true },
    { label: "X / Twitter", meta: "@clasher11102", href: D.twitter, ext: true }
  ];

  function renderCmd(q) {
    const term = (q || "").trim().toLowerCase();
    const hits = term ? entries.filter((e) => (e.label + " " + e.meta).toLowerCase().includes(term)) : entries;
    list.innerHTML = hits
      .map(
        (e) =>
          `<li><a href="${e.href}" ${e.ext ? 'target="_blank" rel="noopener"' : ""}><span>${e.label}</span><span class="mono-meta">${e.meta}</span></a></li>`
      )
      .join("");
    list.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", () => dialog.close());
    });
  }
  renderCmd("");

  input.addEventListener("input", () => renderCmd(input.value));
  openBtn.addEventListener("click", () => {
    input.value = "";
    renderCmd("");
    dialog.showModal();
  });
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else {
        input.value = "";
        renderCmd("");
        dialog.showModal();
      }
    }
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let downOut = false;
    dialog.addEventListener("pointerdown", (e) => { downOut = outside(e); });
    dialog.addEventListener("pointerup", (e) => { if (downOut && outside(e)) dialog.close(); });
  }
})();
