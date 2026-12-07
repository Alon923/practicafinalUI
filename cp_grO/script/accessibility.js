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

  function addDeuteranopiaImageFilter() {
    const namespace = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(namespace, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden");

    const definitions = document.createElementNS(namespace, "defs");
    const filter = document.createElementNS(namespace, "filter");
    filter.setAttribute("id", "deuteranopia-image-correction");
    filter.setAttribute("color-interpolation-filters", "linearRGB");

    const colorMatrix = document.createElementNS(namespace, "feColorMatrix");
    colorMatrix.setAttribute("type", "matrix");
    // Viénot 1999 daltonization matrix, defined in linear RGB.
    colorMatrix.setAttribute("values", `
      0.79507 0.20492 0 0 0
      0 1 0 0 0
      -0.20492 0.20492 1 0 0
      0 0 0 1 0
    `);

    filter.append(colorMatrix);
    definitions.append(filter);
    svg.append(definitions);
    document.body.prepend(svg);
  }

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

    const creature = document.createElement("button");
    creature.type = "button";
    creature.className = "sepia-surprise-creature";
    creature.setAttribute("aria-label", window.netgameI18n.t("sepiaSurpriseCancel"));
    const creatureImage = document.createElement("img");
    creatureImage.src = "../images/pngtree-cuttlefish-squid-sea-sepia-png-image_12683119-4274957404.png";
    creatureImage.alt = "";
    creatureImage.draggable = false;
    creature.append(creatureImage);
    creature.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      clearSepiaSurprise();
    });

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

  addDeuteranopiaImageFilter();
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
