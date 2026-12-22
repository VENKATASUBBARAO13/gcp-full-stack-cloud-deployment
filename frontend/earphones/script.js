
/* Advanced interactions — script.js (shared across categories) */
/* Sample product catalog (replaceable) */
const catalog = {
  "computers": [
    {
      "id": "pv-pc",
      "name": "Gaming desktop PC",
      "price": 84990,
      "img": "/playvault-assets/pc.png",
      "rating": 4.5,
      "desc": "Illustrative gaming desktop"
    },
    {
      "id": "pv-1551360",
      "name": "Forza Horizon 5 — PC · Steam · Digital code",
      "price": 3499,
      "img": "/main/art/1551360.jpg",
      "rating": 4.5,
      "desc": "PC · Steam · Digital code"
    },
    {
      "id": "pv-1091500",
      "name": "Cyberpunk 2077 — PC · Steam · Digital code",
      "price": 2499,
      "img": "/main/art/1091500.jpg",
      "rating": 4.5,
      "desc": "PC · Steam · Digital code"
    },
    {
      "id": "pv-1817070",
      "name": "Spider-Man Remastered — PC · Steam · Digital code",
      "price": 3999,
      "img": "/main/art/1817070.jpg",
      "rating": 4.5,
      "desc": "PC · Steam · Digital code"
    },
    {
      "id": "pv-1086940",
      "name": "Baldur’s Gate 3 — PC · Steam · Digital code",
      "price": 2999,
      "img": "/main/art/1086940.jpg",
      "rating": 4.5,
      "desc": "PC · Steam · Digital code"
    },
    {
      "id": "pv-1145360",
      "name": "Hades — PC · Steam · Digital code",
      "price": 1100,
      "img": "/main/art/1145360.jpg",
      "rating": 4.5,
      "desc": "PC · Steam · Digital code"
    }
  ],
  "electronics": [
    {
      "id": "pv-ps5",
      "name": "PlayStation 5 — Sony · Disc edition · Console",
      "price": 54990,
      "img": "/main/art/ps5.png",
      "rating": 4.5,
      "desc": "Disc edition · Console"
    },
    {
      "id": "pv-switch",
      "name": "Nintendo Switch — Nintendo · Neon · Console",
      "price": 26999,
      "img": "/main/art/switch.png",
      "rating": 4.5,
      "desc": "Neon · Console"
    },
    {
      "id": "pv-xbox",
      "name": "Xbox Series X",
      "price": 49990,
      "img": "/playvault-assets/xbox.jpg",
      "rating": 4.5,
      "desc": "Home gaming console"
    }
  ],
  "phones": [
    {
      "id": "pv-deck",
      "name": "Steam Deck",
      "price": 45990,
      "img": "/playvault-assets/deck.png",
      "rating": 4.5,
      "desc": "Handheld PC gaming"
    },
    {
      "id": "pv-switch",
      "name": "Nintendo Switch — Nintendo · Neon · Console",
      "price": 26999,
      "img": "/main/art/switch.png",
      "rating": 4.5,
      "desc": "Neon · Console"
    },
    {
      "id": "pv-psp",
      "name": "PlayStation Portable (pre-owned demo)",
      "price": 6990,
      "img": "/playvault-assets/psp.png",
      "rating": 4.5,
      "desc": "Portable console"
    }
  ],
  "earphones": [
    {
      "id": "pv-headset",
      "name": "Wired PC headset",
      "price": 2499,
      "img": "/playvault-assets/headset.jpg",
      "rating": 4.5,
      "desc": "Voice chat and gaming audio"
    }
  ],
  "storefront": [
    {
      "id": "pv-1551360",
      "name": "Forza Horizon 5 — PC · Steam · Digital code",
      "price": 3499,
      "img": "/main/art/1551360.jpg",
      "rating": 4.5,
      "desc": "PC · Steam · Digital code"
    },
    {
      "id": "pv-1245620",
      "name": "Elden Ring — PS5 · Game disc",
      "price": 2999,
      "img": "/main/art/1245620.jpg",
      "rating": 4.5,
      "desc": "PS5 · Game disc"
    },
    {
      "id": "pv-1091500",
      "name": "Cyberpunk 2077 — PC · Steam · Digital code",
      "price": 2499,
      "img": "/main/art/1091500.jpg",
      "rating": 4.5,
      "desc": "PC · Steam · Digital code"
    },
    {
      "id": "pv-1174180",
      "name": "Red Dead Redemption 2 — PS4 · Game disc",
      "price": 2199,
      "img": "/main/art/1174180.jpg",
      "rating": 4.5,
      "desc": "PS4 · Game disc"
    },
    {
      "id": "pv-1817070",
      "name": "Spider-Man Remastered — PC · Steam · Digital code",
      "price": 3999,
      "img": "/main/art/1817070.jpg",
      "rating": 4.5,
      "desc": "PC · Steam · Digital code"
    },
    {
      "id": "pv-1593500",
      "name": "God of War — PS4 · Game disc",
      "price": 1499,
      "img": "/main/art/1593500.jpg",
      "rating": 4.5,
      "desc": "PS4 · Game disc"
    },
    {
      "id": "pv-2358720",
      "name": "Black Myth: Wukong — PS5 · Game disc",
      "price": 4999,
      "img": "/main/art/2358720.jpg",
      "rating": 4.5,
      "desc": "PS5 · Game disc"
    },
    {
      "id": "pv-1086940",
      "name": "Baldur’s Gate 3 — PC · Steam · Digital code",
      "price": 2999,
      "img": "/main/art/1086940.jpg",
      "rating": 4.5,
      "desc": "PC · Steam · Digital code"
    },
    {
      "id": "pv-292030",
      "name": "The Witcher 3 — Xbox One · Game disc",
      "price": 1999,
      "img": "/main/art/292030.jpg",
      "rating": 4.5,
      "desc": "Xbox One · Game disc"
    },
    {
      "id": "pv-1145360",
      "name": "Hades — PC · Steam · Digital code",
      "price": 1100,
      "img": "/main/art/1145360.jpg",
      "rating": 4.5,
      "desc": "PC · Steam · Digital code"
    }
  ]
};

