(function () {
  "use strict";

  const MOVIES = [
    { id: "odyssey",      title: "Odyssey",      img: "posters/odyssey.jpg",      emoji: "🚀" },
    { id: "obsession",    title: "Obsession",    img: "posters/obsession.jpg",    emoji: "🔥" },
    { id: "thedrama",     title: "The Drama",    img: "posters/thedrama.jpg",     emoji: "🎭" },
    { id: "heartstopper", title: "Heartstopper", img: "posters/heartstopper.jpg", emoji: "💙" },
    { id: "hailmary",     title: "Hail Mary",    img: "posters/hailmary.jpg",     emoji: "🏈" },
    { id: "minecraft",    title: "Minecraft",    img: "posters/minecraft.jpg",    emoji: "⛏️" },
  ];

  const FOODS = [
    { id: "sushi",   title: "Sushi Filadelfia", img: "food/sushi.jpg",   emoji: "🍣" },
    { id: "pizza",   title: "Pesto Pizza",      img: "food/pizza.jpg",   emoji: "🍕" },
    { id: "chicken", title: "Chicken Legs",     img: "food/chicken.jpg", emoji: "🍗" },
    { id: "soup",    title: "Soup",             img: "food/soup.jpg",    emoji: "🥣" },
  ];

  const DRINKS = [
    { id: "water",    title: "Water",     img: "drinks/water.jpg",    emoji: "💧" },
    { id: "cola",     title: "Coca-Cola", img: "drinks/cola.jpg",     emoji: "🥤" },
    { id: "fusetea",  title: "Fuse Tea",  img: "drinks/fusetea.jpg",  emoji: "🍋" },
    { id: "maxichai", title: "Maxi Chai", img: "drinks/maxichai.jpg", emoji: "☕" },
  ];

  const state = { movie: null, food: null, drink: null };

  function renderPosterGrid(container, items) {
    container.innerHTML = items.map(item => `
      <div class="poster-card" tabindex="0" role="button" aria-pressed="false" data-id="${item.id}" data-title="${item.title}">
        <div class="poster-card__check">✓</div>
        <div class="poster-card__frame">
          <img src="${item.img}" alt="${item.title} poster"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="poster-card__fallback" style="display:none;">${item.emoji}</div>
        </div>
        <p class="poster-card__title">${item.title}</p>
      </div>
    `).join("");
  }

  function renderTileGrid(container, items) {
    container.innerHTML = items.map(item => `
      <div class="tile-card" tabindex="0" role="button" aria-pressed="false" data-id="${item.id}" data-title="${item.title}">
        <div class="tile-card__frame">
          <img src="${item.img}" alt="${item.title}"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="tile-card__fallback" style="display:none;">${item.emoji}</div>
        </div>
        <p class="tile-card__title">${item.title}</p>
        <div class="tile-card__check">✓</div>
      </div>
    `).join("");
  }

  function wireSelectableGrid(container, cardClass, onPick) {
    function pick(card) {
      container.querySelectorAll("." + cardClass).forEach(c => {
        c.classList.remove("is-selected");
        c.setAttribute("aria-pressed", "false");
      });
      card.classList.add("is-selected");
      card.setAttribute("aria-pressed", "true");
      onPick(card.dataset.id, card.dataset.title);
    }

    container.addEventListener("click", e => {
      const card = e.target.closest("." + cardClass);
      if (card) pick(card);
    });

    container.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("." + cardClass);
        if (card) { e.preventDefault(); pick(card); }
      }
    });
  }

  function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("is-active"));
    const target = document.getElementById(id);
    target.classList.add("is-active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("DOMContentLoaded", () => {

    const movieGrid = document.getElementById("movie-grid");
    const foodGrid  = document.getElementById("food-grid");
    const drinkGrid = document.getElementById("drink-grid");

    renderPosterGrid(movieGrid, MOVIES);
    renderTileGrid(foodGrid, FOODS);
    renderTileGrid(drinkGrid, DRINKS);

    const moviesNext = document.getElementById("movies-next");
    const foodNext   = document.getElementById("food-next");
    const drinksNext = document.getElementById("drinks-next");

    wireSelectableGrid(movieGrid, "poster-card", (id, title) => {
      state.movie = { id, title };
      moviesNext.disabled = false;
    });
    wireSelectableGrid(foodGrid, "tile-card", (id, title) => {
      state.food = { id, title };
      foodNext.disabled = false;
    });
    wireSelectableGrid(drinkGrid, "tile-card", (id, title) => {
      state.drink = { id, title };
      drinksNext.disabled = false;
    });

    document.getElementById("start-btn").addEventListener("click", () => showPage("page-movies"));
    moviesNext.addEventListener("click", () => showPage("page-food"));
    foodNext.addEventListener("click", () => showPage("page-drinks"));
    drinksNext.addEventListener("click", () => {
      renderSummary();
      showPage("page-final");
    });

    document.querySelectorAll("[data-back]").forEach(btn => {
      btn.addEventListener("click", () => showPage(btn.dataset.back));
    });

    document.getElementById("restart-btn").addEventListener("click", () => {
      state.movie = null; state.food = null; state.drink = null;
      document.querySelectorAll(".is-selected").forEach(c => {
        c.classList.remove("is-selected");
        c.setAttribute("aria-pressed", "false");
      });
      moviesNext.disabled = true;
      foodNext.disabled = true;
      drinksNext.disabled = true;
      showPage("page-home");
    });

    const dateEl = document.getElementById("ticket-date");
    dateEl.addEventListener("focus", () => {
      if (dateEl.textContent === dateEl.dataset.placeholder) dateEl.textContent = "";
    });
    dateEl.addEventListener("blur", () => {
      if (dateEl.textContent.trim() === "") dateEl.textContent = dateEl.dataset.placeholder;
    });
  });

  function renderSummary() {
    const rows = [
      { label: "Film",  value: state.movie ? state.movie.title : "—" },
      { label: "Food",  value: state.food ? state.food.title : "—" },
      { label: "Drink", value: state.drink ? state.drink.title : "—" },
    ];
    document.getElementById("summary").innerHTML = rows.map(r => `
      <div class="summary-row">
        <span class="summary-row__label">${r.label}</span>
        <span class="summary-row__value">${r.value}</span>
      </div>
    `).join("");
  }

})();
