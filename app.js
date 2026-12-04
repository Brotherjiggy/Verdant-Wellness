// ============================================
// VERDANT — EDITORIAL WELLNESS STOREFRONT
// ============================================

const products = [
  {
    id: 1,
    name: 'Daily Greens Blend',
    category: 'Daily wellness',
    price: 32,
    oldPrice: 38,
    tag: 'BESTSELLER',
    rating: '4.9',
    reviews: 128,
    desc: 'A simple greens ritual for your everyday routine.',
    photo: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 2,
    name: 'Calm Evening Blend',
    category: 'Rest & reset',
    price: 28,
    rating: '4.8',
    reviews: 86,
    desc: 'A gentle wind-down addition to your evening.',
    photo: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 3,
    name: 'Daily Hydration Mix',
    category: 'Daily wellness',
    price: 24,
    rating: '4.9',
    reviews: 74,
    desc: 'An easy-to-mix hydration companion.',
    photo: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 4,
    name: 'Botanical Face Oil',
    category: 'Skin & care',
    price: 36,
    rating: '4.7',
    reviews: 52,
    desc: 'A lightweight oil for a considered care ritual.',
    photo: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 5,
    name: 'Rest Ritual Tea',
    category: 'Rest & reset',
    price: 19,
    rating: '4.8',
    reviews: 93,
    desc: 'A comforting herbal tea for slower moments.',
    photo: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 6,
    name: 'Daily Vitamin Essentials',
    category: 'Daily wellness',
    price: 26,
    rating: '4.6',
    reviews: 61,
    desc: 'A straightforward addition to your daily routine.',
    photo: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 7,
    name: 'Nourish Hand Cream',
    category: 'Skin & care',
    price: 18,
    rating: '4.9',
    reviews: 47,
    desc: 'A rich, comforting hand-care essential.',
    photo: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 8,
    name: 'Pure Collagen Sachets',
    category: 'Daily wellness',
    price: 42,
    rating: '4.8',
    reviews: 112,
    desc: 'Convenient single-serve sachets for your routine.',
    photo: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85'
  }
];

// ============================================
// BASIC HELPERS
// ============================================

const money = n =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(n);

const $ = id => document.getElementById(id);

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

// ============================================
// APPLICATION STATE
// ============================================

let cart = readStorage('verdant-cart', []);

if (!Array.isArray(cart)) cart = [];

cart = cart.filter(item =>
  products.some(product => product.id === item.id) &&
  Number.isFinite(item.qty) &&
  item.qty > 0
);

let activeFilter = 'All';
let searchTerm = '';
let slideIndex = 0;
let slideTimer;

let lastOrder = readStorage('verdant-last-order', null);

// ============================================
// PRODUCT PHOTOGRAPHY
// ============================================

function productVisual(product) {
  return `
    <img
      class="product-photo"
      src="${product.photo}"
      alt="${product.name} product photograph"
      loading="lazy"
      onerror="this.style.display='none'"
    >
  `;
}

// ============================================
// PRODUCT DISPLAY
// ============================================

