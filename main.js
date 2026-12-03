/* ── NAVBAR SCROLL ─────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── MOBİL MENÜ ────────────────────────────────── */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileNav').classList.add('open');
  document.body.style.overflow = 'hidden';
});
document.getElementById('closeNav').addEventListener('click', closeMobileNav);

function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── ÜRÜN FİLTRESİ ─────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('#productGrid .product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const f = btn.dataset.filter;
    cards.forEach(card => {
      const cats = card.dataset.cat || '';
      if (f === 'all' || cats.includes(f)) {
        card.style.display = '';
        setTimeout(() => card.style.opacity = '1', 10);
      } else {
        card.style.opacity = '0';
        setTimeout(() => card.style.display = 'none', 250);
      }
    });
  });
});

/* ── SCROLL REVEAL ─────────────────────────────── */
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

/* ── TOAST BİLDİRİMİ ───────────────────────────── */
let toastTimer;

function showToast(msg = 'İşlem tamamlandı!') {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ── SEPET / FAVORİLER (localStorage) ──────────── */
const CART_KEY = 'glowco_cart';
const FAV_KEY  = 'glowco_fav';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateBadges();
}
function getFavorites() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; }
  catch { return []; }
}
function saveFavorites(favs) {
  localStorage.setItem(FAV_KEY, JSON.stringify(favs));
  updateBadges();
}

/* "₺1.290" -> 1290 gibi fiyat metnini sayıya çevirir */
function parsePrice(text) {
  return parseInt(text.replace(/[^\d]/g, ''), 10) || 0;
}

function formatPrice(num) {
  return '₺' + num.toLocaleString('tr-TR');
}

/* Bir .product-card elemanından ürün bilgisini okur (görselleri değiştirmez, sadece okur) */
function getProductFromCard(card) {
  const id      = card.dataset.id;
  const name    = card.querySelector('.product-name').textContent.trim();
  const img     = card.querySelector('.product-img-wrap img').getAttribute('src');
  const priceEl = card.querySelector('.product-price');
  const price   = parsePrice(priceEl.textContent);
  return { id, name, img, price };
}

/* ── SEPETE EKLE ──────────────────────────────── */
function addToCart(card) {
  if (!card) return;
  const product = getProductFromCard(card);
  const cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart(cart);
  showToast('Sepete eklendi!');
  renderCart();
}

function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCart();
  showToast('Sepetten çıkarıldı.');
}

function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart(cart);
  renderCart();
}

/* ── FAVORİLERE EKLE / ÇIKAR ──────────────────── */
function toggleFavorite(card) {
  if (!card) return;
  const product = getProductFromCard(card);
  let favs = getFavorites();
  const exists = favs.some(i => i.id === product.id);
  if (exists) {
    favs = favs.filter(i => i.id !== product.id);
    showToast('Favorilerden çıkarıldı.');
  } else {
    favs.push(product);
    showToast('Favorilere eklendi!');
  }
  saveFavorites(favs);
  syncFavoriteIcons();
  renderFavorites();
}

function removeFromFavorites(id) {
  const favs = getFavorites().filter(i => i.id !== id);
  saveFavorites(favs);
  syncFavoriteIcons();
  renderFavorites();
  showToast('Favorilerden çıkarıldı.');
}

function isFavorite(id) {
  return getFavorites().some(i => i.id === id);
}

/* Sayfadaki kalp ikonlarını favori durumuna göre günceller */
function syncFavoriteIcons() {
  document.querySelectorAll('.product-card[data-id]').forEach(card => {
    const id = card.dataset.id;
    const heartIcon = card.querySelector('.action-btn i.bi-heart, .action-btn i.bi-heart-fill');
    if (!heartIcon) return;
    const btn = heartIcon.closest('.action-btn');
    if (isFavorite(id)) {
      heartIcon.classList.remove('bi-heart');
      heartIcon.classList.add('bi-heart-fill');
      btn.classList.add('is-fav');
    } else {
      heartIcon.classList.remove('bi-heart-fill');
      heartIcon.classList.add('bi-heart');
      btn.classList.remove('is-fav');
    }
  });
}

