const products = [
  {id:1,name:'Daily Greens Blend',category:'Daily wellness',price:32,oldPrice:38,tag:'BESTSELLER',rating:'4.9',reviews:128,desc:'A simple greens ritual for your everyday routine.',kind:'jar',tone:'green',label:'DAILY GREENS',size:'30 servings'},
  {id:2,name:'Calm Evening Blend',category:'Rest & reset',price:28,rating:'4.8',reviews:86,desc:'A gentle wind-down addition to your evening.',kind:'pouch',tone:'peach',label:'CALM BLEND',size:'20 servings'},
  {id:3,name:'Daily Hydration Mix',category:'Daily wellness',price:24,rating:'4.9',reviews:74,desc:'An easy-to-mix hydration companion.',kind:'pouch',tone:'sand',label:'HYDRATE',size:'15 sachets'},
  {id:4,name:'Botanical Face Oil',category:'Skin & care',price:36,rating:'4.7',reviews:52,desc:'A lightweight oil for a considered care ritual.',kind:'oil',tone:'peach',label:'GLOW OIL',size:'30 ml'},
  {id:5,name:'Rest Ritual Tea',category:'Rest & reset',price:19,rating:'4.8',reviews:93,desc:'A comforting herbal tea for slower moments.',kind:'jar',tone:'lilac',label:'REST RITUAL',size:'20 tea bags'},
  {id:6,name:'Daily Vitamin Essentials',category:'Daily wellness',price:26,rating:'4.6',reviews:61,desc:'A straightforward addition to your daily routine.',kind:'jar',tone:'green',label:'DAILY',size:'60 capsules'},
  {id:7,name:'Nourish Hand Cream',category:'Skin & care',price:18,rating:'4.9',reviews:47,desc:'A rich, comforting hand-care essential.',kind:'tube',tone:'lilac',label:'NOURISH',size:'75 ml'},
  {id:8,name:'Pure Collagen Sachets',category:'Daily wellness',price:42,rating:'4.8',reviews:112,desc:'Convenient single-serve sachets for your routine.',kind:'pouch',tone:'sand',label:'PURE',size:'30 sachets'}
];

const money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const $ = id => document.getElementById(id);

let cart = JSON.parse(localStorage.getItem('verdant-cart') || '[]');
let activeFilter = 'All';
let searchTerm = '';
let slideIndex = 0;
let slideTimer;
let lastOrder = null;

function productVisual(p){
  return `<div class="product-visual ${p.kind}">
    <small>VERDANT</small>
    <b>${p.label.replace(' ','<br>')}</b>
    <span>${p.size}</span>
  </div>`;
}

function renderProducts(){
  let list = products.filter(p =>
    (activeFilter==='All'||p.category===activeFilter) &&
    (p.name+' '+p.category+' '+p.desc)
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const sort=$('sortSelect')?.value;

  if(sort==='price-low')list.sort((a,b)=>a.price-b.price);
  if(sort==='price-high')list.sort((a,b)=>b.price-a.price);
  if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));

  $('productGrid').innerHTML=list.length
    ?list.map(p=>`
      <article class="product-card">
        <div class="product-image ${p.tone}">
          ${p.tag?`<span class="product-badge">${p.tag}</span>`:''}
          ${productVisual(p)}
          <button class="quick-add" data-add="${p.id}">Quick add +</button>
        </div>
        <div class="product-info">
          <div class="product-meta">
            <span class="product-category">${p.category}</span>
            <span class="rating">★ ${p.rating}
              <span style="color:#a0a99f">(${p.reviews})</span>
            </span>
          </div>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-description">${p.desc}</p>
          <div class="product-price">
            ${money(p.price)}
            ${p.oldPrice?`<del style="color:#a5aea4;font-weight:400;margin-left:5px">${money(p.oldPrice)}</del>`:''}
          </div>
        </div>
      </article>
    `).join('')
    :'<p class="empty-results">No products match that search. Try another term.</p>';
}

function saveCart(){
  localStorage.setItem('verdant-cart',JSON.stringify(cart));
  renderCart();
}

function addToCart(id){
  const item=cart.find(x=>x.id===id);

  if(item)item.qty++;
  else cart.push({id,qty:1});

  saveCart();
  showToast('Added to your bag');
}

function changeQty(id,delta){
  const item=cart.find(x=>x.id===id);

  if(!item)return;

  item.qty+=delta;

  if(item.qty<=0)
    cart=cart.filter(x=>x.id!==id);

  saveCart();
}

function cartTotal(){
  return cart.reduce(
    (sum,item)=>
      sum+products.find(p=>p.id===item.id).price*item.qty,
    0
  );
}

