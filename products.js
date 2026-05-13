const PRODUCTS = [
  {
    id: 1,
    cat: 'lifestyle',
    catLabel: 'Bamboo Series',
    name: 'Bamboo Hydration Flask',
    short: 'Bamboo Flask',
    price: 2499,
    stars: 5,
    reviews: 142,
    badge: '🌿 Eco Certified',
    desc: 'Keeps your water pure and planet happy',
    longDesc: 'Handcrafted from sustainably harvested bamboo with a refined design that complements any lifestyle. Our hydration flask combines ancient craftsmanship with modern functionality, featuring double-wall insulation to keep beverages at your desired temperature for hours.',
    feats: [
      '18/8 stainless steel inner core with copper lining',
      'Maintains temperature for 12 hours hot, 24 hours cold',
      '100% biodegradable bamboo exterior with natural finish',
      'Carbon-neutral manufacturing + tree planted with purchase'
    ],
    img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e9?w=700&q=85',
    emoji: '🌿',
    svg: '<svg viewBox="0 0 280 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 20px 25px rgba(0,0,0,.15))"><defs><linearGradient id="bambooGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#c4a76a;stop-opacity:1"/><stop offset="50%" style="stop-color:#8b6914;stop-opacity:1"/><stop offset="100%" style="stop-color:#5d4a0f;stop-opacity:1"/></linearGradient><filter id="bambooGlow"><feGaussianBlur stdDeviation="2"/></filter></defs><ellipse cx="140" cy="280" rx="80" ry="20" fill="rgba(0,0,0,.08)"/><g transform="translate(140,160)"><rect x="-45" y="-60" width="90" height="120" rx="12" fill="url(#bambooGrad)" stroke="#6d5410" stroke-width="1.5"/><line x1="-40" y1="-40" x2="40" y2="-40" stroke="rgba(0,0,0,.2)" stroke-width="1"/><line x1="-40" y1="-10" x2="40" y2="-10" stroke="rgba(0,0,0,.15)" stroke-width="0.8"/><line x1="-40" y1="20" x2="40" y2="20" stroke="rgba(0,0,0,.1)" stroke-width="0.8"/><circle cx="-35" cy="-65" r="6" fill="#a89968" opacity="0.6"/><circle cx="35" cy="-65" r="6" fill="#a89968" opacity="0.6"/><g opacity="0.3" filter="url(#bambooGlow)"><path d="M -35 -50 Q -30 -45 -25 -50" stroke="#ffffff" stroke-width="1.5" fill="none"/><path d="M 25 -35 Q 30 -30 35 -35" stroke="#ffffff" stroke-width="1" fill="none"/></g></g></svg>'
  },
  {
    id: 2,
    cat: 'body',
    catLabel: 'Botanical Bath',
    name: 'Forest Botanics Soap',
    short: 'Botanics Soap',
    price: 649,
    stars: 5,
    reviews: 287,
    badge: '🌱 Hand-poured',
    desc: 'Ancient forest condensed into liquid silk',
    longDesc: 'Cold-pressed with 12 therapeutic plant extracts including lavender, cedarwood, and eucalyptus. Each bar is hand-poured in small batches using traditional European methods, creating a luxurious lather that nourishes skin while healing the planet.',
    feats: [
      'Zero synthetic chemicals or artificial preservatives',
      'Lather enriched with shea butter and coconut oil',
      'Biodegradable within 28 days in natural systems',
      'Reduces plastic waste by 500 bars per person yearly'
    ],
    img: 'https://images.unsplash.com/photo-1600857062241-98e5dba7214d?w=700&q=85',
    emoji: '🌱',
    svg: '<svg viewBox="0 0 280 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 20px 25px rgba(0,0,0,.15))"><defs><radialGradient id="soapGrad"><stop offset="0%" style="stop-color:#e8d4b8;stop-opacity:1"/><stop offset="100%" style="stop-color:#c9a876;stop-opacity:1"/></radialGradient></defs><ellipse cx="140" cy="280" rx="75" ry="18" fill="rgba(0,0,0,.1)"/><g transform="translate(140,140)"><circle cx="0" cy="0" r="55" fill="url(#soapGrad)" stroke="#a89968" stroke-width="2"/><circle cx="-15" cy="-20" r="8" fill="rgba(255,255,255,.4)"/><circle cx="12" cy="-25" r="6" fill="rgba(255,255,255,.25)"/><path d="M -40 -10 Q -35 -5 -30 -15" stroke="rgba(101,77,0,.2)" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M 30 -20 Q 35 -10 40 -18" stroke="rgba(101,77,0,.15)" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M 0 -35 Q 5 -30 -5 -30" stroke="rgba(101,77,0,.2)" stroke-width="1" fill="none"/></g></svg>'
  },
  {
    id: 3,
    cat: 'home',
    catLabel: 'Aroma Living',
    name: 'Beeswax Candle — Honey Cedar',
    short: 'Beeswax Candle',
    price: 1299,
    stars: 5,
    reviews: 156,
    badge: '🕯️ Pure Wax',
    desc: 'Golden warmth that purifies the air you breathe',
    longDesc: 'Hand-poured pure beeswax candle infused with cedarwood, honey, and amber. Burns cleaner than paraffin with a natural woody aroma. Each candle supports ethical beekeeping practices, with 10% of profits funding pollinator conservation.',
    feats: [
      'Burns 3x longer than regular candles — 60+ hours',
      'Naturally purifies air while it burns',
      'Pure beeswax releases negative ions that improve mood',
      'Supports 12 pollinator conservation projects'
    ],
    img: 'https://images.unsplash.com/photo-1600857062241-98e5dba7214d?w=700&q=85',
    emoji: '🕯️',
    svg: '<svg viewBox="0 0 280 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 20px 25px rgba(0,0,0,.15))"><defs><linearGradient id="candleGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#f5d872;stop-opacity:1"/><stop offset="60%" style="stop-color:#e8c455;stop-opacity:1"/><stop offset="100%" style="stop-color:#d4a742;stop-opacity:1"/></linearGradient><radialGradient id="flameGrad"><stop offset="0%" style="stop-color:#ffeb99;stop-opacity:.8"/><stop offset="100%" style="stop-color:#ff9500;stop-opacity:0"/></radialGradient></defs><ellipse cx="140" cy="280" rx="70" ry="16" fill="rgba(0,0,0,.12)"/><g transform="translate(140,160)"><rect x="-35" y="-40" width="70" height="70" rx="6" fill="url(#candleGrad)" stroke="#c9a442" stroke-width="1.5"/><circle cx="-25" cy="-35" r="4" fill="rgba(255,255,255,.3)"/><circle cx="20" cy="-30" r="3" fill="rgba(255,255,255,.2)"/><line x1="0" y1="-45" x2="0" y2="-55" stroke="#333" stroke-width="2"/><path d="M -5 -60 Q 0 -70 5 -60" fill="url(#flameGrad)" stroke="none"/><path d="M -3 -65 Q 0 -72 3 -65" fill="rgba(255,215,0,.5)" stroke="none" opacity="0.7"/></g></svg>'
  },
  {
    id: 4,
    cat: 'lifestyle',
    catLabel: 'Conscious Carry',
    name: 'Cork Tote Bag — Ethically Woven',
    short: 'Cork Tote',
    price: 3999,
    stars: 5,
    reviews: 89,
    badge: '♻️ Upcycled',
    desc: 'Luxury that respects the forest it came from',
    longDesc: 'Handcrafted from recycled cork harvested without felling any trees. The bark naturally regenerates. Features organic cotton handles and a refined minimalist design that complements every journey. One bag prevents 2kg of waste from landfills.',
    feats: [
      'Harvested from cork oak bark without tree felling',
      'Cork naturally regenerates every 9 years',
      'Organic cotton handles support fair-trade farmers',
      'Prevents 2kg of waste per bag — equivalent to 40 plastic bags'
    ],
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=85',
    emoji: '🎒',
    svg: '<svg viewBox="0 0 280 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 20px 25px rgba(0,0,0,.15))"><defs><linearGradient id="corkGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#b39066;stop-opacity:1"/><stop offset="50%" style="stop-color:#9d7d52;stop-opacity:1"/><stop offset="100%" style="stop-color:#8a6b42;stop-opacity:1"/></linearGradient></defs><ellipse cx="140" cy="280" rx="85" ry="20" fill="rgba(0,0,0,.1)"/><g transform="translate(140,130)"><path d="M -50 -50 L -60 20 Q -60 30 -50 35 L 50 35 Q 60 30 60 20 L 50 -50 Z" fill="url(#corkGrad)" stroke="#6b5838" stroke-width="2"/><line x1="-50" y1="-50" x2="50" y2="-50" stroke="#8a6b42" stroke-width="2"/><ellipse cx="-50" cy="-50" rx="15" ry="8" fill="rgba(255,255,255,.15)"/><ellipse cx="0" cy="-50" rx="18" ry="10" fill="rgba(255,255,255,.1)"/><circle cx="-30" cy="0" r="3" fill="rgba(0,0,0,.15)"/><circle cx="10" cy="10" r="2.5" fill="rgba(0,0,0,.12)"/><circle cx="-15" cy="20" r="2" fill="rgba(0,0,0,.1)"/></g></svg>'
  },
  {
    id: 5,
    cat: 'home',
    catLabel: 'Growing Together',
    name: 'Herb Planter Kit — Indoor Garden',
    short: 'Herb Planter',
    price: 899,
    stars: 4.5,
    reviews: 103,
    badge: '🌿 Grow Kit',
    desc: 'Your kitchen garden begins here',
    longDesc: 'Complete starter kit for growing 6 varieties of culinary herbs indoors. Includes handmade terracotta pots, organic seed packets, and detailed care guide. Transform your cooking while reducing food miles and connecting with nature daily.',
    feats: [
      'Handmade terracotta pots support root health',
      'Includes 6 organic heirloom seed varieties',
      'Reduces food miles — fresh herbs in your kitchen',
      'Complete beginner guide + lifetime growing support'
    ],
    img: 'https://images.unsplash.com/photo-1599599810694-b3474dc0f896?w=700&q=85',
    emoji: '🌿',
    svg: '<svg viewBox="0 0 280 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 20px 25px rgba(0,0,0,.15))"><defs><linearGradient id="potGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#d4956a;stop-opacity:1"/><stop offset="100%" style="stop-color:#b87a52;stop-opacity:1"/></linearGradient><linearGradient id="soilGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#6b5a42;stop-opacity:1"/><stop offset="100%" style="stop-color:#4a3f30;stop-opacity:1"/></linearGradient></defs><ellipse cx="140" cy="280" rx="75" ry="18" fill="rgba(0,0,0,.1)"/><g transform="translate(140,160)"><path d="M -40 0 L -45 35 Q -45 45 -30 48 L 30 48 Q 45 45 45 35 L 40 0 Z" fill="url(#potGrad)" stroke="#8b5a2b" stroke-width="2"/><ellipse cx="0" cy="0" rx="45" ry="12" fill="url(#soilGrad)" stroke="#5a4a35" stroke-width="1"/><path d="M -15 -25 Q -18 -35 -12 -40 Q -8 -38 -10 -25 Z" fill="#2d7a2d" opacity="0.8"/><path d="M 10 -30 Q 8 -42 15 -45 Q 18 -40 15 -28 Z" fill="#3a9944" opacity="0.75"/><path d="M 0 -35 Q -5 -48 2 -52 Q 6 -48 5 -32 Z" fill="#2d7a2d" opacity="0.85"/></g></svg>'
  },
  {
    id: 6,
    cat: 'body',
    catLabel: 'Pure Ritual',
    name: 'Shampoo Bar — Neem & Tulsi',
    short: 'Shampoo Bar',
    price: 549,
    stars: 4.5,
    reviews: 234,
    badge: '✨ Zero Plastic',
    desc: 'One bar = 2 bottles of liquid shampoo',
    longDesc: 'Concentrated shampoo bar crafted with neem oil and holy tulsi leaf. Lasts 2-3 times longer than bottled shampoo, eliminating 480 plastic bottles per person yearly. Ancient Indian wisdom meets modern simplicity for healthy, lustrous hair.',
    feats: [
      'One bar equals 2-3 bottles of liquid shampoo',
      'Neem oil treats scalp conditions naturally',
      'Tulsi strengthens hair and adds shine',
      'Eliminates 480 plastic bottles per person annually'
    ],
    img: 'https://images.unsplash.com/photo-1600857062241-98e5dba7214d?w=700&q=85',
    emoji: '✨',
    svg: '<svg viewBox="0 0 280 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 20px 25px rgba(0,0,0,.15))"><defs><linearGradient id="shampoGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#8b7a3a;stop-opacity:1"/><stop offset="50%" style="stop-color:#6d5f2e;stop-opacity:1"/><stop offset="100%" style="stop-color:#5a4d24;stop-opacity:1"/></linearGradient></defs><ellipse cx="140" cy="280" rx="70" ry="16" fill="rgba(0,0,0,.12)"/><g transform="translate(140,140)"><ellipse cx="0" cy="0" rx="50" ry="55" fill="url(#shampoGrad)" stroke="#504420" stroke-width="2"/><circle cx="-20" cy="-30" r="7" fill="rgba(255,255,255,.25)"/><circle cx="25" cy="-25" r="5" fill="rgba(255,255,255,.15)"/><path d="M -25 10 Q -30 15 -20 20" stroke="rgba(255,255,255,.1)" stroke-width="1.5" fill="none"/><path d="M 15 15 Q 25 18 30 10" stroke="rgba(255,255,255,.08)" stroke-width="1" fill="none"/><text x="0" y="5" text-anchor="middle" font-size="18" fill="rgba(255,255,255,.15)">✨</text></g></svg>'
  },
  {
    id: 7,
    cat: 'home',
    catLabel: 'Woven Warmth',
    name: 'Jute Basket — Hand-Woven',
    short: 'Jute Basket',
    price: 1799,
    stars: 5,
    reviews: 67,
    badge: '🧺 Handmade',
    desc: 'Storage that tells a story of artisan skill',
    longDesc: 'Hand-woven by artisans in sustainable jute cooperatives. Each basket takes 6 hours to craft, supporting fair wages and preserving traditional weaving techniques. Stores with style while keeping your home organized and chemical-free.',
    feats: [
      'Hand-woven by 15+ skilled artisans in jute cooperatives',
      'Each basket supports 4 hours of fair-wage employment',
      'Natural jute resists pests without chemical treatments',
      'Completely compostable — returns to earth safely'
    ],
    img: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=700&q=85',
    emoji: '🧺',
    svg: '<svg viewBox="0 0 280 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 20px 25px rgba(0,0,0,.15))"><defs><linearGradient id="juteGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#c9a876;stop-opacity:1"/><stop offset="100%" style="stop-color:#9d8063;stop-opacity:1"/></linearGradient></defs><ellipse cx="140" cy="280" rx="80" ry="18" fill="rgba(0,0,0,.1)"/><g transform="translate(140,140)"><path d="M -50 -20 L -55 30 Q -55 42 -40 48 L 40 48 Q 55 42 55 30 L 50 -20 Z" fill="url(#juteGrad)" stroke="#7a6a52" stroke-width="2"/><line x1="-45" y1="-10" x2="45" y2="-10" stroke="rgba(0,0,0,.15)" stroke-width="1" opacity="0.5"/><line x1="-47" y1="5" x2="47" y2="5" stroke="rgba(0,0,0,.1)" stroke-width="0.8" opacity="0.4"/><line x1="-48" y1="20" x2="48" y2="20" stroke="rgba(0,0,0,.08)" stroke-width="0.8" opacity="0.3"/><path d="M -55 -20 L -50 -25" stroke="#7a6a52" stroke-width="2"/><path d="M 55 -20 L 50 -25" stroke="#7a6a52" stroke-width="2"/></g></svg>'
  },
  {
    id: 8,
    cat: 'body',
    catLabel: 'Face Ritual',
    name: 'Face Scrub — Rose Glow',
    short: 'Face Scrub',
    price: 799,
    stars: 4.5,
    reviews: 198,
    badge: '🌹 Gentle Polish',
    desc: 'Ancient beauty wisdom for modern skin',
    longDesc: 'Mild exfoliating scrub with rose petal powder, sandalwood, and honey. Gently removes dead skin without harsh chemicals or microplastics. Perfect for all skin types, this Ayurvedic formula reveals radiant, glowing skin naturally.',
    feats: [
      'Rose petals + sandalwood support natural skin barrier',
      'Honey provides hydration while you exfoliate',
      'Zero microplastics — biodegradable plant-based exfoliants',
      'Suitable for sensitive, oily, and combination skin'
    ],
    img: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=700&q=85',
    emoji: '🌹',
    svg: '<svg viewBox="0 0 280 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 20px 25px rgba(0,0,0,.15))"><defs><linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#e8c8c8;stop-opacity:1"/><stop offset="50%" style="stop-color:#d4a3a3;stop-opacity:1"/><stop offset="100%" style="stop-color:#c48a8a;stop-opacity:1"/></linearGradient></defs><ellipse cx="140" cy="280" rx="72" ry="17" fill="rgba(0,0,0,.1)"/><g transform="translate(140,150)"><circle cx="0" cy="0" r="52" fill="url(#roseGrad)" stroke="#a87a7a" stroke-width="2"/><circle cx="-18" cy="-18" r="8" fill="rgba(255,255,255,.3)"/><circle cx="20" cy="-20" r="6" fill="rgba(255,255,255,.2)"/><path d="M -35 -5 Q -30 -2 -25 -8" stroke="rgba(168,122,122,.3)" stroke-width="1.5" fill="none"/><path d="M 30 5 Q 35 10 38 0" stroke="rgba(168,122,122,.2)" stroke-width="1" fill="none"/><circle cx="0" cy="15" r="2" fill="rgba(0,0,0,.15)"/><circle cx="-20" cy="8" r="1.5" fill="rgba(0,0,0,.12)"/></g></svg>'
  }
];

