(() => {
  'use strict';

  const Core = window.KovaCore;
  if (!Core) return;

  const {
    CATALOG_DATA,
    validateCatalog,
    MONEY,
    clamp,
    escHtml,
    getProductGallery,
    buildSizeGuideHTML,
    getProductTabsData,
    DialogScrollLock,
    closeAnimatedDialog,
    flyToCart,
    FavoritesStore,
    createPulseHeartMarkup,
    bindGlobalPulseHearts,
    SavedDrawer,
    StylingBag,
    CheckoutFlow,
    initThemeToggle,
  } = Core;

  const SPEC_ICONS = {
    layers: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    shield: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    sparkle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>',
    ruler: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2"/></svg>',
    users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    droplet: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
  };

  class ProductDetailPage {
    constructor(catalog, bag, favStore) {
      this.catalog = catalog;
      this.bag = bag;
      this.favStore = favStore;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.state = {
        productId: null,
        item: null,
        views: [],
        activeViewIdx: 0,
        selectedVariantId: null,
        selectedSizeLabel: '',
        activeTab: 'details',
        zoomed: false,
      };

      this.els = {
        crumbDept: document.getElementById('pdp-crumb-dept'),
        crumbName: document.getElementById('pdp-crumb-name'),
        thumbs: document.getElementById('pdp-thumbs'),
        railNext: document.getElementById('pdp-rail-next'),
        stage: document.getElementById('pdp-stage'),
        stagePill: document.getElementById('pdp-stage-pill'),
        mainImg: document.getElementById('pdp-main-img'),
        zoomBtn: document.getElementById('pdp-zoom-btn'),
        runwayNote: document.getElementById('pdp-runway-note'),
        runwayText: document.getElementById('pdp-runway-text'),
        runwayLink: document.getElementById('pdp-runway-link'),
        badge: document.getElementById('pdp-badge'),
        vendor: document.getElementById('pdp-vendor'),
        title: document.getElementById('pdp-title'),
        rating: document.getElementById('pdp-rating'),
        reviewCount: document.getElementById('pdp-review-count'),
        modelFit: document.getElementById('pdp-model-fit'),
        price: document.getElementById('pdp-price'),
        desc: document.getElementById('pdp-desc'),
        colorBlock: document.getElementById('pdp-color-block'),
        colorName: document.getElementById('pdp-color-name'),
        swatches: document.getElementById('pdp-swatches'),
        sizeLabel: document.getElementById('pdp-size-label'),
        selectedSize: document.getElementById('pdp-selected-size'),
        sizes: document.getElementById('pdp-sizes'),
        addBtn: document.getElementById('pdp-add-btn'),
        addLabel: document.getElementById('pdp-add-label'),
        heartSlot: document.getElementById('pdp-heart-slot'),
        tablist: document.getElementById('pdp-tablist'),
        tabIndicator: document.getElementById('pdp-tab-indicator'),
        panelDetails: document.getElementById('panel-details'),
        panelMaterials: document.getElementById('panel-materials'),
        panelSizeFit: document.getElementById('panel-sizefit'),
        fabricImg: document.getElementById('pdp-fabric-img'),
        fabricCaption: document.getElementById('pdp-fabric-caption'),
        relatedGrid: document.getElementById('pdp-related-grid'),
        sizeGuideBtn: document.getElementById('pdp-open-sizeguide'),
        sizeGuideDialog: document.getElementById('sizeguide-dialog'),
        sizeGuideBody: document.getElementById('sizeguide-dialog-body'),
        sizeGuideNote: document.getElementById('sizeguide-dialog-note'),
      };

      this.bindStaticEvents();
      const initialId = this.resolveInitialProductId();
      this.loadProduct(initialId, { preserveView: false, updateHistory: false });
    }

    resolveInitialProductId() {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('id');
      if (id && this.catalog.itemMap.has(id)) return id;
      return 'knit-charcoal';
    }

    bindStaticEvents() {
      // Gallery next chevron
      if (this.els.railNext) {
        this.els.railNext.addEventListener('click', () => {
          const next = (this.state.activeViewIdx + 1) % this.state.views.length;
          this.setActiveView(next, { instant: false });
        });
      }

      // Stage zoom toggle & pointer pan
      if (this.els.stage && this.els.mainImg) {
        const toggleZoom = (forceOff = false) => {
          const next = forceOff ? false : !this.state.zoomed;
          this.state.zoomed = next;
          this.els.stage.classList.toggle('is-zoomed', next);
          if (this.els.zoomBtn) this.els.zoomBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
          if (!next) this.els.mainImg.style.transformOrigin = 'center center';
        };
        this._resetZoom = () => toggleZoom(true);

        this.els.stage.addEventListener('click', (e) => {
          if (e.target.closest('#pdp-zoom-btn')) return;
          toggleZoom(false);
        });
        if (this.els.zoomBtn) {
          this.els.zoomBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleZoom(false);
          });
        }
        this.els.stage.addEventListener('pointermove', (e) => {
          if (!this.state.zoomed || e.pointerType !== 'mouse') return;
          const rect = this.els.stage.getBoundingClientRect();
          const px = clamp(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100, 0, 100);
          const py = clamp(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100, 0, 100);
          this.els.mainImg.style.transformOrigin = `${px.toFixed(1)}% ${py.toFixed(1)}%`;
        });
        this.els.stage.addEventListener('pointerleave', (e) => {
          if (e.pointerType === 'mouse' && this.state.zoomed) toggleZoom(true);
        });

        // Keyboard arrow navigation (instant 0ms per design-suite Frequency Rule)
        this.els.stage.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            this.setActiveView((this.state.activeViewIdx + 1) % this.state.views.length, { instant: true });
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            this.setActiveView(
              (this.state.activeViewIdx - 1 + this.state.views.length) % this.state.views.length,
              { instant: true }
            );
          } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleZoom(false);
          }
        });

        // Touch swipe left/right on mobile stage
        let touchStartX = 0;
        let touchStartY = 0;
        this.els.stage.addEventListener(
          'touchstart',
          (e) => {
            if (e.touches.length !== 1 || this.state.zoomed) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
          },
          { passive: true }
        );
        this.els.stage.addEventListener(
          'touchend',
          (e) => {
            if (e.changedTouches.length !== 1 || this.state.zoomed) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
              const step = dx < 0 ? 1 : -1;
              this.setActiveView(
                (this.state.activeViewIdx + step + this.state.views.length) % this.state.views.length,
                { instant: false }
              );
            }
          },
          { passive: true }
        );
      }

      // Tabs click + arrow navigation
      if (this.els.tablist) {
        this.els.tablist.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-pdp-tab]');
          if (!btn) return;
          this.setActiveTab(btn.dataset.pdpTab, { animate: true });
        });
        this.els.tablist.addEventListener('keydown', (e) => {
          const tabs = Array.from(this.els.tablist.querySelectorAll('[data-pdp-tab]'));
          const idx = tabs.indexOf(document.activeElement);
          if (idx < 0) return;
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
            tabs[nextIdx].focus();
            this.setActiveTab(tabs[nextIdx].dataset.pdpTab, { animate: false });
          }
        });
      }

      window.addEventListener('resize', () => this.syncTabIndicator(false), { passive: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this.syncTabIndicator(false)).catch(() => {});
      }

      // Add to Styling Bag + Parabolic Fly-to-Cart
      if (this.els.addBtn) {
        this.els.addBtn.addEventListener('click', async () => {
          if (!this.state.selectedVariantId || !this.state.item) return;
          const activeView = this.state.views[this.state.activeViewIdx] || this.state.views[0];
          try {
            await this.bag.add([{ id: this.state.selectedVariantId, quantity: 1 }]);
            flyToCart({
              sourceEl: this.els.mainImg || this.els.addBtn,
              imageSrc: (activeView && activeView.src) || this.state.item.image,
            });
            if (this.els.addLabel) {
              const orig = 'Add to Styling Bag';
              this.els.addLabel.textContent = 'Added to Bag ✓';
              clearTimeout(this._addLabelTimer);
              this._addLabelTimer = setTimeout(() => {
                this.els.addLabel.textContent = orig;
              }, 1400);
            }
          } catch (err) {
            this.bag.toast(err.message || 'Please choose an available size.');
          }
        });
      }

      // Size Guide Modal
      if (this.els.sizeGuideBtn && this.els.sizeGuideDialog) {
        this.els.sizeGuideBtn.addEventListener('click', () => {
          if (!this.state.item) return;
          if (this.els.sizeGuideBody) {
            this.els.sizeGuideBody.innerHTML = buildSizeGuideHTML(
              this.state.item.category,
              this.state.item.department,
              this.state.item.sizes
            );
          }
          if (this.els.sizeGuideNote) {
            this.els.sizeGuideNote.textContent =
              this.state.item.fit ||
              'Garment measurements in centimeters. Take your usual size for KOVA’s relaxed architectural drape.';
          }
          this.els.sizeGuideDialog.classList.remove('is-closing');
          delete this.els.sizeGuideDialog.dataset.closing;
          this.els.sizeGuideDialog.showModal();
        });

        this.els.sizeGuideDialog.addEventListener('cancel', (e) => {
          e.preventDefault();
          closeAnimatedDialog(this.els.sizeGuideDialog);
        });
        this.els.sizeGuideDialog.addEventListener('click', (e) => {
          if (e.target.closest('[data-dialog-close]')) {
            closeAnimatedDialog(this.els.sizeGuideDialog);
            return;
          }
          if (e.target === this.els.sizeGuideDialog) {
            const rect = this.els.sizeGuideDialog.getBoundingClientRect();
            const inside =
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom;
            if (!inside) closeAnimatedDialog(this.els.sizeGuideDialog);
          }
        });
      }

      // Mobile nav drawer on product.html
      const mobileDlg = document.getElementById('mobile-nav-dialog');
      const mobileBtn = document.getElementById('open-mobile-nav');
      if (mobileDlg && mobileBtn) {
        const syncExp = (open) => mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        const closeNav = () => {
          syncExp(false);
          closeAnimatedDialog(mobileDlg);
        };
        mobileBtn.addEventListener('click', () => {
          if (mobileDlg.open) {
            closeNav();
            return;
          }
          mobileDlg.classList.remove('is-closing');
          delete mobileDlg.dataset.closing;
          mobileDlg.showModal();
          syncExp(true);
        });
        mobileDlg.addEventListener('cancel', (e) => {
          e.preventDefault();
          closeNav();
        });
        mobileDlg.addEventListener('close', () => syncExp(false));
        mobileDlg.addEventListener('click', (e) => {
          if (e.target.closest('[data-dialog-close]')) {
            closeNav();
            return;
          }
          if (e.target === mobileDlg) {
            const rect = mobileDlg.getBoundingClientRect();
            const inside =
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom;
            if (!inside) closeNav();
          }
        });
      }

      // Browser back/forward support
      window.addEventListener('popstate', () => {
        const nextId = this.resolveInitialProductId();
        if (nextId !== this.state.productId) {
          this.loadProduct(nextId, { preserveView: false, updateHistory: false });
        }
      });
    }

    loadProduct(productId, { preserveView = false, updateHistory = false } = {}) {
      const item = this.catalog.itemMap.get(productId);
      if (!item) return;

      const prevViewIdx = preserveView ? this.state.activeViewIdx : 0;
      const prevSizeLabel = preserveView ? this.state.selectedSizeLabel : '';

      this.state.productId = item.id;
      this.state.item = item;
      this.state.views = getProductGallery(item, this.catalog);
      this.state.activeViewIdx = clamp(prevViewIdx, 0, this.state.views.length - 1);

      if (this._resetZoom) this._resetZoom();

      document.title = `${item.name} · KOVA Capsule 01`;
      if (updateHistory) {
        const nextUrl = `product.html?id=${encodeURIComponent(item.id)}`;
        window.history.replaceState({ productId: item.id }, '', nextUrl);
      }

      // Breadcrumbs
      const deptMap = { women: 'Women', men: 'Men', unisex: 'Unisex' };
      if (this.els.crumbDept) {
        this.els.crumbDept.textContent = deptMap[item.department] || 'Archive';
        this.els.crumbDept.href = `index.html?dept=${encodeURIComponent(item.department)}#shop`;
      }
      if (this.els.crumbName) this.els.crumbName.textContent = item.name;

      // Buy box copy
      if (this.els.badge) {
        this.els.badge.hidden = !item.badge;
        this.els.badge.textContent = item.badge === 'New' ? 'New Arrival' : item.badge || '';
      }
      if (this.els.vendor) this.els.vendor.textContent = item.vendor.replace(/^KOVA\s+/i, '');
      if (this.els.title) this.els.title.textContent = item.name;
      if (this.els.modelFit) {
        this.els.modelFit.textContent = item.modelFit || '';
        this.els.modelFit.hidden = !item.modelFit;
      }
      if (this.els.price) this.els.price.textContent = MONEY.format(item.price);
      if (this.els.desc) this.els.desc.textContent = item.description;

      // Pulse Heart button in buy box
      if (this.els.heartSlot) {
        this.els.heartSlot.innerHTML = createPulseHeartMarkup(item, { variant: 'pdp' });
      }

      // Runway link note
      const styledLook = this.catalog.looks.find((l) => l.products.includes(item.id));
      if (this.els.runwayNote && this.els.runwayText && this.els.runwayLink) {
        if (styledLook) {
          const num = String(styledLook.index + 1).padStart(2, '0');
          const editLabel = styledLook.edit === 'women' ? 'Women' : 'Men';
          this.els.runwayNote.hidden = false;
          this.els.runwayText.textContent = `Styled in ${editLabel} Look ${num} · ${styledLook.name}`;
          this.els.runwayLink.href = `index.html?look=${styledLook.edit}-${styledLook.index}#runway`;
        } else {
          this.els.runwayNote.hidden = true;
        }
      }

      this.renderColorSwatches(item);
      this.renderSizes(item, prevSizeLabel);
      this.renderGalleryThumbnails();
      this.setActiveView(this.state.activeViewIdx, { instant: false, isColorSwap: preserveView });
      this.renderTabs(item);
      this.renderRelated(item);
      this.favStore.syncDOM();
    }

    renderColorSwatches(item) {
      if (!this.els.swatches || !this.els.colorName) return;
      const siblings = item.colorwayGroup
        ? this.catalog.items.filter((it) => it.colorwayGroup === item.colorwayGroup)
        : [item];

      this.els.colorName.textContent = item.colorName || item.name;

      this.els.swatches.innerHTML = '';
      siblings.forEach((sib) => {
        const isCurrent = sib.id === item.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pdp-swatch' + (isCurrent ? ' is-active' : '');
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', isCurrent ? 'true' : 'false');
        btn.setAttribute('aria-label', `${sib.colorName || sib.name}`);
        btn.title = sib.colorName || sib.name;
        btn.innerHTML = `<span class="pdp-swatch__dot" style="background:${escHtml(sib.swatch || '#151413')}"></span>`;

        if (!isCurrent) {
          btn.addEventListener('click', () => {
            // Preserve the exact active gallery pose/angle when switching colors!
            this.loadProduct(sib.id, { preserveView: true, updateHistory: true });
          });
        }
        this.els.swatches.appendChild(btn);
      });
    }

    renderSizes(item, preferredSizeLabel = '') {
      if (!this.els.sizes) return;
      if (this.els.sizeLabel) this.els.sizeLabel.textContent = item.optionName || 'Size';

      const defaultVariant =
        item.variants.find((v) => v.a && v.o[0] === preferredSizeLabel) ||
        item.variants.find((v) => v.a && (v.o[0] === 'M' || v.o[0] === '32' || v.o[0] === '42')) ||
        item.variants.find((v) => v.a) ||
        item.variants[0];

      this.state.selectedVariantId = defaultVariant ? defaultVariant.id : null;
      this.state.selectedSizeLabel = defaultVariant ? defaultVariant.o[0] : '';
      if (this.els.selectedSize) this.els.selectedSize.textContent = this.state.selectedSizeLabel;

      this.els.sizes.innerHTML = '';
      item.variants.forEach((v) => {
        const active = v.id === this.state.selectedVariantId;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pdp-size-btn' + (active ? ' is-active' : '');
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', active ? 'true' : 'false');
        btn.disabled = !v.a;
        btn.textContent = v.o[0];
        btn.addEventListener('click', () => {
          this.state.selectedVariantId = v.id;
          this.state.selectedSizeLabel = v.o[0];
          if (this.els.selectedSize) this.els.selectedSize.textContent = v.o[0];
          this.els.sizes.querySelectorAll('.pdp-size-btn').forEach((b) => {
            const on = b === btn;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-checked', on ? 'true' : 'false');
          });
        });
        this.els.sizes.appendChild(btn);
      });
    }

    renderGalleryThumbnails() {
      if (!this.els.thumbs) return;
      this.els.thumbs.innerHTML = '';
      this.state.views.forEach((view, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pdp-thumb' + (idx === this.state.activeViewIdx ? ' is-active' : '');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', idx === this.state.activeViewIdx ? 'true' : 'false');
        btn.setAttribute('aria-label', `${view.badge}: ${view.label}`);
        btn.title = `${view.badge} · ${view.label}`;

        const img = document.createElement('img');
        img.src = view.src;
        img.alt = '';
        img.className = view.fitClass;
        img.loading = idx < 2 ? 'eager' : 'lazy';
        img.decoding = 'async';
        img.addEventListener('error', () => {
          if (view.fallbackSrc && img.src !== view.fallbackSrc) {
            img.src = view.fallbackSrc;
          }
        });

        btn.append(img);
        btn.addEventListener('click', () => this.setActiveView(idx, { instant: false }));
        this.els.thumbs.appendChild(btn);
      });
    }

    setActiveView(idx, { instant = false } = {}) {
      const view = this.state.views[idx] || this.state.views[0];
      if (!view || !this.els.mainImg) return;
      this.state.activeViewIdx = idx;
      if (this._resetZoom) this._resetZoom();

      if (this.els.stagePill) {
        this.els.stagePill.textContent = `${view.badge} / 05 · ${view.label}`;
      }

      if (this.els.thumbs) {
        this.els.thumbs.querySelectorAll('.pdp-thumb').forEach((btn, i) => {
          const on = i === idx;
          btn.classList.toggle('is-active', on);
          btn.setAttribute('aria-selected', on ? 'true' : 'false');
        });
      }

      const img = this.els.mainImg;
      const applySrc = () => {
        img.className = `pdp-stage__img ${view.fitClass}`;
        img.alt = view.alt;
        img.onerror = () => {
          if (view.fallbackSrc && img.getAttribute('src') !== view.fallbackSrc) {
            img.src = view.fallbackSrc;
          }
        };
        img.src = view.src;
      };

      if (instant || this.reducedMotion || !img.getAttribute('src')) {
        img.classList.add('is-instant');
        applySrc();
        requestAnimationFrame(() => img.classList.remove('is-instant'));
        return;
      }

      img.classList.add('is-swapping');
      clearTimeout(this._swapTimer);
      this._swapTimer = setTimeout(() => {
        applySrc();
        requestAnimationFrame(() => img.classList.remove('is-swapping'));
      }, 90);
    }

    renderTabs(item) {
      const tabs = getProductTabsData(item);

      const renderPanelHTML = (data) => {
        const bulletsHtml = (data.bullets || [])
          .map(
            (b) =>
              `<li>${SPEC_ICONS[b.icon] || SPEC_ICONS.check}<span>${escHtml(b.text)}</span></li>`
          )
          .join('');
        const chartHtml = data.sizeGuideHTML
          ? `<div class="pdp-inline-sizechart">${data.sizeGuideHTML}</div>`
          : '';
        return `
          <p class="pdp-panel__lead">${escHtml(data.lead)}</p>
          <ul class="pdp-spec-list" role="list">${bulletsHtml}</ul>
          ${chartHtml}
        `;
      };

      if (this.els.panelDetails) this.els.panelDetails.innerHTML = renderPanelHTML(tabs.details);
      if (this.els.panelMaterials) this.els.panelMaterials.innerHTML = renderPanelHTML(tabs.materials);
      if (this.els.panelSizeFit) this.els.panelSizeFit.innerHTML = renderPanelHTML(tabs.sizeFit);

      // Fabric Macro visual on right side of tabs section (uses Slot 04)
      const fabricView = this.state.views[3] || this.state.views[4];
      if (this.els.fabricImg && fabricView) {
        this.els.fabricImg.className = fabricView.fitClass;
        this.els.fabricImg.src = fabricView.src;
        this.els.fabricImg.alt = `${item.name} — macro textile study`;
      }
      if (this.els.fabricCaption) {
        this.els.fabricCaption.textContent =
          item.fabricCaption || `${item.vendor.toUpperCase()} · MATERIAL STUDY`;
      }

      this.setActiveTab(this.state.activeTab, { animate: false });
    }

    setActiveTab(tabKey, { animate = true } = {}) {
      this.state.activeTab = tabKey;
      if (this.els.tablist) {
        this.els.tablist.querySelectorAll('[data-pdp-tab]').forEach((btn) => {
          const active = btn.dataset.pdpTab === tabKey;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }
      document.querySelectorAll('[data-pdp-panel]').forEach((panel) => {
        panel.hidden = panel.dataset.pdpPanel !== tabKey;
      });
      requestAnimationFrame(() => this.syncTabIndicator(animate));
    }

    syncTabIndicator(animate = true) {
      if (!this.els.tablist || !this.els.tabIndicator) return;
      const active = this.els.tablist.querySelector('.pdp-tab.is-active');
      if (!active) return;
      if (!animate || this.reducedMotion) {
        this.els.tabIndicator.style.transition = 'none';
      } else {
        this.els.tabIndicator.style.transition = '';
      }
      this.els.tabIndicator.style.width = `${active.offsetWidth}px`;
      this.els.tabIndicator.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
      if (!animate) {
        void this.els.tabIndicator.offsetWidth;
        this.els.tabIndicator.style.transition = '';
      }
    }

    renderRelated(item) {
      if (!this.els.relatedGrid) return;
      // Exclude current item and its colorway siblings (already shown as swatches)
      const candidates = this.catalog.items.filter(
        (it) => it.id !== item.id && (!item.colorwayGroup || it.colorwayGroup !== item.colorwayGroup)
      );

      // Prioritize pieces that co-star in the same runway look, then same department
      const lookPeers = new Set();
      this.catalog.looks.forEach((look) => {
        if (look.products.includes(item.id)) {
          look.products.forEach((pid) => {
            if (pid !== item.id) lookPeers.add(pid);
          });
        }
      });

      candidates.sort((a, b) => {
        const aScore = (lookPeers.has(a.id) ? 4 : 0) + (a.department === item.department ? 2 : 0) + (a.category !== item.category ? 1 : 0);
        const bScore = (lookPeers.has(b.id) ? 4 : 0) + (b.department === item.department ? 2 : 0) + (b.category !== item.category ? 1 : 0);
        return bScore - aScore;
      });

      const picks = candidates.slice(0, 4);
      this.els.relatedGrid.innerHTML = picks
        .map((rel) => {
          const gallery = getProductGallery(rel, this.catalog);
          const cardVisual = gallery[0] && gallery[0].isGenerated ? gallery[0] : gallery[4];
          const heartHtml = createPulseHeartMarkup(rel, { variant: 'card' }).replace(
            'pulse-heart--card',
            'pulse-heart--overlay'
          );
          return `
            <article class="pdp-rel-card">
              <div class="pdp-rel-card__media-wrap">
                <a class="pdp-rel-card__media" href="product.html?id=${encodeURIComponent(rel.id)}" aria-label="View ${escHtml(rel.name)}">
                  <img src="${escHtml(cardVisual.src)}" alt="${escHtml(rel.name)}" class="${escHtml(cardVisual.fitClass)}" loading="lazy" decoding="async">
                </a>
                ${heartHtml}
              </div>
              <div class="pdp-rel-card__foot">
                <div class="pdp-rel-card__info">
                  <a class="pdp-rel-card__name" href="product.html?id=${encodeURIComponent(rel.id)}">${escHtml(rel.name)}</a>
                  <span class="pdp-rel-card__price">${MONEY.format(rel.price)}</span>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    }
  }

  /* Bootstrap PDP */
  DialogScrollLock.init();
  const catalog = validateCatalog(CATALOG_DATA);
  const bag = new StylingBag(catalog);
  const favStore = new FavoritesStore(catalog);
  const savedDrawer = new SavedDrawer(favStore, bag);
  const checkout = new CheckoutFlow(bag);

  window.KovaBag = bag;
  window.KovaFavorites = favStore;
  window.KovaSaved = savedDrawer;
  window.KovaCheckout = checkout;

  initThemeToggle();
  bindGlobalPulseHearts(favStore, bag);
  window.KovaPDP = new ProductDetailPage(catalog, bag, favStore);
})();