function renderCart(){
  const count=cart.reduce((n,i)=>n+i.qty,0);

  $('cartCount').textContent=count;
  $('drawerCount').textContent=`(${count})`;

  $('cartItems').innerHTML=cart.map(i=>{
    const p=products.find(x=>x.id===i.id);

    return `
      <div class="cart-line">
        <div class="cart-thumb">${productVisual(p)}</div>
        <div>
          <h4>${p.name}</h4>
          <p>${money(p.price)}</p>
          <div class="qty-control">
            <button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
            <span>${i.qty}</span>
            <button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <strong>${money(p.price*i.qty)}</strong>
      </div>
    `;
  }).join('');

  $('cartEmpty').style.display=count?'none':'block';
  $('cartSummary').style.display=count?'block':'none';
  $('cartSubtotal').textContent=money(cartTotal());
  $('checkoutTotal').textContent=money(cartTotal());
}

function openCart(){
  $('cartDrawer').classList.add('open');
  $('drawerBackdrop').classList.add('open');
  $('cartDrawer').setAttribute('aria-hidden','false');
}

function closeCart(){
  $('cartDrawer').classList.remove('open');
  $('drawerBackdrop').classList.remove('open');
  $('cartDrawer').setAttribute('aria-hidden','true');
}

function showToast(message){
  $('toast').textContent=message;
  $('toast').classList.add('show');

  clearTimeout(showToast.timer);

  showToast.timer=setTimeout(
    ()=>$('toast').classList.remove('show'),
    2300
  );
}

function showSlide(index){
  const slides=[...document.querySelectorAll('.hero-slide')];

  slideIndex=(index+slides.length)%slides.length;

  slides.forEach((s,i)=>
    s.classList.toggle('active',i===slideIndex)
  );

  [...$('slideDots').children].forEach((d,i)=>
    d.classList.toggle('active',i===slideIndex)
  );
}

function startSlides(){
  clearInterval(slideTimer);

  slideTimer=setInterval(
    ()=>showSlide(slideIndex+1),
    5500
  );
}

function openModal(id){
  $(id).classList.add('open');
  document.body.style.overflow='hidden';
}

function closeModal(id){
  $(id).classList.remove('open');

  if(!document.querySelector('.modal-backdrop.open'))
    document.body.style.overflow='';
}