/* ---------- State ---------- */
const body = document.body;
const category = body.getAttribute('data-category') || 'electronics';
let products = catalog[category] || [];
let cart = {}; // {id: qty}
let lazyEnabled = true;

/* ---------- DOM shortcuts ---------- */
const preloader = document.getElementById('preloader');
const gridView = document.getElementById('gridView');
const carouselView = document.getElementById('carouselView');
const swiperWrapper = document.getElementById('swiperWrapper');
const pageTitle = document.getElementById('page-title');
const heroName = document.getElementById('hero-name');
const heroPrice = document.getElementById('hero-price');
const heroImage = document.getElementById('hero-image');
const cartBtn = document.getElementById('cartBtn');
const cartEl = document.getElementById('cart');
const cartList = document.getElementById('cartList');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalAdd = document.getElementById('modalAdd');

const searchInput = document.getElementById('search');
const sortEl = document.getElementById('sort');
const gridBtn = document.getElementById('gridBtn');
const carouselBtn = document.getElementById('carouselBtn');
const viewToggle = document.getElementById('viewToggle');
const themeToggle = document.getElementById('themeToggle');
const toggleLazy = document.getElementById('toggleLazy');
const clearSearch = document.getElementById('clearSearch');

pageTitle.textContent = "Gaming audio";
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Utility ---------- */
const fmt = n => '₹' + n.toLocaleString('en-IN');
const byId = id => document.getElementById(id);
const API_BASE = '/api';
const USER_KEY = 'googleStoreUser';

function getCurrentUser(){
  try{
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  }catch(e){}
  return null;
}

function redirectHomeForLogin(){
  const next = encodeURIComponent(location.pathname);
  window.location.href = `/?auth=login&redirect=${next}`;
}

function requireUser(){
  const user = getCurrentUser();
  if(!user || !user.email) throw new Error('Please login on the home page before using cart checkout.');
  return user;
}

function userQuery(){
  return new URLSearchParams({ email: requireUser().email }).toString();
}

