
"use strict";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const STORAGE_KEY = "autoUaAlbaniaListings";
const FAVORITES_KEY = "autoUaAlbaniaFavorites";

const demoListings = [
  {
    id: 1,
    title: "BMW X5 xDrive30d",
    brand: "BMW",
    category: "Автомобили",
    price: 34500,
    city: "Тирана",
    year: 2022,
    condition: "С пробегом",
    description: "BMW X5 в хорошем состоянии. Богатая комплектация.",
    icon: "🚙",
    image: "",
    phone: ""
  },
  {
    id: 2,
    title: "Mercedes-Benz E-Class",
    brand: "Mercedes-Benz",
    category: "Автомобили",
    price: 28500,
    city: "Дуррес",
    year: 2021,
    condition: "С пробегом",
    description: "Комфортный автомобиль с современным оснащением.",
    icon: "🚘",
    image: "",
    phone: ""
  },
  {
    id: 3,
    title: "Audi Q7 quattro",
    brand: "Audi",
    category: "Автомобили",
    price: 41000,
    city: "Кавая",
    year: 2023,
    condition: "С пробегом",
    description: "Просторный семейный внедорожник.",
    icon: "🚙",
    image: "",
    phone: ""
  },
  {
    id: 4,
    title: "Toyota Land Cruiser",
    brand: "Toyota",
    category: "Автомобили",
    price: 52000,
    city: "Влёра",
    year: 2022,
    condition: "С пробегом",
    description: "Внедорожник для путешествий и города.",
    icon: "🚙",
    image: "",
    phone: ""
  },
  {
    id: 5,
    title: "Yamaha MT-07",
    brand: "Yamaha",
    category: "Мотоциклы",
    price: 6800,
    city: "Тирана",
    year: 2023,
    condition: "С пробегом",
    description: "Мотоцикл Yamaha MT-07.",
    icon: "🏍️",
    image: "",
    phone: ""
  },
  {
    id: 6,
    title: "Honda CBR 650R",
    brand: "Honda",
    category: "Мотоциклы",
    price: 7900,
    city: "Дуррес",
    year: 2024,
    condition: "Новое",
    description: "Спортивный мотоцикл.",
    icon: "🏍️",
    image: "",
    phone: ""
  },
  {
    id: 7,
    title: "Scania R450",
    brand: "Scania",
    category: "Грузовики",
    price: 47000,
    city: "Шкодер",
    year: 2020,
    condition: "С пробегом",
    description: "Тягач Scania для коммерческих перевозок.",
    icon: "🚛",
    image: "",
    phone: ""
  },
  {
    id: 8,
    title: "MAN TGX",
    brand: "MAN",
    category: "Грузовики",
    price: 39500,
    city: "Фиери",
    year: 2019,
    condition: "С пробегом",
    description: "Грузовой тягач MAN.",
    icon: "🚛",
    image: "",
    phone: ""
  },
  {
    id: 9,
    title: "JCB 3CX",
    brand: "JCB",
    category: "Строительная техника",
    price: 38000,
    city: "Эльбасан",
    year: 2021,
    condition: "С пробегом",
    description: "Экскаватор-погрузчик JCB.",
    icon: "🚜",
    image: "",
    phone: ""
  },
  {
    id: 10,
    title: "Caterpillar 320",
    brand: "Caterpillar",
    category: "Строительная техника",
    price: 89000,
    city: "Тирана",
    year: 2022,
    condition: "С пробегом",
    description: "Гусеничный экскаватор Caterpillar.",
    icon: "🚜",
    image: "",
    phone: ""
  },
  {
    id: 11,
    title: "John Deere 6155M",
    brand: "John Deere",
    category: "Сельхозтехника",
    price: 65000,
    city: "Берат",
    year: 2022,
    condition: "С пробегом",
    description: "Сельскохозяйственный трактор.",
    icon: "🚜",
    image: "",
    phone: ""
  },
  {
    id: 12,
    title: "New Holland T6",
    brand: "New Holland",
    category: "Сельхозтехника",
    price: 54000,
    city: "Корча",
    year: 2021,
    condition: "С пробегом",
    description: "Трактор для сельского хозяйства.",
    icon: "🚜",
    image: "",
    phone: ""
  },
  {
    id: 13,
    title: "Sea Ray Sport",
    brand: "Sea Ray",
    category: "Водная техника",
    price: 24000,
    city: "Саранда",
    year: 2020,
    condition: "С пробегом",
    description: "Прогулочный катер.",
    icon: "🛥️",
    image: "",
    phone: ""
  },
  {
    id: 14,
    title: "Brenderup Trailer",
    brand: "Brenderup",
    category: "Прицепы",
    price: 3200,
    city: "Дуррес",
    year: 2023,
    condition: "Новое",
    description: "Универсальный прицеп.",
    icon: "🚚",
    image: "",
    phone: ""
  },
  {
    id: 15,
    title: "BMW Original Wheels",
    brand: "BMW",
    category: "Запчасти",
    price: 650,
    city: "Тирана",
    year: 2024,
    condition: "Новое",
    description: "Комплект оригинальных колёс.",
    icon: "⚙️",
    image: "",
    phone: ""
  },
  {
    id: 16,
    title: "Car Accessories Set",
    brand: "Universal",
    category: "Аксессуары",
    price: 120,
    city: "Кавая",
    year: 2025,
    condition: "Новое",
    description: "Набор автомобильных аксессуаров.",
    icon: "🧰",
    image: "",
    phone: ""
  }
];