function renderTracking(order){
  const stages=[
    'Order confirmed',
    'Preparing your order',
    'On its way',
    'Out for delivery',
    'Delivered'
  ];

  const descriptions=[
    'We have received your order.',
    'Your items are being carefully prepared.',
    'Your parcel has left our fulfilment centre.',
    'Your courier is making the final journey.',
    'Your order has been delivered.'
  ];

  const current=order.statusIndex;

  $('trackingResult').innerHTML=`
    <div class="tracking-result-card">
      <div class="tracking-order-meta">
        <span>ORDER ${order.code}</span>
        <span class="status-pill">${stages[current]}</span>
      </div>

      <p style="font:600 15px var(--display);margin:14px 0 4px">
        ${order.customer||'Your order'}
      </p>

      <p style="font-size:10px;color:#8b978c;margin:0">
        ${order.address||'Delivery details confirmed at checkout'}
      </p>

      <div class="tracking-timeline">
        ${stages.map((s,i)=>`
          <div class="timeline-step ${i<=current?'done':''}">
            <span class="timeline-dot"></span>
            <div>
              <h4>${s}</h4>
              <p>${i<=current?descriptions[i]:'Update pending'}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// PRODUCT ADD TO CART

$('productGrid').addEventListener('click',e=>{
  const b=e.target.closest('[data-add]');

  if(b)addToCart(Number(b.dataset.add));
});

// CART QUANTITY CONTROLS

$('cartItems').addEventListener('click',e=>{
  const b=e.target.closest('[data-qty]');

  if(b)
    changeQty(
      Number(b.dataset.qty),
      Number(b.dataset.delta)
    );
});

// PRODUCT FILTERS

$('filterPills').addEventListener('click',e=>{
  const b=e.target.closest('[data-filter]');

  if(!b)return;

  activeFilter=b.dataset.filter;

  document.querySelectorAll('.filter-pill').forEach(x=>
    x.classList.toggle('active',x===b)
  );

  renderProducts();
});

// PRODUCT SORTING

$('sortSelect').addEventListener('change',renderProducts);

// CART DRAWER

$('cartOpen').addEventListener('click',openCart);
$('cartClose').addEventListener('click',closeCart);
$('drawerBackdrop').addEventListener('click',closeCart);
$('continueShopping').addEventListener('click',closeCart);

// CHECKOUT

$('checkoutOpen').addEventListener('click',()=>{
  if(!cart.length)return;

  closeCart();
  openModal('modalBackdrop');
});

$('checkoutClose').addEventListener('click',()=>{
  closeModal('modalBackdrop');
});

$('modalBackdrop').addEventListener('click',e=>{
  if(e.target===$('modalBackdrop'))
    closeModal('modalBackdrop');
});

$('checkoutForm').addEventListener('submit',e=>{
  e.preventDefault();

  const data=new FormData(e.currentTarget);

  const code='VRD-'+Math.floor(10000+Math.random()*89999);

  lastOrder={
    code,
    customer:`${data.get('firstName')} ${data.get('lastName')}`,
    address:`${data.get('address')}, ${data.get('city')}`,
    statusIndex:1,
    items:[...cart],
    total:cartTotal()
  };

  localStorage.setItem(
    'verdant-last-order',
    JSON.stringify(lastOrder)
  );

  cart=[];

  saveCart();

  e.currentTarget.reset();

  closeModal('modalBackdrop');

  showToast(`Demo order placed · ${code}`);

  setTimeout(()=>{
    renderTracking(lastOrder);
    openModal('trackingModalBackdrop');
  },450);
});

// TRACKING MODAL

$('trackingClose').addEventListener('click',()=>{
  closeModal('trackingModalBackdrop');
});

$('trackingModalBackdrop').addEventListener('click',e=>{
  if(e.target===$('trackingModalBackdrop'))
    closeModal('trackingModalBackdrop');
});

// TRACKING SEARCH

$('trackingForm').addEventListener('submit',e=>{
  e.preventDefault();

  const code=$('trackingInput').value.trim().toUpperCase();

  let order=JSON.parse(
    localStorage.getItem('verdant-last-order')||'null'
  );

  if(order&&order.code===code){

    renderTracking(order);

  }else if(code==='VRD-10482'){

    renderTracking({
      code,
      customer:'Sample customer',
      address:'Sample delivery address',
      statusIndex:2
    });

  }else{

    $('trackingResult').innerHTML=`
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

  $('trackingTitle').innerHTML='Your order <em>update.</em>';

  openModal('trackingModalBackdrop');
});

// SEARCH

$('searchToggle').addEventListener('click',()=>{
  $('searchPanel').classList.add('open');

  $('searchPanel').setAttribute('aria-hidden','false');

  $('searchInput').focus();
});

$('searchClose').addEventListener('click',()=>{
  $('searchPanel').classList.remove('open');

  $('searchPanel').setAttribute('aria-hidden','true');

  $('searchInput').value='';

  searchTerm='';

  renderProducts();
});

$('searchInput').addEventListener('input',e=>{
  searchTerm=e.target.value;

  activeFilter='All';

  document.querySelectorAll('.filter-pill').forEach(x=>
    x.classList.toggle('active',x.dataset.filter==='All')
  );

  renderProducts();

  document.querySelector('#shop').scrollIntoView({
    behavior:'smooth'
  });
});

// SLIDESHOW CONTROLS

$('prevSlide').addEventListener('click',()=>{
  showSlide(slideIndex-1);
  startSlides();
});

$('nextSlide').addEventListener('click',()=>{
  showSlide(slideIndex+1);
  startSlides();
});

$('slideDots').addEventListener('click',e=>{
  const i=[...$('slideDots').children].indexOf(e.target);

  if(i>=0){
    showSlide(i);
    startSlides();
  }
});

// CATEGORY CARDS

document.querySelectorAll('.category-card').forEach(card=>
  card.addEventListener('click',()=>{
    activeFilter=card.dataset.category;

    document.querySelectorAll('.filter-pill').forEach(x=>
      x.classList.toggle('active',x.dataset.filter===activeFilter)
    );

    renderProducts();
  })
);

// MOBILE NAVIGATION

$('mobileMenu').addEventListener('click',()=>{
  const open=$('mainNav').classList.toggle('open');

  $('mobileMenu').setAttribute('aria-expanded',String(open));
});

document.querySelectorAll('.main-nav a').forEach(a=>
  a.addEventListener('click',()=>{
    $('mainNav').classList.remove('open');

    $('mobileMenu').setAttribute('aria-expanded','false');
  })
);

// NEWSLETTER

$('newsletterForm').addEventListener('submit',e=>{
  e.preventDefault();

  $('newsletterMessage').textContent=
    'Thanks for joining the Verdant list! (Demo only)';

  e.currentTarget.reset();
});

// KEYBOARD CONTROLS

document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    closeCart();

    closeModal('modalBackdrop');

    closeModal('trackingModalBackdrop');

    $('searchPanel').classList.remove('open');

    $('mainNav').classList.remove('open');
  }
});

// INITIALIZE WEBSITE

$('year').textContent=new Date().getFullYear();

renderProducts();

renderCart();

startSlides();
