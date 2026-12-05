(() => {
  const root = document.documentElement;
  const themes = ["dark", "light", "sepia", "deuteranopia"];
  const fontScales = [0.85, 1, 1.15, 1.3, 1.45];
  const storedTheme = localStorage.getItem("the-netgame-theme");
  const theme = themes.includes(storedTheme) ? storedTheme : "dark";
  const storedFontIndex = localStorage.getItem("the-netgame-font-size");
  const parsedFontIndex = storedFontIndex === null ? 1 : Number(storedFontIndex);
  const fontIndex = Number.isInteger(parsedFontIndex)
    && parsedFontIndex >= 0
    && parsedFontIndex < fontScales.length
    ? parsedFontIndex
    : 1;
  const picker = document.querySelector(".accessibility-picker");
  const toggle = document.querySelector(".accessibility-toggle");
  const menu = document.querySelector("#accessibility-menu");
  const fontInput = document.querySelector("#accessibility-font-size");
  const fontValue = document.querySelector("#accessibility-font-value");
  const themeInputs = document.querySelectorAll('input[name="accessibility-theme"]');

  function applyTheme(selectedTheme) {
    root.dataset.theme = selectedTheme;
    localStorage.setItem("the-netgame-theme", selectedTheme);
    themeInputs.forEach((input) => {
      input.checked = input.value === selectedTheme;
    });
  }

  function applyFontSize(selectedIndex) {
    const scale = fontScales[selectedIndex];
    root.style.setProperty("--font-scale", String(scale));
    if (fontInput) fontInput.value = String(selectedIndex);
    if (fontValue) {
      fontValue.textContent = `${Math.round(scale * 100)}%`;
      fontValue.setAttribute("aria-label", `${window.netgameI18n.t("fontSize")}: ${fontValue.textContent}`);
    }
    if (fontInput) fontInput.setAttribute("aria-valuetext", `${Math.round(scale * 100)}%`);
    localStorage.setItem("the-netgame-font-size", String(selectedIndex));
  }

  applyTheme(theme);
  applyFontSize(fontIndex);

  if (!picker || !toggle || !menu) return;

  toggle.addEventListener("click", () => {
    menu.hidden = !menu.hidden;
    toggle.setAttribute("aria-expanded", String(!menu.hidden));
    if (!menu.hidden && fontInput) fontInput.focus();
  });

  themeInputs.forEach((input) => {
    input.addEventListener("change", () => {
      if (input.checked) applyTheme(input.value);
    });
  });

  if (fontInput) {
    fontInput.addEventListener("input", () => {
      applyFontSize(Number(fontInput.value));
    });
  }

  document.addEventListener("click", (event) => {
    if (!picker.contains(event.target)) {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
})();