let listings = loadListings();
let favorites = loadFavorites();
let selectedCondition = "all";
let favoritesOnly = false;

function loadListings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...demoListings];
  } catch (error) {
    console.warn("Не удалось загрузить объявления", error);
    return [...demoListings];
  }
}

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveListings() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
}

function saveFavorites() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function formatPrice(price) {
  return new Intl.NumberFormat("de-DE").format(Number(price) || 0) + " €";
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove("hidden");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("hidden");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add("hidden");
}

function updateCounters() {
  $("#favoriteCount").textContent = favorites.length;
  const total = $("#totalListings");
  if (total) total.textContent = listings.length;
}

function getFilteredListings() {
  const query = $("#searchInput").value.trim().toLowerCase();
  const category = $("#categoryFilter").value;
  const city = $("#cityFilter").value;
  const sort = $("#sortSelect").value;

  let result = listings.filter(item => {
    const searchable = [
      item.title,
      item.brand,
      item.category,
      item.city,
      item.description
    ].join(" ").toLowerCase();

    const matchesQuery = searchable.includes(query);
    const matchesCategory = category === "all" || item.category === category;
    const matchesCity = city === "all" || item.city === city;
    const matchesCondition =
      selectedCondition === "all" ||
      item.condition === selectedCondition;
    const matchesFavorite =
      !favoritesOnly || favorites.includes(item.id);

    return matchesQuery &&
      matchesCategory &&
      matchesCity &&
      matchesCondition &&
      matchesFavorite;
  });

  if (sort === "priceAsc") {
    result.sort((a, b) => Number(a.price) - Number(b.price));
  } else if (sort === "priceDesc") {
    result.sort((a, b) => Number(b.price) - Number(a.price));
  } else {
    result.sort((a, b) => Number(b.id) - Number(a.id));
  }

  return result;
}

function renderListings() {
  const grid = $("#listingGrid");
  const empty = $("#emptyState");
  const result = getFilteredListings();

  $("#resultsCount").textContent =
    `Найдено ${result.length} объявлений`;

  grid.innerHTML = "";

  empty.classList.toggle("hidden", result.length !== 0);

  result.forEach(item => {
    const card = document.createElement("article");
    card.className = "listing-card";

    const imageContent = item.image
      ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" loading="lazy">`
      : `<div class="placeholder">${escapeHTML(item.icon || "🚘")}</div>`;

    card.innerHTML = `
      <div class="listing-image">
        ${imageContent}
        <button class="favorite-button ${favorites.includes(item.id) ? "active" : ""}"
          data-favorite="${item.id}" aria-label="Избранное">♥</button>
      </div>
      <div class="listing-info">
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.brand)} · ${escapeHTML(item.category)}</p>
        <div class="listing-price">${formatPrice(item.price)}</div>
        <div class="listing-meta">
          <span>📍 ${escapeHTML(item.city)}</span>
          <span>📅 ${escapeHTML(item.year || "—")}</span>
          <span>${escapeHTML(item.condition || "")}</span>
        </div>
        <button class="card-details" data-details="${item.id}">Подробнее →</button>
      </div>
    `;

    grid.appendChild(card);
  });

  updateCounters();
}

function toggleFavorite(id) {
  id = Number(id);

  if (favorites.includes(id)) {
    favorites = favorites.filter(value => value !== id);
    showToast("Удалено из избранного");
  } else {
    favorites.push(id);
    showToast("Добавлено в избранное");
  }

  saveFavorites();
  renderListings();
}

function showDetails(id) {
  const item = listings.find(value => value.id === Number(id));
  if (!item) return;

  const content = $("#detailsContent");

  content.innerHTML = `
    <small>АВТО UA ALBANIA / ОБЪЯВЛЕНИЕ</small>
    <h2>${escapeHTML(item.title)}</h2>
    <div class="details-price">${formatPrice(item.price)}</div>
    <p>${escapeHTML(item.description || "Описание не указано.")}</p>
    <div class="details-data">
      <p><b>Марка:</b> ${escapeHTML(item.brand)}</p>
      <p><b>Категория:</b> ${escapeHTML(item.category)}</p>
      <p><b>Город:</b> ${escapeHTML(item.city)}</p>
      <p><b>Год:</b> ${escapeHTML(item.year || "Не указан")}</p>
      <p><b>Состояние:</b> ${escapeHTML(item.condition || "Не указано")}</p>
      <p><b>Телефон:</b> ${escapeHTML(item.phone || "Не указан")}</p>
    </div>
    <button class="primary-button" id="detailsFavorite">
      ${favorites.includes(item.id) ? "Убрать из избранного" : "Добавить в избранное"}
    </button>
  `;

  $("#detailsFavorite").addEventListener("click", () => {
    toggleFavorite(item.id);
    closeModal("detailsModal");
  });

  openModal("detailsModal");
}