/* PRODUCT HELPERS */
function renderFeatured() {
  const featured = PRODUCTS.slice(0, 4);
  const grid = document.getElementById('pgrid');
  grid.innerHTML = featured.map((p, i) => `
    <div class="pcard rv d${(i%4)+1}" data-id="${p.id}">
      <div class="pbadge">${p.badge}</div>
      <button class="wish-btn" onclick="toggleWish(this,event)">♡</button>
      <div class="pimg" id="pimg${p.id}">
        <img class="real-photo" src="${p.img}" alt="${p.name}" loading="lazy"
          onerror="this.remove();document.getElementById('svo${p.id}').classList.add('force-show')">
        <div class="svg-overlay" id="svo${p.id}" style="animation-delay:${i*0.4}s">
          <div class="svg3d" style="animation-delay:${i*0.5}s">${p.svg}</div>
        </div>
        <button class="qview" onclick="openDet(${p.id},event)">Quick View →</button>
      </div>
      <div class="pinfo">
        <div class="pcat">${p.catLabel}</div>
        <div class="pname">${p.name}</div>
        <div class="prating">${'★'.repeat(Math.floor(p.stars))}<span style="color:#bbb;font-size:9px;margin-left:4px">(${p.reviews})</span></div>
        <div class="pdesc">${p.desc}</div>
        <div class="pfoot">
          <div class="pprice"><sup>₹</sup>${p.price.toLocaleString()}</div>
          <button class="atc" onclick="addCart(event,'${p.short}',${p.price},'${p.emoji}','${p.img}')">
            <span>Add to Cart</span></button>
        </div>
      </div>
    </div>`).join('');
  document.querySelectorAll('.rv').forEach(r => obs.observe(r));
}

