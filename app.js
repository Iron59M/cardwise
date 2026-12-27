let GAMES = [];
let CATEGORIES = [];

const STORAGE_KEY = "cardwise-saved";

const state = {
  query: "",
  category: "All games",
  selected: null,
  savedOnly: false,
  saved: loadSaved(),
};

const app = document.getElementById("app");

function loadSaved() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistSaved() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved));
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function videoUrl(name) {
  return (
    "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(name + " card game rules how to play")
  );
}

function isSaved(name) {
  return state.saved.includes(name);
}

function toggleSaved(name) {
  state.saved = isSaved(name)
    ? state.saved.filter((item) => item !== name)
    : [...state.saved, name];
  persistSaved();
  render();
}

function resetHome() {
  state.selected = null;
  state.category = "All games";
  state.query = "";
  state.savedOnly = false;
  history.replaceState(null, "", location.pathname);
  render();
}

function openGame(game) {
  state.selected = game;
  history.replaceState(null, "", "#" + slugify(game.name));
  window.scrollTo(0, 0);
  render();
}

function visibleGames() {
  const query = state.query.trim().toLowerCase();
  return GAMES.filter((game) => {
    if (state.category !== "All games" && game.category !== state.category) return false;
    if (state.savedOnly && !isSaved(game.name)) return false;
    if (!query) return true;
    const haystack = [
      game.name,
      game.category,
      game.intro,
      game.players,
      game.difficulty,
      game.time,
      game.deck,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
}

function el(html) {
  const template = document.createElement("template");
  template.innerHTML = html.trim();
  return template.content.firstElementChild;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function listItems(items) {
  return items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function shell(main) {
  const savedCount = state.saved.length;
  return `
    <header class="topbar">
      <button class="brand" type="button" data-action="home">
        <span class="brand-mark">♠</span>
        <span>cardwise<span class="brand-dot">.</span></span>
      </button>
      <div class="top-links">
        <span class="top-note">THE CARD GAME COMPANION</span>
        <button class="saved-toggle ${state.savedOnly ? "active" : ""}" type="button" data-action="saved">
          <span>♡</span> Saved <b>${savedCount}</b>
        </button>
      </div>
    </header>
    <main>${main}</main>
    <footer>
      <button class="footer-brand" type="button" data-action="home">♠ cardwise.</button>
      <span>Made for the love of the game.</span>
      <span>${GAMES.length} games and counting <b>✦</b></span>
    </footer>
  `;
}

function homeView() {
  const games = visibleGames();
  const cards = games.length
    ? `<div class="game-grid">${games
        .map((game, index) => {
          const saved = isSaved(game.name);
          return `
            <article class="game-card" style="animation-delay:${(index % 8) * 35}ms">
              <button class="heart-button ${saved ? "chosen" : ""}" type="button" data-action="heart" data-name="${escapeHtml(game.name)}" aria-label="${saved ? "Remove from saved" : "Save game"}">${saved ? "♥" : "♡"}</button>
              <button class="game-card-main" type="button" data-action="open" data-name="${escapeHtml(game.name)}">
                <div class="game-art ${game.color}">
                  <span class="game-art-number">${String(index + 1).padStart(2, "0")}</span>
                  <span class="game-art-suit">${game.emoji}</span>
                  <span class="game-art-bottom">${escapeHtml(game.category.toUpperCase())}</span>
                  <span class="art-ring"></span>
                </div>
                <div class="game-info">
                  <div class="game-meta">
                    <span>${escapeHtml(game.category)}</span>
                    <span>◷ ${escapeHtml(game.time)}</span>
                  </div>
                  <h3>${escapeHtml(game.name)}</h3>
                  <p>${escapeHtml(game.intro)}</p>
                  <div class="card-footer">
                    <span>♙ ${escapeHtml(game.players)}</span>
                    <span class="learn-link">Learn rules <b>↗</b></span>
                  </div>
                </div>
              </button>
            </article>
          `;
        })
        .join("")}</div>`
    : `
      <div class="empty-state">
        <span>♧</span>
        <h3>No games found just yet</h3>
        <p>Try another search or choose a different category.</p>
        <button type="button" data-action="show-all">Show all games</button>
      </div>
    `;

  return `
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-line"></span> SHUFFLE UP SOMETHING GOOD</div>
        <h1>Every game has<br>a <em>story.</em></h1>
        <p>Discover the rules, learn the moves, and find your next favorite card game. From first shuffle to final hand.</p>
        <div class="hero-stats">
          <div><strong>${GAMES.length}+</strong><span>GAMES TO EXPLORE</span></div>
          <div><strong>All levels</strong><span>BEGINNER TO EXPERT</span></div>
          <div><strong>Free</strong><span>RULES &amp; VIDEO GUIDES</span></div>
        </div>
      </div>
      <div class="hero-art">
        <div class="sun-disc"></div>
        <div class="floating-card card-back"><div class="back-pattern">✳<br>♠<br>✳</div></div>
        <div class="floating-card card-front">
          <span class="card-corner">A<br>♠</span>
          <span class="card-center">♠</span>
          <span class="card-corner bottom">A<br>♠</span>
        </div>
        <div class="sparkle sparkle-one">✦</div>
        <div class="sparkle sparkle-two">✧</div>
        <div class="art-caption">GOOD CARDS.<br>GREAT COMPANY.</div>
      </div>
    </section>
    <section class="catalog">
      <div class="catalog-head">
        <div>
          <div class="eyebrow">THE COLLECTION</div>
          <h2>${state.savedOnly ? "Your saved games" : "Find your next game"}<span class="title-dot">.</span></h2>
          <p>${state.savedOnly ? "Your personal shortlist, ready for game night." : "Pick a game, learn the rules, and deal yourself in."}</p>
        </div>
        <a class="card-promo" href="https://www.amazon.co.uk/s?k=bicycle+playing+cards&amp;crid=1NXA14LHBTX4N&amp;sprefix=bicycle+play%2Caps%2C172&amp;ref=nb_sb_ss_mvt-t11-ranker_1_12" target="_blank" rel="noreferrer">
          <span class="promo-copy">
            <span class="promo-eyebrow">THE DECK WE’D DEAL</span>
            <span class="promo-title">Great games need <em>great cards.</em></span>
            <span class="promo-cta">Buy recommended cards <b>↗</b></span>
          </span>
          <span class="promo-fan" aria-hidden="true">
            <span class="promo-card promo-card-back"><span>✳<br>♠&#xFE0E;<br>✳</span></span>
            <span class="promo-card promo-card-king"><i>K<br>♥&#xFE0E;</i><b>♥&#xFE0E;</b></span>
            <span class="promo-card promo-card-ace"><i>A<br>♠&#xFE0E;</i><b>♠&#xFE0E;</b></span>
          </span>
        </a>
        <div class="game-count">
          <strong>${String(games.length).padStart(2, "0")}</strong>
          <span>GAMES FOUND</span>
        </div>
      </div>
      <div class="search-row">
        <label class="search-box">
          <span class="search-icon">⌕</span>
          <input id="search" value="${escapeHtml(state.query)}" placeholder="Search games, styles, or player count..." aria-label="Search card games" />
          ${state.query ? '<button class="clear-search" type="button" data-action="clear" aria-label="Clear search">×</button>' : ""}
          <kbd>⌘ K</kbd>
        </label>
        <span class="search-hint">TRY “2 PLAYERS” OR “EASY”</span>
      </div>
      <div class="filters">
        ${CATEGORIES.map(
          (category) =>
            `<button type="button" class="filter-chip ${state.category === category ? "selected" : ""}" data-action="filter" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`
        ).join("")}
      </div>
      ${cards}
      <div class="collection-note">
        <span>✦</span>
        <p><b>A note about house rules</b> — Many card games have regional variations. This guide covers common versions; agree on any house rules before you start.</p>
      </div>
    </section>
  `;
}

function detailView(game) {
  const saved = isSaved(game.name);
  return `
    <section class="detail-view">
      <button class="back-link" type="button" data-action="back">← All games</button>
      <div class="detail-hero">
        <div class="detail-symbol ${game.color}">${game.emoji}</div>
        <div class="detail-heading">
          <div class="eyebrow">${escapeHtml(game.category)} · HOW TO PLAY</div>
          <h1>${escapeHtml(game.name)}</h1>
          <p>${escapeHtml(game.intro)}</p>
          <div class="meta-row">
            <span>♙ ${escapeHtml(game.players)}</span>
            <span>◷ ${escapeHtml(game.time)}</span>
            <span>✦ ${escapeHtml(game.difficulty)}</span>
            <span>▤ ${escapeHtml(game.deck)}</span>
          </div>
        </div>
        <button class="save-large ${saved ? "is-saved" : ""}" type="button" data-action="heart" data-name="${escapeHtml(game.name)}">${saved ? "♥ Saved" : "♡ Save game"}</button>
      </div>
      <div class="detail-grid">
        <div class="rules-column">
          <section class="rule-panel">
            <div class="section-title">
              <span class="step-number">01</span>
              <div>
                <h2>Set up the game</h2>
                <p>Get the table ready before the first deal.</p>
              </div>
            </div>
            <ol>${listItems(game.setup)}</ol>
          </section>
          <section class="rule-panel">
            <div class="section-title">
              <span class="step-number">02</span>
              <div>
                <h2>The rules</h2>
                <p>Follow these steps as you play.</p>
              </div>
            </div>
            <ol>${listItems(game.rules)}</ol>
          </section>
          <section class="win-panel">
            <div class="win-icon">✧</div>
            <div>
              <h2>How to win</h2>
              <p>${escapeHtml(game.win)}</p>
            </div>
          </section>
        </div>
        <aside class="side-column">
          <div class="video-card">
            <div class="video-preview">
              <div class="play-icon">▶</div>
              <span>VIDEO GUIDE</span>
            </div>
            <div class="video-content">
              <div class="eyebrow">WATCH &amp; LEARN</div>
              <h2>See it in action</h2>
              <p>Watch a video walkthrough with demonstrations and examples for ${escapeHtml(game.name)}.</p>
              <a class="video-button" href="${videoUrl(game.name)}" target="_blank" rel="noreferrer">Find explainer videos <span>↗</span></a>
              <small>Opens YouTube search results for this game.</small>
            </div>
          </div>
          <div class="tips-card">
            <h3>✦ Quick tips</h3>
            ${game.tips.map((tip) => `<p class="tip"><span>✓</span>${escapeHtml(tip)}</p>`).join("")}
          </div>
          <div class="reference-card">
            <span class="mini-label">GAME AT A GLANCE</span>
            <div><span>Players</span><b>${escapeHtml(game.players)}</b></div>
            <div><span>Typical time</span><b>${escapeHtml(game.time)}</b></div>
            <div><span>Difficulty</span><b>${escapeHtml(game.difficulty)}</b></div>
          </div>
        </aside>
      </div>
    </section>
  `;
}

function render() {
  const focusSearch = document.activeElement && document.activeElement.id === "search";
  const selectionStart = focusSearch ? document.activeElement.selectionStart : null;
  app.innerHTML = shell(state.selected ? detailView(state.selected) : homeView());
  if (focusSearch) {
    const input = document.getElementById("search");
    if (input) {
      input.focus();
      if (selectionStart != null) input.setSelectionRange(selectionStart, selectionStart);
    }
  }
}

app.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (action === "home") resetHome();
  if (action === "saved") {
    state.savedOnly = !state.savedOnly;
    state.selected = null;
    render();
  }
  if (action === "filter") {
    state.category = target.dataset.category;
    render();
  }
  if (action === "clear") {
    state.query = "";
    render();
    document.getElementById("search")?.focus();
  }
  if (action === "show-all") {
    state.query = "";
    state.category = "All games";
    state.savedOnly = false;
    render();
  }
  if (action === "back") {
    state.selected = null;
    history.replaceState(null, "", location.pathname);
    render();
  }
  if (action === "heart") toggleSaved(target.dataset.name);
  if (action === "open") {
    const game = GAMES.find((item) => item.name === target.dataset.name);
    if (game) openGame(game);
  }
});

app.addEventListener("input", (event) => {
  if (event.target.id !== "search") return;
  state.query = event.target.value;
  render();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (state.selected) {
      state.selected = null;
      render();
    }
    document.getElementById("search")?.focus();
  }
});

function openFromHash() {
  const hash = decodeURIComponent(location.hash.replace(/^#/, ""));
  if (!hash) return;
  const game = GAMES.find((item) => slugify(item.name) === hash);
  if (game) state.selected = game;
}

function showStatus(title, message) {
  app.innerHTML = `
    <div class="empty-state">
      <span>♧</span>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(message)}</p>
    </div>
  `;
}

async function loadCatalog() {
  const [gamesResponse, categoriesResponse] = await Promise.all([
    fetch("data/games.json"),
    fetch("data/categories.json"),
  ]);
  if (!gamesResponse.ok || !categoriesResponse.ok) {
    throw new Error("Could not load the card game catalog.");
  }
  const games = await gamesResponse.json();
  const categories = await categoriesResponse.json();
  if (!Array.isArray(games) || !Array.isArray(categories)) {
    throw new Error("Catalog files must contain JSON arrays.");
  }
  GAMES = games;
  CATEGORIES = categories;
}

async function start() {
  showStatus("Shuffling the catalog", "Loading card games…");
  try {
    await loadCatalog();
    openFromHash();
    render();
  } catch (error) {
    showStatus(
      "Could not load games",
      "Serve this site over HTTP and check that data/games.json and data/categories.json are available."
    );
    console.error(error);
  }
}

start();