function resetFilters() {
  $("#searchInput").value = "";
  $("#categoryFilter").value = "all";
  $("#cityFilter").value = "all";
  $("#sortSelect").value = "newest";

  selectedCondition = "all";
  favoritesOnly = false;

  $$(".filter-tab").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.condition === "all"
    );
  });

  $$(".category-card").forEach(button => {
    button.classList.remove("active");
  });

  renderListings();
}

function openListingForm() {
  openModal("addModal");
}

function handleListingSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);

  const item = {
    id: Date.now(),
    title: data.get("title").trim(),
    brand: data.get("brand").trim() || "Не указана",
    category: data.get("category"),
    price: Number(data.get("price")),
    city: data.get("city"),
    condition: data.get("condition"),
    description: data.get("description").trim(),
    phone: data.get("phone").trim(),
    image: data.get("image").trim(),
    year: new Date().getFullYear(),
    icon: "🚘"
  };

  if (!item.title || !item.category || !item.city || item.price < 0) {
    showToast("Проверь обязательные поля");
    return;
  }

  if (item.image) {
    try {
      const url = new URL(item.image);
      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error("Invalid protocol");
      }
    } catch {
      showToast("Укажи корректную ссылку на фотографию");
      return;
    }
  }

  listings.unshift(item);

  try {
    saveListings();
  } catch {
    listings.shift();
    showToast("Недостаточно места для сохранения объявления");
    return;
  }

  form.reset();
  closeModal("addModal");
  resetFilters();
  showToast("Объявление добавлено бесплатно!");
  $("#catalog").scrollIntoView({ behavior: "smooth" });
}

function setupEventListeners() {
  $("#searchButton").addEventListener("click", renderListings);

  $("#searchInput").addEventListener("input", renderListings);
  $("#categoryFilter").addEventListener("change", renderListings);
  $("#cityFilter").addEventListener("change", renderListings);
  $("#sortSelect").addEventListener("change", renderListings);

  $("#resetFilters").addEventListener("click", resetFilters);

  $("#emptyState").addEventListener("click", resetFilters);

  $("#listingGrid").addEventListener("click", event => {
    const favoriteButton = event.target.closest("[data-favorite]");
    const detailsButton = event.target.closest("[data-details]");

    if (favoriteButton) {
      toggleFavorite(favoriteButton.dataset.favorite);
    }

    if (detailsButton) {
      showDetails(detailsButton.dataset.details);
    }
  });

  $$(".category-card").forEach(button => {
    button.addEventListener("click", () => {
      $("#categoryFilter").value = button.dataset.category;

      $$(".category-card").forEach(card => {
        card.classList.toggle("active", card === button);
      });

      renderListings();
      $("#catalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  $$(".filter-tab").forEach(button => {
    button.addEventListener("click", () => {
      selectedCondition = button.dataset.condition;

      $$(".filter-tab").forEach(tab => {
        tab.classList.toggle("active", tab === button);
      });

      renderListings();
    });
  });

  $("#brandGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-brand]");
    if (!button) return;

    $("#searchInput").value = button.dataset.brand;
    renderListings();

    $("#catalog").scrollIntoView({ behavior: "smooth" });
  });

  [
    "#openAdd",
    "#heroAdd",
    "#catalogAdd",
    "#freePublish"
  ].forEach(selector => {
    $(selector).addEventListener("click", openListingForm);
  });

  $("#listingForm").addEventListener("submit", handleListingSubmit);

  $("#showFavorites").addEventListener("click", () => {
    favoritesOnly = !favoritesOnly;
    renderListings();
    $("#catalog").scrollIntoView({ behavior: "smooth" });

    showToast(
      favoritesOnly ? "Показаны избранные объявления" : "Показан весь каталог"
    );
  });

  document.addEventListener("click", event => {
    const closeButton = event.target.closest("[data-close]");
    if (closeButton) {
      closeModal(closeButton.dataset.close);
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal("addModal");
      closeModal("detailsModal");
    }
  });

  $("#mobileMenu").addEventListener("click", () => {
    const navigation = document.querySelector(".header nav");

    if (!navigation) return;

    const isVisible = navigation.style.display === "flex";

    navigation.style.display = isVisible ? "none" : "flex";
    navigation.style.flexDirection = "column";
    navigation.style.position = "absolute";
    navigation.style.top = "75px";
    navigation.style.left = "0";
    navigation.style.right = "0";
    navigation.style.padding = "20px";
    navigation.style.background = "#10120d";
  });
}

function initializeWebsite() {
  setupEventListeners();
  renderListings();
  updateCounters();

  console.log("AUTO UA ALBANIA initialized.");
}

document.addEventListener("DOMContentLoaded", initializeWebsite);
