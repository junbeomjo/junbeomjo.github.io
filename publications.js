(() => {
  const featured = document.querySelector("[data-selected-papers]");
  const journals = document.querySelector("[data-journal-papers]");
  const manuscripts = document.querySelector("[data-review-papers]");
  const badges = {
    SCIE: "Science Citation Index Expanded",
    KCI: "Korean Citation Index",
    JSCE: "Japan Society of Civil Engineers",
  };

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function label(key) {
    const node = element("span");
    node.dataset.i18n = key;
    return node;
  }

  function article(paper, number) {
    const row = element("article", "publication-item");
    row.id = (featured ? "selected-" : "") + paper.id;
    row.dataset.paperId = paper.id;
    const index = number
      ? element("div", "publication-number", number)
      : element("div", "publication-year", paper.year);
    const content = element("div", "publication-content");
    row.append(index, content);

    const meta = element("p", "publication-meta");
    if (paper.underReview) {
      meta.append(paper.journal + " · ", label("underReviewStatus"));
    } else {
      meta.append(element("span", "", [paper.journal, paper.details].filter(Boolean).join(" · ")));
      if (!featured && paper.badge) {
        meta.classList.add("publication-meta-with-badge");
        const badge = element("span", "journal-index-badge journal-index-badge-" + paper.badge.toLowerCase(), paper.badge);
        badge.title = badges[paper.badge] || paper.badge;
        meta.append(badge);
      }
    }

    const title = element("h3");
    title.lang = "en";
    if (paper.doi) {
      const link = element("a", "", paper.title);
      link.href = "https://doi.org/" + paper.doi;
      link.target = "_blank";
      link.rel = "noreferrer";
      const arrow = element("span", "publication-arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      link.append(arrow);
      title.append(link);
    } else {
      row.classList.add("publication-item-no-link");
      title.textContent = paper.title;
    }

    const authors = element("p", "publication-authors");
    appendHighlightedAuthor(authors, paper.authors);
    if (paper.inKorean) authors.append(" · ", label("publishedInKorean"));
    content.append(meta, title, authors);

    if (featured && paper.finding) {
      content.append(element("p", "publication-finding"));
    }
    if (!featured && paper.corresponding) {
      const corresponding = element("p", "publication-corresponding");
      corresponding.append(label("correspondingAuthorLabel"), ": " + paper.corresponding);
      content.append(corresponding);
    }
    // The title and arrow share one link. The DOI remains selectable as plain text.
    if (paper.doi) content.append(element("span", "publication-doi", paper.doi));
    return row;
  }

  if (featured) {
    for (const id of window.featuredPaperIds) {
      const paper = window.crecsPapers.find(entry => entry.id === id);
      if (paper && !paper.underReview) featured.append(article(paper));
    }

    function updateFindings() {
      const lang = document.documentElement.lang;
      for (const finding of featured.querySelectorAll(".publication-finding")) {
        const id = finding.closest("[data-paper-id]").dataset.paperId;
        const paper = window.crecsPapers.find(entry => entry.id === id);
        finding.textContent = paper.finding[lang] || paper.finding.en;
      }
    }
    document.addEventListener("crecs:languagechange", updateFindings);
    updateFindings();
  }

  if (journals && manuscripts) {
    const published = window.crecsPapers.filter(p => !p.underReview).sort((a, b) => b.year - a.year);
    let list;
    published.forEach((paper, i) => {
      if (!i || paper.year !== published[i - 1].year) {
        const group = element("section", "publication-year-block");
        const heading = element("h3", "publication-year-heading", paper.year);
        heading.id = "journal-year-" + paper.year;
        group.setAttribute("aria-labelledby", heading.id);
        list = element("div", "publication-list");
        group.append(heading, list);
        journals.append(group);
      }
      list.append(article(paper, published.length - i));
    });

    for (const paper of window.crecsPapers.filter(p => p.underReview)) {
      manuscripts.append(article(paper));
    }
  }
})();
