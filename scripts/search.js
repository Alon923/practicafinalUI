function normalizeSearchText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function getHighlightRanges(text, tokens) {
  const sourceOffsets = [];
  let normalized = "";
  let sourceIndex = 0;

  while (sourceIndex < text.length) {
    const character = String.fromCodePoint(text.codePointAt(sourceIndex));
    const start = sourceIndex;
    sourceIndex += character.length;
    const normalizedCharacter = normalizeSearchText(character);
    for (const normalizedUnit of normalizedCharacter) {
      normalized += normalizedUnit;
      sourceOffsets.push({ start, end: sourceIndex });
    }
  }

  const ranges = [];
  tokens.forEach((token) => {
    let searchIndex = 0;
    let matchIndex = normalized.indexOf(token, searchIndex);

    while (matchIndex !== -1) {
      const start = sourceOffsets[matchIndex];
      const end = sourceOffsets[matchIndex + token.length - 1];
      if (start && end) ranges.push({ start: start.start, end: end.end });
      searchIndex = matchIndex + token.length;
      matchIndex = normalized.indexOf(token, searchIndex);
    }
  });

  ranges.sort((first, second) => first.start - second.start || first.end - second.end);
  return ranges.reduce((merged, range) => {
    const previous = merged[merged.length - 1];
    if (previous && range.start <= previous.end) {
      previous.end = Math.max(previous.end, range.end);
    } else {
      merged.push(range);
    }
    return merged;
  }, []);
}

function appendHighlightedText(element, text, tokens) {
  const source = String(text || "");
  const ranges = getHighlightRanges(source, tokens);
  let currentIndex = 0;

  ranges.forEach((range) => {
    if (range.start > currentIndex) {
      element.append(document.createTextNode(source.slice(currentIndex, range.start)));
    }
    const highlight = document.createElement("mark");
    highlight.className = "search-highlight";
    highlight.textContent = source.slice(range.start, range.end);
    element.append(highlight);
    currentIndex = range.end;
  });

  if (currentIndex < source.length) {
    element.append(document.createTextNode(source.slice(currentIndex)));
  }
}

function getSearchResultSummary(localized, tokens) {
  if (tokens.some((token) => normalizeSearchText(localized.summary).includes(token))) {
    return localized.summary;
  }

  const paragraph = localized.body.find((item) =>
    tokens.some((token) => normalizeSearchText(item).includes(token))
  );
  if (!paragraph) return localized.summary;

  const firstRange = getHighlightRanges(paragraph, tokens)[0];
  if (!firstRange) return paragraph;

  const start = Math.max(0, firstRange.start - 50);
  const end = Math.min(paragraph.length, firstRange.end + 90);
  return `${start > 0 ? "…" : ""}${paragraph.slice(start, end)}${end < paragraph.length ? "…" : ""}`;
}

function getArticleSearchScore(article, query, tokens) {
  const localized = window.netgameI18n.localizeArticle(article);
  const tagText = article.tags
    .map((tag) => window.netgameI18n.translateTag(tag))
    .join(" ");
  const candidates = [
    { value: localized.title, weight: 20, type: "title" },
    { value: localized.category, weight: 12, type: "other" },
    { value: tagText, weight: 12, type: "other" },
    { value: localized.summary, weight: 8, type: "summary" },
    { value: article.author, weight: 4, type: "other" },
    { value: localized.body.join(" "), weight: 2, type: "other" },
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
      appendHighlightedText(category, localized.category, tokens);

      const matchingTags = article.tags
        .map((tag) => window.netgameI18n.translateTag(tag))
        .filter((tag) => tokens.some((token) => normalizeSearchText(tag).includes(token)));
      if (matchingTags.length) {
        const tags = document.createElement("span");
        tags.className = "search-result-match";
        matchingTags.forEach((tag, index) => {
          if (index) tags.append(document.createTextNode(", "));
          appendHighlightedText(tags, tag, tokens);
        });
        link.append(category, tags);
      } else {
        link.append(category);
      }

      if (tokens.some((token) => normalizeSearchText(article.author).includes(token))) {
        const author = document.createElement("span");
        author.className = "search-result-match";
        appendHighlightedText(author, article.author, tokens);
        link.append(author);
      }

      const title = document.createElement("span");
      title.className = "search-result-title";
      appendHighlightedText(title, localized.title, tokens);

      const summary = document.createElement("p");
      summary.className = "search-result-summary";
      appendHighlightedText(summary, getSearchResultSummary(localized, tokens), tokens);

      link.append(title, summary);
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