function renderProducts() {

  let list = products.filter(product => {

    const matchesCategory =
      activeFilter === 'All' ||
      product.category === activeFilter;

    const matchesSearch =
      (
        product.name +
        ' ' +
        product.category +
        ' ' +
        product.desc
      )
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const sort = $('sortSelect')?.value;

  if (sort === 'price-low') {
    list.sort((a, b) => a.price - b.price);
  }

  if (sort === 'price-high') {
    list.sort((a, b) => b.price - a.price);
  }

  if (sort === 'name') {
    list.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  $('productGrid').innerHTML = list.length

    ? list.map(product => `

      <article class="product-card">

        <div class="product-image">

          ${
            product.tag
              ? `<span class="product-badge">${product.tag}</span>`
              : ''
          }

          ${productVisual(product)}

          <button
            class="quick-add"
            data-add="${product.id}"
          >
            Quick add +
          </button>

        </div>

        <div class="product-info">

          <div class="product-meta">

            <span class="product-category">
              ${product.category}
            </span>

            <span class="rating">
              ★ ${product.rating}
              <span style="color:#a0a99f">
                (${product.reviews})
              </span>
            </span>

          </div>

          <h3 class="product-title">
            ${product.name}
          </h3>

          <p class="product-description">
            ${product.desc}
          </p>

          <div class="product-price">

            ${money(product.price)}

            ${
              product.oldPrice
                ? `
                  <del style="color:#a5aea4;font-weight:400;margin-left:5px">
                    ${money(product.oldPrice)}
                  </del>
                `
                : ''
            }

          </div>

        </div>

      </article>

    `).join('')

    : `
      <p class="empty-results">
        No products match that search. Try another term.
      </p>
    `;
}

// ============================================
// SHOPPING CART STORAGE
// ============================================

function saveCart() {

  localStorage.setItem(
    'verdant-cart',
    JSON.stringify(cart)
  );

  renderCart();
}

// ============================================
// ADD PRODUCT TO CART
// ============================================

function addToCart(id) {

  const item = cart.find(x => x.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({
      id,
      qty: 1
    });
  }

  saveCart();

  showToast('Added to your bag');
}

// ============================================
// CHANGE PRODUCT QUANTITY
// ============================================

function changeQty(id, delta) {

  const item = cart.find(x => x.id === id);

  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter(x => x.id !== id);
  }

  saveCart();
}

// ============================================
// CART TOTAL
// ============================================

function cartTotal() {

  return cart.reduce((sum, item) => {

    const product = products.find(
      p => p.id === item.id
    );

    return sum + product.price * item.qty;

  }, 0);
}

// ============================================
// RENDER SHOPPING CART
// ============================================

function renderCart() {

  const count = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  $('cartCount').textContent = count;

  $('drawerCount').textContent = `(${count})`;

  $('cartItems').innerHTML = cart.map(item => {

    const product = products.find(
      p => p.id === item.id
    );

    return `

      <div class="cart-line">

        <div class="cart-thumb">
          ${productVisual(product)}
        </div>

        <div>

          <h4>${product.name}</h4>

          <p>${money(product.price)}</p>

          <div class="qty-control">

            <button
              data-qty="${product.id}"
              data-delta="-1"
              aria-label="Decrease quantity"
            >
              −
            </button>

            <span>${item.qty}</span>

            <button
              data-qty="${product.id}"
              data-delta="1"
              aria-label="Increase quantity"
            >
              +
            </button>

          </div>

        </div>

        <strong>
          ${money(product.price * item.qty)}
        </strong>

      </div>

    `;

  }).join('');

  $('cartEmpty').style.display =
    count ? 'none' : 'block';

  $('cartSummary').style.display =
    count ? 'block' : 'none';

  $('cartSubtotal').textContent =
    money(cartTotal());

  $('checkoutTotal').textContent =
    money(cartTotal());
}

// ============================================
// CART DRAWER
// ============================================

function openCart() {

  $('cartDrawer').classList.add('open');

  $('drawerBackdrop').classList.add('open');

  $('cartDrawer').setAttribute(
    'aria-hidden',
    'false'
  );
}

function closeCart() {

  $('cartDrawer').classList.remove('open');

  $('drawerBackdrop').classList.remove('open');

  $('cartDrawer').setAttribute(
    'aria-hidden',
    'true'
  );
}

// ============================================
// NOTIFICATION MESSAGE
// ============================================

function showToast(message) {

  $('toast').textContent = message;

  $('toast').classList.add('show');

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {

    $('toast').classList.remove('show');

  }, 2300);
}

// ============================================
// HERO SLIDESHOW
// ============================================

function showSlide(index) {

  const slides = [
    ...document.querySelectorAll('.hero-slide')
  ];

  slideIndex =
    (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {

    slide.classList.toggle(
      'active',
      i === slideIndex
    );

  });

  [...$('slideDots').children].forEach((dot, i) => {

    dot.classList.toggle(
      'active',
      i === slideIndex
    );

  });
}

function startSlides() {

  clearInterval(slideTimer);

  slideTimer = setInterval(() => {

    showSlide(slideIndex + 1);

  }, 5500);
}

// ============================================
// MODAL CONTROLS
// ============================================

function openModal(id) {

  $(id).classList.add('open');

  document.body.style.overflow = 'hidden';
}

function closeModal(id) {

  $(id).classList.remove('open');

  if (!document.querySelector('.modal-backdrop.open')) {

    document.body.style.overflow = '';

  }
}

// ============================================
// ORDER TRACKING DISPLAY
// ============================================

function renderTracking(order) {

  const stages = [
    'Order confirmed',
    'Preparing your order',
    'On its way',
    'Out for delivery',
    'Delivered'
  ];

  const descriptions = [
    'We have received your order.',
    'Your items are being carefully prepared.',
    'Your parcel has left our fulfilment centre.',
    'Your courier is making the final journey.',
    'Your order has been delivered.'
  ];

  const current = order.statusIndex;

  $('trackingResult').innerHTML = `

    <div class="tracking-result-card">

      <div class="tracking-order-meta">

        <span>ORDER ${order.code}</span>

        <span class="status-pill">
          ${stages[current]}
        </span>

      </div>

      <p style="font:600 15px var(--display);margin:14px 0 4px">

        ${order.customer || 'Your order'}

      </p>

      <p style="font-size:10px;color:#8b978c;margin:0">

        ${order.address || 'Delivery details confirmed at checkout'}

      </p>

      <div class="tracking-timeline">

        ${stages.map((stage, i) => `

          <div class="timeline-step ${i <= current ? 'done' : ''}">

            <span class="timeline-dot"></span>

            <div>

              <h4>${stage}</h4>

              <p>
                ${i <= current ? descriptions[i] : 'Update pending'}
              </p>

            </div>

          </div>

        `).join('')}

      </div>

    </div>

  `;
}

// ============================================
// PRODUCT ADD TO CART EVENT
// ============================================

$('productGrid').addEventListener('click', e => {

  const button = e.target.closest('[data-add]');

  if (button) {

    addToCart(Number(button.dataset.add));

  }

});

// ============================================
// CART QUANTITY EVENTS
// ============================================

$('cartItems').addEventListener('click', e => {

  const button = e.target.closest('[data-qty]');

  if (button) {

    changeQty(
      Number(button.dataset.qty),
      Number(button.dataset.delta)
    );

  }

});

// ============================================
// PRODUCT CATEGORY FILTERS
// ============================================

$('filterPills').addEventListener('click', e => {

  const button = e.target.closest('[data-filter]');

  if (!button) return;

  activeFilter = button.dataset.filter;

  document.querySelectorAll('.filter-pill').forEach(item => {

    item.classList.toggle(
      'active',
      item === button
    );

  });

  renderProducts();

});

// ============================================
// PRODUCT SORTING
// ============================================

$('sortSelect').addEventListener(
  'change',
  renderProducts
);

// ============================================
// CART BUTTON EVENTS
// ============================================

$('cartOpen').addEventListener(
  'click',
  openCart
);

$('cartClose').addEventListener(
  'click',
  closeCart
);

$('drawerBackdrop').addEventListener(
  'click',
  closeCart
);

$('continueShopping').addEventListener(
  'click',
  closeCart
);

// ============================================
// CHECKOUT OPEN
// ============================================

$('checkoutOpen').addEventListener('click', () => {

  if (!cart.length) return;

  closeCart();

  openModal('modalBackdrop');

});

// ============================================
// CHECKOUT CLOSE
// ============================================

$('checkoutClose').addEventListener('click', () => {

  closeModal('modalBackdrop');

});

$('modalBackdrop').addEventListener('click', e => {

  if (e.target === $('modalBackdrop')) {

    closeModal('modalBackdrop');

  }

});

// ============================================
// CHECKOUT FORM SUBMISSION
// ============================================

$('checkoutForm').addEventListener('submit', e => {

  e.preventDefault();

  const data = new FormData(e.currentTarget);

  const code =
    'VRD-' + Math.floor(10000 + Math.random() * 89999);

  lastOrder = {

    code,

    customer:
      `${data.get('firstName')} ${data.get('lastName')}`,

    address:
      `${data.get('address')}, ${data.get('city')}`,

    statusIndex: 1,

    items: [...cart],

    total: cartTotal()

  };

  localStorage.setItem(
    'verdant-last-order',
    JSON.stringify(lastOrder)
  );

  cart = [];

  saveCart();

  e.currentTarget.reset();

  closeModal('modalBackdrop');

  showToast(`Demo order placed · ${code}`);

  setTimeout(() => {

    renderTracking(lastOrder);

    openModal('trackingModalBackdrop');

  }, 450);

});

// ============================================
// TRACKING MODAL CLOSE
// ============================================

$('trackingClose').addEventListener('click', () => {

  closeModal('trackingModalBackdrop');

});

$('trackingModalBackdrop').addEventListener('click', e => {

  if (e.target === $('trackingModalBackdrop')) {

    closeModal('trackingModalBackdrop');

  }

});

// ============================================
// TRACKING SEARCH
// ============================================

$('trackingForm').addEventListener('submit', e => {

  e.preventDefault();

  const code =
    $('trackingInput').value.trim().toUpperCase();

  const order = readStorage(
    'verdant-last-order',
    null
  );

  if (order && order.code === code) {

    renderTracking(order);

  } else if (code === 'VRD-10482') {

    renderTracking({

      code,

      customer: 'Sample customer',

      address: 'Sample delivery address',

      statusIndex: 2

    });

  } else {

    $('trackingResult').innerHTML = `

      <div class="tracking-result-card">

        <h3 style="font:600 16px var(--display)">

          We couldn’t find that order.

        </h3>

        <p style="font-size:11px;color:#89958a;line-height:1.7">

          Check the number and try again. For this demo, use

          <b>VRD-10482</b> or the order number created at checkout.

        </p>

      </div>

    `;

  }

  $('trackingTitle').innerHTML =
    'Your order <em>update.</em>';

  openModal('trackingModalBackdrop');

});

// ============================================
// SEARCH PANEL
// ============================================

$('searchToggle').addEventListener('click', () => {

  $('searchPanel').classList.add('open');

  $('searchPanel').setAttribute(
    'aria-hidden',
    'false'
  );

  $('searchInput').focus();

});

$('searchClose').addEventListener('click', () => {

  $('searchPanel').classList.remove('open');

  $('searchPanel').setAttribute(
    'aria-hidden',
    'true'
  );

  $('searchInput').value = '';

  searchTerm = '';

  renderProducts();

});

$('searchInput').addEventListener('input', e => {

  searchTerm = e.target.value;

  activeFilter = 'All';

  document.querySelectorAll('.filter-pill').forEach(item => {

    item.classList.toggle(
      'active',
      item.dataset.filter === 'All'
    );

  });

  renderProducts();

});

// ============================================
// SLIDESHOW NAVIGATION
// ============================================

$('prevSlide').addEventListener('click', () => {

  showSlide(slideIndex - 1);

  startSlides();

});

$('nextSlide').addEventListener('click', () => {

  showSlide(slideIndex + 1);

  startSlides();

});

$('slideDots').addEventListener('click', e => {

  const index = [
    ...$('slideDots').children
  ].indexOf(e.target);

  if (index >= 0) {

    showSlide(index);

    startSlides();

  }

});

// ============================================
// CATEGORY CARD NAVIGATION
// ============================================

document.querySelectorAll('.category-card').forEach(card => {

  card.addEventListener('click', () => {

    activeFilter = card.dataset.category;

    document.querySelectorAll('.filter-pill').forEach(item => {

      item.classList.toggle(
        'active',
        item.dataset.filter === activeFilter
      );

    });

    renderProducts();

  });

});

// ============================================
// MOBILE NAVIGATION
// ============================================

$('mobileMenu').addEventListener('click', () => {

  const open =
    $('mainNav').classList.toggle('open');

  $('mobileMenu').setAttribute(
    'aria-expanded',
    String(open)
  );

});

document.querySelectorAll('.main-nav a').forEach(link => {

  link.addEventListener('click', () => {

    $('mainNav').classList.remove('open');

    $('mobileMenu').setAttribute(
      'aria-expanded',
      'false'
    );

  });

});

// ============================================
// NEWSLETTER FORM
// ============================================

$('newsletterForm').addEventListener('submit', e => {

  e.preventDefault();

  $('newsletterMessage').textContent =
    'Thanks for joining the Verdant list! (Demo only)';

  e.currentTarget.reset();

});

// ============================================
// KEYBOARD CONTROLS
// ============================================

document.addEventListener('keydown', e => {

  if (e.key === 'Escape') {

    closeCart();

    closeModal('modalBackdrop');

    closeModal('trackingModalBackdrop');

    $('searchPanel').classList.remove('open');

    $('searchPanel').setAttribute(
      'aria-hidden',
      'true'
    );

    $('mainNav').classList.remove('open');

    $('mobileMenu').setAttribute(
      'aria-expanded',
      'false'
    );

  }

});

// ============================================
// INITIALIZE WEBSITE
// ============================================

$('year').textContent =
  new Date().getFullYear();

renderProducts();

renderCart();

showSlide(0);

startSlides();
