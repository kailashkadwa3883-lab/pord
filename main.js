// ══════════════════════════════════════════════════════
//  G TECH CCTV — MAIN JS (Based on Situ Watch Factory)
// ══════════════════════════════════════════════════════

// ── SCROLL TOP ──────────────────────────────────────
window.onscroll = function() {
  const btn = document.getElementById('scrollTopBtn');
  if(btn) btn.style.display = (document.documentElement.scrollTop > 100) ? 'block' : 'none';
};

// ── HAMBURGER ───────────────────────────────────────
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
if(menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => navMenu.classList.toggle('show'));
  document.addEventListener('click', (e) => {
    if(!menuToggle.contains(e.target) && !navMenu.contains(e.target))
      navMenu.classList.remove('show');
  });
}

// ── SEARCH BAR ──────────────────────────────────────
const searchBtn = document.getElementById('searchBtn');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');
if(searchBtn && searchBar) {
  searchBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    searchBar.classList.toggle('show');
    if(searchBar.classList.contains('show') && searchInput) searchInput.focus();
  });
  document.addEventListener('click', (e) => {
    if(!searchBar.contains(e.target) && !searchBtn.contains(e.target))
      searchBar.classList.remove('show');
  });
  if(searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if(e.key === 'Enter') {
        const q = searchInput.value.trim().toLowerCase();
        if(q) window.location.href = 'products.html?search=' + encodeURIComponent(q);
      }
    });
  }
}

// ── HERO SLIDER ─────────────────────────────────────
(function initSlider() {
  const slides = document.querySelectorAll('#heroSlider .slide');
  const dots   = document.querySelectorAll('#heroDots .dot');
  if(!slides.length) return;
  let current = 0, timer;
  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }
  function next() { goTo(current + 1); }
  function startAuto() { timer = setInterval(next, 4500); }
  function stopAuto()  { clearInterval(timer); }
  dots.forEach(d => d.addEventListener('click', () => { stopAuto(); goTo(+d.dataset.index); startAuto(); }));
  startAuto();
})();

// ── TESTIMONIALS ────────────────────────────────────
let testiCurrent = 0;
const testimonials = document.querySelectorAll('.testimonial');
function showTestimonial(i) {
  testimonials.forEach(t => t.classList.remove('active'));
  if(testimonials[i]) testimonials[i].classList.add('active');
}
function nextTestimonial() { testiCurrent = (testiCurrent + 1) % testimonials.length; showTestimonial(testiCurrent); }
function prevTestimonial() { testiCurrent = (testiCurrent - 1 + testimonials.length) % testimonials.length; showTestimonial(testiCurrent); }
if(testimonials.length) setInterval(nextTestimonial, 6000);

// ── NEWSLETTER WA ────────────────────────────────────
function sendWA() {
  const ph = document.getElementById('nlPhone')?.value.trim();
  const msg = ph ? `Hello G Tech, my number is ${ph}. I need a CCTV quote.` : 'Hello G Tech, I need a CCTV quote.';
  window.open('https://wa.me/918890977017?text=' + encodeURIComponent(msg), '_blank');
}

// ── RENDER PRODUCT CARD ──────────────────────────────
function renderCard(p) {
  return `
    <div class="product-card" onclick="openModal(${p.id})">
      <div class="product-action-buttons">
        <button class="action-btn" title="Quick View" onclick="event.stopPropagation();openModal(${p.id})"><i class="fa fa-eye"></i></button>
        <a href="https://wa.me/918890977017?text=${encodeURIComponent('Hi G Tech, interested in ' + p.name)}" target="_blank" class="action-btn" title="WhatsApp" onclick="event.stopPropagation()" style="text-decoration:none;display:flex;align-items:center;justify-content:center"><i class="fab fa-whatsapp"></i></a>
      </div>
      <div class="pc-tag-badge" style="background:${p.tagColor}">${p.tag}</div>
      <div class="image-wrapper">
        <img src="${p.image}" class="main-img" alt="${p.name}" loading="lazy" onerror="this.src='hikvision_1.jpg'"/>
        <img src="${p.images[1]||p.image}" class="hover-img" alt="${p.name} alt" loading="lazy" onerror="this.src='hikvision_1.jpg'"/>
      </div>
      <h4 class="shop-name">${p.brand}</h4>
      <div class="product-name-text">${p.name}</div>
      <div class="product-subtitle">${p.subtitle}</div>
      <div class="rating">★★★★★</div>
      <div style="margin-top:10px">
        <span style="background:#e8f0fe;color:#1a73e8;font-size:.75rem;font-weight:700;padding:.2rem .6rem;border-radius:50px">Call for Price</span>
      </div>
    </div>`;
}

