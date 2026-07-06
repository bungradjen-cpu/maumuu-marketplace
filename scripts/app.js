const config = window.MAUMUU_CONFIG;
const categories = window.MAUMUU_CATEGORIES;
const products = window.MAUMUU_PRODUCTS;

const app = document.querySelector("#app");
const searchInput = document.querySelector("#global-search");
const cartButton = document.querySelector("#cart-button");
const cartClose = document.querySelector("#cart-close");
const cartDrawer = document.querySelector("#cart-drawer");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartWhatsapp = document.querySelector("#cart-whatsapp");
const whatsappFloat = document.querySelector("#whatsapp-float");
const whatsappPopup = document.querySelector("#whatsapp-popup");
const whatsappToggle = document.querySelector("#whatsapp-toggle");
const whatsappClose = document.querySelector("#whatsapp-close");
const whatsappActions = document.querySelector("#whatsapp-actions");

const state = {
  category: "all",
  price: "all",
  sort: "featured",
  search: "",
  detailImageIndex: 0,
  cart: [],
};

const formatPrice = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

const categoryBySlug = (slug) => categories.find((category) => category.slug === slug);
const productById = (id) => products.find((product) => product.id === id);

function activeRoute() {
  const rawHash = window.location.hash || "#/";
  const cleanHash = rawHash.slice(1);
  const [path = "/", query = ""] = cleanHash.split("?");
  return { path, params: new URLSearchParams(query) };
}

function syncStateFromRoute() {
  const route = activeRoute();
  if (route.path === "/catalog") {
    state.category = route.params.get("category") || state.category || "all";
    state.price = route.params.get("price") || state.price || "all";
  }
  if (route.path.startsWith("/product/")) {
    state.detailImageIndex = 0;
  }
}

function buildCatalogHash(next = {}) {
  const params = new URLSearchParams();
  const category = next.category ?? state.category;
  const price = next.price ?? state.price;
  if (category && category !== "all") params.set("category", category);
  if (price && price !== "all") params.set("price", price);
  return `#/catalog${params.toString() ? `?${params}` : ""}`;
}

function productMatchesPrice(product) {
  if (state.price === "under-300") return product.price < 300000;
  if (state.price === "300-330") return product.price >= 300000 && product.price <= 330000;
  if (state.price === "above-330") return product.price > 330000;
  return true;
}

function filteredProducts(limit) {
  const query = state.search.trim().toLowerCase();
  let next = products.filter((product) => {
    const matchesCategory = state.category === "all" || product.category === state.category;
    const haystack = `${product.title} ${product.motif} ${product.folderLabel} ${product.category}`.toLowerCase();
    return matchesCategory && productMatchesPrice(product) && (!query || haystack.includes(query));
  });

  if (state.sort === "price-asc") next = next.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") next = next.sort((a, b) => b.price - a.price);
  if (state.sort === "az") next = next.sort((a, b) => a.title.localeCompare(b.title));

  return typeof limit === "number" ? next.slice(0, limit) : next;
}

function buildWhatsAppText(product, motif = product?.motif || "-", quantity = 1) {
  if (!product) {
    return "Halo Admin MauMuu, saya ingin bertanya tentang koleksi MauMuu.";
  }

  return [
    `Halo Admin MauMuu, saya ingin pesan ${product.title}.`,
    `Motif: ${motif}`,
    `Size: ${config.sizeLabel}`,
    config.sizeDetail,
    config.weightBadge,
    `Jumlah: ${quantity}`,
    `Harga: ${formatPrice(product.price)}`,
  ].join("\n");
}

function checkoutLinkForCategory(category) {
  return config.checkoutLinks?.[category] || config.whatsappFallback;
}

function checkoutLinkForProduct(product) {
  return product ? checkoutLinkForCategory(product.category) : config.whatsappFallback;
}

function buildWhatsAppLink(product, motif, quantity) {
  const text = encodeURIComponent(buildWhatsAppText(product, motif, quantity));

  // Add the admin phone to MAUMUU_CONFIG.whatsappPhone to enable a native templated wa.me URL.
  if (config.whatsappPhone) return `https://wa.me/${config.whatsappPhone}?text=${text}`;

  // Short wa.link routes are category-specific. Keep these exact so checkout goes to the right admin flow.
  return checkoutLinkForProduct(product);
}