/* Navbardaki sepet/favori sayaçlarını günceller */
function updateBadges() {
  const cartCount = getCart().reduce((sum, i) => sum + i.qty, 0);
  const favCount  = getFavorites().length;
  document.querySelectorAll('.js-cart-count').forEach(el => {
    el.textContent = cartCount;
    el.style.display = cartCount > 0 ? 'flex' : 'none';
  });
  document.querySelectorAll('.js-fav-count').forEach(el => {
    el.textContent = favCount;
    el.style.display = favCount > 0 ? 'flex' : 'none';
  });
}

/* ── SEPET SAYFASI ─────────────────────────────── */
function renderCart() {
  const wrap = document.getElementById('cartItems');
  if (!wrap) return; // sadece sepet.html'de çalışır
  const cart = getCart();
  const emptyEl   = document.getElementById('cartEmpty');
  const summaryEl = document.getElementById('cartSummary');

  if (cart.length === 0) {
    wrap.innerHTML = '';
    if (emptyEl)   emptyEl.style.display = 'block';
    if (summaryEl) summaryEl.style.display = 'none';
    return;
  }
  if (emptyEl)   emptyEl.style.display = 'none';
  if (summaryEl) summaryEl.style.display = 'block';

  wrap.innerHTML = cart.map(item => `
    <div class="cart-row">
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-row-info">
        <p class="cart-row-name">${item.name}</p>
        <p class="cart-row-price">${formatPrice(item.price)}</p>
      </div>
      <div class="qty-stepper">
        <button onclick="changeQty('${item.id}', -1)" aria-label="Azalt">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty('${item.id}', 1)" aria-label="Artır">+</button>
      </div>
      <div class="cart-row-subtotal">${formatPrice(item.price * item.qty)}</div>
      <button class="cart-row-remove" onclick="removeFromCart('${item.id}')" title="Kaldır"><i class="bi bi-trash"></i></button>
    </div>
  `).join('');

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent = formatPrice(total);
}

function handleCheckout() {
  if (getCart().length === 0) return;
  showToast('Bu demo sitede ödeme adımı bulunmuyor 🙂');
}

/* ── FAVORİLER SAYFASI ─────────────────────────── */
function renderFavorites() {
  const wrap = document.getElementById('favItems');
  if (!wrap) return; // sadece favoriler.html'de çalışır
  const favs = getFavorites();
  const emptyEl = document.getElementById('favEmpty');

  if (favs.length === 0) {
    wrap.innerHTML = '';
    if (emptyEl) emptyEl.style.display = 'block';
    return;
  }
  if (emptyEl) emptyEl.style.display = 'none';

  wrap.innerHTML = favs.map(item => `
    <div class="product-card" data-id="${item.id}">
      <div class="product-img-wrap">
        <img src="${item.img}" alt="${item.name}">
        <div class="product-actions">
          <button class="action-btn is-fav" title="Favorilerden çıkar" onclick="removeFromFavorites('${item.id}')"><i class="bi bi-heart-fill"></i></button>
          <button class="action-btn wide" onclick="addToCart(this.closest('.product-card'))">Sepete Ekle</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-name">${item.name}</p>
        <div class="product-meta">
          <span class="product-price">${formatPrice(item.price)}</span>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── KATEGORİ TIKLAMA ──────────────────────────── */
function goToCategory(filter) {
  const target = document.getElementById('urunler');
  if (!target) {
    // ürünler section'ı bu sayfada yoksa index.html'e yönlendir
    window.location.href = `index.html#urunler`;
    return;
  }
  target.scrollIntoView({ behavior: 'smooth' });
  const btn = document.querySelector(`.filter-btn[data-filter="${filter}"]`);
  if (btn) setTimeout(() => btn.click(), 400);
}

/* ── SAYFA YÜKLENİNCE ÇALIŞTIR ─────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  syncFavoriteIcons();
  renderCart();
  renderFavorites();
  initSearchFromURL();
});

/* ── ARAMA ─────────────────────────────────────── */
const searchOverlay = document.getElementById('searchOverlay');
const searchToggle  = document.getElementById('searchToggle');
const searchClose   = document.getElementById('searchClose');
const searchInput   = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

