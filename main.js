/* ═══════════════════════════════════════════
   CART MANAGEMENT
═══════════════════════════════════════════ */
let cart = [];

function addCart(e, name, price, emoji, img) {
  if(e) e.stopPropagation();
  const ex = cart.find(i => i.name === name);
  if(ex) ex.qty++;
  else cart.push({name, price, emoji, img, qty: 1});
  if(e && e.target) {
    const b = e.target.closest('.atc');
    if(b) {
      b.classList.add('added');
      setTimeout(() => b.classList.remove('added'), 1700);
    }
  }
  updateCount();
  showToast(`${emoji} ${name} added to cart!`);
}

function updateCount() {
  document.getElementById('ccount').textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function openCart() {
  document.getElementById('cart-ov').classList.add('open');
  document.getElementById('cart-sb').classList.add('open');
  renderCart();
}

function closeCart() {
  document.getElementById('cart-ov').classList.remove('open');
  document.getElementById('cart-sb').classList.remove('open');
}

function renderCart() {
  const cl = document.getElementById('cart-list');
  const ft = document.getElementById('cart-ft');
  if(!cart.length) {
    cl.innerHTML = `<div class="cart-empty"><p style="font-size:34px;margin-bottom:14px">🌱</p><p style="font-size:11px;letter-spacing:1px;line-height:2">Your cart is empty.<br>Begin your eco journey.</p></div>`;
    ft.style.display = 'none';
    return;
  }
  ft.style.display = 'block';
  let html = '', total = 0;
  cart.forEach((item, idx) => {
    total += item.price * item.qty;
    html += `<div class="ci">
      <div class="ci-thumb">${item.img ? `<img src="${item.img}" alt="${item.name}" onerror="this.outerHTML='<span class=ci-emoji>${item.emoji}</span>'">` : `<span class="ci-emoji">${item.emoji}</span>`}</div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">₹${item.price.toLocaleString()} each</div>
        <div class="qty-row">
          <button class="qb" onclick="chq(${idx},-1)">−</button>
          <span class="qn">${item.qty}</span>
          <button class="qb" onclick="chq(${idx},1)">+</button>
          <button class="rm" onclick="rmItem(${idx})">Remove</button>
        </div>
      </div></div>`;
  });
  cl.innerHTML = html;
  document.getElementById('ctval').textContent = '₹' + total.toLocaleString();
}

function chq(i, d) {
  cart[i].qty += d;
  if(cart[i].qty <= 0) cart.splice(i, 1);
  updateCount();
  renderCart();
}

function rmItem(i) {
  cart.splice(i, 1);
  updateCount();
  renderCart();
}

/* ═══════════════════════════════════════════
   PAYMENT FLOW
═══════════════════════════════════════════ */
function openPay() {
  closeCart();
  document.getElementById('pay-ov').classList.add('open');
  goStep(1);
}

function closePay() {
  document.getElementById('pay-ov').classList.remove('open');
}

function goStep(n) {
  if(n === 3) {
    let html = '', total = 0;
    cart.forEach(it => {
      total += it.price * it.qty;
      html += `<div style="display:flex;justify-content:space-between;padding:3px 0">${it.emoji} ${it.name} × ${it.qty}<span>₹${(it.price*it.qty).toLocaleString()}</span></div>`;
    });
    document.getElementById('ord-items').innerHTML = html;
    document.getElementById('ord-sub').textContent = '₹' + total.toLocaleString();
    document.getElementById('ord-total').textContent = '₹' + total.toLocaleString();
  }
  [1,2,3].forEach(i => {
    document.getElementById(`pp${i}`).style.display = i === n ? 'block' : 'none';
    document.getElementById(`pt${i}`).classList.toggle('active', i === n);
  });
}

function selPM(el, m) {
  document.querySelectorAll('.pm').forEach(e => e.classList.remove('sel'));
  el.classList.add('sel');
  document.getElementById('cardForm').style.display = m === 'card' ? 'block' : 'none';
}

function fmtCard(inp) {
  let v = inp.value.replace(/\D/g, '').substring(0, 16);
  inp.value = v.replace(/(\d{4})(?=\d)/g, '$1  ');
}

function completePurchase() {
  closePay();
  cart = [];
  updateCount();
  showToast('🌿 Order placed! Thank you for choosing Earth.');
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9998;display:flex;align-items:center;justify-content:center;font-size:90px;animation:up 2.5s forwards';
  d.textContent = '🌿✨🌎';
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 2800);
}

document.getElementById('pay-ov').addEventListener('click', function(e) {
  if(e.target === this) closePay();
});

