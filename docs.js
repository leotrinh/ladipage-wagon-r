(() => {
  const root = document.documentElement, $ = (s) => document.querySelector(s);
  const lb = $("#langBtn"), setBtn = () => (lb.textContent = root.lang === "vi" ? "EN" : "VI");
  setBtn();
  lb.onclick = () => { root.lang = root.lang === "vi" ? "en" : "vi"; localStorage.setItem("wr-lang", root.lang); setBtn(); };
  $("#themeBtn").onclick = () => { root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light"; localStorage.setItem("wr-theme", root.dataset.theme); };
  const sb = $("#sideBtn"), side = $("#side");
  sb.onclick = () => { const o = side.classList.toggle("open"); sb.setAttribute("aria-expanded", String(o)); };
})();
