/* ==========================================================================
   Global Ungulate Migration Conservation Research Portal — Unified Shell
   Synchronized to Science Working Manuscript v37 (2026-12-18) & Slide Deck v40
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
            <span class="brand-logos" aria-label="北京大学与国际应用系统分析研究所标识">
              <img class="logo-pku" src="assets/brand/pku_logo_header.png" alt="北京大学徽标">
              <img class="logo-iiasa" src="assets/brand/iiasa_official_clean.png" alt="IIASA 徽标">
            </span>
            <span class="brand-text">
              <span class="brand-title">全球有蹄类迁徙保护研究</span>
              <span class="brand-sub">Global Ungulate Migration Conservation Portal</span>
            </span>
          </a>
          <nav class="main-nav" id="main-nav" aria-label="主导航">${navHtml}</nav>
          <div class="header-meta">
            <span class="status-pill" title="已同步至 2026-12-18 Science v37 与 36 页学术报告 v40">
              <span class="dot"></span>Science v37 · 2026-12-18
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
              <div class="footer-logos">
                <span class="footer-logo-badge"><img src="assets/brand/pku_logo_header.png" alt="北京大学"></span>
                <span class="footer-logo-badge"><img src="assets/brand/iiasa_official_clean.png" alt="IIASA"></span>
              </div>
              <h3>研究负责人与学术协作联系</h3>
              <p>
                <strong style="color:#FFFFFF;">丁晨晨（Chenchen Ding）</strong><br>
                北京大学 — 国际应用系统分析研究所（IIASA）国际联合博士后<br>
                合作导师：王志恒（北京大学）、Piero Visconti（IIASA）<br>
                校内邮箱：<a href="mailto:chenchen.ding@pku.edu.cn">chenchen.ding@pku.edu.cn</a><br>
                学术主页：<a href="https://dingchenchen6.github.io/chenchen-ding/" target="_blank" rel="noopener">dingchenchen6.github.io/chenchen-ding</a><br>
                ORCID：<a href="https://orcid.org/0000-0001-6706-7996" target="_blank" rel="noopener">0000-0001-6706-7996</a>
              </p>
            </div>
            <div>
              <h3>专题栏目与数据入口</h3>
              <ul>
                <li><a href="index.html">研究总览：危机背景、机理、框架与五大发现</a></li>
                <li><a href="interactive.html">GPS 与交互地图：卫星底图追踪与气候时空演进</a></li>
                <li><a href="manuscript.html">在线共享文稿：Science / PNAS v37 与 12 幅高清图件</a></li>
                <li><a href="collaborators.html">合作团队：国际拟邀核心学者与国内研究脉络</a></li>
                <li><a href="database.html">数据核查目录：274 群、18 跨境系统、36 文献与方法审计</a></li>
              </ul>
            </div>
            <div>
              <h3>未发表工作稿声明与数据溯源</h3>
              <p>
                本网站全部实证数值、图件与交互底表同步锁定至 <strong style="color:#FFFFFF;">Science 工作稿 v37（2026-12-18）</strong>与<strong style="color:#FFFFFF;">学术报告 v40（2026-12-18）</strong>。
              </p>
              <p style="margin-top:8px;">
                本站仅面向合作导师、同行专家与拟邀合作者提供文稿审阅、数据口径核查与方法透明审计，严禁未授权传播、二次抓取或正式发表前引用。
              </p>
              <p style="margin-top:10px;">
                <a href="https://www.kdocs.cn/l/ce1nY5TzIn7p" target="_blank" rel="noopener">WPS 在线协同文稿入口</a>
              </p>
            </div>
          </div>
          <div class="footer-bottom">
            <span>Global Ungulate Migration Conservation Research · Working Draft v37 / Deck v40 · Updated 2026-12-18</span>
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
