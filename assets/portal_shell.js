/* Unified Header, Subnav, Lightbox & Footer Shell for Global Ungulate Migration Portal */
window.PortalShell = (function () {
  const PAGES = [
    { id: "home", href: "index.html", label: "研究总览" },
    { id: "interactive", href: "interactive.html", label: "GPS与交互地图" },
    { id: "manuscript", href: "manuscript.html", label: "在线共享文稿" },
    { id: "collaborators", href: "collaborators.html", label: "国际合作团队" },
    { id: "database", href: "database.html", label: "数据核查目录" }
  ];

  const EMAIL = "chenchen.ding@pku.edu.cn";
  const WPS_URL = "https://www.kdocs.cn/l/ce1nY5TzIn7p";
  const VERSION = "v30（2026-12-15）";

  const BRAND_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 17c4-2 6-8 10-8s5 4 8 2"/><circle cx="5" cy="16" r="1.6" fill="currentColor"/><circle cx="13" cy="9" r="1.6" fill="currentColor"/><circle cx="20" cy="11" r="1.6" fill="currentColor"/>
  </svg>`;

  function mountHeader(activeId, subnavItems) {
    const host = document.getElementById("portal-header");
    if (!host) return;
    const navHtml = PAGES.map(p =>
      `<a href="${p.href}"${p.id === activeId ? ' aria-current="page"' : ""}>${p.label}</a>`
    ).join("");
    const subHtml = (subnavItems && subnavItems.length)
      ? `<nav class="subnav" aria-label="本页目录"><div class="wrap">${subnavItems.map(s => `<a href="#${s[0]}">${s[1]}</a>`).join("")}</div></nav>`
      : "";
    host.innerHTML = `<header class="sitebar">
      <div class="wrap">
        <a class="brand" href="index.html">
          <span class="brand-mark">${BRAND_SVG}</span>
          <span>
            <b>全球有蹄类迁徙保护研究</b>
            <small>Global Ungulate Migration Conservation · Working Portal</small>
          </span>
        </a>
        <nav class="mainnav" aria-label="主导航">${navHtml}</nav>
        <span class="status-pill" title="未发表在研工作稿件">拟冲击 Science / PNAS · v30</span>
      </div>
      ${subHtml}
    </header>`;

    if (subnavItems && subnavItems.length && "IntersectionObserver" in window) {
      const links = [...host.querySelectorAll(".subnav a")];
      const byId = Object.fromEntries(links.map(a => [a.hash.slice(1), a]));
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          links.forEach(a => a.classList.remove("on"));
          const a = byId[e.target.id];
          if (a) a.classList.add("on");
        });
      }, { rootMargin: "-120px 0px -65% 0px" });
      Object.keys(byId).forEach(id => {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      });
    }
  }

  function mountFooter() {
    const host = document.getElementById("portal-footer");
    if (!host) return;
    const pageLinks = PAGES.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join("");
    host.innerHTML = `<footer class="site" id="contact">
      <div class="wrap">
        <div class="fgrid">
          <div>
            <p class="label">Contact · 协作联系</p>
            <span class="name">丁晨晨（Chenchen Ding）</span>
            <p>北京大学 — 国际应用系统分析研究所（IIASA）联合培养国际博士后</p>
            <p style="margin-top:4px;color:var(--muted)">欢迎就美西、欧亚、非洲与青藏高原有蹄类 GPS 追踪共享、跨境保护政策评估及拟投稿件审阅开展合作交流。</p>
            <div class="flines">
              <div class="fline">
                <span class="k">机构邮箱</span>
                <a class="v" href="mailto:${EMAIL}">${EMAIL}</a>
                <button class="cp-btn" type="button" data-copy="${EMAIL}">复制</button>
              </div>
              <div class="fline">
                <span class="k">在线审阅稿</span>
                <a class="v" href="${WPS_URL}" target="_blank" rel="noopener">WPS 云文档 · Science v30（ce1nY5TzIn7p）</a>
                <button class="cp-btn" type="button" data-copy="${WPS_URL}">复制</button>
              </div>
              <div class="fline">
                <span class="k">学术主页</span>
                <a class="v" href="https://dingchenchen6.github.io/chenchen-ding/" target="_blank" rel="noopener">dingchenchen6.github.io/chenchen-ding</a>
                <button class="cp-btn" type="button" data-copy="https://dingchenchen6.github.io/chenchen-ding/">复制</button>
              </div>
            </div>
          </div>
          <div>
            <p class="label">Pages · 门户页面</p>
            <ul class="flinks">
              ${pageLinks}
              <li><a href="${WPS_URL}" target="_blank" rel="noopener">打开 WPS 协同文稿 ↗</a></li>
            </ul>
          </div>
          <div>
            <p class="label">Manuscript Status · 工作稿状态</p>
            <dl class="fver">
              <dt>当前版本</dt><dd class="num">${VERSION}</dd>
              <dt>拟投目标</dt><dd>冲刺 <i>Science</i> / <i>PNAS</i>（兼备 <i>NEE</i>）</dd>
              <dt>核心样本</dt><dd class="num">203 种 · 274 群 · 1,088 条 Movebank 实轨</dd>
              <dt>审阅状态</dt><dd>合作者内审与国际团队邀约阶段</dd>
            </dl>
          </div>
        </div>
        <div class="fine">
          <p><b>未发表工作稿声明：</b>本站展示内容为正在筹备冲击 <i>Science</i> / <i>PNAS</i> 的未发表在研工作稿件（Working Manuscript, v30），仅供合作者审阅、数据核查与学术邀约交流使用，未经许可请勿外传或引用。</p>
          <p><b>数据与敏感位置说明：</b>本公开展示站仅呈现聚合级统计结果、公开 CC0 样例轨迹与受控 WPS 在线文稿入口，不直接上传未发表完整投稿包与受限保护物种精确敏感坐标。</p>
          <p><b>资助依托：</b>国家自然科学基金青年科学基金项目（C 类）（32602379）；北京市自然科学基金青年 C 类项目（5264031）。</p>
        </div>
      </div>
    </footer>`;

    host.querySelectorAll("[data-copy]").forEach(btn => {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          const old = btn.textContent;
          btn.textContent = "已复制";
          setTimeout(() => { btn.textContent = old; }, 1500);
        } catch (e) {
          btn.textContent = "请手动复制";
        }
      });
    });
  }

  function setupLightbox() {
    let box = document.getElementById("portal-lightbox");
    if (!box) {
      box = document.createElement("div");
      box.id = "portal-lightbox";
      box.className = "lightbox";
      box.innerHTML = `<div class="lightbox-inner"><img id="lb-img" alt=""><div class="lightbox-cap" id="lb-cap"></div></div>`;
      document.body.appendChild(box);
      box.addEventListener("click", () => box.classList.remove("open"));
      document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("open"); });
    }
    window.openLightbox = function (src, caption) {
      document.getElementById("lb-img").src = src;
      document.getElementById("lb-cap").textContent = caption || "";
      box.classList.add("open");
    };
  }

  return { mountHeader, mountFooter, setupLightbox, WPS_URL };
})();