function buildCartWhatsAppLink() {
  if (!state.cart.length) return buildWhatsAppLink(null);
  const cartProducts = state.cart.map((item) => productById(item.productId)).filter(Boolean);
  const cartCategories = [...new Set(cartProducts.map((product) => product.category))];
  const lines = state.cart.map((item, index) => {
    const product = productById(item.productId);
    return `${index + 1}. ${product.title} - ${item.motif} - ${config.sizeLabel} - ${formatPrice(product.price)}`;
  });
  const text = encodeURIComponent(
    [`Halo Admin MauMuu, saya ingin checkout:`, ...lines, config.sizeDetail, config.weightBadge].join("\n")
  );
  if (config.whatsappPhone) return `https://wa.me/${config.whatsappPhone}?text=${text}`;

  // If the cart contains one category only, use its exact category checkout link.
  return cartCategories.length === 1 ? checkoutLinkForCategory(cartCategories[0]) : config.whatsappFallback;
}

function swatchMarkup(product, selectedIndex = -1) {
  return product.swatches
    .map(
      (color, index) => `
        <button
          class="swatch ${selectedIndex === index ? "is-active" : ""}"
          type="button"
          style="--swatch:${color}"
          data-swatch-index="${index}"
          aria-label="Pilih motif ${product.motif} ${index + 1}"
        ></button>
      `
    )
    .join("");
}

function productCard(product) {
  const category = categoryBySlug(product.category);
  return `
    <article class="product-card">
      <a class="product-image" href="#/product/${product.id}" aria-label="Lihat ${product.title}">
        <img src="${product.images[0].src}" alt="${product.images[0].alt}" loading="eager" />
        <span class="product-badge">${config.materialShort}</span>
      </a>
      <div class="product-card-body">
        <p class="product-category">${category.label}</p>
        <a class="product-title-link" href="#/product/${product.id}"><h3>${product.title}</h3></a>
        <p class="product-mini">${config.fabricCopy}</p>
        <div class="product-meta-row">
          <strong>${formatPrice(product.price)}</strong>
          <span>${product.motif}</span>
        </div>
        <div class="swatches" aria-label="Motif warna">${swatchMarkup(product)}</div>
        <button class="button dark full" type="button" data-add-cart="${product.id}">+ Keranjang</button>
      </div>
    </article>
  `;
}