// ── HOMEPAGE GRIDS ───────────────────────────────────
const featuredGrid = document.getElementById('featuredGrid');
if(featuredGrid && typeof FEATURED_IDS !== 'undefined') {
  const featured = FEATURED_IDS.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  featuredGrid.innerHTML = featured.map(renderCard).join('');
}
const popularGrid = document.getElementById('popularGrid');
if(popularGrid && typeof PRODUCTS !== 'undefined') {
  const popular = PRODUCTS.slice(0, 4);
  popularGrid.innerHTML = popular.map(renderCard).join('');
}

// ── PRODUCTS PAGE GRID ───────────────────────────────
const allGrid = document.getElementById('allProductsGrid');
if(allGrid && typeof PRODUCTS !== 'undefined') {
  let activeCat = 'all';
  const urlP = new URLSearchParams(window.location.search);
  const paramCat = urlP.get('cat');
  const paramSearch = urlP.get('search');
  if(paramCat) {
    activeCat = paramCat;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === paramCat));
  }
  function renderAll(cat, search) {
    let list = cat === 'all' ? [...PRODUCTS] : PRODUCTS.filter(p => p.category === cat);
    if(search) list = list.filter(p => p.name.toLowerCase().includes(search) || p.subtitle.toLowerCase().includes(search) || p.brand.toLowerCase().includes(search));
    allGrid.innerHTML = list.length ? list.map(renderCard).join('') : '<p style="padding:3rem;text-align:center;color:#666">No products found.</p>';
  }
  renderAll(activeCat, paramSearch?.toLowerCase());
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat;
      renderAll(activeCat);
    });
  });
}

// ── MODAL ────────────────────────────────────────────
let currentProduct = null;
function openModal(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  if(!p) return;
  currentProduct = p;
  renderModal(p);
  const overlay = document.getElementById('modalOverlay');
  const box = document.getElementById('modalBox');
  overlay.style.opacity = '1';
  overlay.style.pointerEvents = 'all';
  box.style.transform = 'scale(1)';
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  const box = document.getElementById('modalBox');
  if(!overlay) return;
  overlay.style.opacity = '0';
  overlay.style.pointerEvents = 'none';
  if(box) box.style.transform = 'scale(.94)';
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if(e.key==='Escape'){closeModal();closeLightbox();} });