async function saveCartItem(id){
  const p = getById(id);
  if(!p || !cart[id]) return;
  try{
    await fetch(`${API_BASE}/cart/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: requireUser().email,
        product_id: p.id,
        product_name: p.name,
        product_image: p.img,
        product_description: p.desc,
        price: p.price,
        quantity: 1
      })
    });
  }catch(e){ console.warn('Cart save failed', e); }
}

async function updateCartItem(id){
  await fetch(`${API_BASE}/cart/items`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: requireUser().email, product_id: id, quantity: cart[id] || 0 })
  });
}

async function deleteCartItem(id){
  try{
    await fetch(`${API_BASE}/cart/items`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: requireUser().email, product_id: id })
    });
  }catch(e){ console.warn('Cart delete failed', e); }
}

async function clearCartInDb(){
  try{
    await Promise.all(Object.keys(cart).map(id => deleteCartItem(id)));
  }catch(e){ console.warn('Cart clear failed', e); }
}

async function loadCartFromDb(){
  try{
    const user = getCurrentUser();
    if(!user || !user.email) return;
    const res = await fetch(`${API_BASE}/cart?${new URLSearchParams({ email: user.email })}`);
    const data = await res.json();
    if(!res.ok) throw new Error(data.error || 'Unable to load cart');
    cart = {};
    (data.items || []).forEach(item => {
      cart[item.product_id] = Number(item.quantity) || 1;
    });
    renderCart();
  }catch(e){
    console.warn('Cart load failed', e);
  }
}

async function placeOrderInDb(method='UPI'){
  const user = requireUser();
  const payload = {
    email: user.email,
    shipping_name: (typeof getCustomerName === 'function' ? getCustomerName() : '') || user.full_name || user.username || 'Store Customer',
    shipping_address: user.address || 'Address not provided',
    shipping_phone: (typeof getCustomerMobile === 'function' ? getCustomerMobile() : '') || user.phone || '',
    payment_method: method,
    payment_status: 'paid',
    transaction_reference: `${method}-${Date.now()}`,
    payment_notes: `Paid via ${method}`
  };
  const res = await fetch(`${API_BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if(!res.ok) throw new Error(data.error || 'Order failed');
  cart = {};
  renderCart();
  return data;
}

/* ---------- Render grid ---------- */
function renderGrid(items){
  gridView.innerHTML = '';
  if(!items.length){ gridView.innerHTML = '<div class="muted">No products found.</div>'; return; }
  items.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'card tilt';
    card.innerHTML = `
      <div class="thumb"><img ${lazyEnabled ? 'loading="lazy"' : ''} src="${p.img}" alt="${p.name}"></div>
      <div class="meta"><div class="title">${p.name}</div><div class="price">${fmt(p.price)}</div></div>
      <div class="muted" style="font-size:13px">⭐ ${p.rating} · ${p.desc}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
        <div><button class="btn small quick" data-id="${p.id}">Quick view</button>
             <button class="btn small ghost add" data-id="${p.id}">Add</button></div>
        <button class="btn small ghost fav" data-id="${p.id}">♡</button>
      </div>
    `;
    gridView.appendChild(card);
  });

  // tilt effect
  if(window.VanillaTilt){ VanillaTilt.init(document.querySelectorAll('.tilt'), {max:8,speed:400,glare:true,"max-glare":0.08}); }

  // card listeners
  gridView.querySelectorAll('.quick').forEach(b=> b.onclick = e => openModal(getById(b.dataset.id)));
  gridView.querySelectorAll('.add').forEach(b=> b.onclick = e => addToCart(b.dataset.id,1));
}

/* ---------- Render carousel ---------- */
let swiperInstance = null;
function renderCarousel(items){
  swiperWrapper.innerHTML = '';
  if(!items.length){ swiperWrapper.innerHTML = '<div class="muted">No products</div>'; return; }
  items.forEach(p=>{
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';
    slide.innerHTML = `<div class="swiper-card card">
        <div class="thumb"><img ${lazyEnabled ? 'loading="lazy"' : ''} src="${p.img}" alt="${p.name}"></div>
        <div class="meta"><div class="title">${p.name}</div><div class="price">${fmt(p.price)}</div></div>
        <div class="muted" style="font-size:13px">⭐ ${p.rating}</div>
        <div style="margin-top:10px;display:flex;gap:8px"><button class="btn small quick" data-id="${p.id}">Quick view</button><button class="btn small ghost add" data-id="${p.id}">Add</button></div>
      </div>`;
    swiperWrapper.appendChild(slide);
  });

  // init/refresh Swiper
  if(typeof Swiper !== 'undefined'){
    if(swiperInstance) swiperInstance.destroy(true,true);
    swiperInstance = new Swiper('.mySwiper', {
      slidesPerView: 1.3, centeredSlides: true, spaceBetween: 18, loop:false,
      breakpoints: { 640:{slidesPerView:1.6}, 980:{slidesPerView:2.2}, 1200:{slidesPerView:3} },
      navigation:{ nextEl:'.swiper-button-next', prevEl:'.swiper-button-prev' },
      pagination:{ el:'.swiper-pagination', clickable:true }
    });
  }

  // bind buttons inside slides
  document.querySelectorAll('.quick').forEach(b => b.onclick = e => openModal(getById(b.dataset.id)));
  document.querySelectorAll('.add').forEach(b => b.onclick = e => addToCart(b.dataset.id,1));
}

/* ---------- Modal ---------- */
function openModal(p){
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden','false');
  modalImg.src = p.img;
  modalTitle.textContent = p.name;
  modalDesc.textContent = p.desc;
  modalPrice.textContent = fmt(p.price);
  modalAdd.onclick = ()=> { addToCart(p.id,1); closeModal(); };
  if(window.gsap) gsap.fromTo('.modal-card',{y:20,opacity:0},{y:0,opacity:1,duration:.4});
}
function closeModal(){ modal.style.display = 'none'; modal.setAttribute('aria-hidden','true'); }
modalClose.onclick = closeModal;
modal.onclick = e => { if(e.target === modal) closeModal(); };

/* ---------- Cart ---------- */
function addToCart(id, qty=1){
  try{ requireUser(); }catch(e){ alert(e.message); return; }
  cart[id] = (cart[id]||0) + qty;
  renderCart();
  saveCartItem(id);
  if(window.gsap) gsap.fromTo('#cartCount',{scale:0.9,opacity:0.6},{scale:1,opacity:1,duration:.28});
}
function removeFromCart(id){ delete cart[id]; renderCart(); deleteCartItem(id); }
function changeQty(id, q){ if(q<=0) removeFromCart(id); else { cart[id]=q; renderCart(); updateCartItem(id).catch(e => console.warn('Cart update failed', e)); } }
function renderCart(){
  cartList.innerHTML = '';
  const ids = Object.keys(cart);
  let total = 0;
  if(ids.length===0){ cartList.innerHTML = '<div class="muted">Cart empty</div>'; }
  ids.forEach(id=>{
    const p = getById(id); if(!p) return;
    const qty = cart[id];
    const item = document.createElement('div');
    item.className = 'cart-item';
    item.innerHTML = `<img src="${p.img}" alt="${p.name}"><div style="flex:1">
      <div style="display:flex;justify-content:space-between"><strong>${p.name}</strong><div class="price">${fmt(p.price*qty)}</div></div>
      <div style="display:flex;gap:8px;margin-top:6px;align-items:center"><button class="btn small" data-dec="${id}">-</button><div>${qty}</div><button class="btn small" data-inc="${id}">+</button><button class="btn small ghost" data-rem="${id}">Remove</button></div>
      </div>`;
    cartList.appendChild(item);
    total += p.price * qty;
  });

  cartTotal.textContent = fmt(total);
  cartCount.textContent = Object.values(cart).reduce((s,n)=>s+n,0);
  cartList.querySelectorAll('[data-inc]').forEach(b=> b.onclick = ()=> changeQty(b.dataset.inc, cart[b.dataset.inc]+1));
  cartList.querySelectorAll('[data-dec]').forEach(b=> b.onclick = ()=> changeQty(b.dataset.dec, cart[b.dataset.dec]-1));
  cartList.querySelectorAll('[data-rem]').forEach(b=> b.onclick = ()=> removeFromCart(b.dataset.rem));
}

/* ---------- Helpers ---------- */
function getById(id){ return Object.values(catalog).flat().find(x=>x.id===id); }

/* ---------- Filters / Search / Sort ---------- */
function applyFilters(){
  let items = (catalog[category]||[]).slice();
  const q = searchInput.value.trim().toLowerCase();
  if(q) items = items.filter(i => (i.name+i.desc).toLowerCase().includes(q));
  const sort = sortEl.value;
  if(sort==='price-asc') items.sort((a,b)=>a.price-b.price);
  if(sort==='price-desc') items.sort((a,b)=>b.price-a.price);
  if(sort==='rating') items.sort((a,b)=>b.rating-b.rating);
  renderGrid(items);
  renderCarousel(items);
}
searchInput.addEventListener('input', debounce(applyFilters,200));
clearSearch.onclick = ()=>{ searchInput.value=''; applyFilters(); };

/* ---------- View toggles ---------- */
gridBtn.onclick = ()=> { gridView.style.display='grid'; carouselView.style.display='none'; gridBtn.classList.add('active'); carouselBtn.classList.remove('active'); gridView.focus(); }
carouselBtn.onclick = ()=> { gridView.style.display='none'; carouselView.style.display='block'; carouselBtn.classList.add('active'); gridBtn.classList.remove('active'); carouselView.setAttribute('aria-hidden','false'); }
viewToggle.onclick = ()=> { if(carouselView.style.display==='block'){ gridBtn.click(); } else { carouselBtn.click(); } };

/* theme toggle */
themeToggle.onclick = ()=> {
  const cur = body.getAttribute('data-theme') || 'dark';
  const next = cur === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', next);
  themeToggle.setAttribute('aria-pressed', next==='dark');
};

/* lazy toggle */
toggleLazy.onchange = e => { lazyEnabled = e.target.checked; applyFilters(); };

/* reveal on scroll */
function revealOnScroll(){
  const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        io.unobserve(entry.target);
      }
    });
  },{threshold:0.08});
  items.forEach(i=> io.observe(i));
}