function renderHome() {
  const featured = products.slice(0, 8);
  app.innerHTML = `
    <section class="hero-section">
      <div class="hero-image">
        <img src="${categories[2].cover}" alt="Koleksi MauMuu Gamis Santorini" />
      </div>
      <div class="hero-copy">
        <p class="eyebrow">Premium Santorini Semi Sutra</p>
        <h1>MauMuu</h1>
        <p>Modest wear yang ringan, flowy, adem, dan mudah dipilih oleh ibu-ibu tanpa navigasi rumit.</p>
        <div class="hero-actions">
          <a class="button dark" href="#/catalog">Belanja Koleksi</a>
          <a class="button light" href="#/catalog?category=gamis">Lihat Gamis</a>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="section-head">
        <div>
          <p class="eyebrow">Shop by Category</p>
          <h2>Model utama MauMuu</h2>
        </div>
        <a class="text-link" href="#/catalog">Lihat semua</a>
      </div>
      <div class="category-grid">
        ${categories
          .map(
            (category) => `
              <a class="category-card" href="#/catalog?category=${category.slug}">
                <img src="${category.cover}" alt="${category.title}" loading="eager" />
                <span>${category.label}</span>
                <strong>${category.title}</strong>
              </a>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="section-pad section-muted">
      <div class="section-head">
        <div>
          <p class="eyebrow">Latest Collection</p>
          <h2>Koleksi terbaru</h2>
        </div>
        <a class="text-link" href="#/catalog">Catalog</a>
      </div>
      <div class="product-grid">
        ${featured.map(productCard).join("")}
      </div>
    </section>
  `;
}

function filterGroupMarkup() {
  const categoryOptions = [{ slug: "all", label: "All" }, ...categories.map(({ slug, label }) => ({ slug, label }))];
  const priceOptions = [
    { slug: "all", label: "All Price" },
    { slug: "under-300", label: "Di bawah Rp 300rb" },
    { slug: "300-330", label: "Rp 300rb - 330rb" },
    { slug: "above-330", label: "Di atas Rp 330rb" },
  ];

  return `
    <div class="filter-block">
      <h3>Category</h3>
      ${categoryOptions
        .map(
          (item) => `
            <a class="filter-link ${state.category === item.slug ? "is-active" : ""}" href="${buildCatalogHash({
              category: item.slug,
            })}">
              <span>${item.label}</span>
              <small>${item.slug === "all" ? products.length : products.filter((product) => product.category === item.slug).length}</small>
            </a>
          `
        )
        .join("")}
    </div>
    <div class="filter-block">
      <h3>Price</h3>
      ${priceOptions
        .map(
          (item) => `
            <a class="filter-link ${state.price === item.slug ? "is-active" : ""}" href="${buildCatalogHash({
              price: item.slug,
            })}">
              <span>${item.label}</span>
            </a>
          `
        )
        .join("")}
    </div>
    <div class="filter-block">
      <h3>Material</h3>
      <span class="filter-note">${config.material}</span>
    </div>
  `;
}

function renderCatalog() {
  const list = filteredProducts();
  const activeCategory = categoryBySlug(state.category);
  const title = activeCategory ? `${activeCategory.title} Collection` : "MauMuu Collection";

  app.innerHTML = `
    <section class="collection-hero">
      <div>
        <p class="breadcrumb"><a href="#/">Home</a> / Catalog</p>
        <h1># OUR ${title.toUpperCase()}</h1>
        <p>${config.material}. ${config.sizeDetail}.</p>
      </div>
      <div class="collection-categories">
        ${categories
          .map(
            (category) => `
              <a class="mini-category ${state.category === category.slug ? "is-active" : ""}" href="#/catalog?category=${category.slug}">
                <img src="${category.cover}" alt="${category.title}" loading="eager" />
                <span>${category.title}</span>
              </a>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="mobile-filter">
      <details>
        <summary>Filters</summary>
        ${filterGroupMarkup()}
      </details>
    </section>

    <section class="collection-layout">
      <aside class="filter-sidebar" aria-label="Filter catalog">
        ${filterGroupMarkup()}
      </aside>

      <div class="collection-main">
        <div class="collection-toolbar">
          <p><strong>${list.length}</strong> Products</p>
          <label>
            <span>Sort by</span>
            <select id="sort-select">
              <option value="featured" ${state.sort === "featured" ? "selected" : ""}>Featured</option>
              <option value="price-asc" ${state.sort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
              <option value="price-desc" ${state.sort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
              <option value="az" ${state.sort === "az" ? "selected" : ""}>Alphabetically: A - Z</option>
            </select>
          </label>
        </div>
        <div class="product-grid">
          ${list.length ? list.map(productCard).join("") : `<div class="empty-state">Tidak ada produk yang cocok.</div>`}
        </div>
      </div>
    </section>
  `;
}

function renderProductDetail(product) {
  const image = product.images[state.detailImageIndex] || product.images[0];
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  app.innerHTML = `
    <section class="detail-page">
      <p class="breadcrumb"><a href="#/">Home</a> / <a href="#/catalog?category=${product.category}">${categoryBySlug(product.category).title}</a> / ${product.title}</p>
      <div class="detail-layout">
        <div class="gallery">
          <div class="gallery-main">
            <img id="detail-main-image" src="${image.src}" alt="${image.alt}" />
          </div>
          <div class="gallery-thumbs">
            ${product.images
              .map(
                (item, index) => `
                  <button class="thumb ${state.detailImageIndex === index ? "is-active" : ""}" type="button" data-thumb="${index}" aria-label="Lihat foto ${index + 1}">
                    <img src="${item.src}" alt="${item.alt}" />
                  </button>
                `
              )
              .join("")}
          </div>
        </div>

        <div class="detail-info">
          <p class="eyebrow">${categoryBySlug(product.category).label}</p>
          <h1>${product.title}</h1>
          <p class="detail-price">${formatPrice(product.price)}</p>
          <p class="detail-copy">${config.material}: ${config.fabricCopy}</p>

          <div class="feature-tags">
            <span>Busui Friendly (Resleting Depan)</span>
            <span>Wudhu Friendly (Karet Pergelangan)</span>
            <span>Saku Kanan</span>
          </div>

          <div class="buy-section">
            <p class="option-label">Size</p>
            <button class="size-option is-selected" type="button">${config.sizeLabel}</button>
            <span class="weight-badge">${config.weightBadge}</span>
            <p class="size-detail">${config.sizeDetail}</p>
          </div>

          <div class="buy-section">
            <p class="option-label">Motif</p>
            <div class="swatches large">${swatchMarkup(product, state.detailImageIndex)}</div>
          </div>

          <div class="action-stack">
            <button class="button dark full tall" type="button" data-add-cart="${product.id}">+ Keranjang / Add to Bag</button>
            <a class="button whatsapp full tall" href="${buildWhatsAppLink(product, product.motif, 1)}" target="_blank" rel="noopener">
              Beli Cepat via WhatsApp
            </a>
          </div>

        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="section-head">
        <div>
          <p class="eyebrow">Related</p>
          <h2>Produk serupa</h2>
        </div>
      </div>
      <div class="product-grid">
        ${related.map(productCard).join("")}
      </div>
    </section>
  `;
}

function renderCart() {
  cartCount.textContent = state.cart.length;
  cartItems.innerHTML = state.cart.length
    ? state.cart
        .map((item, index) => {
          const product = productById(item.productId);
          return `
            <div class="cart-line">
              <img src="${product.images[0].src}" alt="${product.title}" />
              <div>
                <strong>${product.title}</strong>
                <span>${item.motif} · ${formatPrice(product.price)}</span>
              </div>
              <button type="button" data-remove-cart="${index}" aria-label="Hapus ${product.title}">Remove</button>
            </div>
          `;
        })
        .join("")
    : `<p class="empty-cart">Keranjang masih kosong.</p>`;
  cartWhatsapp.href = buildCartWhatsAppLink();
}

function renderWhatsAppPopupActions() {
  const route = activeRoute();
  const currentProduct = route.path.startsWith("/product/")
    ? productById(route.path.replace("/product/", ""))
    : null;

  const currentAction = currentProduct
    ? `
      <a class="whatsapp-option is-primary" href="${buildWhatsAppLink(currentProduct, currentProduct.motif, 1)}" target="_blank" rel="noopener">
        <span>Checkout produk ini</span>
        <strong>${currentProduct.title}</strong>
      </a>
    `
    : "";

  whatsappActions.innerHTML = `
    ${currentAction}
    <a class="whatsapp-option" href="${checkoutLinkForCategory("tunik")}" target="_blank" rel="noopener">
      <span>Admin Tunik</span>
      <strong>Checkout Tunik Rp 315.000</strong>
    </a>
    <a class="whatsapp-option" href="${checkoutLinkForCategory("gamis")}" target="_blank" rel="noopener">
      <span>Admin Gamis</span>
      <strong>Checkout Gamis Rp 275.500</strong>
    </a>
    <a class="whatsapp-option" href="${checkoutLinkForCategory("one-set")}" target="_blank" rel="noopener">
      <span>Admin One Set</span>
      <strong>Checkout One Set Rp 335.000</strong>
    </a>
  `;
}

function render() {
  syncStateFromRoute();
  const route = activeRoute();

  if (route.path === "/" || route.path === "") renderHome();
  else if (route.path === "/catalog") renderCatalog();
  else if (route.path.startsWith("/product/")) {
    const product = productById(route.path.replace("/product/", ""));
    if (product) renderProductDetail(product);
    else renderCatalog();
  } else {
    renderHome();
  }

  renderCart();
  renderWhatsAppPopupActions();
  app.focus({ preventScroll: true });
}

function addToCart(productId) {
  const product = productById(productId);
  if (!product) return;
  state.cart.push({ productId, motif: product.motif, size: config.sizeLabel });
  renderCart();
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-cart]");
  if (addButton) {
    addToCart(addButton.dataset.addCart);
    return;
  }

  const removeButton = event.target.closest("[data-remove-cart]");
  if (removeButton) {
    state.cart.splice(Number(removeButton.dataset.removeCart), 1);
    renderCart();
    return;
  }

  const thumbButton = event.target.closest("[data-thumb]");
  if (thumbButton) {
    state.detailImageIndex = Number(thumbButton.dataset.thumb);
    const productId = activeRoute().path.replace("/product/", "");
    const product = productById(productId);
    if (product) renderProductDetail(product);
    return;
  }

  const swatchButton = event.target.closest("[data-swatch-index]");
  if (swatchButton && activeRoute().path.startsWith("/product/")) {
    const index = Number(swatchButton.dataset.swatchIndex);
    const productId = activeRoute().path.replace("/product/", "");
    const product = productById(productId);
    if (product?.images[index]) {
      state.detailImageIndex = index;
      renderProductDetail(product);
    }
  }
});

cartButton.addEventListener("click", () => {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
});

cartClose.addEventListener("click", () => {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
});

cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) {
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }
});

function setWhatsAppPopup(open) {
  whatsappFloat.classList.toggle("is-open", open);
  whatsappPopup.setAttribute("aria-hidden", String(!open));
  whatsappToggle.setAttribute("aria-expanded", String(open));
}

whatsappToggle.addEventListener("click", () => {
  setWhatsAppPopup(!whatsappFloat.classList.contains("is-open"));
});

whatsappClose.addEventListener("click", () => {
  setWhatsAppPopup(false);
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  if (activeRoute().path !== "/catalog") {
    window.location.hash = "#/catalog";
    return;
  }
  render();
});

document.addEventListener("change", (event) => {
  if (event.target.id === "sort-select") {
    state.sort = event.target.value;
    render();
  }
});

window.addEventListener("hashchange", render);
render();
