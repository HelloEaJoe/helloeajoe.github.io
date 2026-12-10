(() => {
  const body = document.body;
  const switcher = document.querySelector(".language-switch");
  const menuButton = document.querySelector(".menu-button");
  const nav = document.querySelector(".nav");

  function setLanguage(language) {
    const isChinese = language === "zh";
    document.documentElement.lang = isChinese ? "zh-CN" : "en";
    document.querySelectorAll(".en").forEach((el) => { el.hidden = isChinese; });
    document.querySelectorAll(".zh").forEach((el) => { el.hidden = !isChinese; });
    if (switcher) switcher.setAttribute("aria-label", isChinese ? "Switch to English" : "切换为中文");
    document.title = isChinese ? "王一洲 — 个人学术主页" : "Yizhou Wang — Academic Website";
  }

  if (switcher) {
    switcher.addEventListener("click", () => {
      const current = document.documentElement.lang === "zh-CN" ? "zh" : "en";
      setLanguage(current === "en" ? "zh" : "en");
    });
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  setLanguage("en");
})();