/* init hero */
function initHero(){
  const p = products[0] || {};
  heroImage.src = p.img || 'https://via.placeholder.com/420x280';
  heroName.textContent = p.name || 'Featured';
  heroPrice.textContent = p.price ? fmt(p.price) : '';
  if(window.gsap) gsap.from('.hero-left .reveal',{y:18,opacity:0,duration:.8,stagger:.08});
  if(window.gsap) gsap.to('.p-layer',{y:-30,duration:20,repeat:-1,yoyo:true,ease:'sine.inOut'});
}

/* preloader & initial render */
window.addEventListener('load', () => {
  if(!getCurrentUser()){
    redirectHomeForLogin();
    return;
  }
  if(window.gsap) gsap.to(preloader,{opacity:0,duration:.6,onComplete:()=>preloader.style.display='none'});
  products = catalog[category] || [];
  renderGrid(products); renderCarousel(products); initHero(); renderCart(); loadCartFromDb(); revealOnScroll();
});

/* cart open/close */
cartBtn.onclick = ()=> { cartEl.classList.add('open'); cartEl.setAttribute('aria-hidden','false'); cartEl.focus(); }
document.getElementById('cartClose').onclick = ()=> { cartEl.classList.remove('open'); cartEl.setAttribute('aria-hidden','true'); }
document.getElementById('emptyCart').onclick = ()=> { clearCartInDb(); cart = {}; renderCart(); }

/* modal keyboard accessibility */
document.addEventListener('keydown', (e)=> { if(e.key === 'Escape'){ closeModal(); cartEl.classList.remove('open'); } });

/* service worker registration (optional) */
if('serviceWorker' in navigator){
  try{ navigator.serviceWorker.register('/sw.js'); }catch(e){}
}

/* helpers */
function debounce(fn,ms){ let t; return (...a)=>{ clearTimeout(t); t = setTimeout(()=>fn(...a), ms); }; }
