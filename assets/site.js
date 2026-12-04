(function () {
  const supported = ["en", "zh-Hans"];
  const title = document.querySelector("title");
  const description = document.querySelector('meta[name="description"]');
  const englishTitle = document.title;
  const englishDescription = description.content;

  function normalizedLanguage(value) {
    if (!value) return null;
    const lower = value.toLowerCase();
    if (lower.startsWith("zh")) return "zh-Hans";
    if (lower.startsWith("en")) return "en";
    return null;
  }

  function selectedLanguage() {
    const fromQuery = normalizedLanguage(new URLSearchParams(window.location.search).get("lang"));
    if (fromQuery) return fromQuery;
    return normalizedLanguage(navigator.language) || "en";
  }

  function applyLanguage(language, updateURL) {
    const resolved = supported.includes(language) ? language : "en";
    const isChinese = resolved === "zh-Hans";
    document.documentElement.lang = resolved;
    document.title = isChinese && title.dataset.zhHans ? title.dataset.zhHans : englishTitle;
    description.content = isChinese && description.dataset.zhHans ? description.dataset.zhHans : englishDescription;
    document.querySelector(".language-switcher").setAttribute("aria-label", isChinese ? "语言" : "Language");

    document.querySelectorAll("[data-language]").forEach((section) => {
      section.hidden = section.dataset.language !== resolved;
    });

    document.querySelectorAll("[data-language-button]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.languageButton === resolved));
    });

    document.querySelectorAll("[data-language-link]").forEach((link) => {
      const target = new URL(link.getAttribute("href"), window.location.href);
      target.searchParams.set("lang", resolved);
      link.setAttribute("href", target.href);
    });

    if (updateURL) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", resolved);
      history.replaceState(null, "", url);
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-language-button]").forEach((button) => {
      button.addEventListener("click", () => applyLanguage(button.dataset.languageButton, true));
    });
    applyLanguage(selectedLanguage(), false);
  });
})();