function openSearch() {
  if (!searchOverlay) return;
  searchOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => searchInput && searchInput.focus(), 150);
}

function closeSearch() {
  if (!searchOverlay) return;
  searchOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (searchToggle) searchToggle.addEventListener('click', openSearch);
if (searchClose)  searchClose.addEventListener('click', closeSearch);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('open')) {
    closeSearch();
  }
});

/* Sayfadaki ürünleri toplar (sadece #productGrid olan sayfada iş görür) */
function collectSearchableProducts() {
  return Array.from(document.querySelectorAll('#productGrid .product-card')).map(card => {
    const name    = card.querySelector('.product-name')?.textContent.trim() || '';
    const img     = card.querySelector('.product-img-wrap img')?.getAttribute('src') || '';
    const priceEl = card.querySelector('.product-price');
    const price   = priceEl ? priceEl.textContent.trim() : '';
    return { name, img, price, card };
  });
}

function goToSearchResult(card) {
  closeSearch();
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  card.classList.add('search-highlight');
  setTimeout(() => card.classList.remove('search-highlight'), 1400);
}

function runSearch(query) {
  if (!searchResults) return;
  const q = query.trim().toLocaleLowerCase('tr-TR');

  if (!q) {
    searchResults.innerHTML = '';
    return;
  }

  const products = collectSearchableProducts();

  if (products.length === 0) {
    searchResults.innerHTML = `<div class="search-empty">Ürünlerde aramak için Enter'a bas, seni ürünler sayfasına götürelim.</div>`;
    return;
  }

  const matches = products.filter(p => p.name.toLocaleLowerCase('tr-TR').includes(q));

  if (matches.length === 0) {
    searchResults.innerHTML = `<div class="search-empty">"${query}" için sonuç bulunamadı.</div>`;
    return;
  }

  searchResults.innerHTML = matches.map((p, i) => `
    <button class="search-result-item" data-index="${i}">
      <img src="${p.img}" alt="${p.name}">
      <span class="search-result-name">${p.name}</span>
      <span class="search-result-price">${p.price}</span>
    </button>
  `).join('');

  searchResults.querySelectorAll('.search-result-item').forEach((btn, i) => {
    btn.addEventListener('click', () => goToSearchResult(matches[i].card));
  });
}

if (searchInput) {
  searchInput.addEventListener('input', () => runSearch(searchInput.value));
  searchInput.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const q = searchInput.value.trim();
    if (!q) return;
    const products = collectSearchableProducts();
    if (products.length === 0) {
      window.location.href = `index.html?ara=${encodeURIComponent(q)}#urunler`;
      return;
    }
    const firstMatch = products.find(p => p.name.toLocaleLowerCase('tr-TR').includes(q.toLocaleLowerCase('tr-TR')));
    if (firstMatch) goToSearchResult(firstMatch.card);
  });
}

/* URL'de ?ara=... varsa (başka sayfadan yönlendirilmişse) arama kutusunu doldurup çalıştırır */
function initSearchFromURL() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('ara');
  if (q && searchInput) {
    openSearch();
    searchInput.value = q;
    runSearch(q);
  }
}

/* ── NEWSLETTER ────────────────────────────────── */
function handleNewsletter() {
  const email = document.getElementById('nlEmail').value.trim();
  if (!email || !email.includes('@')) {
    showToast('Geçerli bir e-posta gir.');
    return;
  }
  document.querySelector('.nl-form').style.display = 'none';
  document.getElementById('nlSuccess').style.display = 'block';
}

/* ── İLETİŞİM FORMU ────────────────────────────── */
function handleContact() {
  const name  = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const msg   = document.getElementById('fmsg').value.trim();

  if (!name || !email || !msg) {
    showToast('Lütfen tüm alanları doldur.');
    return;
  }

  showToast('Mesajın iletildi, en kısa sürede döneceğiz!');
  ['fname', 'femail', 'fsubject', 'fmsg'].forEach(id => {
    document.getElementById(id).value = '';
  });
}
