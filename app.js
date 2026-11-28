/**
 * Dor by Sanjana — Shared UI, Header/Footer, Bag Drawer, Profile & Filtering
 */
(function () {
  const CFG = window.DOR_CONFIG;
  const STORAGE_KEYS = {
    bag: 'dor_bag_v1',
    profile: 'dor_profile_v1',
    wishlist: 'dor_wishlist_v1',
    orders: 'dor_orders_v1'
  };

  /* -------------------- Storage Helpers -------------------- */
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota errors */
    }
  }

  function getBag() {
    return readJSON(STORAGE_KEYS.bag, []);
  }

  function saveBag(bag) {
    writeJSON(STORAGE_KEYS.bag, bag);
    updateBagBadge();
  }

  function getProfile() {
    return readJSON(STORAGE_KEYS.profile, {
      name: '',
      phone: '',
      email: '',
      city: '',
      pincode: '',
      address: '',
      preferredColors: 'Dusty Mauve, Cream & Blush'
    });
  }

  function saveProfile(profile) {
    writeJSON(STORAGE_KEYS.profile, profile);
  }

  function getWishlist() {
    return readJSON(STORAGE_KEYS.wishlist, []);
  }

  function saveWishlist(list) {
    writeJSON(STORAGE_KEYS.wishlist, list);
  }

  function getOrders() {
    return readJSON(STORAGE_KEYS.orders, []);
  }

  function saveOrders(orders) {
    writeJSON(STORAGE_KEYS.orders, orders);
  }

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  /* -------------------- Brand SVG Logo (Matches @_dor.in_) -------------------- */
  function getLogoSvgMarkup(size = 46) {
    const src = CFG.logoImage || 'dor-logo.jpg';
    return `<img src="${src}" alt="Dor by Sanjana" width="${size}" height="${size}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;display:block;" />`;
  }

  /* -------------------- Shared Header & Footer (Nykaa + Underneat Symmetry) -------------------- */
  function injectChrome() {
    const page = document.body.dataset.page || 'home';
    const headerHost = document.getElementById('site-header-host');
    const footerHost = document.getElementById('site-footer-host');

    if (headerHost) {
      headerHost.innerHTML = `
        <div class="announcement-bar">
          <div class="container announcement-inner">
            <span>🧶 ${CFG.tagline} • Free Shipping Pan India above ₹${CFG.freeShippingAbove}</span>
            <div class="announcement-links">
              <a href="about.html">Sanjana's Story</a>
              <span class="announcement-divider">|</span>
              <a href="contact.html">Personalised Orders</a>
              <span class="announcement-divider">|</span>
              <a href="${CFG.instagramUrl}" target="_blank" rel="noopener">${CFG.handle}</a>
            </div>
          </div>
        </div>

        <header class="site-header">
          <div class="container header-main-row">
            <div class="header-search-wrap">
              <form class="header-search-pill" id="header-search-form" role="search">
                <span aria-hidden="true" style="color:var(--ink-muted);font-size:0.9rem;">🔍</span>
                <input type="search" id="header-search-input" placeholder="Search lotus, keychain, pouch..." aria-label="Search Dor creations" />
              </form>
            </div>

            <a href="index.html" class="brand-link" aria-label="Dor by Sanjana Home">
              <span class="brand-logo-badge">${getLogoSvgMarkup(46)}</span>
              <span class="brand-text-group">
                <span class="brand-title">Dor</span>
                <span class="brand-subtitle">by Sanjana</span>
              </span>
            </a>

            <div class="header-actions">
              <a href="profile.html" class="icon-pill-btn ${page === 'profile' ? 'active' : ''}" title="Customer Profile">
                <span>👤</span>
                <span class="btn-label-hide-sm">Profile</span>
              </a>
              <a href="contact.html" class="icon-pill-btn ${page === 'contact' ? 'active' : ''}" title="Contact Sanjana">
                <span>💬</span>
                <span class="btn-label-hide-sm">Contact</span>
              </a>
              <button type="button" class="icon-pill-btn bag-btn" id="open-bag-btn" aria-label="Open Shopping Bag">
                <span>🛍️</span>
                <span class="btn-label-hide-sm">Bag</span>
                <span class="bag-count" id="header-bag-count">0</span>
              </button>
              <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle Menu">☰</button>
            </div>
          </div>

          <div class="sub-nav-bar">
            <nav class="container main-nav" aria-label="Primary Navigation">
              <a href="index.html" class="nav-link ${page === 'home' ? 'active' : ''}">Home</a>
              <a href="index.html#shop" class="nav-link">Shop All</a>
              <a href="index.html?cat=festive#shop" class="nav-link" data-footer-cat="festive">Festive &amp; Puja</a>
              <a href="index.html?cat=keychains#shop" class="nav-link" data-footer-cat="keychains">Keychains &amp; Charms</a>
              <a href="index.html?cat=accessories#shop" class="nav-link" data-footer-cat="accessories">Lifestyle &amp; Pouches</a>
              <a href="index.html?cat=pets-custom#shop" class="nav-link" data-footer-cat="pets-custom">Pets &amp; Plushies</a>
              <a href="about.html" class="nav-link highlight ${page === 'about' ? 'active' : ''}">Sanjana's Story ✨</a>
            </nav>
          </div>

          <div class="mobile-nav-panel" id="mobile-nav-panel">
            <a href="index.html" class="nav-link ${page === 'home' ? 'active' : ''}">Home</a>
            <a href="index.html#shop" class="nav-link">Shop Categories &amp; Filter</a>
            <a href="about.html" class="nav-link highlight ${page === 'about' ? 'active' : ''}">Sanjana's Story (About Me)</a>
            <a href="profile.html" class="nav-link ${page === 'profile' ? 'active' : ''}">Customer Profile</a>
            <a href="contact.html" class="nav-link ${page === 'contact' ? 'active' : ''}">Contact</a>
          </div>
        </header>`;
    }

    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-top-newsletter">
              <div>
                <div style="font-family:var(--font-serif);font-size:1.5rem;font-weight:700;">Join the Dor Handmade List</div>
                <div style="font-size:0.86rem;color:rgba(255,248,248,0.8);">Festive drops, new yarn palettes &amp; custom slot alerts from Silchar.</div>
              </div>
              <form class="newsletter-form" id="newsletter-form">
                <input type="email" id="newsletter-email" placeholder="Your email address" required aria-label="Email for updates" />
                <button type="submit" class="btn btn-primary btn-sm" style="background:#FFFFFF;color:var(--mauve-900);">Notify Me</button>
              </form>
            </div>

            <div class="footer-grid">
              <div class="footer-brand">
                <div style="display:flex;align-items:center;gap:12px;">
                  <span style="border:2px solid rgba(255,255,255,0.4);border-radius:50%;display:inline-flex;">
                    ${getLogoSvgMarkup(48)}
                  </span>
                  <div>
                    <div style="font-family:var(--font-serif);font-size:1.45rem;font-weight:700;line-height:1.1;">Dor by Sanjana</div>
                    <div style="font-size:0.78rem;opacity:0.85;">${CFG.handle}</div>
                  </div>
                </div>
                <p>${CFG.tagline}. Slow, handmade crochet &amp; lifestyle accessories crafted with patience in Silchar, Assam.</p>
              </div>

              <div>
                <h4>Explore</h4>
                <ul class="footer-links">
                  <li><a href="index.html">Home</a></li>
                  <li><a href="index.html#shop">Shop All Crochet</a></li>
                  <li><a href="about.html">Sanjana's Story</a></li>
                  <li><a href="profile.html">Customer Profile</a></li>
                  <li><a href="contact.html">Contact &amp; Custom Orders</a></li>
                </ul>
              </div>

              <div>
                <h4>Categories</h4>
                <ul class="footer-links">
                  <li><a href="index.html?cat=festive#shop" data-footer-cat="festive">Festive &amp; Puja</a></li>
                  <li><a href="index.html?cat=keychains#shop" data-footer-cat="keychains">Keychains &amp; Charms</a></li>
                  <li><a href="index.html?cat=accessories#shop" data-footer-cat="accessories">Lifestyle &amp; Pouches</a></li>
                  <li><a href="index.html?cat=pets-custom#shop" data-footer-cat="pets-custom">Pets &amp; Plushies</a></li>
                </ul>
              </div>

              <div>
                <h4>Contact Details</h4>
                <ul class="footer-links">
                  <li>📍 Silchar, Assam (Pan-India Shipping)</li>
                  <li>💬 WhatsApp: <a href="https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent('Hi Sanjana! I visited Dor (@_dor.in_) and would love to order.')}" target="_blank" rel="noopener">${CFG.whatsappDisplay}</a></li>
                  <li>📸 Instagram: <a href="${CFG.instagramUrl}" target="_blank" rel="noopener">${CFG.handle}</a></li>
                  <li>🧵 Threads: <a href="${CFG.threadsUrl}" target="_blank" rel="noopener">${CFG.handle}</a></li>
                  ${CFG.email ? `<li>✉️ Email: <a href="mailto:${CFG.email}">${CFG.email}</a></li>` : ''}
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <span>© ${new Date().getFullYear()} Dor by Sanjana Singh. Handcrafted with love in Silchar, Assam.</span>
              <span>Handmade to order • Shipping Pan India ✈️</span>
            </div>
          </div>
        </footer>`;
    }

    const overlayHost = document.createElement('div');
    overlayHost.innerHTML = `
      <div class="drawer-backdrop" id="bag-backdrop"></div>
      <aside class="bag-drawer" id="bag-drawer" aria-label="Shopping Bag">
        <div class="drawer-header">
          <h2>Your Bag</h2>
          <button type="button" class="close-btn" id="close-bag-btn" aria-label="Close Bag">✕</button>
        </div>
        <div class="drawer-body" id="bag-drawer-body"></div>
        <div class="drawer-footer" id="bag-drawer-footer"></div>
      </aside>

      <div class="modal-overlay" id="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-card">
          <button type="button" class="close-btn" id="close-modal-btn" aria-label="Close Preview">✕</button>
          <div class="modal-media"><img id="modal-img" src="" alt="" /></div>
          <div class="modal-content">
            <span class="product-category-label" id="modal-cat"></span>
            <h2 id="modal-title" style="font-family:var(--font-serif);font-size:1.85rem;margin:0;line-height:1.15;"></h2>
            <div id="modal-price" style="font-size:1.3rem;font-weight:700;color:var(--mauve-700);"></div>
            <div id="modal-swatches" class="swatch-row"></div>
            <p id="modal-desc" style="margin:0;color:var(--ink-secondary);font-size:0.94rem;"></p>
            <div class="form-group" style="margin-top:6px;">
              <label for="modal-note">Personalisation / Colour Note (Optional)</label>
              <input id="modal-note" class="form-control" type="text" placeholder="e.g., Pastel pink yarn, gift wrap, pet neck 14 in" />
            </div>
            <div style="display:flex;gap:10px;margin-top:auto;padding-top:8px;">
              <button type="button" class="btn btn-primary" id="modal-add-btn" style="flex:1;">Add to Bag 🛍️</button>
            </div>
          </div>
        </div>
      </div>

      <div class="toast" id="dor-toast" role="status" aria-live="polite"></div>
    `;
    document.body.appendChild(overlayHost);

    // Header Search wiring
    const hdrSearchForm = document.getElementById('header-search-form');
    const hdrSearchInput = document.getElementById('header-search-input');
    if (hdrSearchForm && hdrSearchInput) {
      hdrSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = hdrSearchInput.value.trim();
        if (page !== 'home') {
          window.location.href = `index.html?q=${encodeURIComponent(q)}#shop`;
          return;
        }
        const shopSearch = document.getElementById('filter-search');
        if (shopSearch) {
          shopSearch.value = q;
          shopSearch.dispatchEvent(new Event('input'));
          document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // Newsletter wiring
    document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletter-email')?.value.trim();
      if (email) {
        showToast(`Subscribed ${email} for Dor drop alerts 🌸`);
        e.target.reset();
      }
    });

    // Mobile nav & bag drawer triggers
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobilePanel = document.getElementById('mobile-nav-panel');
    if (mobileToggle && mobilePanel) {
      mobileToggle.addEventListener('click', () => mobilePanel.classList.toggle('open'));
    }

    document.getElementById('open-bag-btn')?.addEventListener('click', openBag);
    document.getElementById('close-bag-btn')?.addEventListener('click', closeBag);
    document.getElementById('bag-backdrop')?.addEventListener('click', closeBag);
    document.getElementById('close-modal-btn')?.addEventListener('click', closeModal);
    document.getElementById('product-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'product-modal') closeModal();
    });

    updateBagBadge();
  }

  /* -------------------- Toast -------------------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('dor-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* -------------------- Bag Logic -------------------- */
  function updateBagBadge() {
    const countEl = document.getElementById('header-bag-count');
    if (!countEl) return;
    const totalQty = getBag().reduce((sum, item) => sum + item.qty, 0);
    countEl.textContent = String(totalQty);
  }

  function addToBag(productId, customNote = '') {
    const product = (window.DOR_PRODUCTS || []).find((p) => p.id === productId);
    if (!product) return;
    const bag = getBag();
    const noteClean = customNote.trim();
    const existing = bag.find((item) => item.id === productId && (item.note || '') === noteClean);
    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({ id: productId, qty: 1, note: noteClean });
    }
    saveBag(bag);
    renderBag();
    showToast(`Added "${product.name}" to your bag 🧶`);
  }

  function updateBagQty(index, delta) {
    const bag = getBag();
    if (!bag[index]) return;
    bag[index].qty += delta;
    if (bag[index].qty <= 0) {
      bag.splice(index, 1);
    }
    saveBag(bag);
    renderBag();
  }

  function openBag() {
    renderBag();
    document.getElementById('bag-backdrop')?.classList.add('open');
    document.getElementById('bag-drawer')?.classList.add('open');
  }

  function closeBag() {
    document.getElementById('bag-backdrop')?.classList.remove('open');
    document.getElementById('bag-drawer')?.classList.remove('open');
  }

  function buildOrderSummaryText(bag, subtotal, shipping, total, profile) {
    const lines = [
      'Hi Sanjana! I would love to order from Dor (@_dor.in_):',
      ''
    ];
    bag.forEach((entry, idx) => {
      const p = window.DOR_PRODUCTS.find((prod) => prod.id === entry.id);
      if (!p) return;
      const noteTxt = entry.note ? ` [Note: ${entry.note}]` : '';
      lines.push(`${idx + 1}. ${p.name} × ${entry.qty} — ${formatINR(p.price * entry.qty)}${noteTxt}`);
    });
    lines.push('');
    lines.push(`Subtotal: ${formatINR(subtotal)}`);
    lines.push(`Pan-India Shipping: ${shipping === 0 ? 'FREE' : formatINR(shipping)}`);
    lines.push(`Estimated Total: ${formatINR(total)}`);
    if (profile.name || profile.address || profile.city) {
      lines.push('');
      lines.push('Delivery Details:');
      if (profile.name) lines.push(`Name: ${profile.name}`);
      if (profile.phone) lines.push(`Phone: ${profile.phone}`);
      if (profile.address || profile.city || profile.pincode) {
        lines.push(`Address: ${[profile.address, profile.city, profile.pincode].filter(Boolean).join(', ')}`);
      }
    }
    return lines.join('\n');
  }

  function renderBag() {
    const body = document.getElementById('bag-drawer-body');
    const footer = document.getElementById('bag-drawer-footer');
    if (!body || !footer) return;

    const bag = getBag();
    if (!bag.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:48px 16px;">
          <div style="font-size:2.4rem;margin-bottom:10px;">🧶</div>
          <h3 style="margin:0 0 6px;font-family:var(--font-serif);font-size:1.5rem;">Your bag is empty</h3>
          <p style="color:var(--ink-muted);font-size:0.92rem;margin:0 0 20px;">
            Explore Sanjana's handmade crochet lotus asans, plushies, pouches, and keychains.
          </p>
          <a href="index.html#shop" class="btn btn-primary btn-sm" onclick="document.getElementById('close-bag-btn').click()">Browse Creations</a>
        </div>`;
      footer.innerHTML = '';
      return;
    }

    let subtotal = 0;
    body.innerHTML = bag.map((entry, idx) => {
      const p = (window.DOR_PRODUCTS || []).find((prod) => prod.id === entry.id);
      if (!p) return '';
      subtotal += p.price * entry.qty;
      return `
        <div class="bag-item">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:start;">
              <strong style="font-size:0.94rem;line-height:1.25;">${p.name}</strong>
              <span style="font-weight:700;font-size:0.94rem;">${formatINR(p.price * entry.qty)}</span>
            </div>
            <div style="font-size:0.78rem;color:var(--ink-muted);margin:2px 0 8px;">
              ${formatINR(p.price)} each${entry.note ? ` • Note: ${entry.note}` : ''}
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div class="qty-stepper">
                <button type="button" data-qty-idx="${idx}" data-delta="-1" aria-label="Decrease quantity">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-qty-idx="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" data-remove-idx="${idx}" style="border:none;background:none;color:var(--ink-muted);font-size:0.78rem;cursor:pointer;text-decoration:underline;">Remove</button>
            </div>
          </div>
        </div>`;
    }).join('');

    body.querySelectorAll('[data-qty-idx]').forEach((btn) => {
      btn.addEventListener('click', () => updateBagQty(Number(btn.dataset.qtyIdx), Number(btn.dataset.delta)));
    });
    body.querySelectorAll('[data-remove-idx]').forEach((btn) => {
      btn.addEventListener('click', () => updateBagQty(Number(btn.dataset.removeIdx), -999));
    });

    const shipping = subtotal >= CFG.freeShippingAbove ? 0 : CFG.standardShippingFee;
    const total = subtotal + shipping;
    const profile = getProfile();
    const orderSummary = buildOrderSummaryText(bag, subtotal, shipping, total, profile);
    const waHref = `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(orderSummary)}`;

    footer.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
      <div class="summary-row">
        <span>Pan-India Shipping ${shipping === 0 ? '(Free above ₹999!)' : ''}</span>
        <span>${shipping === 0 ? 'FREE' : formatINR(shipping)}</span>
      </div>
      <div class="summary-row total"><span>Total</span><span>${formatINR(total)}</span></div>
      <div style="font-size:0.76rem;color:var(--ink-muted);margin:8px 0 12px;">
        ${profile.name ? `Delivering to <strong>${profile.name}</strong> (${profile.city || 'India'})` : 'Tip: Save your address once in <a href="profile.html" style="text-decoration:underline;color:var(--mauve-700);">Customer Profile</a>.'}
      </div>
      <div style="display:grid;gap:8px;">
        <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-primary" id="checkout-wa-btn">Order via WhatsApp 💬</a>
        <button type="button" class="btn btn-secondary btn-sm" id="checkout-ig-btn">Copy Order &amp; DM on Instagram @_dor.in_</button>
        <button type="button" class="btn btn-secondary btn-sm" id="save-demo-order-btn">Save Order to My Profile History</button>
      </div>`;

    const recordOrder = (channel) => {
      const orders = getOrders();
      orders.unshift({
        id: 'DOR-' + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        channel,
        total,
        items: bag.map((b) => {
          const p = window.DOR_PRODUCTS.find((x) => x.id === b.id);
          return `${p ? p.name : b.id} × ${b.qty}`;
        })
      });
      saveOrders(orders.slice(0, 15));
    };

    document.getElementById('checkout-wa-btn')?.addEventListener('click', () => {
      recordOrder('WhatsApp');
      showToast('Opening WhatsApp order summary 💌');
    });

    document.getElementById('checkout-ig-btn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(orderSummary);
        showToast('Order summary copied! Opening @_dor.in_');
      } catch {
        showToast('Opening @_dor.in_ on Instagram');
      }
      recordOrder('Instagram DM');
      window.open(CFG.instagramUrl, '_blank', 'noopener');
    });

    document.getElementById('save-demo-order-btn')?.addEventListener('click', () => {
      recordOrder('Saved Bag Request');
      saveBag([]);
      renderBag();
      showToast('Order saved to your Customer Profile! 🎀');
    });
  }

  /* -------------------- Quick View Modal -------------------- */
  let modalProductId = null;
  function openProductModal(productId) {
    const p = (window.DOR_PRODUCTS || []).find((x) => x.id === productId);
    if (!p) return;
    modalProductId = productId;
    document.getElementById('modal-img').src = p.image;
    document.getElementById('modal-img').alt = p.name;
    document.getElementById('modal-cat').textContent = p.categoryLabel + (p.customisable ? ' • Personalisable' : '');
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-price').textContent = formatINR(p.price);
    const swatchEl = document.getElementById('modal-swatches');
    if (swatchEl) {
      swatchEl.innerHTML = (p.swatches || []).map((c) => `<span class="swatch-dot" style="background:${c};"></span>`).join('') +
        `<span class="swatch-caption">${p.customisable ? 'Custom yarn shades available' : 'Signature palette'}</span>`;
    }
    document.getElementById('modal-desc').textContent = p.description;
    document.getElementById('modal-note').value = '';
    document.getElementById('product-modal').classList.add('open');
  }

  function closeModal() {
    document.getElementById('product-modal')?.classList.remove('open');
  }

  document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'modal-add-btn' && modalProductId) {
      const note = document.getElementById('modal-note')?.value || '';
      addToBag(modalProductId, note);
      closeModal();
      openBag();
    }
  });

  /* -------------------- Home Page Controller -------------------- */
  function initHomePage() {
    // 1. Hero Slide Carousel
    const slides = Array.from(document.querySelectorAll('.hero-slide'));
    const dotsWrap = document.getElementById('hero-dots');
    let activeSlide = 0;
    let slideTimer = null;

    function goToSlide(idx) {
      if (!slides.length) return;
      activeSlide = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === activeSlide));
      dotsWrap?.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === activeSlide));
    }

    if (dotsWrap && slides.length) {
      dotsWrap.innerHTML = slides.map((_, i) =>
        `<button type="button" class="slider-dot ${i === 0 ? 'active' : ''}" aria-label="Go to slide ${i + 1}"></button>`
      ).join('');
      dotsWrap.querySelectorAll('.slider-dot').forEach((btn, i) => {
        btn.addEventListener('click', () => { goToSlide(i); resetAuto(); });
      });
    }

    document.getElementById('hero-prev')?.addEventListener('click', () => { goToSlide(activeSlide - 1); resetAuto(); });
    document.getElementById('hero-next')?.addEventListener('click', () => { goToSlide(activeSlide + 1); resetAuto(); });

    function resetAuto() {
      clearInterval(slideTimer);
      slideTimer = setInterval(() => goToSlide(activeSlide + 1), 7500);
    }
    if (slides.length > 1) resetAuto();

    const heroPortrait = document.getElementById('hero-founder-portrait');
    if (heroPortrait && CFG.founderPortrait) heroPortrait.src = CFG.founderPortrait;

    // 2. Categories, Occasion Band & Split Filter Toolbar
    const catHost = document.getElementById('category-cards-host');
    const occasionHost = document.getElementById('occasion-cards-host');
    const gridHost = document.getElementById('product-grid-host');
    const searchEl = document.getElementById('filter-search');
    const catSelect = document.getElementById('filter-category');
    const priceSelect = document.getElementById('filter-price');
    const occasionSelect = document.getElementById('filter-occasion');
    const sortSelect = document.getElementById('filter-sort');
    const resultCountEl = document.getElementById('filter-result-count');
    const resetBtn = document.getElementById('filter-reset-btn');
    const toggleFiltersBtn = document.getElementById('toggle-filters-btn');
    const filterBarEl = document.getElementById('filter-bar-panel');

    const params = new URLSearchParams(window.location.search);
    const urlCat = params.get('cat');
    const urlQ = params.get('q');
    let selectedCat = (urlCat && window.DOR_CATEGORIES.some((c) => c.id === urlCat)) ? urlCat : 'all';
    if (catSelect) catSelect.value = selectedCat;
    if (urlQ && searchEl) searchEl.value = urlQ;

    toggleFiltersBtn?.addEventListener('click', () => {
      filterBarEl?.classList.toggle('collapsed');
      toggleFiltersBtn.classList.toggle('active');
    });

    function renderCategories() {
      if (!catHost) return;
      catHost.innerHTML = window.DOR_CATEGORIES.map((c) => {
        const count = c.id === 'all'
          ? window.DOR_PRODUCTS.length
          : window.DOR_PRODUCTS.filter((p) => p.category === c.id).length;
        return `
          <button type="button" class="category-card ${selectedCat === c.id ? 'active' : ''}" data-cat="${c.id}">
            <div class="category-thumb"><img src="${c.image}" alt="${c.label}" loading="lazy" /></div>
            <div class="category-card-footer">
              <div>
                <div class="category-card-title">${c.label}</div>
                <div class="category-card-count">${count} items</div>
              </div>
              <span class="category-chevron">›</span>
            </div>
          </button>`;
      }).join('');

      catHost.querySelectorAll('.category-card').forEach((card) => {
        card.addEventListener('click', () => {
          selectedCat = card.dataset.cat;
          if (catSelect) catSelect.value = selectedCat;
          renderCategories();
          renderProducts();
        });
      });
    }

    function renderOccasions() {
      if (!occasionHost || !window.DOR_OCCASIONS) return;
      occasionHost.innerHTML = window.DOR_OCCASIONS.map((o) => `
        <div class="occasion-card" data-occ-id="${o.id}" data-occ-cat="${o.categoryTarget || ''}">
          <img src="${o.image}" alt="${o.title}" loading="lazy" />
          <div class="occasion-card-foot">
            <div>
              <strong>${o.title}</strong>
              <div style="font-size:0.76rem;color:var(--ink-muted);">${o.subtitle}</div>
            </div>
            <span class="category-chevron">›</span>
          </div>
        </div>`).join('');

      occasionHost.querySelectorAll('.occasion-card').forEach((card) => {
        card.addEventListener('click', () => {
          const catTarget = card.dataset.occCat;
          const occId = card.dataset.occId;
          if (catTarget) {
            selectedCat = catTarget;
            if (catSelect) catSelect.value = catTarget;
            if (occasionSelect) occasionSelect.value = 'all';
          } else if (occasionSelect) {
            selectedCat = 'all';
            if (catSelect) catSelect.value = 'all';
            occasionSelect.value = occId;
          }
          renderCategories();
          renderProducts();
          document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    function renderProducts() {
      if (!gridHost) return;
      const q = (searchEl?.value || '').trim().toLowerCase();
      const cat = catSelect?.value || selectedCat || 'all';
      const priceRange = priceSelect?.value || 'all';
      const occasion = occasionSelect?.value || 'all';
      const sortBy = sortSelect?.value || 'featured';
      const wishlist = getWishlist();

      let list = window.DOR_PRODUCTS.filter((p) => {
        if (cat !== 'all' && p.category !== cat) return false;
        if (priceRange === 'under-350' && p.price >= 350) return false;
        if (priceRange === '350-600' && (p.price < 350 || p.price > 600)) return false;
        if (priceRange === 'above-600' && p.price <= 600) return false;
        if (occasion !== 'all' && p.occasion !== occasion) return false;
        if (q && !(p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q))) {
          return false;
        }
        return true;
      });

      if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
      if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);

      if (resultCountEl) {
        resultCountEl.textContent = `Showing ${list.length} of ${window.DOR_PRODUCTS.length} handmade creations`;
      }

      if (!list.length) {
        gridHost.innerHTML = `
          <div class="empty-state">
            <h3 style="margin:0 0 6px;font-family:var(--font-serif);font-size:1.5rem;">No creations match those filters</h3>
            <p style="margin:0 0 16px;color:var(--ink-muted);">Try clearing your search or choosing another category.</p>
            <button type="button" class="btn btn-secondary btn-sm" id="inline-clear-filters">Show All Products</button>
          </div>`;
        document.getElementById('inline-clear-filters')?.addEventListener('click', resetFilters);
        return;
      }

      gridHost.innerHTML = list.map((p) => {
        const isSaved = wishlist.includes(p.id);
        const pctOff = p.mrp && p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
        const swatchesHtml = (p.swatches || []).map((hex) =>
          `<span class="swatch-dot" style="background:${hex};" title="Yarn shade"></span>`
        ).join('');

        return `
          <article class="product-card">
            <div class="product-media" data-quick-id="${p.id}">
              <img src="${p.image}" alt="${p.name}" loading="lazy" />
              <span class="product-badge">${p.badge}</span>
              <button type="button" class="wishlist-toggle ${isSaved ? 'saved' : ''}" data-wish-id="${p.id}" aria-label="Save to wishlist">
                ${isSaved ? '♥' : '♡'}
              </button>
              <div class="product-dots-indicator" aria-hidden="true"><span></span><span></span><span></span></div>
            </div>
            <div class="product-body">
              <div class="product-category-label">${p.categoryLabel}</div>
              <h3 class="product-title" data-quick-id="${p.id}">${p.name}</h3>
              <div class="swatch-row">
                ${swatchesHtml}
                <span class="swatch-caption">${p.customisable ? 'Custom shades' : 'Signature'}</span>
              </div>
              <p class="product-desc">${p.description}</p>
              <div class="price-row">
                <span class="product-price">${formatINR(p.price)}</span>
                ${p.mrp ? `<span class="product-mrp">${formatINR(p.mrp)}</span>` : ''}
                ${pctOff > 0 ? `<span class="product-offer-tag">${pctOff}% Off</span>` : ''}
              </div>
              <button type="button" class="add-bag-btn" data-add-id="${p.id}">Add to Bag</button>
            </div>
          </article>`;
      }).join('');

      gridHost.querySelectorAll('[data-add-id]').forEach((btn) => {
        btn.addEventListener('click', () => addToBag(btn.dataset.addId));
      });

      gridHost.querySelectorAll('[data-quick-id]').forEach((el) => {
        el.addEventListener('click', (e) => {
          if (e.target.closest('[data-wish-id]')) return;
          openProductModal(el.dataset.quickId);
        });
      });

      gridHost.querySelectorAll('[data-wish-id]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.dataset.wishId;
          const cur = getWishlist();
          const idx = cur.indexOf(id);
          if (idx >= 0) {
            cur.splice(idx, 1);
            showToast('Removed from Customer Profile wishlist');
          } else {
            cur.push(id);
            showToast('Saved to Customer Profile wishlist ♥');
          }
          saveWishlist(cur);
          renderProducts();
        });
      });
    }

    function resetFilters() {
      selectedCat = 'all';
      if (searchEl) searchEl.value = '';
      if (catSelect) catSelect.value = 'all';
      if (priceSelect) priceSelect.value = 'all';
      if (occasionSelect) occasionSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'featured';
      renderCategories();
      renderProducts();
    }

    catSelect?.addEventListener('change', () => {
      selectedCat = catSelect.value;
      renderCategories();
      renderProducts();
    });
    [searchEl, priceSelect, occasionSelect, sortSelect].forEach((el) => {
      el?.addEventListener('input', renderProducts);
      el?.addEventListener('change', renderProducts);
    });
    resetBtn?.addEventListener('click', resetFilters);

    document.querySelectorAll('[data-footer-cat]').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (document.body.dataset.page === 'home') {
          e.preventDefault();
          selectedCat = link.dataset.footerCat;
          if (catSelect) catSelect.value = selectedCat;
          renderCategories();
          renderProducts();
          document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Reels Lookbook
    const lookHost = document.getElementById('reels-lookbook-host');
    if (lookHost && window.DOR_REELS_LOOKBOOK) {
      lookHost.innerHTML = window.DOR_REELS_LOOKBOOK.map((item) => {
        const p = window.DOR_PRODUCTS.find((x) => x.id === item.productId);
        return `
          <div class="reel-look-card" data-look-id="${item.productId}">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <div class="reel-overlay-chip">
              <div>
                <strong>${item.title}</strong>
                <span>${p ? formatINR(p.price) : ''} • Shop Look</span>
              </div>
              <span class="category-chevron">🛍️</span>
            </div>
          </div>`;
      }).join('');
      lookHost.querySelectorAll('[data-look-id]').forEach((el) => {
        el.addEventListener('click', () => openProductModal(el.dataset.lookId));
      });
    }

    // Reviews
    const revHost = document.getElementById('reviews-host');
    if (revHost && window.DOR_REVIEWS) {
      revHost.innerHTML = window.DOR_REVIEWS.map((r) => `
        <div class="review-card">
          <div class="review-stars">${r.stars}</div>
          <p class="review-text">“${r.quote}”</p>
          <div class="review-author">${r.author}</div>
        </div>`).join('');
    }

    renderCategories();
    renderOccasions();
    renderProducts();
  }

  /* -------------------- Customer Profile Page Controller -------------------- */
  function initProfilePage() {
    const form = document.getElementById('profile-form');
    const profile = getProfile();
    if (form) {
      form.elements.name.value = profile.name || '';
      form.elements.phone.value = profile.phone || '';
      form.elements.email.value = profile.email || '';
      form.elements.city.value = profile.city || '';
      form.elements.pincode.value = profile.pincode || '';
      form.elements.address.value = profile.address || '';
      form.elements.preferredColors.value = profile.preferredColors || '';

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        saveProfile({
          name: form.elements.name.value.trim(),
          phone: form.elements.phone.value.trim(),
          email: form.elements.email.value.trim(),
          city: form.elements.city.value.trim(),
          pincode: form.elements.pincode.value.trim(),
          address: form.elements.address.value.trim(),
          preferredColors: form.elements.preferredColors.value.trim()
        });
        showToast('Customer Profile saved! Checkout will auto-fill your details.');
      });
    }

    function renderProfileLists() {
      const wishHost = document.getElementById('profile-wishlist-host');
      const ordersHost = document.getElementById('profile-orders-host');
      const wishlist = getWishlist();
      const orders = getOrders();

      if (wishHost) {
        if (!wishlist.length) {
          wishHost.innerHTML = `<p style="color:var(--ink-muted);margin:0;">No saved items yet. Tap the ♡ on any creation in the shop to save it here.</p>`;
        } else {
          wishHost.innerHTML = wishlist.map((id) => {
            const p = window.DOR_PRODUCTS.find((x) => x.id === id);
            if (!p) return '';
            return `
              <div class="saved-list-item">
                <div style="display:flex;align-items:center;gap:12px;">
                  <img src="${p.image}" alt="${p.name}" style="width:52px;height:52px;border-radius:8px;object-fit:cover;" />
                  <div>
                    <strong style="font-size:0.92rem;display:block;">${p.name}</strong>
                    <span style="font-size:0.82rem;color:var(--ink-muted);">${formatINR(p.price)}</span>
                  </div>
                </div>
                <div style="display:flex;gap:8px;">
                  <button type="button" class="btn btn-primary btn-sm" data-wish-add="${p.id}">Add to Bag</button>
                  <button type="button" class="btn btn-secondary btn-sm" data-wish-del="${p.id}">✕</button>
                </div>
              </div>`;
          }).join('');

          wishHost.querySelectorAll('[data-wish-add]').forEach((b) =>
            b.addEventListener('click', () => { addToBag(b.dataset.wishAdd); openBag(); })
          );
          wishHost.querySelectorAll('[data-wish-del]').forEach((b) =>
            b.addEventListener('click', () => {
              const next = getWishlist().filter((x) => x !== b.dataset.wishDel);
              saveWishlist(next);
              renderProfileLists();
            })
          );
        }
      }

      if (ordersHost) {
        if (!orders.length) {
          ordersHost.innerHTML = `<p style="color:var(--ink-muted);margin:0;">No orders placed yet. Your WhatsApp, Instagram DM, and saved bag requests will appear here.</p>`;
        } else {
          ordersHost.innerHTML = orders.map((o) => `
            <div class="saved-list-item" style="align-items:flex-start;">
              <div>
                <strong style="font-size:0.94rem;">${o.id} • ${o.date}</strong>
                <div style="font-size:0.82rem;color:var(--ink-secondary);margin-top:2px;">${o.items.join(', ')}</div>
                <span style="font-size:0.75rem;color:var(--mauve-600);">Channel: ${o.channel}</span>
              </div>
              <strong>${formatINR(o.total)}</strong>
            </div>`).join('');
        }
      }
    }

    renderProfileLists();
  }

  /* -------------------- Contact Page Controller -------------------- */
  function initContactPage() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const contact = form.elements.contact.value.trim();
      const topic = form.elements.topic.value;
      const message = form.elements.message.value.trim();

      const text = `Hi Sanjana (Dor @_dor.in_)!\nName: ${name}\nContact: ${contact}\nInquiry Type: ${topic}\nMessage: ${message}`;
      const waDirectUrl = `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(waDirectUrl, '_blank', 'noopener');
      const statusBox = document.getElementById('contact-status');
      if (statusBox) {
        statusBox.style.display = 'block';
        statusBox.innerHTML = `
          <strong>Opening WhatsApp chat with Sanjana (+91 93954 33298)!</strong>
          <p style="margin:6px 0 12px;font-size:0.88rem;">If WhatsApp didn't open automatically, tap below or copy for Instagram DM:</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a href="${waDirectUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open WhatsApp Now</a>
            <button type="button" class="btn btn-secondary btn-sm" id="copy-contact-msg">Copy &amp; Open Instagram @_dor.in_</button>
          </div>`;
        document.getElementById('copy-contact-msg')?.addEventListener('click', async () => {
          try { await navigator.clipboard.writeText(text); } catch { /* ignore */ }
          showToast('Inquiry copied! Opening @_dor.in_');
          window.open(CFG.instagramUrl, '_blank', 'noopener');
        });
      }
    });
  }

  /* -------------------- Boot -------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    injectChrome();
    const page = document.body.dataset.page;
    if (page === 'home') initHomePage();
    if (page === 'profile') initProfilePage();
    if (page === 'contact') initContactPage();
  });
})();

