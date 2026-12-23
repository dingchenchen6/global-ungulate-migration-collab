/* ==========================================================================
   Global Ungulate Migration Conservation Research Portal — Unified Shell
   Synchronized to Science Working Manuscript v52 (2026-12-23) & Slide Deck v50
   ========================================================================== */
(function () {
  const NAV_ITEMS = [
    { key: "home", href: "index.html", zh: "研究总览" },
    { key: "interactive", href: "interactive.html", zh: "GPS与交互地图" },
    { key: "manuscript", href: "manuscript.html", zh: "在线共享文稿" },
    { key: "collaborators", href: "collaborators.html", zh: "合作团队" },
    { key: "database", href: "database.html", zh: "数据核查目录" }
  ];

  function mountHeader(activeKey, subLinks) {
    const host = document.getElementById("portal-header");
    if (!host) return;
    const navHtml = NAV_ITEMS.map(item =>
      `<a href="${item.href}" class="${item.key === activeKey ? "active" : ""}"${item.key === activeKey ? ' aria-current="page"' : ""}>${item.zh}</a>`
    ).join("");

    const subHtml = (subLinks && subLinks.length)
      ? `<div class="sub-nav"><div class="wrap sub-nav-inner"><span class="sub-nav-label">本页直达</span>${
          subLinks.map(([id, lbl]) => `<a href="#${id}">${lbl}</a>`).join("")
        }</div></div>`
      : "";

    host.innerHTML = `
      <header class="site-header">
        <div class="wrap header-main">
          <a class="brand" href="index.html">
            <span class="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
                <rect width="32" height="32" rx="7" fill="#1B4D42"/>
                <path d="M6 21.5c5-2 7-10.5 11-10.5s5 5.2 9 2.2" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
                <circle cx="6" cy="21.5" r="2" fill="#9ED6C3"/>
                <circle cx="26" cy="13.2" r="2" fill="#E8B78C"/>
              </svg>
            </span>
            <span class="brand-text">
              <span class="brand-title">全球有蹄类迁徙保护研究</span>
              <span class="brand-sub">Global Ungulate Migration Conservation Portal</span>
            </span>
          </a>
          <nav class="main-nav" id="main-nav" aria-label="主导航">${navHtml}</nav>
          <div class="header-meta">
            <span class="status-pill" title="已同步至 2026-12-23 Science v52 定稿与学术报告 v50">
              <span class="dot"></span>Science v52 · 2026-12-23
            </span>
            <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav">菜单</button>
          </div>
        </div>
        ${subHtml}
      </header>
    `;

    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
  }

  function mountFooter() {
    const host = document.getElementById("portal-footer");
    if (!host) return;
    host.innerHTML = `
      <footer class="site-footer" id="contact">
        <div class="wrap">
          <div class="footer-grid">
            <div>
              <h3>研究负责人与学术协作联系</h3>
              <p>
                <strong style="color:#FFFFFF;">丁晨晨（Chenchen Ding）</strong><br>
                国际联合博士后（生态学与全球生物多样性保护）<br>
                合作与学术指导：蒋志刚（中国科学院动物研究所）、李忠秋（南京大学）<br>
                联系邮箱：<a href="mailto:chenchen.ding@pku.edu.cn">chenchen.ding@pku.edu.cn</a><br>
                学术主页：<a href="https://dingchenchen6.github.io/chenchen-ding/" target="_blank" rel="noopener">dingchenchen6.github.io/chenchen-ding</a><br>
                ORCID：<a href="https://orcid.org/0000-0001-6706-7996" target="_blank" rel="noopener">0000-0001-6706-7996</a>
              </p>
            </div>
            <div>
              <h3>专题栏目与数据入口</h3>
              <ul>
                <li><a href="index.html">研究总览：危机背景、机理、框架与五大发现</a></li>
                <li><a href="interactive.html">GPS 与交互地图：卫星底图追踪与气候时空演进</a></li>
                <li><a href="manuscript.html">在线共享文稿：Science v52 定稿与 15 幅高清图件</a></li>
                <li><a href="collaborators.html">合作团队：国际拟邀核心学者与国内研究脉络</a></li>
                <li><a href="database.html">数据核查目录：Data S1（52 表）、274 群、18 跨境与方法审计</a></li>
              </ul>
            </div>
            <div>
              <h3>未发表工作稿声明与数据溯源</h3>
              <p>
                本网站全部实证数值、图件与交互底表已同步锁定至 <strong style="color:#FFFFFF;">Science 工作稿 v52（2026-12-23，WPS 云端 v61）</strong>与<strong style="color:#FFFFFF;">学术报告 v50（2026-12-23）</strong>。
              </p>
              <p style="margin-top:8px;">
                本站仅面向合作专家与拟邀国际合作团队提供文稿审阅、数据口径核查与方法透明审计，严禁未授权传播、二次抓取或正式发表前引用。
              </p>
              <p style="margin-top:10px;">
                <a href="https://www.kdocs.cn/l/ce1nY5TzIn7p" target="_blank" rel="noopener">WPS 在线协同文稿入口（v61）</a>
              </p>
            </div>
          </div>
          <div class="footer-bottom">
            <span>Global Ungulate Migration Conservation Research · Working Draft v52 / Deck v50 · Updated 2026-12-23</span>
            <span class="num">203 种 · 274 群 · 1,166 条四大洲 GPS 追踪 · 49 走廊 · 18 跨境系统</span>
          </div>
        </div>
      </footer>
    `;
  }

  function setupLightbox() {
    let modal = document.getElementById("portal-lightbox");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "portal-lightbox";
      modal.className = "lightbox";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "高清图件放大预览");
      modal.innerHTML = `
        <button class="lightbox-close" type="button" id="lb-close-btn">关闭 (Esc)</button>
        <div class="lightbox-inner">
          <img id="lb-img" src="" alt="">
          <div class="lightbox-cap" id="lb-cap"></div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal || e.target.id === "lb-close-btn") modal.classList.remove("open");
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") modal.classList.remove("open");
      });
    }
    const imgEl = document.getElementById("lb-img");
    const capEl = document.getElementById("lb-cap");
    document.querySelectorAll("[data-lightbox]").forEach(el => {
      el.style.cursor = "zoom-in";
      el.addEventListener("click", () => {
        imgEl.src = el.getAttribute("data-lightbox") || el.getAttribute("src");
        capEl.textContent = el.getAttribute("data-caption") || el.getAttribute("alt") || "";
        modal.classList.add("open");
      });
    });
  }

  window.PortalShell = { mountHeader, mountFooter, setupLightbox };
})();
