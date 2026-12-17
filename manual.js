(() => {
  "use strict";
  function init(root) {
    if (root.dataset.navReady) return;
    const radios = [...root.querySelectorAll(".nt-radio")];
    const nav = root.querySelector(".nt-nav");
    const toggle = root.querySelector(".nt-menu-toggle");
    if (!radios.length || !nav || !toggle) return;
    root.dataset.navReady = "true";
    const links = [...nav.querySelectorAll("[data-tab]")];
    const initial = radios.find(r => r.checked) || radios[0];
    const current = toggle.querySelector("[data-current]");
    const find = id => radios.find(r => r.id === id);
    const close = () => toggle.setAttribute("aria-expanded", "false");
    const activate = (radio, updateHash = false) => {
      if (!radio) return;
      radio.checked = true;
      for (const link of links) {
        if (link.dataset.tab === radio.id) {
          link.setAttribute("aria-current","page");
          if (current) current.textContent = link.textContent.trim();
        } else link.removeAttribute("aria-current");
      }
      if (updateHash && location.hash !== "#" + radio.id) history.pushState(null,"","#" + radio.id);
      close();
    };
    const fromHash = () => {
      let id = location.hash.slice(1);
      try { id = decodeURIComponent(id); } catch { return; }
      activate(find(id) || (id ? radios.find(r => r.checked) : initial));
    };
    nav.addEventListener("click", e => {
      const link = e.target.closest("a[data-tab]");
      if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const radio = find(link.dataset.tab);
      if (!radio) return;
      e.preventDefault();
      activate(radio,true);
      root.scrollIntoView({block:"start",behavior:"instant"}); if(getComputedStyle(toggle).display!=="none")toggle.focus({preventScroll:true});
    });
    toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") !== "true")));
    root.addEventListener("keydown", e => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { close(); toggle.focus(); }
    });
    radios.forEach(r => r.addEventListener("change", () => {if(r.checked)activate(r,true);}));
    window.addEventListener("hashchange",fromHash);
    window.addEventListener("popstate",fromHash);
    fromHash();
    // A native fragment jump targets the hidden radio and can leave the
    // mobile menu above the viewport on direct links. Align after load.
    const alignInitialTab = () => {
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      if (find(id)) requestAnimationFrame(() => root.scrollIntoView({block:"start",behavior:"instant"}));
    };
    if (document.readyState === "complete") alignInitialTab();
    else window.addEventListener("load",alignInitialTab,{once:true});
  }
  const start = () => document.querySelectorAll(".nt-manual").forEach(init);
  if(document.readyState === "loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();