function openDet(id, e) {
  e.stopPropagation();
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  document.getElementById('d-cat').textContent = p.catLabel;
  document.getElementById('d-name').textContent = p.name;
  document.getElementById('d-rating').textContent = '★'.repeat(Math.floor(p.stars)) + ` (${p.reviews} reviews)`;
  document.getElementById('d-desc').textContent = p.longDesc;
  document.getElementById('d-price').textContent = `₹${p.price.toLocaleString()}`;
  document.getElementById('d-photo').src = p.img;
  document.getElementById('d-svgfb').innerHTML = p.svg;
  document.getElementById('d-atc').textContent = '';
  document.getElementById('d-atc').innerHTML = `<span>Add to Cart · ₹${p.price.toLocaleString()}</span>`;
  document.getElementById('d-atc').onclick = (evt) => addCart(evt, p.short, p.price, p.emoji, p.img);
  document.getElementById('d-feats').innerHTML = p.feats.map(f => `<div style="margin:12px 0;padding:12px;background:rgba(122,158,126,.06);border-left:3px solid var(--sage);font-size:13px;line-height:1.6;color:#4a4a4a"><span style="color:var(--sage);font-weight:600">→</span> ${f}</div>`).join('');
  document.getElementById('det-ov').style.display = 'grid';
}

function closeDet() {
  document.getElementById('det-ov').style.display = 'none';
}
