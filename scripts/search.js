function normalizeSearchText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function getArticleSearchScore(article, query, tokens) {
  const localized = window.netgameI18n.localizeArticle(article);
  const english = article.translations && article.translations.en;
  const tagText = article.tags
    .map((tag) => `${tag} ${window.netgameI18n.translateTag(tag)}`)
    .join(" ");
  const candidates = [
    { value: localized.title, weight: 20, type: "title" },
    { value: article.title, weight: 20, type: "title" },
    { value: english && english.title, weight: 20, type: "title" },
    { value: localized.category, weight: 12, type: "other" },
    { value: article.category, weight: 12, type: "other" },
    { value: tagText, weight: 12, type: "other" },
    { value: localized.summary, weight: 8, type: "summary" },
    { value: article.summary, weight: 8, type: "summary" },
    { value: english && english.summary, weight: 8, type: "summary" },
    { value: article.author, weight: 4, type: "other" },
    { value: localized.body.join(" "), weight: 2, type: "other" },
    { value: article.body.join(" "), weight: 2, type: "other" },
    { value: english && english.body.join(" "), weight: 2, type: "other" }
  ];
  const fields = [];
  const seenFields = new Set();

  candidates.forEach((candidate) => {
    const value = normalizeSearchText(candidate.value);
    const key = `${candidate.type}:${value}`;
    if (value && !seenFields.has(key)) {
      seenFields.add(key);
      fields.push({ value, weight: candidate.weight, type: candidate.type });
    }
  });

  let score = 0;
  let matchedTokens = 0;
  tokens.forEach((token) => {
    let bestTokenScore = 0;
    fields.forEach((field) => {
      if (field.value.includes(token)) {
        bestTokenScore = Math.max(bestTokenScore, field.weight);
      }
    });
    if (bestTokenScore > 0) {
      score += bestTokenScore;
      matchedTokens += 1;
    }
  });

  if (matchedTokens !== tokens.length) return 0;
  score += 15 * tokens.length;

  const titleFields = fields.filter((field) => field.type === "title");
  if (titleFields.some((field) => field.value === query)) score += 120;
  else if (titleFields.some((field) => field.value.includes(query))) score += 70;

  const summaryFields = fields.filter((field) => field.type === "summary");
  if (summaryFields.some((field) => field.value.includes(query))) score += 25;

  return score;
}

const searchButton = document.querySelector(".search-button");
const searchPanel = document.querySelector("#site-search-panel");
const searchInput = document.querySelector("#site-search-input");
const searchResults = document.querySelector("#search-results");

if (searchButton && searchPanel && searchInput && searchResults) {
  let matchingArticles = [];

  function displayMessage(message) {
    const paragraph = document.createElement("p");
    paragraph.className = "search-empty";
    paragraph.textContent = message;
    searchResults.replaceChildren(paragraph);
  }

  function renderSearchResults() {
    const query = normalizeSearchText(searchInput.value.trim());
    const tokens = query.split(/\s+/).filter((token) => token.length >= 2);
    searchResults.replaceChildren();

    if (!tokens.length) {
      matchingArticles = [];
      displayMessage(window.netgameI18n.t("searchPrompt"));
      return;
    }

    matchingArticles = articles
      .map((article) => ({
        article,
        score: getArticleSearchScore(article, query, tokens)
      }))
      .filter((result) => result.score > 0)
      .sort((first, second) =>
        second.score - first.score
        || Date.parse(second.article.createdAt) - Date.parse(first.article.createdAt)
      )
      .slice(0, 5)
      .map((result) => result.article);

    if (!matchingArticles.length) {
      displayMessage(window.netgameI18n.t("searchNoResults"));
      return;
    }

    matchingArticles.forEach((article) => {
      const localized = window.netgameI18n.localizeArticle(article);
      const link = document.createElement("a");
      link.className = "search-result";
      link.href = `noticias.html?id=${encodeURIComponent(article.id)}`;

      const category = document.createElement("span");
      category.className = "search-result-category";
      category.textContent = localized.category;

      const title = document.createElement("span");
      title.className = "search-result-title";
      title.textContent = localized.title;

      const summary = document.createElement("p");
      summary.className = "search-result-summary";
      summary.textContent = localized.summary;

      link.append(category, title, summary);
      searchResults.append(link);
    });
  }

  searchButton.addEventListener("click", () => {
    searchPanel.hidden = !searchPanel.hidden;
    searchButton.setAttribute("aria-expanded", String(!searchPanel.hidden));
    if (!searchPanel.hidden) {
      renderSearchResults();
      searchInput.focus();
    }
  });

  searchInput.addEventListener("input", renderSearchResults);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && matchingArticles.length) {
      window.location.href = `noticias.html?id=${encodeURIComponent(matchingArticles[0].id)}`;
    }
  });

  document.addEventListener("click", (event) => {
    if (!searchPanel.contains(event.target) && event.target !== searchButton) {
      searchPanel.hidden = true;
      searchButton.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !searchPanel.hidden) {
      searchPanel.hidden = true;
      searchButton.setAttribute("aria-expanded", "false");
      searchButton.focus();
    }
  });
}
