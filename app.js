/* ==========================================================================
   THE GIRLS BEAUTY SALON — INTERACTIVE STUDIO & SALON EXPERIENCE
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     DATA: Hairstyles (3 live pixel-aligned 3D Muse cuts + 5 honest silhouette guides)
     ------------------------------------------------------------------------ */
  const LIVE_STYLES = [
    {
      id: 'long',
      name: 'Long Hair',
      baseImg: 'assets/hero_muse.jpg',
      desc: 'Cascading silky waves with natural crown volume and luminous mirror gloss.'
    },
    {
      id: 'short',
      name: 'Short Hair',
      baseImg: 'assets/hair_short.jpg',
      desc: 'Airy Parisian pixie-crop sculpted around the jawline with feathered elegance.'
    },
    {
      id: 'bob',
      name: 'Bob Cut',
      baseImg: 'assets/hair_bob.jpg',
      desc: 'Timeless chin-length French bob with an inward bevel and radiant sheen.'
    }
  ];

  // Custom refined editorial silhouette SVGs (honest blueprint cards, zero fake photo swaps)
  const SILHOUETTE_SVGS = {
    layer: `<svg viewBox="0 0 220 260" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M110 26c-38 0-62 30-66 76-3 36-10 74-20 112 22-8 34-26 38-52 2 22 4 44 10 64 10-16 14-36 16-58"/>
      <path d="M110 26c38 0 62 30 66 76 3 36 10 74 20 112-22-8-34-26-38-52-2 22-4 44-10 64-10-16-14-36-16-58"/>
      <ellipse cx="110" cy="112" rx="34" ry="44" fill="rgba(243,235,221,0.08)"/>
      <path d="M76 98c4 22 8 38 14 52M144 98c-4 22-8 38-14 52" stroke-dasharray="3 4"/>
      <path d="M62 146c-8 26-14 48-22 66M158 146c8 26 14 48 22 66" opacity="0.72"/>
      <path d="M84 198c8 6 16 10 26 10s18-4 26-10" opacity="0.5"/>
    </svg>`,
    curly: `<svg viewBox="0 0 220 260" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M74 62c-18 4-24 22-14 34-18 8-22 28-8 40-16 12-16 34-2 46-10 14-4 34 14 38"/>
      <path d="M146 62c18 4 24 22 14 34 18 8 22 28 8 40 16 12 16 34 2 46 10 14 4 34-14 38"/>
      <path d="M74 62c4-22 18-34 36-34s32 12 36 34"/>
      <ellipse cx="110" cy="114" rx="33" ry="43" fill="rgba(243,235,221,0.08)"/>
      <path d="M64 114c10 10 4 24-4 30 8 10 4 26-6 34M156 114c-10 10-4 24 4 30-8 10-4 26 6 34" opacity="0.7"/>
      <path d="M80 186c8 12 4 26-4 34M140 186c-8 12-4 26 4 34" opacity="0.6"/>
    </svg>`,
    straight: `<svg viewBox="0 0 220 260" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M110 26v30" opacity="0.6"/>
      <path d="M110 26c-36 0-58 26-60 66l-4 134h30l2-116M110 26c36 0 58 26 60 66l4 134h-30l-2-116"/>
      <ellipse cx="110" cy="110" rx="33" ry="43" fill="rgba(243,235,221,0.08)"/>
      <path d="M60 120l-2 100M160 120l2 100" opacity="0.45"/>
      <path d="M56 168h22M142 168h22" stroke-width="2.4" opacity="0.5"/>
    </svg>`,
    butterfly: `<svg viewBox="0 0 220 260" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M110 26c-42 0-66 28-72 68-14-4-22 10-16 28 12 18 26 24 42 22-24 22-30 56-16 86 24-12 36-34 40-62"/>
      <path d="M110 26c42 0 66 28 72 68 14-4 22 10 16 28-12 18-26 24-42 22 24 22 30 56 16 86-24-12-36-34-40-62"/>
      <ellipse cx="110" cy="112" rx="33" ry="43" fill="rgba(243,235,221,0.08)"/>
      <path d="M76 80c-12 22-22 36-44 40M144 80c12 22 22 36 44 40" stroke-dasharray="3 3"/>
      <path d="M72 150c-10 22-12 46-6 66M148 150c10 22 12 46 6 66" opacity="0.65"/>
    </svg>`,
    bangs: `<svg viewBox="0 0 220 260" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M110 26c-38 0-60 28-62 72l-8 124h28l4-92M110 26c38 0 60 28 62 72l8 124h-28l-4-92"/>
      <ellipse cx="110" cy="114" rx="33" ry="43" fill="rgba(243,235,221,0.08)"/>
      <path d="M74 96c8-20 20-26 36-26s28 6 36 26" stroke-width="2"/>
      <path d="M90 74l-4 24M104 71l-1 27M116 71l1 27M130 74l4 24" opacity="0.88"/>
      <path d="M78 102c-4 18-6 34-4 54M142 102c4 18 6 34 4 54" opacity="0.65"/>
    </svg>`
  };

  const GUIDE_STYLES = [
    {
      id: 'layer',
      name: 'Layer Cut',
      desc: 'Graduated face-framing tiers sculpted to lift movement and soften jawline angles.',
      meta: ['Oval & Round Faces', 'Low–Med Upkeep', 'Blowout Finish']
    },
    {
      id: 'curly',
      name: 'Curly Hair',
      desc: 'Defined, hydrated spiral ringlets cut dry for balanced crown volume and bounce.',
      meta: ['All Face Shapes', 'Moisture Ritual', 'Diffused Glow']
    },
    {
      id: 'straight',
      name: 'Straight Hair',
      desc: 'Precision-blunt glass-hair architecture engineered for liquid horizontal light reflection.',
      meta: ['Heart & Oval Faces', 'Keratin Pair', 'Sleek Finish']
    },
    {
      id: 'butterfly',
      name: 'Butterfly Cut',
      desc: 'Feathered wing layers sweeping away from cheekbones while preserving luxurious length.',
      meta: ['Square & Oval Faces', 'High Volume', 'Round-Brush Set']
    },
    {
      id: 'bangs',
      name: 'Bangs',
      desc: 'Airy wispy curtain fringe blended seamlessly into temples to frame expressive eyes.',
      meta: ['Long & Heart Faces', '6-Week Trim', 'Soft Part']
    }
  ];

  const HAIR_COLORS = [
    {
      id: 'obsidian',
      name: 'Obsidian Espresso',
      tone: 'Signature Natural',
      swatch: 'radial-gradient(circle at 30% 25%, #5C443B, #251917 65%, #110B0A)'
    },
    {
      id: 'plum',
      name: 'Royal Plum',
      tone: 'Cool Violet Gloss',
      swatch: 'radial-gradient(circle at 30% 25%, #A563C2, #57336F 65%, #2E163D)'
    },
    {
      id: 'champagne',
      name: 'Champagne Blonde',
      tone: 'Warm Gold Veil',
      swatch: 'radial-gradient(circle at 30% 25%, #F4DFB4, #C8A468 68%, #8F6F3D)'
    },
    {
      id: 'rosegold',
      name: 'Velvet Rose Gold',
      tone: 'Soft Blush Shine',
      swatch: 'radial-gradient(circle at 30% 25%, #F0BCB4, #B86E68 65%, #783D3C)'
    },
    {
      id: 'auburn',
      name: 'Copper Auburn',
      tone: 'Spiced Terracotta',
      swatch: 'radial-gradient(circle at 30% 25%, #DC7A4B, #9A3B1E 66%, #5B1E0D)'
    },
    {
      id: 'caramel',
      name: 'Honey Caramel',
      tone: 'Sunlit Amber Melt',
      swatch: 'radial-gradient(circle at 30% 25%, #E0A86F, #9E6534 66%, #5F3818)'
    }
  ];

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  const state = {
    mode: 'live',          // 'live' | 'guide'
    cutId: 'long',         // live or guide id
    lastLiveCutId: 'long',
    colorId: 'obsidian',
    comparing: false,
    comparePct: 50
  };

  /* ------------------------------------------------------------------------
     DOM REFERENCES
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const stageViewport = document.getElementById('stageViewport');
  const stageBaseImg = document.getElementById('stageBaseImg');
  const stageActiveImg = document.getElementById('stageActiveImg');
  const compareBeforeImg = document.getElementById('compareBeforeImg');
  const compareLayer = document.getElementById('compareLayer');
  const compareDivider = document.getElementById('compareDivider');
  const compareRange = document.getElementById('compareRange');
  const compareAfterLabel = document.getElementById('compareAfterLabel');
  const toggleCompareBtn = document.getElementById('toggleCompareBtn');

  const silhouetteStage = document.getElementById('silhouetteStage');
  const silhouetteArt = document.getElementById('silhouetteArt');
  const silhouetteName = document.getElementById('silhouetteName');
  const silhouetteNote = document.getElementById('silhouetteNote');
  const silhouetteMeta = document.getElementById('silhouetteMeta');
  const returnToMuseBtn = document.getElementById('returnToMuseBtn');

  const activeModeLabel = document.getElementById('activeModeLabel');
  const activeLookValue = document.getElementById('activeLookValue');
  const summaryTitle = document.getElementById('summaryTitle');
  const summaryDesc = document.getElementById('summaryDesc');

  const liveStylesGrid = document.getElementById('liveStylesGrid');
  const guideStylesGrid = document.getElementById('guideStylesGrid');
  const colorSwatchesGrid = document.getElementById('colorSwatchesGrid');
  const bookSelectedLookBtn = document.getElementById('bookSelectedLookBtn');

  const bookingModal = document.getElementById('bookingModal');
  const bookingCloseBtn = document.getElementById('bookingCloseBtn');
  const bookingFormView = document.getElementById('bookingFormView');
  const bookingConfirmView = document.getElementById('bookingConfirmView');
  const bookingForm = document.getElementById('bookingForm');
  const bookingLookPill = document.getElementById('bookingLookPill');
  const bookingLookText = document.getElementById('bookingLookText');
  const clearLookBtn = document.getElementById('clearLookBtn');
  const bookingService = document.getElementById('bookingService');
  const bookingDate = document.getElementById('bookingDate');
  const bookingError = document.getElementById('bookingError');
  const confirmSummary = document.getElementById('confirmSummary');
  const confirmRefCode = document.getElementById('confirmRefCode');
  const doneBookingBtn = document.getElementById('doneBookingBtn');

  /* ------------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------------ */
  function getPortraitSrc(cutId, colorId) {
    const cut = LIVE_STYLES.find((c) => c.id === cutId) || LIVE_STYLES[0];
    if (colorId === 'obsidian') return cut.baseImg;
    return `assets/studio_${cut.id}_${colorId}.jpg`;
  }

  function getActiveColor() {
    return HAIR_COLORS.find((c) => c.id === state.colorId) || HAIR_COLORS[0];
  }

  function getActiveCutObj() {
    if (state.mode === 'live') {
      return LIVE_STYLES.find((c) => c.id === state.cutId) || LIVE_STYLES[0];
    }
    return GUIDE_STYLES.find((c) => c.id === state.cutId) || GUIDE_STYLES[0];
  }

  function preloadCutShades(cutId) {
    const cut = LIVE_STYLES.find((c) => c.id === cutId) || LIVE_STYLES[0];
    HAIR_COLORS.forEach((shade, idx) => {
      setTimeout(() => {
        const img = new Image();
        img.src = getPortraitSrc(cut.id, shade.id);
      }, 150 * (idx + 1));
    });
  }

  /* ------------------------------------------------------------------------
     RENDER STUDIO CONTROLS
     ------------------------------------------------------------------------ */
  function renderStudioControls() {
    liveStylesGrid.innerHTML = LIVE_STYLES.map((style) => `
      <button
        type="button"
        class="style-card ${state.mode === 'live' && state.cutId === style.id ? 'is-selected' : ''}"
        data-style-mode="live"
        data-style-id="${style.id}"
        id="styleBtn-${style.id}"
        role="radio"
        aria-checked="${state.mode === 'live' && state.cutId === style.id}"
      >
        <span class="style-card__thumb">
          <img src="${style.baseImg}" alt="${style.name} preview thumbnail">
        </span>
        <span class="style-card__name">${style.name}</span>
        <span class="style-card__tag">3D Muse</span>
      </button>
    `).join('');

    guideStylesGrid.innerHTML = GUIDE_STYLES.map((style) => `
      <button
        type="button"
        class="style-card style-card--guide ${state.mode === 'guide' && state.cutId === style.id ? 'is-selected' : ''}"
        data-style-mode="guide"
        data-style-id="${style.id}"
        id="styleBtn-${style.id}"
        role="radio"
        aria-checked="${state.mode === 'guide' && state.cutId === style.id}"
      >
        <span class="style-card__icon-box">
          ${SILHOUETTE_SVGS[style.id]}
        </span>
        <span class="style-card__name">${style.name}</span>
      </button>
    `).join('');

    colorSwatchesGrid.innerHTML = HAIR_COLORS.map((shade) => `
      <button
        type="button"
        class="swatch-btn ${state.colorId === shade.id ? 'is-selected' : ''}"
        data-color-id="${shade.id}"
        id="colorBtn-${shade.id}"
        role="radio"
        aria-checked="${state.colorId === shade.id}"
      >
        <span class="swatch-orb" style="background:${shade.swatch};" aria-hidden="true"></span>
        <span class="swatch-info">
          <span class="swatch-name">${shade.name}</span>
          <span class="swatch-tone">${shade.tone}</span>
        </span>
      </button>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     UPDATE STUDIO STAGE
     ------------------------------------------------------------------------ */
  let swapTimer = null;

  function updateStage(animate = true) {
    const cut = getActiveCutObj();
    const shade = getActiveColor();

    if (state.mode === 'guide') {
      silhouetteArt.innerHTML = SILHOUETTE_SVGS[cut.id];
      silhouetteName.textContent = cut.name;
      silhouetteNote.textContent = `${cut.desc} Shown as an Atelier Silhouette Guide — dedicated 3D muse portraits are live for Long Hair, Short Hair, and Bob Cut.`;
      silhouetteMeta.innerHTML = cut.meta.map((m) => `<span class="meta-chip">${m}</span>`).join('');
      silhouetteStage.classList.add('is-visible');
      silhouetteStage.setAttribute('aria-hidden', 'false');

      activeModeLabel.textContent = 'Atelier Silhouette Guide';
      activeLookValue.textContent = `${cut.name} · ${shade.name}`;
      summaryTitle.textContent = `${cut.name} paired with ${shade.name}`;
      summaryDesc.textContent = `${cut.desc} Note your preferred ${shade.name} gloss during your consultation.`;

      setCompareActive(false);
      toggleCompareBtn.disabled = true;
      toggleCompareBtn.style.opacity = '0.45';
      return;
    }

    // Live 3D Muse Mode
    silhouetteStage.classList.remove('is-visible');
    silhouetteStage.setAttribute('aria-hidden', 'true');
    toggleCompareBtn.disabled = false;
    toggleCompareBtn.style.opacity = '1';

    const nextSrc = getPortraitSrc(cut.id, shade.id);
    const beforeSrc = getPortraitSrc(cut.id, 'obsidian');
    const nextAlt = `${cut.name} in ${shade.name} preview on The Girls Beauty Salon muse`;

    stageBaseImg.src = stageActiveImg.currentSrc || beforeSrc;
    stageBaseImg.alt = `${cut.name} base preview`;
    compareBeforeImg.src = beforeSrc;
    compareAfterLabel.textContent = shade.name;

    if (animate && stageActiveImg.getAttribute('src') !== nextSrc) {
      clearTimeout(swapTimer);
      stageActiveImg.classList.add('is-swapping');
      const loader = new Image();
      loader.onload = () => {
        stageActiveImg.src = nextSrc;
        stageActiveImg.alt = nextAlt;
        requestAnimationFrame(() => {
          stageActiveImg.classList.remove('is-swapping');
        });
      };
      loader.onerror = () => {
        stageActiveImg.src = beforeSrc;
        stageActiveImg.alt = `${cut.name} preview on The Girls Beauty Salon muse`;
        stageActiveImg.classList.remove('is-swapping');
      };
      loader.src = nextSrc;
      swapTimer = setTimeout(() => {
        stageActiveImg.alt = nextAlt;
        stageActiveImg.classList.remove('is-swapping');
      }, 320);
    } else {
      stageActiveImg.src = nextSrc;
      stageActiveImg.alt = nextAlt;
    }

    activeModeLabel.textContent = 'Live 3D Muse Preview';
    activeLookValue.textContent = `${cut.name} · ${shade.name}`;
    summaryTitle.textContent = `${cut.name} in ${shade.name}`;
    summaryDesc.textContent = `${cut.desc} Ready to reserve with your senior stylist.`;

    // Disable compare gracefully when viewing natural obsidian base
    if (shade.id === 'obsidian' && state.comparing) {
      setCompareActive(false);
    }
  }

  function setCompareActive(on) {
    state.comparing = Boolean(on);
    stageViewport.classList.toggle('is-comparing', state.comparing);
    toggleCompareBtn.classList.toggle('is-active', state.comparing);
    toggleCompareBtn.setAttribute('aria-pressed', String(state.comparing));
    applyCompareSplit(state.comparePct);
  }

  function applyCompareSplit(pct) {
    state.comparePct = pct;
    const rightInset = 100 - pct;
    compareLayer.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
    compareDivider.style.left = `${pct}%`;
  }

  /* ------------------------------------------------------------------------
     EVENT LISTENERS: STUDIO
     ------------------------------------------------------------------------ */
  function handleStyleClick(e) {
    const btn = e.target.closest('.style-card');
    if (!btn) return;
    const mode = btn.dataset.styleMode;
    const id = btn.dataset.styleId;
    if (mode === 'live') {
      state.mode = 'live';
      state.cutId = id;
      state.lastLiveCutId = id;
    } else {
      state.mode = 'guide';
      state.cutId = id;
    }
    renderStudioControls();
    updateStage(true);
  }

  liveStylesGrid.addEventListener('click', handleStyleClick);
  guideStylesGrid.addEventListener('click', handleStyleClick);

  colorSwatchesGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.swatch-btn');
    if (!btn) return;
    state.colorId = btn.dataset.colorId;
    renderStudioControls();
    updateStage(true);
  });

  returnToMuseBtn.addEventListener('click', () => {
    state.mode = 'live';
    state.cutId = state.lastLiveCutId;
    renderStudioControls();
    updateStage(true);
  });

  toggleCompareBtn.addEventListener('click', () => {
    if (state.mode !== 'live') return;
    if (state.colorId === 'obsidian') {
      // Auto-switch to signature Royal Plum so split compare immediately delights
      state.colorId = 'plum';
      renderStudioControls();
      updateStage(false);
    }
    setCompareActive(!state.comparing);
  });

  compareRange.addEventListener('input', (e) => {
    applyCompareSplit(Number(e.target.value));
  });

  bookSelectedLookBtn.addEventListener('click', () => {
    const cut = getActiveCutObj();
    const shade = getActiveColor();
    openBookingModal({
      service: 'Signature Cut & Studio Color',
      look: `${cut.name} · ${shade.name}`
    });
  });

  /* ------------------------------------------------------------------------
     SERVICES CATEGORY FILTER
     ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const filterCards = document.querySelectorAll('[data-category]');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      filterCards.forEach((card) => {
        const matches = target === 'all' || card.dataset.category === target;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
     APPOINTMENT BOOKING MODAL
     ------------------------------------------------------------------------ */
  let attachedLook = '';

  function openBookingModal({ service = '', look = '' } = {}) {
    bookingFormView.hidden = false;
    bookingConfirmView.hidden = true;
    bookingError.textContent = '';

    if (service) {
      bookingService.value = service;
    }

    attachedLook = look;
    if (look) {
      bookingLookText.textContent = look;
      bookingLookPill.hidden = false;
    } else {
      bookingLookPill.hidden = true;
    }

    if (!bookingDate.value) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      bookingDate.value = tomorrow.toISOString().split('T')[0];
    }

    bookingModal.classList.add('is-open');
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBookingModal() {
    bookingModal.classList.remove('is-open');
    bookingModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-booking="true"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileDrawer();
      openBookingModal();
    });
  });

  document.querySelectorAll('[data-book-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openBookingModal({ service: btn.dataset.bookService });
    });
  });

  clearLookBtn.addEventListener('click', () => {
    attachedLook = '';
    bookingLookPill.hidden = true;
  });

  bookingCloseBtn.addEventListener('click', closeBookingModal);
  doneBookingBtn.addEventListener('click', closeBookingModal);
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeBookingModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookingModal.classList.contains('is-open')) {
      closeBookingModal();
    }
    if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
      closeMobileDrawer();
    }
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = bookingForm.clientName.value.trim();
    const phone = bookingForm.clientPhone.value.trim();
    const service = bookingService.value;
    const date = bookingDate.value;
    const time = bookingForm.bookingTime.value;

    if (!name || !phone || !date) {
      bookingError.textContent = 'Please complete your name, phone number, and preferred date.';
      return;
    }

    const refCode = `TGBS-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    try {
      const existing = JSON.parse(localStorage.getItem('tgbs_bookings') || '[]');
      existing.unshift({ refCode, name, phone, service, look: attachedLook, date, time, createdAt: new Date().toISOString() });
      localStorage.setItem('tgbs_bookings', JSON.stringify(existing.slice(0, 10)));
    } catch (_) {
      // Ignore storage errors in restricted environments
    }

    const lookSuffix = attachedLook ? ` (${attachedLook})` : '';
    confirmSummary.textContent = `Thank you, ${name}. Your ${service}${lookSuffix} is requested for ${date} at ${time}.`;
    confirmRefCode.textContent = refCode;

    bookingFormView.hidden = true;
    bookingConfirmView.hidden = false;
    bookingForm.reset();
  });

  /* ------------------------------------------------------------------------
     HEADER SCROLL, MOBILE DRAWER & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  function openMobileDrawer() {
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  mobileMenuBtn.addEventListener('click', openMobileDrawer);
  mobileCloseBtn.addEventListener('click', closeMobileDrawer);
  mobileDrawer.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) closeMobileDrawer();
  });
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  const handleScroll = () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------------ */
  renderStudioControls();
  updateStage(false);
  window.addEventListener('load', () => preloadCutShades('long'), { once: true });
})();