function renderModal(p) {
  const thumbs = p.images.map((img,i) =>
    `<img src="${img}" class="${i===0?'active':''}" onclick="changeThumb(this,'${img}')" style="width:80px;height:72px;object-fit:contain;cursor:pointer;border:2px solid ${i===0?'#1a73e8':'#ddd'};border-radius:7px;padding:4px;background:#f4f7fb;transition:border-color .2s" onerror="this.src='hikvision_1.jpg'" loading="lazy"/>`
  ).join('');
  const specs = p.specs.map(s => `<div class="table-row"><span class="label">${s.label}</span><span class="value">${s.value}</span></div>`).join('');
  const highlights = p.highlights.map(h => `<li style="font-size:.85rem;display:flex;align-items:center;gap:.5rem;padding:.2rem 0"><span style="color:#1a73e8;font-weight:700">✓</span> ${h}</li>`).join('');
  const inBox = p.inBox.map(item => `<div style="font-size:.84rem;padding:.5rem .8rem;background:#f4f7fb;border-radius:7px;display:flex;align-items:center;gap:.5rem"><span style="color:#1a73e8">✓</span> ${item}</div>`).join('');
  const waMsg = encodeURIComponent(`Hello G Tech, I'm interested in ${p.name} – ${p.subtitle}. Please share the price.`);

  document.getElementById('modalContent').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2rem">
      <!-- GALLERY -->
      <div>
        <div class="watch-gallery" style="gap:12px">
          <div class="watch-thumbs" style="gap:8px">${thumbs}</div>
          <div class="zoom-container" style="flex:1">
            <div class="main-image" onclick="openLightbox('${p.images[0]}','${p.name}')">
              <img id="modalMainImg" src="${p.images[0]}" alt="${p.name}" onerror="this.src='hikvision_1.jpg'"/>
              <div class="zoom-hint">🔍 Click to zoom</div>
            </div>
          </div>
        </div>
      </div>
      <!-- DETAILS -->
      <div class="watch-details" style="width:100%">
        <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.6rem">
          <span style="background:${p.tagColor}20;color:${p.tagColor};border:1px solid ${p.tagColor}40;font-size:.7rem;font-weight:700;padding:.2rem .65rem;border-radius:50px">${p.brand}</span>
          <span style="background:#e8f0fe;color:#1a73e8;border:1px solid #bbd0f8;font-size:.7rem;font-weight:700;padding:.2rem .65rem;border-radius:50px">${p.tag}</span>
        </div>
        <h2 style="font-size:1.5rem;font-weight:800;color:#0d2137;margin-bottom:.3rem">${p.name}</h2>
        <div style="font-size:.9rem;color:#666;margin-bottom:.75rem;font-weight:500">${p.subtitle}</div>
        <div class="rating" style="margin-bottom:.75rem">★★★★★</div>
        <p style="font-size:.875rem;color:#666;margin-bottom:1rem;line-height:1.8">${p.description}</p>
        <ul style="list-style:none;margin-bottom:1.1rem">${highlights}</ul>
        <div class="contact-box">💬 <strong>For price & availability</strong> — Call or WhatsApp: <a href="tel:+918890977017" style="color:#1a73e8;font-weight:700">+91 8890977017</a></div>
        <div class="watch-actions" style="margin-bottom:1.25rem">
          <a href="tel:+918890977017" class="watch-cart-btn" style="text-decoration:none"><i class="fa fa-phone"></i> Call for Price</a>
          <a href="https://wa.me/918890977017?text=${waMsg}" target="_blank" class="whatsapp-btn"><i class="fab fa-whatsapp"></i> WhatsApp</a>
        </div>
        <!-- TABS -->
        <div class="custom-tab-container">
          <button class="custom-tab-button active-custom-tab" onclick="showMTab('mspecs',this)">Specifications</button>
          <button class="custom-tab-button" onclick="showMTab('minbox',this)">In the Box</button>
        </div>
        <div id="mspecs" class="custom-tab-panel" style="display:block">
          <div class="specs-details-table">${specs}</div>
        </div>
        <div id="minbox" class="custom-tab-panel" style="display:none">
          <div style="display:flex;flex-direction:column;gap:.45rem;margin-top:12px">${inBox}</div>
        </div>
        <!-- SHARE -->
        <div class="share-section">
          <div class="share-label" onclick="document.querySelector('.share-buttons').classList.toggle('hidden')"><i class="fa fa-share"></i> Share</div>
          <div class="share-buttons hidden">
            <a href="https://wa.me/?text=${waMsg}" target="_blank" class="share-btn whatsapp"><i class="fab fa-whatsapp"></i></a>
            <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}" target="_blank" class="share-btn facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="https://twitter.com/intent/tweet?text=${waMsg}" target="_blank" class="share-btn twitter"><i class="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>
    </div>`;

  // responsive modal for mobile
  if(window.innerWidth < 768) {
    const grid = document.querySelector('#modalContent > div');
    if(grid) grid.style.gridTemplateColumns = '1fr';
  }
}

function changeThumb(el, src) {
  document.getElementById('modalMainImg').src = src;
  document.querySelectorAll('.watch-thumbs img').forEach(t => { t.style.borderColor = '#ddd'; });
  el.style.borderColor = '#1a73e8';
  // update lightbox click
  document.querySelector('.main-image').onclick = () => openLightbox(src, currentProduct?.name || '');
}

function showMTab(id, btn) {
  document.querySelectorAll('.custom-tab-panel').forEach(t => t.style.display = 'none');
  document.querySelectorAll('.custom-tab-button').forEach(b => b.classList.remove('active-custom-tab'));
  const el = document.getElementById(id);
  if(el) el.style.display = 'block';
  btn.classList.add('active-custom-tab');
}

// ── LIGHTBOX ────────────────────────────────────────
function openLightbox(src, caption) {
  const lb = document.getElementById('imgLightbox');
  if(!lb) return;
  document.getElementById('lbImg').src = src;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = document.getElementById('imgLightbox');
  if(lb) lb.classList.remove('open');
  if(!document.getElementById('modalOverlay')?.style.opacity === '1')
    document.body.style.overflow = '';
}

// ── CONTACT FORM ────────────────────────────────────
function submitContact() {
  const name = document.getElementById('cName')?.value.trim();
  const phone = document.getElementById('cPhone')?.value.trim();
  if(!name || !phone) { alert('Please fill Name and Phone.'); return; }
  document.getElementById('formCard').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}