/* ═══════════════════════════════════════════
   DETAIL MODAL
═══════════════════════════════════════════ */
function openDet(id, e) {
  if(e) e.stopPropagation();
  const p = PRODUCTS.find(x => x.id === id);
  if(!p) return;
  
  document.getElementById('d-cat').textContent = p.catLabel;
  document.getElementById('d-name').textContent = p.name;
  document.getElementById('d-rating').innerHTML = '★'.repeat(Math.floor(p.stars)) + (p.stars % 1 ? '½' : '') + 
    ` <span style="color:#bbb;font-size:10px;margin-left:4px">(${p.reviews} reviews)</span>`;
  document.getElementById('d-desc').textContent = p.longDesc;
  document.getElementById('d-feats').innerHTML = p.feats.map(f => `<div class="det-feat">${f}</div>`).join('');
  document.getElementById('d-price').innerHTML = `<sup>₹</sup>${p.price.toLocaleString()}`;
  
  const ph = document.getElementById('det-photo');
  const fb = document.getElementById('det-svgfb');
  ph.style.display = 'block';
  fb.style.display = 'none';
  ph.src = p.img;
  ph.onerror = function() {
    this.style.display = 'none';
    fb.style.display = 'flex';
    fb.innerHTML = `<div style="animation:float3d 4s ease-in-out infinite">${p.svg}</div>`;
  };
  
  const abtn = document.getElementById('d-atc');
  abtn.onclick = () => {
    addCart(null, p.short, p.price, p.emoji, p.img);
    closeDet();
  };
  
  document.getElementById('det-ov').classList.add('open');
}

function closeDet() {
  document.getElementById('det-ov').classList.remove('open');
}

document.getElementById('det-ov').addEventListener('click', function(e) {
  if(e.target === this) closeDet();
});

/* ═══════════════════════════════════════════
   UI HELPERS
═══════════════════════════════════════════ */
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('tmsg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3100);
}

function subscribe() {
  const em = document.getElementById('nlemail');
  if(em.value && em.value.includes('@')) {
    showToast('🌿 Welcome to the TerraBloom family!');
    em.value = '';
  } else {
    showToast('Please enter a valid email 🌱');
  }
}

function scrollTo(id) {
  document.getElementById(id).scrollIntoView({behavior: 'smooth'});
}

/* ═══════════════════════════════════════════
   CUSTOM CURSOR
═══════════════════════════════════════════ */
const cur = document.getElementById('cursor');
const ring = document.getElementById('cring');

document.addEventListener('mousemove', e => {
  cur.style.left = e.clientX + 'px';
  cur.style.top = e.clientY + 'px';
  setTimeout(() => {
    ring.style.left = e.clientX + 'px';
    ring.style.top = e.clientY + 'px';
  }, 80);
});

document.querySelectorAll('button,a').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cur.style.transform = 'translate(-50%,-50%) scale(2.8)';
    cur.style.background = '#7a9e7e';
  });
  el.addEventListener('mouseleave', () => {
    cur.style.transform = 'translate(-50%,-50%) scale(1)';
    cur.style.background = '#2d4a2d';
  });
});

/* ═══════════════════════════════════════════
   NAVIGATION & REVEAL ANIMATIONS
═══════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', scrollY > 60);
});

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting) e.target.classList.add('vis');
  });
}, {threshold: .08});

document.querySelectorAll('.rv').forEach(r => obs.observe(r));

/* ═══════════════════════════════════════════
   HERO CANVAS ANIMATION
═══════════════════════════════════════════ */
const cv = document.getElementById('hero-canvas');
const cx2 = cv.getContext('2d');

function rsz() {
  cv.width = innerWidth;
  cv.height = innerHeight;
}
rsz();
window.addEventListener('resize', rsz);

const PTS = Array.from({length: 130}, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  vx: (Math.random() - .5) * .35,
  vy: -Math.random() * .55 - .1,
  r: Math.random() * 2.2 + .4,
  o: Math.random() * .55 + .18,
  c: Math.random() > .5 ? '122,158,126' : '196,149,106'
}));

function animHero() {
  cx2.clearRect(0, 0, cv.width, cv.height);
  
  PTS.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    if(p.y < -10) {
      p.y = cv.height;
      p.x = Math.random() * cv.width;
    }
    if(p.x < 0 || p.x > cv.width) p.vx *= -1;
    
    cx2.beginPath();
    cx2.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    cx2.fillStyle = `rgba(${p.c},${p.o})`;
    cx2.fill();
  });
  
  for(let i = 0; i < PTS.length; i++) {
    for(let j = i + 1; j < PTS.length; j++) {
      const dx = PTS[i].x - PTS[j].x;
      const dy = PTS[i].y - PTS[j].y;
      const d = Math.sqrt(dx*dx + dy*dy);
      if(d < 90) {
        cx2.beginPath();
        cx2.moveTo(PTS[i].x, PTS[i].y);
        cx2.lineTo(PTS[j].x, PTS[j].y);
        cx2.strokeStyle = `rgba(122,158,126,${.14 * (1 - d/90)})`;
        cx2.lineWidth = .6;
        cx2.stroke();
      }
    }
  }
  
  requestAnimationFrame(animHero);
}
animHero();

// Floating particles
const pc = document.getElementById('hero-particles');
for(let i = 0; i < 22; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const s = Math.random() * 7 + 2;
  p.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;background:${Math.random()>.5?'rgba(122,158,126,0.38)':'rgba(196,149,106,0.38)'};animation-duration:${Math.random()*16+8}s;animation-delay:${Math.random()*-16}s;position:absolute`;
  pc.appendChild(p);
}

// PARTICLE ANIMATION KEYFRAMES (add to CSS if needed)
const style = document.createElement('style');
style.textContent = `
  .particle {
    border-radius: 50%;
    animation: float 20s infinite ease-in-out;
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateY(-100vh) translateX(50px); opacity: 0; }
  }
`;
document.head.appendChild(style);

// INIT on DOMContentLoaded
if(document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPage);
} else {
  initPage();
}

function initPage() {
  if(typeof renderProducts === 'function') {
    renderProducts();
  }
}
