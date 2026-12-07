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
  const fontResetButton = document.querySelector("[data-font-size-reset]");
  const themeInputs = document.querySelectorAll('input[name="accessibility-theme"]');
  // Modo sepia sorpresa
  let sepiaSurpriseInterval = null;
  let activeSepiaSurprise = null;

  function clearSepiaSurprise() {
    if (!activeSepiaSurprise) return;

    const surprise = activeSepiaSurprise;
    activeSepiaSurprise = null;
    surprise.animation.cancel();
    surprise.target.classList.remove("sepia-surprise-target");
    surprise.layer.remove();
  }

  function updateSepiaSurpriseTimer() {
    if (sepiaSurpriseInterval !== null) {
      window.clearInterval(sepiaSurpriseInterval);
      sepiaSurpriseInterval = null;
    }

    if (root.dataset.theme === "sepia") {
      sepiaSurpriseInterval = window.setInterval(tryShowSepiaSurprise, 10000);
    }
  }

  function getVisibleLinks() {
    return Array.from(document.querySelectorAll("a[href]")).filter((link) => {
      const href = link.getAttribute("href");
      if (!href || href.trim() === "#" || link.hasAttribute("download") || link.target === "_blank") {
        return false;
      }

      let destination;
      try {
        destination = new URL(href, window.location.href);
      } catch {
        return false;
      }
      if (destination.origin !== window.location.origin || destination.href === window.location.href) {
        return false;
      }

      const rect = link.getBoundingClientRect();
      const style = window.getComputedStyle(link);
      return rect.width > 0
        && rect.height > 0
        && rect.bottom > 0
        && rect.right > 0
        && rect.top < window.innerHeight
        && rect.left < window.innerWidth
        && style.visibility !== "hidden"
        && style.display !== "none"
        && style.opacity !== "0"
        && !link.closest("[hidden]");
    });
  }

  function createSepiaSurprise(target) {
    const rect = target.getBoundingClientRect();
    const layer = document.createElement("div");
    layer.className = "sepia-surprise-layer";

    const creature = document.createElement("div");
    creature.className = "sepia-surprise-creature";
    creature.setAttribute("aria-hidden", "true");
    creature.innerHTML = `
      <svg viewBox="0 0 96 96" focusable="false">
        <g class="sepia-tentacles" fill="none" stroke="#67401f" stroke-linecap="round" stroke-width="5">
          <path d="M38 57c-7 7-19 6-21 17-2 9 10 12 17 4"/>
          <path d="M43 60c-5 10-13 12-10 22 3 8 14 6 18-2"/>
          <path d="M49 61c-2 11-2 16 5 22 6 6 14-1 11-8"/>
          <path d="M55 58c3 9 12 11 19 8 9-4 10 8 1 11"/>
          <path d="M34 55c-9 4-17 1-22 8"/>
          <path d="M61 53c7 5 16 4 22 0"/>
        </g>
        <path d="M34 22c8-8 22-10 33-3 10 7 11 21 7 33-4 12-15 18-26 19-12-2-23-9-26-21-3-11 3-22 12-28Z" fill="#d5a367" stroke="#67401f" stroke-width="3"/>
        <path d="M29 33c-9 3-12 13-7 24l8-5m40-20c10 3 13 13 8 24l-8-5" fill="#efcc92" stroke="#67401f" stroke-linejoin="round" stroke-width="2.5"/>
        <path d="M38 24c6-4 17-6 24-2m-27 8c7-4 18-5 28-2m-29 9c8-4 19-4 29-1" fill="none" stroke="#f2d5a6" stroke-linecap="round" stroke-width="2"/>
        <ellipse cx="65" cy="40" rx="8" ry="9" fill="#fff5df" stroke="#67401f" stroke-width="2"/>
        <ellipse cx="67" cy="40" rx="3" ry="5" fill="#30241a"/>
        <circle cx="68" cy="38" r="1.4" fill="#fff"/>
      </svg>`;

    const message = document.createElement("div");
    message.className = "sepia-surprise-message";
    message.setAttribute("role", "status");
    message.setAttribute("aria-live", "polite");
    message.setAttribute("aria-atomic", "true");

    const title = document.createElement("strong");
    title.textContent = window.netgameI18n.t("sepiaSurpriseTitle");
    const action = document.createElement("span");
    action.textContent = window.netgameI18n.t("sepiaSurpriseAction");
    const label = target.getAttribute("aria-label")
      || target.innerText
      || (target.querySelector("img") && target.querySelector("img").alt)
      || target.title
      || target.href;
    const destination = document.createElement("b");
    destination.textContent = label.trim().replace(/\s+/g, " ").slice(0, 100);
    message.append(title, action, destination);
    layer.append(creature, message);
    document.body.append(layer);

    const startX = 16;
    const startY = Math.max(12, window.innerHeight - 112);
    const endX = Math.min(Math.max(8, rect.left + rect.width / 2 - 40), window.innerWidth - 88);
    const endY = Math.min(Math.max(8, rect.top + rect.height / 2 - 40), window.innerHeight - 88);
    creature.style.left = `${startX}px`;
    creature.style.top = `${startY}px`;
    const deltaX = endX - startX;
    const deltaY = endY - startY;
    const animation = creature.animate([
      { transform: "translate3d(0, 0, 0) rotate(-18deg) scale(.55)", opacity: 0, offset: 0 },
      { transform: "translate3d(0, 0, 0) rotate(-8deg) scale(.7)", opacity: 1, offset: 0.12 },
      { transform: `translate3d(${deltaX * 0.45}px, ${deltaY * 0.45 - 48}px, 0) rotate(16deg) scale(1)`, opacity: 1, offset: 0.52 },
      { transform: `translate3d(${deltaX}px, ${deltaY}px, 0) rotate(0) scale(.9)`, opacity: 1, offset: 1 }
    ], { duration: 5000, easing: "ease-in-out", fill: "forwards" });

    return { layer, target, animation };
  }

  function tryShowSepiaSurprise() {
    if (root.dataset.theme !== "sepia" || document.visibilityState !== "visible" || Math.random() >= 0.1) {
      return;
    }

    const links = getVisibleLinks();
    if (links.length === 0) return;

    const target = links[Math.floor(Math.random() * links.length)];
    target.classList.add("sepia-surprise-target");
    const surprise = createSepiaSurprise(target);
    activeSepiaSurprise = surprise;
    surprise.animation.onfinish = () => {
      if (activeSepiaSurprise !== surprise) return;
      activeSepiaSurprise = null;
      surprise.target.classList.remove("sepia-surprise-target");
      surprise.layer.remove();
      surprise.target.click();
    };
  }
  // Fin Modo sepia sorpresa
  function applyTheme(selectedTheme) {
    root.dataset.theme = selectedTheme;
    localStorage.setItem("the-netgame-theme", selectedTheme);
    themeInputs.forEach((input) => {
      input.checked = input.value === selectedTheme;
    });
    // Modo sepia sorpresa
    if (selectedTheme !== "sepia") clearSepiaSurprise();
    updateSepiaSurpriseTimer();
    // Fin Modo sepia sorpresa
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

  if (fontResetButton) {
    fontResetButton.addEventListener("click", () => {
      applyFontSize(1);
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
