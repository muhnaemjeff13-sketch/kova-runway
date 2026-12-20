(() => {
  'use strict';

  const Core = window.KovaCore;
  if (!Core) return;

  const {
    CATALOG_DATA,
    ITEM_EXTRA_META,
    validateCatalog,
    MONEY,
    clamp,
    mod,
    wrapPI,
    escHtml,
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

  /* ========================================================================
     3. Filterable "Shop All" Catalog Controller (PDP Links + Pulse Heart + Fly-to-Cart)
     ======================================================================== */

  class ShopCatalog {
    constructor(bag, favStore) {
      this.bag = bag;
      this.favStore = favStore;
      this.gridEl = document.getElementById('shop-grid');
      this.filtersEl = document.getElementById('shop-filters');
      this.categorySelectEl = document.getElementById('shop-category');
      this.searchEl = document.getElementById('shop-search');
      this.sortEl = document.getElementById('shop-sort');
      this.emptyEl = document.getElementById('shop-empty');
      this.countEl = document.getElementById('shop-count');
      this.moreWrapEl = document.getElementById('shop-more-wrap');
      this.moreBtnEl = document.getElementById('shop-more-btn');
      this.resetBtnEl = document.getElementById('shop-reset-btn');

      this.department = 'all';
      this.category = 'all';
      this.query = '';
      this.sort = 'featured';
      this.showAll = false;
      this.initialLimit = 12;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.cardObserver = null;
      this.tabIndicator = null;

      if (this.gridEl) {
        this.initTabIndicator();
        this.initScrollReveal();
        this.bindEvents();
        this.syncCategoryCounts();
        this.render({ animateTab: false });
      }
    }

    closeAllQuickAdd(exceptCard = null) {
      if (!this.gridEl) return;
      this.gridEl.querySelectorAll('.shop-card.is-open').forEach((card) => {
        if (card === exceptCard) return;
        card.classList.remove('is-open');
        const sizesBox = card.querySelector('.shop-card__sizes');
        const toggle = card.querySelector('[data-shop-quick]');
        if (sizesBox) sizesBox.hidden = true;
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    }

    resetAllFilters() {
      this.department = 'all';
      this.category = 'all';
      this.query = '';
      this.sort = 'featured';
      if (this.categorySelectEl) this.categorySelectEl.value = 'all';
      if (this.searchEl) this.searchEl.value = '';
      if (this.sortEl) this.sortEl.value = 'featured';
      if (this.filtersEl) {
        this.filtersEl.querySelectorAll('[data-dept]').forEach((btn) => {
          const active = btn.dataset.dept === 'all';
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }
      this.syncCategoryCounts();
      requestAnimationFrame(() => this.moveTabIndicator(true));
      this.render({ animateTab: true });
    }

    setDepartment(dept, { animate = true } = {}) {
      const valid = ['all', 'women', 'men', 'unisex'].includes(dept) ? dept : 'all';
      const changed = this.department !== valid;
      this.department = valid;

      if (this.filtersEl) {
        this.filtersEl.querySelectorAll('[data-dept]').forEach((btn) => {
          const active = btn.dataset.dept === valid;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }

      const deptItems =
        valid === 'all'
          ? this.bag.catalog.items
          : this.bag.catalog.items.filter((it) => it.department === valid);
      if (this.category !== 'all' && !deptItems.some((it) => it.category === this.category)) {
        this.category = 'all';
        if (this.categorySelectEl) this.categorySelectEl.value = 'all';
      }

      this.syncCategoryCounts();
      requestAnimationFrame(() => this.moveTabIndicator(animate));
      if (changed) this.render({ animateTab: animate });
    }

    syncCategoryCounts() {
      if (!this.categorySelectEl) return;
      const base =
        this.department === 'all'
          ? this.bag.catalog.items
          : this.bag.catalog.items.filter((it) => it.department === this.department);
      const counts = {
        all: base.length,
        tops: base.filter((it) => it.category === 'tops').length,
        bottoms: base.filter((it) => it.category === 'bottoms').length,
        footwear: base.filter((it) => it.category === 'footwear').length,
      };
      const labels = {
        all: `Category: All (${counts.all})`,
        tops: `Tops & Knitwear (${counts.tops})`,
        bottoms: `Bottoms (${counts.bottoms})`,
        footwear: `Footwear (${counts.footwear})`,
      };
      Array.from(this.categorySelectEl.options).forEach((opt) => {
        const key = opt.value;
        if (labels[key]) opt.textContent = labels[key];
        opt.hidden = key !== 'all' && (counts[key] || 0) === 0;
        opt.disabled = key !== 'all' && (counts[key] || 0) === 0;
      });
    }

    initTabIndicator() {
      if (!this.filtersEl) return;
      this.tabIndicator = document.createElement('span');
      this.tabIndicator.className = 'shop__tab-indicator';
      this.tabIndicator.setAttribute('aria-hidden', 'true');
      this.filtersEl.appendChild(this.tabIndicator);

      const sync = () => this.moveTabIndicator(false);
      requestAnimationFrame(sync);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(sync).catch(() => {});
      }
      window.addEventListener('resize', () => this.moveTabIndicator(false), { passive: true });
    }

    moveTabIndicator(animate = true) {
      if (!this.filtersEl || !this.tabIndicator) return;
      const active = this.filtersEl.querySelector('.shop__chip.is-active');
      if (!active) return;
      const left = active.offsetLeft;
      const width = active.offsetWidth;
      if (!animate || this.reducedMotion) {
        this.tabIndicator.style.transition = 'none';
      } else {
        this.tabIndicator.style.transition = '';
      }
      this.tabIndicator.style.transform = `translate3d(${left}px, 0, 0)`;
      this.tabIndicator.style.width = `${width}px`;
      this.tabIndicator.style.opacity = '1';
      if (!animate) {
        void this.tabIndicator.offsetWidth;
        this.tabIndicator.style.transition = '';
      }
    }

    initScrollReveal() {
      if (this.reducedMotion || typeof IntersectionObserver === 'undefined') return;
      this.cardObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const card = entry.target;
            if (entry.isIntersecting) {
              card.classList.remove('is-off-up', 'is-off-down');
              card.classList.add('is-revealed');
            } else {
              card.classList.remove('is-revealed', 'shop-card--tab-in');
              if (entry.boundingClientRect.bottom <= 0) {
                card.classList.add('is-off-up');
                card.classList.remove('is-off-down');
              } else {
                card.classList.add('is-off-down');
                card.classList.remove('is-off-up');
              }
            }
          }
        },
        { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
      );
    }

    bindEvents() {
      if (this.filtersEl) {
        this.filtersEl.addEventListener('click', (e) => {
          const chip = e.target.closest('[data-dept]');
          if (!chip) return;
          this.setDepartment(chip.dataset.dept, { animate: true });
        });
      }

      if (this.categorySelectEl) {
        this.categorySelectEl.addEventListener('change', () => {
          this.category = this.categorySelectEl.value;
          this.render({ animateTab: true });
        });
      }

      if (this.searchEl) {
        this.searchEl.addEventListener('input', () => {
          this.query = this.searchEl.value.trim().toLowerCase();
          this.render({ animateTab: true });
        });
      }

      if (this.sortEl) {
        this.sortEl.addEventListener('change', () => {
          this.sort = this.sortEl.value;
          this.render({ animateTab: true });
        });
      }

      if (this.moreBtnEl) {
        this.moreBtnEl.addEventListener('click', () => {
          this.showAll = true;
          this.render({ animateTab: false });
        });
      }

      if (this.resetBtnEl) {
        this.resetBtnEl.addEventListener('click', () => {
          this.resetAllFilters();
        });
      }

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') this.closeAllQuickAdd();
      });

      document.addEventListener('click', (e) => {
        if (!e.target.closest('.shop-card')) this.closeAllQuickAdd();
      });

      this.gridEl.addEventListener('click', async (e) => {
        const quickClose = e.target.closest('[data-shop-quick-close]');
        if (quickClose) {
          const card = quickClose.closest('.shop-card');
          if (card) {
            card.classList.remove('is-open');
            const sizesBox = card.querySelector('.shop-card__sizes');
            const toggle = card.querySelector('[data-shop-quick]');
            if (sizesBox) sizesBox.hidden = true;
            if (toggle) {
              toggle.setAttribute('aria-expanded', 'false');
              toggle.focus();
            }
          }
          return;
        }

        const quickToggle = e.target.closest('[data-shop-quick]');
        if (quickToggle) {
          const card = quickToggle.closest('.shop-card');
          const sizesBox = card && card.querySelector('.shop-card__sizes');
          if (!card || !sizesBox) return;
          const open = sizesBox.hidden;
          if (open) this.closeAllQuickAdd(card);
          sizesBox.hidden = !open;
          card.classList.toggle('is-open', open);
          quickToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
          return;
        }

        const sizeBtn = e.target.closest('[data-shop-variant]');
        if (sizeBtn) {
          const variantId = Number(sizeBtn.dataset.shopVariant);
          const productId = sizeBtn.dataset.shopProduct;
          const card = sizeBtn.closest('.shop-card');
          const cardImg = card && card.querySelector('.shop-card__media img');
          const item = this.bag.catalog.itemMap.get(productId);
          try {
            await this.bag.add([{ id: variantId, quantity: 1 }]);
            flyToCart({ sourceEl: cardImg || sizeBtn, imageSrc: item ? item.image : '' });
            const rw = document.querySelector('runway-section');
            if (rw && productId) rw.markProductAddedInActivePanel(productId);
            if (card) {
              card.classList.remove('is-open');
              const sizesBox = card.querySelector('.shop-card__sizes');
              const toggle = card.querySelector('[data-shop-quick]');
              if (sizesBox) sizesBox.hidden = true;
              if (toggle) toggle.setAttribute('aria-expanded', 'false');
            }
          } catch (err) {
            this.bag.toast(err.message || 'Please choose an available size.');
          }
          return;
        }
      });
    }

    getFilteredItems() {
      let list = this.bag.catalog.items.slice();
      if (this.department !== 'all') {
        list = list.filter((it) => it.department === this.department);
      }
      if (this.category !== 'all') {
        list = list.filter((it) => it.category === this.category);
      }
      if (this.query) {
        list = list.filter(
          (it) =>
            it.name.toLowerCase().includes(this.query) ||
            it.vendor.toLowerCase().includes(this.query) ||
            it.department.toLowerCase().includes(this.query) ||
            it.description.toLowerCase().includes(this.query)
        );
      }
      if (this.sort === 'featured' && this.department === 'all' && this.category === 'all' && !this.query) {
        const editorialOrder = [
          // Row 1 (4-col): Signature tonal Hero/Runway icons + KOVA Mid 04 lead drop
          'knit-charcoal',
          'crew-sand',
          'denim-indigo',
          'kova-mid-crimson',
          // Row 2 (4-col): Balanced Women / Unisex / Men silhouettes
          'trouser-espresso',
          'kova-low-01',
          'knit-turtleneck',
          'tee-white',
          // Row 3 (4-col): Completing the 12 curated default homepage pieces
          'denim-charcoal',
          'hoodie-olive-w',
          'kova-mid-mocha',
          'shirt-poplin',
          // Expanded Archive (pieces 13–23 via "View all 23 pieces" or filters)
          'kova-court-02',
          'knit-olive',
          'trouser-slate',
          'kova-jlow-crimson',
          'trouser-umber',
          'tee-noir',
          'knit-rust',
          'kova-noir-03',
          'crew-heather',
          'kova-jlow-mocha',
          'crew-navy',
        ];
        list.sort((a, b) => editorialOrder.indexOf(a.id) - editorialOrder.indexOf(b.id));
      } else if (this.sort === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (this.sort === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      }
      return list;
    }

    getColorwaySiblings(item) {
      const meta = ITEM_EXTRA_META && ITEM_EXTRA_META[item.id];
      if (!meta || !meta.colorwayGroup) return [];
      const group = meta.colorwayGroup;
      const sibs = this.bag.catalog.items.filter((it) => {
        const m = ITEM_EXTRA_META && ITEM_EXTRA_META[it.id];
        return m && m.colorwayGroup === group;
      });
      return sibs.length >= 2 ? sibs : [];
    }

    render({ animateTab = false } = {}) {
      const allMatches = this.getFilteredItems();
      const isDefaultView =
        this.department === 'all' && this.category === 'all' && !this.query && this.sort === 'featured';
      const shouldTruncate = isDefaultView && !this.showAll && allMatches.length > this.initialLimit;
      const items = shouldTruncate ? allMatches.slice(0, this.initialLimit) : allMatches;

      if (this.emptyEl) this.emptyEl.hidden = allMatches.length > 0;
      if (this.moreWrapEl) {
        this.moreWrapEl.hidden = !shouldTruncate;
        if (this.moreBtnEl && shouldTruncate) {
          this.moreBtnEl.textContent = `View all ${allMatches.length} pieces →`;
        }
      }
      if (this.countEl) {
        if (allMatches.length === 0) {
          this.countEl.textContent = '0 pieces';
        } else if (shouldTruncate) {
          this.countEl.textContent = `Showing ${items.length} of ${allMatches.length}`;
        } else {
          this.countEl.textContent = `${allMatches.length} ${allMatches.length === 1 ? 'piece' : 'pieces'}`;
        }
      }

      if (this.cardObserver) this.cardObserver.disconnect();
      this.gridEl.innerHTML = '';

      const DROP_SHOE_IDS = new Set([
        'kova-mid-crimson',
        'kova-mid-mocha',
        'kova-jlow-crimson',
        'kova-jlow-mocha',
      ]);

      const frag = document.createDocumentFragment();
      items.forEach((item, idx) => {
        const card = document.createElement('article');
        const classes = ['shop-card'];
        if (item.category === 'footwear') classes.push('shop-card--footwear');
        if (DROP_SHOE_IDS.has(item.id)) classes.push('shop-card--drop-shoe');
        if (animateTab && !this.reducedMotion) classes.push('shop-card--tab-in');
        else classes.push('is-revealed');
        card.className = classes.join(' ');
        card.style.setProperty('--card-i', String(Math.min(idx, 8)));

        const badgeHtml = item.badge
          ? `<span class="shop-card__badge">${escHtml(item.badge)}</span>`
          : '';
        const sizesHtml = item.variants
          .map(
            (v) =>
              `<button type="button" class="shop-card__size-btn" data-shop-variant="${v.id}" data-shop-product="${escHtml(item.id)}" aria-label="Add ${escHtml(item.name)} size ${escHtml(v.o[0])} to bag">${escHtml(v.o[0])}</button>`
          )
          .join('');
        const heartHtml = createPulseHeartMarkup(item, { variant: 'card' }).replace(
          'pulse-heart--card',
          'pulse-heart--overlay'
        );
        const pdpHref = `product.html?id=${encodeURIComponent(item.id)}`;
        const cleanVendor = item.vendor.replace(/^KOVA\s+/i, '');

        const siblings = this.getColorwaySiblings(item);
        const swatchesHtml = siblings.length
          ? `<div class="shop-card__swatches" aria-label="Available finishes">${siblings
              .map((sib) => {
                const sm = ITEM_EXTRA_META[sib.id];
                const isCur = sib.id === item.id;
                const label = sm && sm.colorName ? sm.colorName : sib.name;
                const hex = sm && sm.swatch ? sm.swatch : '#888';
                return `<a href="product.html?id=${encodeURIComponent(sib.id)}" class="shop-card__swatch${isCur ? ' is-current' : ''}" style="--swatch:${escHtml(hex)}" title="${escHtml(label)}" aria-label="${escHtml(sib.name)} (${escHtml(label)})"${isCur ? ' aria-current="true"' : ''}></a>`;
              })
              .join('')}</div>`
          : '';

        card.innerHTML = `
          <div class="shop-card__media-wrap">
            <a href="${pdpHref}" class="shop-card__media" aria-label="View ${escHtml(item.name)}">
              ${badgeHtml}
              <img src="${escHtml(item.image)}" alt="${escHtml(item.name)}" loading="lazy" decoding="async">
            </a>
            ${heartHtml}
            <div class="shop-card__sizes" hidden>
              <div class="shop-card__sizes-head">
                <span class="shop-card__sizes-label">Select ${escHtml((item.optionName || 'size').toLowerCase())}</span>
                <button type="button" class="shop-card__sizes-close" data-shop-quick-close aria-label="Close size picker">×</button>
              </div>
              <div class="shop-card__sizes-grid">${sizesHtml}</div>
            </div>
          </div>
          <div class="shop-card__meta">
            <div class="shop-card__copy">
              <span class="shop-card__vendor">${escHtml(cleanVendor)}</span>
              <a href="${pdpHref}" class="shop-card__name">${escHtml(item.name)}</a>
              ${swatchesHtml}
            </div>
            <div class="shop-card__right">
              <span class="shop-card__price">${MONEY.format(item.price)}</span>
              <button type="button" class="shop-card__quick-toggle" data-shop-quick aria-expanded="false">Quick add +</button>
            </div>
          </div>
        `;
        frag.appendChild(card);
      });
      this.gridEl.appendChild(frag);

      if (this.favStore) this.favStore.syncDOM();
      if (this.cardObserver) {
        this.gridEl.querySelectorAll('.shop-card').forEach((card) => {
          this.cardObserver.observe(card);
        });
      }
    }
  }

  /* ========================================================================
     5. Lookbook Modal, Mobile Nav Drawer, Deep-Links & Sticky Nav Scroll-Spy
     ======================================================================== */

  class PortfolioModals {
    constructor(bag) {
      this.bag = bag;
      this.lookbookDialog = document.getElementById('lookbook-dialog');
      this.lookbookGrid = document.getElementById('lookbook-grid');
      this.mobileNavDialog = document.getElementById('mobile-nav-dialog');
      this.mobileNavBtn = document.getElementById('open-mobile-nav');

      this.bindDialogs();
      this.bindMobileNav();
      this.bindNav();
      this.initScrollSpy();
      this.applyUrlDeepLinks();
    }

    getRunway() {
      return document.querySelector('runway-section');
    }

    applyUrlDeepLinks() {
      const params = new URLSearchParams(window.location.search);
      const dept = params.get('dept');
      const look = params.get('look');

      if (dept && ['women', 'men', 'unisex'].includes(dept)) {
        if (window.KovaShop) window.KovaShop.setDepartment(dept, { animate: false });
        this.setActiveDeptNav(dept);
        if (dept === 'women' || dept === 'men') {
          requestAnimationFrame(() => {
            const rw = this.getRunway();
            if (rw && typeof rw.setEdit === 'function') rw.setEdit(dept, 0);
          });
        }
      }

      if (look && /^(men|women)-(\d+)$/.test(look)) {
        const [, edit, idxStr] = look.match(/^(men|women)-(\d+)$/);
        const idx = Number(idxStr);
        requestAnimationFrame(() => {
          const rw = this.getRunway();
          if (rw && typeof rw.setEdit === 'function') {
            rw.setEdit(edit, idx);
          }
          const sec = document.getElementById('runway');
          if (sec) sec.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      }
    }

    bindDialogs() {
      if (this.lookbookDialog) {
        this.lookbookDialog.addEventListener('cancel', (e) => {
          e.preventDefault();
          closeAnimatedDialog(this.lookbookDialog);
        });
        this.lookbookDialog.addEventListener('click', (e) => {
          if (e.target.closest('[data-dialog-close]')) {
            closeAnimatedDialog(this.lookbookDialog);
            return;
          }
          if (e.target === this.lookbookDialog) {
            const rect = this.lookbookDialog.getBoundingClientRect();
            const inside =
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom;
            if (!inside) closeAnimatedDialog(this.lookbookDialog);
          }
        });
      }

      const lbTabs = document.getElementById('lookbook-tabs');
      if (lbTabs) {
        lbTabs.addEventListener('click', (e) => {
          const tab = e.target.closest('[data-lb-edit]');
          if (!tab) return;
          this.renderLookbookEdit(tab.dataset.lbEdit);
        });
      }
    }

    bindMobileNav() {
      if (!this.mobileNavDialog || !this.mobileNavBtn) return;
      const syncExpanded = (open) => {
        this.mobileNavBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      const closeNav = (onClosed) => {
        syncExpanded(false);
        closeAnimatedDialog(this.mobileNavDialog, onClosed);
      };

      this.mobileNavBtn.addEventListener('click', () => {
        if (this.mobileNavDialog.open) {
          closeNav();
          return;
        }
        this.mobileNavDialog.classList.remove('is-closing');
        delete this.mobileNavDialog.dataset.closing;
        this.mobileNavDialog.showModal();
        syncExpanded(true);
      });

      this.mobileNavDialog.addEventListener('cancel', (e) => {
        e.preventDefault();
        closeNav();
      });

      this.mobileNavDialog.addEventListener('close', () => syncExpanded(false));

      this.mobileNavDialog.addEventListener('click', (e) => {
        if (e.target.closest('[data-dialog-close]')) {
          closeNav();
          return;
        }
        if (e.target === this.mobileNavDialog) {
          const rect = this.mobileNavDialog.getBoundingClientRect();
          const inside =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;
          if (!inside) closeNav();
          return;
        }

        const deptLink = e.target.closest('[data-mobile-dept]');
        if (deptLink) {
          e.preventDefault();
          const dept = deptLink.dataset.mobileDept;
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const behavior = reduced ? 'auto' : 'smooth';
          closeNav(() => {
            const rw = this.getRunway();
            if (window.KovaShop) window.KovaShop.setDepartment(dept, { animate: true });
            this.setActiveDeptNav(dept);
            if ((dept === 'women' || dept === 'men') && rw && typeof rw.setEdit === 'function') {
              rw.setEdit(dept, 0);
              const sec = document.getElementById('runway');
              if (sec) sec.scrollIntoView({ behavior, block: 'start' });
            } else {
              const sec = document.getElementById('shop');
              if (sec) sec.scrollIntoView({ behavior, block: 'start' });
            }
          });
          return;
        }

        const navLink = e.target.closest('[data-mobile-nav]');
        if (navLink) {
          e.preventDefault();
          const action = navLink.dataset.mobileNav;
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const behavior = reduced ? 'auto' : 'smooth';
          closeNav(() => {
            if (action === 'lookbook') {
              this.openLookbook();
            } else if (action === 'shop') {
              this.setActiveDeptNav(null);
              if (window.KovaShop) window.KovaShop.setDepartment('all', { animate: true });
              const sec = document.getElementById('shop');
              if (sec) sec.scrollIntoView({ behavior, block: 'start' });
            } else {
              const sec = document.getElementById(action);
              if (sec) sec.scrollIntoView({ behavior, block: 'start' });
            }
          });
        }
      });

      window.addEventListener(
        'resize',
        () => {
          if (window.innerWidth > 959 && this.mobileNavDialog.open) {
            closeNav();
          }
        },
        { passive: true }
      );
    }

    bindNav() {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior = reduced ? 'auto' : 'smooth';

      document.addEventListener('click', (e) => {
        const deptNav = e.target.closest('[data-dept-nav]');
        if (deptNav) {
          e.preventDefault();
          const dept = deptNav.dataset.deptNav;
          const rw = this.getRunway();
          if (window.KovaShop) window.KovaShop.setDepartment(dept, { animate: true });
          this.setActiveDeptNav(dept);

          if ((dept === 'women' || dept === 'men') && rw && typeof rw.setEdit === 'function') {
            rw.setEdit(dept, 0);
            const sec = document.getElementById('runway');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          } else {
            const sec = document.getElementById('shop');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          }
          return;
        }

        const nav = e.target.closest('[data-nav]');
        if (nav) {
          e.preventDefault();
          const action = nav.dataset.nav;
          if (action === 'home') {
            this.setActiveDeptNav(null);
            this.setActiveNav('home');
            window.scrollTo({ top: 0, behavior });
          } else if (action === 'runway') {
            this.setActiveNav('runway');
            const sec = document.getElementById('runway');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          } else if (action === 'shop') {
            this.setActiveDeptNav(null);
            if (window.KovaShop) window.KovaShop.setDepartment('all', { animate: true });
            this.setActiveNav('shop');
            const sec = document.getElementById('shop');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          } else if (action === 'lookbook') {
            this.openLookbook();
          } else if (action === 'faq') {
            const sec = document.getElementById('faq');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          } else if (action === 'about') {
            this.setActiveNav('about');
            const sec = document.getElementById('about');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          }
          return;
        }

        // Route any legacy [data-quick-view] links directly to product.html
        const qvLink = e.target.closest('[data-quick-view]');
        if (qvLink) {
          e.preventDefault();
          const pid = qvLink.dataset.quickView;
          if (pid) window.location.href = `product.html?id=${encodeURIComponent(pid)}`;
        }
      });
    }

    setActiveDeptNav(dept) {
      document.querySelectorAll('.site-header nav a[data-dept-nav]').forEach((a) => {
        if (dept && a.dataset.deptNav === dept) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    setActiveNav(key) {
      document.querySelectorAll('.site-header nav a[data-nav]').forEach((a) => {
        if (a.dataset.nav === key) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    }

    initScrollSpy() {
      const map = [
        { id: 'hero', nav: 'home' },
        { id: 'runway', nav: 'runway' },
        { id: 'shop', nav: 'shop' },
        { id: 'about', nav: 'about' },
      ];
      let raf = 0;
      const update = () => {
        raf = 0;
        const offset = 160;
        let current = 'home';
        for (const { id, nav } of map) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= offset) current = nav;
        }
        this.setActiveNav(current);
      };
      window.addEventListener(
        'scroll',
        () => {
          if (!raf) raf = requestAnimationFrame(update);
        },
        { passive: true }
      );
      update();
    }

    openLookbook(preferredEdit) {
      if (!this.lookbookDialog || !this.lookbookGrid) return;
      const rw = this.getRunway();
      const edit = preferredEdit || (rw && rw.edit) || 'men';
      this.renderLookbookEdit(edit);

      this.lookbookDialog.classList.remove('is-closing');
      delete this.lookbookDialog.dataset.closing;
      this.lookbookDialog.showModal();
      const body = this.lookbookDialog.querySelector('.lookbook-modal__body');
      if (body) body.scrollTop = 0;
    }

    renderLookbookEdit(edit) {
      if (!this.lookbookGrid) return;
      const safeEdit = edit === 'women' ? 'women' : 'men';
      const rw = this.getRunway();
      const activeEdit = (rw && rw.edit) || 'men';
      const activeIdx = rw ? rw.index : 0;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const lbTabs = document.getElementById('lookbook-tabs');
      if (lbTabs) {
        lbTabs.querySelectorAll('[data-lb-edit]').forEach((btn) => {
          const active = btn.dataset.lbEdit === safeEdit;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }

      const looks =
        (this.bag.catalog.runways && this.bag.catalog.runways[safeEdit]) || this.bag.catalog.looks;
      const prefix = safeEdit === 'women' ? 'WOMEN' : 'MEN';

      this.lookbookGrid.innerHTML = '';
      for (const look of looks) {
        const card = document.createElement('button');
        card.type = 'button';
        const isCurrent = activeEdit === safeEdit && look.index === activeIdx;
        card.className = 'lookbook-card' + (isCurrent ? ' is-current' : '');
        const num = String(look.index + 1).padStart(2, '0');
        card.innerHTML = `
          <div class="lookbook-card-stage">
            <img src="${escHtml(look.image)}" alt="${escHtml(look.name)}" loading="lazy">
          </div>
          <div class="lookbook-card-head">
            <span class="lookbook-card-num">${prefix} ${num}</span>
            ${isCurrent ? '<span class="lookbook-card-status">Active</span>' : ''}
          </div>
          <span class="lookbook-card-name">${escHtml(look.name)}</span>
          <span class="lookbook-card-desc">${escHtml(look.description)}</span>
        `;
        card.addEventListener('click', () => {
          closeAnimatedDialog(this.lookbookDialog, () => {
            const sec = document.getElementById('runway');
            if (sec) sec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
            if (rw) {
              rw.closePopup();
              if (typeof rw.setEdit === 'function' && rw.edit !== safeEdit) {
                rw.setEdit(safeEdit, look.index);
              } else {
                rw.go(look.index);
              }
            }
          });
        });
        this.lookbookGrid.appendChild(card);
      }
    }
  }

  /* ========================================================================
     6. <runway-section> Web Component (3D Ring & Classic Diagonal Queue)
     ======================================================================== */

  const SHEET_TOKENS = [
    '--rw-panel',
    '--rw-text',
    '--rw-muted',
    '--rw-line',
    '--rw-accent',
    '--rw-on-accent',
    '--rw-btn-bg',
    '--rw-btn-fg',
    '--rw-btn-radius',
    '--rw-pill-radius',
    '--rw-bar-r',
    '--rw-thumb-radius',
    '--rw-pt-size',
    '--rw-price',
    '--rw-opt',
    '--rw-ease',
    '--rw-ease-sheet',
    '--rw-ease-spring',
  ];

  class RunwaySection extends HTMLElement {
    connectedCallback() {
      if (this._init) return;
      this._init = true;

      this.bag = window.KovaBag;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

      this.stage = this.querySelector('[data-rw-stage]');
      this.actorsEl = this.querySelector('[data-rw-actors]');
      this.heroesEl = this.querySelector('[data-rw-heroes]');
      this.panelEl = this.querySelector('.rw__panel');
      this.liveEl = this.querySelector('[data-rw-live]');
      this.piecesEl = this.querySelector('[data-rw-pieces]');
      this.panelLookEl = this.querySelector('[data-rw-panel-look]');
      this.counterEl = this.querySelector('[data-rw-counter]');
      this.autoBtn = this.querySelector('[data-rw-auto]');
      this.cursorEl = this.querySelector('[data-rw-cursor]');
      this.lbEl = this.querySelector('[data-rw-lb]');
      this.lbStage = this.querySelector('[data-rw-lb-stage]');
      this.lbKicker = this.querySelector('[data-rw-lb-kicker]');
      this.lbName = this.querySelector('[data-rw-lb-name]');
      this.lbCloseBtn = this.querySelector('[data-rw-zoom-close]');

      this.heroes = Array.from(this.querySelectorAll('[data-rw-hero]'));
      this.ticks = Array.from(this.querySelectorAll('[data-rw-tick]'));
      this.panels = Array.from(this.querySelectorAll('[data-rw-panel]'));
      this.n = this.heroes.length;

      this.blurOn = this.dataset.blur !== 'false';
      this.desktopStyle = this.dataset.style || 'ring';
      this.mobileStyle = this.dataset.mstyle || 'classic';
      this.autoplayWanted = this.dataset.autoplay === 'true';
      this.speed = Math.max(1500, Number(this.dataset.speed || 5000));
      this.msgChoose = this.dataset.msgChoose || 'Pick a size for: [items]';
      this.msgError = this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
      this.msgSoldout = this.dataset.msgSoldout || 'Sold out';

      this.K = 95;
      this.C = 2 * Math.sqrt(this.K);
      this.lag = 0.04;

      const origModels = Array.from(this.actorsEl.querySelectorAll('[data-rw-model]'));
      this.N = this.n * Math.ceil(8 / this.n);
      for (let i = origModels.length; i < this.N; i++) {
        const clone = origModels[i % this.n].cloneNode(true);
        clone.setAttribute('data-rw-clone', '');
        clone.querySelectorAll('img').forEach((img) => {
          img.setAttribute('loading', 'lazy');
        });
        this.actorsEl.appendChild(clone);
      }

      this.bodyEls = Array.from(this.actorsEl.querySelectorAll('[data-rw-model]'));
      this.startOffset = this.reducedMotion ? 0 : 1.15;

      this.edit = 'men';
      this.editTabsEl = this.querySelector('[data-rw-edit-tabs]');
      this.index = 0;
      this.target = 0;
      this.cur = -this.startOffset;
      this.vel = 0;
      this.still = false;
      this.dragging = false;
      this.suppressClickUntil = 0;
      this.visible = false;
      this.playing = false;
      this.engaged = false;
      this.panelHover = false;
      this.zoomed = false;
      this.autoTimer = null;
      this.lbClearTimer = null;
      this.rafId = 0;
      this.measureRaf = 0;
      this.lastFrameTime = 0;
      this.wheelAcc = 0;
      this.wheelLockUntil = 0;
      this.vh = window.innerHeight;
      this.lastWinW = window.innerWidth;
      this.isMobile = window.innerWidth <= 749;
      this.mode = this.isMobile ? this.mobileStyle : this.desktopStyle;
      this.W = 0;
      this.H = 0;
      this.unit = 200;
      this.fs = 1.08;

      this.sheetHost = null;
      this.openSheet = null;

      this.bodies = this.bodyEls.map((el, a) => {
        const goal = mod(a, this.N);
        const startX = goal + this.startOffset;
        return {
          a,
          look: a % this.n,
          el,
          hit: el.querySelector('.rw__hit'),
          w: 315,
          lastBlur: '',
          x: startX,
          g: startX,
          v: 0,
          goal,
          trip: false,
          from: startX,
        };
      });

      this.initImageDecodes();
      this.initFeetProbes();
      this.initPickers();

      this.classList.add('rw--js');
      if (this.reducedMotion) {
        this.classList.add('is-revealed');
      } else {
        this.revealObs = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              this.revealObs.disconnect();
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  this.classList.add('is-revealed');
                  this.kick();
                });
              });
            }
          },
          { threshold: 0, rootMargin: '0px 0px -18% 0px' }
        );
        this.revealObs.observe(this);
      }

      this.visObs = new IntersectionObserver(
        (entries) => {
          this.visible = entries.some((e) => e.isIntersecting);
          if (this.visible) {
            this.kick();
          } else {
            this.stopLoop();
          }
        },
        { threshold: 0 }
      );
      this.visObs.observe(this);

      this.resizeTimer = null;
      this.onWinResize = () => {
        clearTimeout(this.resizeTimer);
        this.resizeTimer = setTimeout(() => this.measure(), 120);
      };
      window.addEventListener('resize', this.onWinResize, { passive: true });

      this.stageRO = new ResizeObserver(() => {
        if (this.measureRaf) return;
        this.measureRaf = requestAnimationFrame(() => {
          this.measureRaf = 0;
          this.measure();
        });
      });
      this.stageRO.observe(this.stage);

      this.onVisChange = () => {
        if (!document.hidden && this.visible) {
          this.lastFrameTime = 0;
          this.kick();
        } else {
          this.stopLoop();
        }
      };
      document.addEventListener('visibilitychange', this.onVisChange);

      this.bindStagePointer();
      this.bindWheelAndKeys();
      this.bindClickAndChange();
      this.bindPanelHover();
      this.initCursor();

      this.measure();
      this.setIndex(0, true);
      if (this.reducedMotion) {
        this.cur = this.target;
        this.setStill(true);
        this.renderAll();
      } else {
        this.setStill(false);
        this.renderAll();
      }

      if (this.autoplayWanted && !this.reducedMotion) {
        this.play(true);
      }
    }

    disconnectedCallback() {
      this.stopLoop();
      this.stopCursorLoop();
      if (this.measureRaf) {
        cancelAnimationFrame(this.measureRaf);
        this.measureRaf = 0;
      }
      clearTimeout(this.autoTimer);
      clearTimeout(this.resizeTimer);
      clearTimeout(this.lbClearTimer);
      if (this.revealObs) this.revealObs.disconnect();
      if (this.visObs) this.visObs.disconnect();
      if (this.stageRO) this.stageRO.disconnect();
      window.removeEventListener('resize', this.onWinResize);
      document.removeEventListener('visibilitychange', this.onVisChange);
      this.dockAllSheets();
      if (this.sheetHost) {
        this.sheetHost.remove();
        this.sheetHost = null;
      }
    }

    initImageDecodes() {
      this.querySelectorAll('img[data-model-image]').forEach((img) => {
        const show = () => img.classList.add('is-decoded');
        if (img.complete && img.naturalWidth > 0) {
          show();
          return;
        }
        if (typeof img.decode === 'function') {
          img.decode().then(show).catch(() => {
            if (img.naturalWidth > 0) show();
            else img.addEventListener('load', show, { once: true });
          });
        } else {
          img.addEventListener('load', show, { once: true });
        }
      });
    }

    initFeetProbes() {
      this.heroes.forEach((hero, lookIndex) => {
        const url = hero.dataset.probe;
        if (!url) return;
        const probeImg = new Image();
        probeImg.crossOrigin = 'anonymous';
        probeImg.onload = () => {
          try {
            const w = 48;
            const ratio = probeImg.naturalHeight / (probeImg.naturalWidth || 1);
            const h = Math.max(1, Math.round(w * ratio));
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            if (!ctx) return;
            ctx.drawImage(probeImg, 0, 0, w, h);
            const data = ctx.getImageData(0, 0, w, h).data;
            let lastRow = h - 1;
            outer: for (let y = h - 1; y >= 0; y--) {
              for (let x = 0; x < w; x++) {
                if (data[(y * w + x) * 4 + 3] > 40) {
                  lastRow = y;
                  break outer;
                }
              }
            }
            const foot = clamp((h - 1 - lastRow) / h, 0, 0.4);
            const val = foot.toFixed(4);
            hero.style.setProperty('--rw-foot', val);
            this.bodies.forEach((b) => {
              if (b.look === lookIndex) b.el.style.setProperty('--rw-foot', val);
            });
          } catch {
            // Silently retain 0 offset
          }
        };
        probeImg.src = url;
      });
    }

    measure() {
      const winW = window.innerWidth;
      const winH = window.innerHeight;
      const wasMobile = this.isMobile;
      this.isMobile = winW <= 749;
      this.mode = this.isMobile ? this.mobileStyle : this.desktopStyle;

      if (wasMobile && !this.isMobile) {
        this.dockAllSheets();
      }

      let frameH;
      if (this.isMobile) {
        if (winW !== this.lastWinW || Math.abs(winH - this.vh) >= 160) {
          this.vh = winH;
          this.lastWinW = winW;
        }
        const pct = clamp(Number(this.dataset.mheightVh || 109), 50, 120);
        frameH = Math.round((this.vh * pct) / 100);
      } else {
        this.vh = winH;
        this.lastWinW = winW;
        let headerH = 0;
        document
          .querySelectorAll(
            '.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar'
          )
          .forEach((el) => {
            if (!el.contains(this)) {
              const rect = el.getBoundingClientRect();
              if (rect.height > 0) headerH += rect.height;
            }
          });
        frameH = Math.max(380, Math.round(winH - headerH));
      }

      const nextFrameStr = `${frameH}px`;
      if (this.style.getPropertyValue('--rw-frame-h') !== nextFrameStr) {
        this.style.setProperty('--rw-frame-h', nextFrameStr);
      }

      const rect = this.stage.getBoundingClientRect();
      this.W = rect.width || winW;
      this.H = rect.height || Math.max(300, frameH - 120);

      this.fs = this.mode === 'ring' ? 1.08 : 1;
      this.stage.style.setProperty('--rw-fs', String(this.fs));

      let modelH;
      if (this.mode === 'ring') {
        modelH = Math.max(200, Math.round((this.H - 34 - 18) / 1.08));
      } else {
        const padBottom = this.isMobile ? 24 : 36;
        modelH = Math.max(200, Math.round(this.H - padBottom - 18));
      }
      this.stage.style.setProperty('--rw-model-h', `${modelH}px`);

      let hx, hy;
      if (this.mode === 'ring') {
        hx = 0.5 * this.W;
        hy = 34;
        this.unit = Math.max(this.isMobile ? 90 : 120, 0.3 * this.W);
      } else {
        const ax = this.isMobile ? 0.3 : 0.4;
        const sx = this.isMobile ? 0.32 : 0.125;
        hx = ax * this.W;
        hy = this.isMobile ? 22 : 36;
        this.unit = Math.max(this.isMobile ? 90 : 120, this.W * sx * 1.6);
      }

      this.stage.style.setProperty('--rw-hx', `${hx.toFixed(1)}px`);
      this.stage.style.setProperty('--rw-hy', `${hy}px`);
      this.style.setProperty('--rw-ax', `${((hx / Math.max(1, this.W)) * 100).toFixed(2)}%`);

      for (const b of this.bodies) {
        b.w = b.el.offsetWidth || modelH * 0.5625;
      }

      if (this.zoomed) this.updatePopupModelSize();
      this.renderAll();
    }

    setStill(val) {
      if (this.still === val) return;
      this.still = val;
      this.classList.toggle('rw--still', val);
    }

    put(s, x, bottom, scale, opacity, blur, z) {
      const halfW = (s.w * scale) / 2;
      if (x + halfW < -4 || x - halfW > this.W + 4) {
        opacity = 0;
      }

      const st = s.el.style;
      st.transform = `translate3d(${x.toFixed(2)}px, ${(-bottom).toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      st.opacity = opacity.toFixed(3);
      st.zIndex = String(z);
      st.visibility = opacity < 0.01 ? 'hidden' : 'visible';
      st.pointerEvents = opacity < 0.5 ? 'none' : '';

      const bVal = blur <= 0.05 ? '' : `blur(${blur.toFixed(1)}px)`;
      if (s.lastBlur !== bVal) {
        st.filter = bVal;
        s.lastBlur = bVal;
      }
    }

    renderRing() {
      const W = this.W;
      const H = this.H;
      const cx = 0.5 * W;
      const R = (this.isMobile ? 0.72 : 0.62) * W;
      const P = (this.isMobile ? 1.9 : 1.65) * W;
      const floor = H - 34;
      const horizon = 0.36 * H;
      const step = (2 * Math.PI) / this.N;

      for (const b of this.bodies) {
        const phi = wrapPI((b.a - this.cur) * step);
        const z = R * (1 - Math.cos(phi));
        const persp = P / (P + z);
        const sl = Math.abs(phi) / step;
        const scale = persp * (1 + (this.fs - 1) * clamp(1 - sl, 0, 1));
        const x = cx + R * Math.sin(phi) * persp;
        const feet = horizon + (floor - horizon) * persp;
        const bottom = H - feet;
        const blur = this.blurOn
          ? sl <= 1
            ? 1.8 * sl
            : Math.min(1.8 + (sl - 1) * 2, 6.5)
          : 0;
        let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
        if (this.still && sl < 0.02) opacity = 0;
        const zIndex = Math.round(scale * 1000);
        this.put(b, x, bottom, scale, opacity, blur, zIndex);
      }
    }

    renderClassic() {
      const W = this.W;
      const mobile = this.isMobile;
      const ax = mobile ? 0.3 : 0.4;
      const ay = mobile ? 22 : 36;
      const sx = mobile ? 0.32 : 0.125;
      const sy = mobile ? 22 : 58;
      const sr = 0.76;
      const ex = mobile ? 0.55 : 0.38;
      const d = mobile ? 4 : 5;

      for (const b of this.bodies) {
        let k = b.x;
        let e = -1;

        if (b.trip) {
          const span = Math.abs(b.goal - b.from) || 1;
          const u = clamp(Math.abs(b.x - b.from) / span, 0, 1);
          if (b.goal > b.from) {
            if (u < 0.5) e = 2 * u * 1.4;
            else k = b.goal + 2 * (1 - u);
          } else {
            if (u < 0.5) k = b.from + 2 * u;
            else e = 2 * (1 - u) * 1.4;
          }
        } else if (k < 0) {
          e = Math.min(-k, 1.4);
        }

        if (e >= 0) {
          const x = W * (ax - ex * e);
          const bottom = ay - 22 * e;
          const scale = 1 + 0.14 * e;
          const opacity = Math.max(0, 1 - 1.05 * e);
          const blur = this.blurOn ? 4 * Math.min(e, 1) : 0;
          this.put(b, x, bottom, scale, opacity, blur, 1100);
        } else {
          const x = W * (ax + sx * k);
          const bottom = ay + sy * k;
          const scale = Math.pow(sr, k);
          let opacity =
            k <= d - 1
              ? 1 - 0.13 * k
              : Math.max(0, (1 - 0.13 * (d - 1)) * (d - k));
          if (this.still && Math.abs(k) < 0.02) opacity = 0;
          const blur = this.blurOn ? Math.min(0.9 * k, 3.2) : 0;
          const zIndex = 1000 - Math.round(10 * k);
          this.put(b, x, bottom, scale, opacity, blur, zIndex);
        }
      }
    }

    renderAll() {
      if (this.mode === 'ring') this.renderRing();
      else this.renderClassic();
    }

    kick() {
      if (!this.visible || document.hidden) return;
      if (this.rafId) return;
      this.lastFrameTime = 0;
      this.rafId = requestAnimationFrame((ts) => this.step(ts));
    }

    stopLoop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    }

    step(ts) {
      this.rafId = 0;
      if (!this.visible || document.hidden) return;

      const dt = this.lastFrameTime
        ? Math.min(0.034, (ts - this.lastFrameTime) / 1000)
        : 1 / 60;
      this.lastFrameTime = ts;

      let settled = true;

      if (this.mode === 'ring') {
        if (this.reducedMotion) {
          this.cur = this.target;
          this.vel = 0;
        } else {
          const h = dt / 3;
          for (let s = 0; s < 3; s++) {
            const acc = -this.K * (this.cur - this.target) - this.C * this.vel;
            this.vel += acc * h;
            this.cur += this.vel * h;
          }
          if (
            !this.dragging &&
            Math.abs(this.cur - this.target) <= 0.0005 &&
            Math.abs(this.vel) <= 0.0005
          ) {
            this.cur = this.target;
            this.vel = 0;
          } else {
            settled = false;
          }
        }
      } else {
        const h = dt / 3;
        for (const b of this.bodies) {
          const newGoal = mod(b.a - this.target, this.N);
          if (!this.reducedMotion && Math.abs(newGoal - b.goal) > this.N / 2) {
            b.trip = true;
            b.from = b.x;
          }
          b.goal = newGoal;

          if (this.reducedMotion) {
            b.x = b.goal;
            b.g = b.goal;
            b.v = 0;
            b.trip = false;
            continue;
          }

          const tau = this.dragging
            ? 0.016
            : b.trip
            ? 0.1
            : 0.03 + this.lag * Math.min(b.goal, 4);
          b.g += (b.goal - b.g) * (1 - Math.exp(-dt / tau));

          for (let s = 0; s < 3; s++) {
            const acc = -this.K * (b.x - b.g) - this.C * b.v;
            b.v += acc * h;
            b.x += b.v * h;
          }

          if (b.trip && Math.abs(b.x - b.goal) < 0.02) b.trip = false;

          if (
            !this.dragging &&
            Math.abs(b.x - b.goal) <= 0.0006 &&
            Math.abs(b.v) <= 0.0006
          ) {
            b.x = b.goal;
            b.g = b.goal;
            b.v = 0;
            b.trip = false;
          } else {
            settled = false;
          }
        }
      }

      if (settled && !this.dragging) {
        this.setStill(true);
        this.renderAll();
      } else {
        this.setStill(false);
        this.renderAll();
        this.rafId = requestAnimationFrame((nextTs) => this.step(nextTs));
      }
    }

    getBodyRank(b) {
      if (this.mode === 'ring') {
        const raw = mod(b.a - Math.round(this.target), this.N);
        return raw > this.N / 2 ? raw - this.N : raw;
      }
      return mod(b.a - Math.round(this.target), this.N);
    }

    updateBodyAccessibility() {
      const limit = this.mode === 'ring' ? 2 : 3;
      for (const b of this.bodies) {
        const k = this.getBodyRank(b);
        const focusable = k !== 0 && Math.abs(k) <= limit;
        if (focusable) {
          b.el.removeAttribute('aria-hidden');
          if (b.hit) {
            b.hit.tabIndex = 0;
            b.hit.setAttribute('aria-hidden', 'false');
          }
        } else {
          b.el.setAttribute('aria-hidden', 'true');
          if (b.hit) {
            b.hit.tabIndex = -1;
            b.hit.setAttribute('aria-hidden', 'true');
          }
        }
      }
    }

    setIndex(i, silent = false) {
      const nextIdx = mod(i, this.n);
      const prevIdx = this.index;
      this.index = nextIdx;
      this.kick();
      this.updateBodyAccessibility();

      this.style.setProperty('--rw-progress', ((nextIdx + 1) / this.n).toFixed(3));
      if (this.counterEl) {
        this.counterEl.textContent = `${String(nextIdx + 1).padStart(2, '0')} / ${String(this.n).padStart(2, '0')}`;
      }

      if (silent) {
        this.ticks.forEach((t, j) => {
          t.setAttribute('aria-current', j === nextIdx ? 'true' : 'false');
          t.classList.toggle('is-past', j < nextIdx);
        });
        return;
      }

      if (this.zoomed) this.closePopup();
      if (this.isMobile) this.dockAllSheets();

      this.heroes.forEach((hero, j) => {
        const isOn = j === nextIdx;
        const was = j === prevIdx && prevIdx !== nextIdx;
        hero.classList.toggle('is-on', isOn);
        hero.classList.toggle('was', was);
        hero.setAttribute('aria-hidden', isOn ? 'false' : 'true');
        const zoomBtn = hero.querySelector('[data-rw-zoom]');
        if (zoomBtn) zoomBtn.tabIndex = isOn ? 0 : -1;
      });

      if (!this.reducedMotion) {
        this.stage.classList.remove('is-sweep');
        void this.stage.offsetWidth;
        this.stage.classList.add('is-sweep');
      }

      const activeHero = this.heroes[nextIdx];
      if (this.liveEl && activeHero) {
        this.liveEl.textContent = activeHero.dataset.label || '';
      }
      if (this.panelLookEl && activeHero) {
        const num = String(nextIdx + 1).padStart(2, '0');
        const lookName = activeHero.dataset.name || '';
        this.panelLookEl.textContent = lookName ? `${num} · ${lookName}` : num;
      }

      this.ticks.forEach((t, j) => {
        t.setAttribute('aria-current', j === nextIdx ? 'true' : 'false');
        t.classList.toggle('is-past', j < nextIdx);
      });

      this.panels.forEach((p, j) => {
        p.hidden = j !== nextIdx;
        p.classList.remove('is-in');
      });
      const activePanel = this.panels[nextIdx];
      if (activePanel) {
        void activePanel.offsetWidth;
        activePanel.classList.add('is-in');
        const tpl = activePanel.querySelector('template[data-rw-pieces-text]');
        if (this.piecesEl && tpl) {
          this.piecesEl.textContent = tpl.content.textContent.trim();
          this.piecesEl.classList.remove('is-swap');
          void this.piecesEl.offsetWidth;
          this.piecesEl.classList.add('is-swap');
        }
      }

      this.clearHot();
      this.restartAutoplayBar();
    }

    moveTo(T) {
      this.target = T;
      this.setStill(false);
      this.setIndex(mod(Math.round(T), this.n));
      if (this.reducedMotion) {
        this.cur = T;
        this.bodies.forEach((b) => {
          b.goal = mod(b.a - T, this.N);
          b.x = b.goal;
          b.g = b.goal;
          b.v = 0;
          b.trip = false;
        });
        this.setStill(true);
        this.renderAll();
      }
    }

    next() {
      this.moveTo(Math.round(this.target) + 1);
    }

    prev() {
      this.moveTo(Math.round(this.target) - 1);
    }

    go(i) {
      const targetIdx = mod(i, this.n);
      let d = mod(targetIdx - this.index, this.n);
      if (d > this.n / 2) d -= this.n;
      if (d === 0) return;
      this.moveTo(Math.round(this.target) + d);
    }

    buildLookPanelHTML(look, lookIdx, editKey, isActive) {
      const itemMap = this.bag.catalog.itemMap;
      const esc = (s) =>
        String(s)
          .replace(/&/g, '&amp;')
          .replace(/"/g, '&quot;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
      const sum = look.products.reduce((acc, pid) => {
        const it = itemMap.get(pid);
        return acc + (it ? it.price : 0);
      }, 0);
      const discounted = Math.round(sum * 0.9 * 100) / 100;

      const itemsHtml = look.products
        .map((pid, idx) => {
          const item = itemMap.get(pid);
          if (!item) return '';
          const cardNum = idx + 1;
          const pickerId = `Picker-kova-${editKey}-${lookIdx}-${cardNum}`;
          const radioName = `Opt-kova-${editKey}-${lookIdx}-${cardNum}`;
          const tagHtml = item.badge
            ? `<span class="rw__tag" aria-hidden="true"><span class="rw__tag-text">${esc(item.badge)}</span></span>`
            : '';
          const pillsHtml = item.variants
            .map(
              (v, vIdx) =>
                `<label class="rw__pill"><input type="radio" name="${radioName}" value="${esc(v.o[0])}" data-rw-option="0"${vIdx === 0 ? ' checked' : ''}><span class="rw__pill-label">${esc(v.o[0])}</span></label>`
            )
            .join('');
          const variantsJson = JSON.stringify(item.variants);

          return `
            <li class="rw__item" data-rw-card="${cardNum}" style="--i:${cardNum}" data-title="${esc(item.name)}" data-product-id="${esc(item.id)}">
              ${tagHtml}
              <a class="rw__media" href="product.html?id=${encodeURIComponent(item.id)}" tabindex="-1" aria-hidden="true">
                <img src="${esc(item.image)}" width="400" height="500" loading="lazy" decoding="async" alt="">
                <span class="rw__num">${cardNum}</span>
              </a>
              <div class="rw__info">
                <span class="rw__type">${esc(item.vendor.replace(/^KOVA\s+/i, ''))}</span>
                <a class="rw__name" href="product.html?id=${encodeURIComponent(item.id)}">${esc(item.name)}</a>
                <span class="rw__price"><span>${MONEY.format(item.price)}</span></span>
                ${item.modelFit ? `<span class="rw__fit-note">${esc(item.modelFit)}</span>` : ''}
              </div>
              <button type="button" class="rw__add" data-rw-add aria-expanded="false" aria-controls="${pickerId}" aria-label="Add to bag: ${esc(item.name)}" data-added-label="Added to bag: ${esc(item.name)}">
                <svg class="rw__add-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>
                <svg class="rw__add-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                <svg class="rw__add-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
              </button>
              <div class="rw__picker" id="${pickerId}" data-rw-picker hidden>
                <div class="rw__picker-head">
                  <img class="rw__picker-thumb" src="${esc(item.image)}" width="160" height="200" loading="lazy" decoding="async" alt="">
                  <div class="rw__picker-meta">
                    <span class="rw__picker-title">${esc(item.name)}</span>
                    <span class="rw__picker-price">${MONEY.format(item.price)}</span>
                  </div>
                  <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close size picker">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
                  </button>
                </div>
                <fieldset class="rw__opt">
                  <legend class="rw__opt-name">${esc(item.optionName)}</legend>
                  <div class="rw__pills">${pillsHtml}</div>
                </fieldset>
                <button type="button" class="rw__confirm" data-rw-confirm><span data-rw-confirm-label data-add="Add to bag">Add to bag</span><span class="rw__sr"> — ${esc(item.name)}</span></button>
                <script type="application/json" data-rw-variants>${variantsJson}</script>
              </div>
            </li>
          `;
        })
        .join('');

      return `
        <div class="rw__look-panel${isActive ? ' is-in' : ''}" data-rw-panel="${lookIdx}"${isActive ? '' : ' hidden'}>
          <div class="rw__mhead">
            <span class="rw__mhead-title">${esc(look.name)}</span>
            <span class="rw__label">3 pieces</span>
          </div>
          <ul class="rw__items" role="list">${itemsHtml}</ul>
          <div class="rw__bundle has-rule">
            <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p>
            <div class="rw__bundle-row">
              <div class="rw__bundle-copy">
                <span class="rw__bundle-title">Complete the look</span>
                <span class="rw__bundle-note">Bundle all 3 and save 10%</span>
              </div>
              <div class="rw__bundle-price">
                <s>${MONEY.format(sum)}</s>
                <strong>${MONEY.format(discounted)}</strong>
              </div>
            </div>
            <button type="button" class="rw__cta" data-rw-all>
              <span class="rw__cta-add">Add full look to bag</span>
              <span class="rw__cta-m">Add full look · ${MONEY.format(discounted)}</span>
              <span class="rw__cta-done">Full look in your bag</span>
              <svg class="rw__cta-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
              <svg class="rw__cta-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
            </button>
          </div>
          <template data-rw-pieces-text>3 pieces</template>
        </div>
      `;
    }

    setEdit(edit, targetIdx = 0) {
      const safeEdit = edit === 'women' ? 'women' : 'men';
      const runways = this.bag && this.bag.catalog && this.bag.catalog.runways;
      const looks = runways && runways[safeEdit];
      if (!looks || looks.length !== this.n) return;

      if (this.edit === safeEdit) {
        if (typeof targetIdx === 'number' && targetIdx !== this.index) {
          this.go(targetIdx);
        }
        return;
      }

      this.edit = safeEdit;
      if (this.zoomed) this.closePopup();
      this.querySelectorAll('[data-rw-card].is-picking').forEach((c) => this.closePicker(c, false));
      if (this.openSheet && this.openSheet.card) this.closePicker(this.openSheet.card, false);

      // Update Men/Women edit switcher buttons
      if (this.editTabsEl) {
        this.editTabsEl.querySelectorAll('[data-rw-edit]').forEach((btn) => {
          const active = btn.dataset.rwEdit === safeEdit;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }

      const applySwap = () => {
        const safeTarget = mod(typeof targetIdx === 'number' ? targetIdx : 0, this.n);
        const itemMap = this.bag.catalog.itemMap;

        // 1. Swap all 12 actor ring bodies
        this.bodies.forEach((b) => {
          const look = looks[b.look];
          const img = b.el.querySelector('img[data-model-image]');
          if (img) {
            img.src = look.image;
            if (look.srcset) img.setAttribute('srcset', look.srcset);
            else img.removeAttribute('srcset');
            img.alt = look.name;
          }
          if (b.hit) {
            b.hit.setAttribute('aria-label', `Look ${look.index + 1}: ${look.name}`);
          }
        });

        // 2. Swap all 6 hero figures & anatomical pins
        this.heroes.forEach((hero, i) => {
          const look = looks[i];
          hero.dataset.name = look.name;
          hero.dataset.label = `Look ${i + 1}: ${look.name}`;
          hero.dataset.probe = look.image;
          const img = hero.querySelector('img[data-model-image]');
          if (img) {
            img.src = look.image;
            if (look.srcset) img.setAttribute('srcset', look.srcset);
            else img.removeAttribute('srcset');
            img.alt = look.name;
          }
          const zoomBtn = hero.querySelector('[data-rw-zoom]');
          if (zoomBtn) zoomBtn.setAttribute('aria-label', `View look: ${look.name}`);
          const pins = hero.querySelectorAll('[data-rw-pin]');
          pins.forEach((pin, pIdx) => {
            const pid = look.products[pIdx];
            const it = itemMap.get(pid);
            if (!it) return;
            pin.dataset.tip = it.name;
            pin.setAttribute('aria-label', `${pIdx + 1}: ${it.name}`);
          });
        });

        // 3. Swap 6 tick labels
        this.ticks.forEach((tick, i) => {
          const look = looks[i];
          tick.setAttribute('aria-label', `Look ${i + 1}: ${look.name}`);
          const nameEl = tick.querySelector('.rw__tick-name');
          if (nameEl) nameEl.innerHTML = `&nbsp;&nbsp;${look.name}`;
        });

        // 4. Rebuild 6 side panels & initialize variant pickers
        const panelInner = this.panelEl && this.panelEl.querySelector('.rw__panel-inner');
        if (panelInner) {
          panelInner.querySelectorAll('[data-rw-panel]').forEach((el) => el.remove());
          const html = looks
            .map((look, i) => this.buildLookPanelHTML(look, i, safeEdit, i === safeTarget))
            .join('');
          panelInner.insertAdjacentHTML('beforeend', html);
          this.panels = Array.from(this.querySelectorAll('[data-rw-panel]'));
          this.initPickers();
        }

        // 5. Snap/glide index to safeTarget & refresh states
        this.index = safeTarget;
        this.target = safeTarget;
        this.cur = safeTarget;
        this.vel = 0;
        this.heroes.forEach((h, i) => {
          const on = i === safeTarget;
          h.classList.toggle('is-on', on);
          h.setAttribute('aria-hidden', on ? 'false' : 'true');
          const z = h.querySelector('[data-rw-zoom]');
          if (z) z.tabIndex = on ? 0 : -1;
        });
        this.ticks.forEach((t, i) => {
          t.setAttribute('aria-current', i === safeTarget ? 'true' : 'false');
        });
        if (this.panelLookEl && looks[safeTarget]) {
          const num = String(safeTarget + 1).padStart(2, '0');
          this.panelLookEl.textContent = `${num} · ${looks[safeTarget].name}`;
        }
        if (this.counterEl) {
          this.counterEl.textContent = `${String(safeTarget + 1).padStart(2, '0')} / ${String(this.n).padStart(2, '0')}`;
        }
        this.style.setProperty('--rw-progress', String((safeTarget + 1) / this.n));
        if (this.liveEl) {
          const label = safeEdit === 'women' ? 'Women' : 'Men';
          this.liveEl.textContent = `${label} Runway — Look ${safeTarget + 1}: ${looks[safeTarget].name}`;
        }
        this.measure();
        this.kick();
        this.classList.remove('rw--switching');
      };

      if (this.reducedMotion) {
        applySwap();
      } else {
        this.classList.add('rw--switching');
        clearTimeout(this._editTimer);
        this._editTimer = setTimeout(applySwap, 160);
      }
    }

    play(on) {
      this.playing = Boolean(on) && !this.reducedMotion;
      this.classList.toggle('is-playing', this.playing);
      if (this.autoBtn) {
        this.autoBtn.setAttribute('aria-pressed', this.playing ? 'true' : 'false');
        this.autoBtn.setAttribute('aria-label', this.playing ? 'Pause autoplay' : 'Play autoplay');
      }
      clearTimeout(this.autoTimer);
      if (this.playing) this.restartAutoplayBar();
      else this.ticks.forEach((t) => t.classList.remove('is-run'));
    }

    restartAutoplayBar() {
      clearTimeout(this.autoTimer);
      this.ticks.forEach((t) => t.classList.remove('is-run'));
      if (!this.playing) return;

      const curTick = this.ticks[this.index];
      if (curTick) {
        void curTick.offsetWidth;
        curTick.classList.add('is-run');
      }

      this.autoTimer = setTimeout(() => {
        if (
          this.playing &&
          this.visible &&
          !this.dragging &&
          !document.hidden &&
          !this.panelHover &&
          !this.zoomed &&
          !this.engaged
        ) {
          this.next();
        } else if (this.playing) {
          this.restartAutoplayBar();
        }
      }, this.speed);
    }

    engage() {
      this.engaged = true;
      if (this.playing) this.play(false);
    }

    bindPanelHover() {
      if (!this.panelEl) return;
      this.panelEl.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') this.panelHover = true;
      });
      this.panelEl.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') {
          this.panelHover = false;
          if (this.playing) this.restartAutoplayBar();
        }
      });

      this.panelEl.addEventListener('pointerover', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('[data-rw-card]');
        if (card) this.hot(card.dataset.rwCard, false);
      });
      this.panelEl.addEventListener('pointerout', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('[data-rw-card]');
        if (card && !card.contains(e.relatedTarget)) this.clearHot();
      });
    }

    bindStagePointer() {
      let down = false;
      let startX = 0;
      let startY = 0;
      let startTarget = 0;
      let pointerId = null;
      let samples = [];

      const endDrag = (e) => {
        if (!down) return;
        down = false;
        if (this.dragging) {
          this.dragging = false;
          this.classList.remove('is-dragging');
          try {
            this.stage.releasePointerCapture(pointerId);
          } catch {
            // ignore
          }
          const dx = e ? e.clientX - startX : 0;
          let vx = 0;
          if (samples.length >= 2) {
            const first = samples[0];
            const last = samples[samples.length - 1];
            const dt = last.time - first.time;
            if (dt > 0) vx = (last.x - first.x) / dt;
          }
          const sign = -1;
          const from = Math.round(startTarget);

          if (this.isMobile) {
            if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
              this.moveTo(from + sign * (dx > 0 ? 1 : -1));
            } else {
              this.moveTo(from);
            }
          } else {
            let i = Math.round(this.target + (sign * vx * 160) / Math.max(1, this.unit));
            if (i === from && Math.abs(vx) > 0.3) {
              i = from + sign * (vx > 0 ? 1 : -1);
            }
            i = clamp(i, from - 2, from + 2);
            this.moveTo(i);
          }

          this.suppressClickUntil = performance.now() + 60;
        }
      };

      this.stage.addEventListener('pointerdown', (e) => {
        if (this.zoomed) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        down = true;
        startX = e.clientX;
        startY = e.clientY;
        startTarget = this.target;
        pointerId = e.pointerId;
        samples = [{ x: e.clientX, time: performance.now() }];
      });

      this.stage.addEventListener('pointermove', (e) => {
        if (!down || e.pointerId !== pointerId) return;
        if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
          endDrag(e);
          return;
        }
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!this.dragging) {
          if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
            down = false;
            return;
          }
          if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
            this.dragging = true;
            this.classList.add('is-dragging');
            try {
              this.stage.setPointerCapture(pointerId);
            } catch {
              // ignore
            }
          } else {
            return;
          }
        }

        const now = performance.now();
        samples.push({ x: e.clientX, time: now });
        if (samples.length > 6) samples.shift();

        this.target = startTarget - dx / Math.max(1, this.unit);
        this.setStill(false);
        this.kick();
      });

      this.stage.addEventListener('pointerup', (e) => {
        if (e.pointerId === pointerId) endDrag(e);
      });
      this.stage.addEventListener('pointercancel', (e) => {
        if (e.pointerId === pointerId) endDrag(e);
      });

      this.addEventListener(
        'click',
        (e) => {
          if (performance.now() < this.suppressClickUntil) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true
      );
    }

    bindWheelAndKeys() {
      this.stage.addEventListener(
        'wheel',
        (e) => {
          if (this.zoomed) return;
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          e.preventDefault();
          const now = performance.now();
          if (now < this.wheelLockUntil) return;
          this.wheelAcc += e.deltaX;
          if (Math.abs(this.wheelAcc) > 45) {
            if (this.wheelAcc > 0) this.next();
            else this.prev();
            this.wheelAcc = 0;
            this.wheelLockUntil = now + 520;
          }
        },
        { passive: false }
      );

      this.stage.addEventListener('keydown', (e) => {
        if (this.zoomed) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.next();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.prev();
        }
      });

      this.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (this.openSheet) {
            e.preventDefault();
            const card = this.openSheet.card;
            this.dockAllSheets();
            const addBtn = card && card.querySelector('[data-rw-add]');
            if (addBtn) addBtn.focus();
          } else if (this.zoomed) {
            e.preventDefault();
            this.closePopup(true);
          }
        }
      });
    }

    routeClick(e) {
      const target = e.target;

      if (
        this.panelEl &&
        this.panelEl.contains(target) &&
        target.closest('button, a, input, select, label')
      ) {
        this.engage();
      }

      const pickClose = target.closest('[data-rw-pick-close]');
      if (pickClose) {
        const card = this.openSheet ? this.openSheet.card : pickClose.closest('[data-rw-card]');
        this.closePicker(card, true);
        return;
      }

      if (target.closest('[data-rw-zoom-close]')) {
        this.closePopup();
        return;
      }

      if (this.zoomed && (target === this.lbEl || target === this.lbStage)) {
        this.closePopup();
        return;
      }

      if (target.closest('[data-rw-zoom]')) {
        this.openPopup();
        return;
      }

      if (target.closest('[data-rw-next]')) {
        this.next();
        return;
      }

      if (target.closest('[data-rw-prev]')) {
        this.prev();
        return;
      }

      const editBtn = target.closest('[data-rw-edit]');
      if (editBtn) {
        this.engage();
        this.setEdit(editBtn.dataset.rwEdit, 0);
        return;
      }

      const tickBtn = target.closest('[data-rw-tick]');
      if (tickBtn) {
        this.go(Number(tickBtn.dataset.rwTick));
        return;
      }

      if (target.closest('[data-rw-auto]')) {
        if (!this.playing) this.engaged = false;
        this.play(!this.playing);
        return;
      }

      const pinBtn = target.closest('[data-rw-pin]');
      if (pinBtn) {
        this.engage();
        this.hot(pinBtn.dataset.rwPin, true);
        return;
      }

      const goBtn = target.closest('[data-rw-go]');
      if (goBtn) {
        const modelEl = goBtn.closest('[data-rw-model]');
        const b = this.bodies.find((item) => item.el === modelEl);
        if (b) {
          const k = this.getBodyRank(b);
          if (k === 0) this.openPopup();
          else if (Math.abs(k) < this.n) this.moveTo(Math.round(this.target) + k);
        }
        return;
      }

      const confirmBtn = target.closest('[data-rw-confirm]');
      if (confirmBtn) {
        const picker = confirmBtn.closest('[data-rw-picker]');
        const card = this.getCardForPicker(picker);
        if (card) this.confirmSingleCard(card);
        return;
      }

      const addBtn = target.closest('[data-rw-add]');
      if (addBtn) {
        const card = addBtn.closest('[data-rw-card]');
        if (card && !card.classList.contains('is-added') && !card.classList.contains('is-loading')) {
          this.togglePicker(card);
        }
        return;
      }

      const allBtn = target.closest('[data-rw-all]');
      if (allBtn) {
        const panel = allBtn.closest('[data-rw-panel]');
        if (panel) this.addFullLook(panel, allBtn);
      }
    }

    bindClickAndChange() {
      this.addEventListener('click', (e) => this.routeClick(e));
      this.addEventListener('change', (e) => {
        if (this.panelEl && this.panelEl.contains(e.target)) this.engage();
        const picker = e.target.closest('[data-rw-picker]');
        if (picker) {
          const card = this.getCardForPicker(picker);
          if (card) this.syncPickerOptions(card, picker, true);
        }
      });
    }

    initCursor() {
      if (!this.cursorEl) return;
      if (!this.finePointer) {
        this.cursorEl.remove();
        this.cursorEl = null;
        return;
      }

      this.classList.add('rw--cursor');
      let cx = 0;
      let cy = 0;
      let tx = 0;
      let ty = 0;
      let active = false;
      this.cursorRaf = 0;

      const loop = () => {
        this.cursorRaf = 0;
        const factor = this.reducedMotion ? 1 : 0.18;
        cx += (tx - cx) * factor;
        cy += (ty - cy) * factor;
        this.cursorEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
        if (Math.hypot(tx - cx, ty - cy) >= 0.2) {
          this.cursorRaf = requestAnimationFrame(loop);
        } else {
          cx = tx;
          cy = ty;
          this.cursorEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
        }
      };

      this.stage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || this.zoomed) return;
        const rect = this.stage.getBoundingClientRect();
        tx = e.clientX - rect.left;
        ty = e.clientY - rect.top;

        if (!active) {
          active = true;
          cx = tx;
          cy = ty;
          this.cursorEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
          this.cursorEl.classList.add('is-on');
        }

        const isZoom = !this.dragging && Boolean(e.target.closest('[data-rw-zoom]'));
        const isLink = !this.dragging && Boolean(e.target.closest('.rw__pin, .rw__hit'));

        this.cursorEl.classList.toggle('is-view', isZoom && !isLink);
        this.cursorEl.classList.toggle('is-link', isLink);

        if (!this.cursorRaf) this.cursorRaf = requestAnimationFrame(loop);
      });

      this.stage.addEventListener('pointerleave', () => {
        active = false;
        this.cursorEl.classList.remove('is-on', 'is-link', 'is-view');
      });
    }

    stopCursorLoop() {
      if (this.cursorRaf) {
        cancelAnimationFrame(this.cursorRaf);
        this.cursorRaf = 0;
      }
    }

    updatePopupModelSize() {
      if (!this.lbStage) return;
      const model = this.lbStage.querySelector('.rw__lb-model');
      if (!model) return;
      const sRect = this.lbStage.getBoundingClientRect();
      const h = Math.max(160, Math.min(sRect.height, sRect.width / 0.5625));
      model.style.setProperty('--rw-model-h', `${Math.round(h)}px`);
      model.querySelectorAll('img[data-model-image]').forEach((img) => {
        img.sizes = `${Math.round(h * 0.5625)}px`;
      });
    }

    openPopup() {
      if (this.zoomed || !this.lbEl || !this.lbStage) return;
      const hero = this.heroes[this.index];
      if (!hero) return;

      this.engage();
      this.clearHot();
      clearTimeout(this.lbClearTimer);
      this.classList.remove('rw--zoom-closing');

      const heroFigure = hero.querySelector('.rw__figure');
      const heroShadow = hero.querySelector('.rw__shadow');
      if (!heroFigure) return;

      const a = heroFigure.getBoundingClientRect();

      const wrap = document.createElement('div');
      wrap.className = 'rw__lb-model';
      const foot = hero.style.getPropertyValue('--rw-foot');
      if (foot) wrap.style.setProperty('--rw-foot', foot);

      if (heroShadow) wrap.appendChild(heroShadow.cloneNode(true));
      const figClone = heroFigure.cloneNode(true);
      const zoomBtn = figClone.querySelector('[data-rw-zoom]');
      if (zoomBtn) zoomBtn.remove();
      figClone.querySelectorAll('[data-rw-pin]').forEach((p) => {
        p.tabIndex = 0;
      });
      figClone.querySelectorAll('img[data-model-image]').forEach((img) => {
        img.loading = 'eager';
        img.classList.add('is-decoded');
      });
      wrap.appendChild(figClone);

      this.lbStage.innerHTML = '';
      this.lbStage.appendChild(wrap);
      this.updatePopupModelSize();

      const word = this.lbEl.dataset.word || 'Look';
      if (this.lbKicker) {
        this.lbKicker.textContent = `${word} ${String(this.index + 1).padStart(2, '0')}`;
      }
      if (this.lbName) {
        this.lbName.textContent = hero.dataset.name || '';
      }

      if (!this.reducedMotion && a.height > 0) {
        const b = figClone.getBoundingClientRect();
        if (b.height > 0) {
          const dx = a.left - b.left;
          const dy = a.bottom - b.bottom;
          const sc = a.height / b.height;
          wrap.style.transition = 'none';
          wrap.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
          void wrap.offsetWidth;
          wrap.style.transition = '';
          wrap.style.transform = '';
        }
      }

      this.zoomed = true;
      this.classList.add('rw--zoom');
      if (this.isMobile) document.documentElement.classList.add('kova-lb-locked');
      this.lbEl.setAttribute('aria-hidden', 'false');
      if (this.cursorEl) this.cursorEl.classList.remove('is-on', 'is-link', 'is-view');
      if (this.lbCloseBtn) this.lbCloseBtn.focus({ preventScroll: true });
    }

    closePopup(restoreKeyboardFocus = false) {
      if (!this.zoomed || !this.lbEl || !this.lbStage) return;
      const focusInside = this.lbEl.contains(document.activeElement);
      const wrap = this.lbStage.querySelector('.rw__lb-model');
      const hero = this.heroes[this.index];
      const heroFigure = hero && hero.querySelector('.rw__figure');
      const figClone = wrap && wrap.querySelector('.rw__figure');

      this.zoomed = false;
      this.clearHot();

      if (!this.reducedMotion && wrap && heroFigure && figClone) {
        const a = heroFigure.getBoundingClientRect();
        const b = figClone.getBoundingClientRect();
        if (a.height > 0 && b.height > 0) {
          const dx = a.left - b.left;
          const dy = a.bottom - b.bottom;
          const sc = a.height / b.height;
          this.classList.add('rw--zoom-closing');
          this.classList.remove('rw--zoom');
          void wrap.offsetWidth;
          wrap.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
        } else {
          this.classList.remove('rw--zoom', 'rw--zoom-closing');
        }
      } else {
        this.classList.remove('rw--zoom', 'rw--zoom-closing');
      }

      this.lbEl.setAttribute('aria-hidden', 'true');

      clearTimeout(this.lbClearTimer);
      this.lbClearTimer = setTimeout(
        () => {
          if (!this.zoomed) {
            this.classList.remove('rw--zoom-closing');
            document.documentElement.classList.remove('kova-lb-locked');
            if (this.lbStage) this.lbStage.innerHTML = '';
          }
        },
        this.reducedMotion ? 0 : 480
      );

      if (restoreKeyboardFocus && focusInside && this.stage) {
        this.stage.focus({ preventScroll: true });
      }
    }

    clearHot() {
      this.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot'));
    }

    hot(n, scroll = false) {
      this.clearHot();
      const num = String(n);

      const pinScope = this.zoomed ? this.lbStage : this.heroes[this.index];
      const pin = pinScope && pinScope.querySelector(`[data-rw-pin="${num}"]`);
      if (pin) pin.classList.add('is-hot');

      const panel = this.panels[this.index];
      const card = panel && panel.querySelector(`[data-rw-card="${num}"]`);
      if (card) {
        card.classList.add('is-hot');
        if (scroll) this.revealCard(card);
      }
    }

    revealCard(card) {
      const list = card.closest('.rw__items');
      const behavior = this.reducedMotion ? 'auto' : 'smooth';
      if (list) {
        if (list.scrollWidth > list.clientWidth + 4) {
          const left =
            card.getBoundingClientRect().left -
            list.getBoundingClientRect().left +
            list.scrollLeft -
            20;
          list.scrollTo({ left: Math.max(0, left), behavior });
          return;
        }
        if (list.scrollHeight > list.clientHeight + 4) {
          const top = card.offsetTop - list.offsetTop - 12;
          list.scrollTo({ top: Math.max(0, top), behavior });
          return;
        }
      }
      const rect = card.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > window.innerHeight - 140) {
        window.scrollBy({ top: rect.top - 0.3 * window.innerHeight, behavior });
      }
    }

    initPickers() {
      const itemMap = this.bag && this.bag.catalog && this.bag.catalog.itemMap;
      this.querySelectorAll('[data-rw-card]').forEach((card) => {
        const picker = card.querySelector('[data-rw-picker]');
        if (picker) this.syncPickerOptions(card, picker, false);
        // Enrich static cards with model fit context if not already present
        if (itemMap && card.dataset.productId) {
          const info = card.querySelector('.rw__info');
          const item = itemMap.get(card.dataset.productId);
          if (info && item && item.modelFit && !info.querySelector('.rw__fit-note')) {
            const note = document.createElement('span');
            note.className = 'rw__fit-note';
            note.textContent = item.modelFit;
            info.appendChild(note);
          }
        }
      });
    }

    getVariantsForPicker(picker) {
      if (picker._variants) return picker._variants;
      const script = picker.querySelector('script[data-rw-variants]');
      try {
        picker._variants = script ? JSON.parse(script.textContent) : [];
      } catch {
        picker._variants = [];
      }
      return picker._variants;
    }

    getPickerForCard(card) {
      if (this.openSheet && this.openSheet.card === card) return this.openSheet.picker;
      return card.querySelector('[data-rw-picker]');
    }

    getCardForPicker(picker) {
      if (!picker) return null;
      if (this.openSheet && this.openSheet.picker === picker) return this.openSheet.card;
      return picker.closest('[data-rw-card]');
    }

    syncPickerOptions(card, picker, touched) {
      const variants = this.getVariantsForPicker(picker);
      const checkedInputs = Array.from(picker.querySelectorAll('input[data-rw-option]:checked'));
      const selectedValues = [];
      checkedInputs.forEach((inp) => {
        selectedValues[Number(inp.dataset.rwOption || 0)] = inp.value;
      });

      picker.querySelectorAll('input[data-rw-option]').forEach((inp) => {
        const optIdx = Number(inp.dataset.rwOption || 0);
        const pill = inp.closest('.rw__pill');
        if (!pill) return;
        const ok = variants.some((v) => {
          if (!v.a) return false;
          if (v.o[optIdx] !== inp.value) return false;
          return selectedValues.every(
            (sv, k) => k === optIdx || sv === undefined || v.o[k] === sv
          );
        });
        pill.classList.toggle('is-unavailable', !ok);
      });

      const match = variants.find((v) => selectedValues.every((sv, k) => v.o[k] === sv));
      const confirmBtn = picker.querySelector('[data-rw-confirm]');
      const confirmLabel = picker.querySelector('[data-rw-confirm-label]');

      if (match && match.a) {
        card.dataset.selected = String(match.id);
        if (confirmBtn) confirmBtn.disabled = false;
        if (confirmLabel) confirmLabel.textContent = confirmLabel.dataset.add || 'Add to bag';
      } else {
        delete card.dataset.selected;
        if (confirmBtn) confirmBtn.disabled = true;
        if (confirmLabel) confirmLabel.textContent = this.msgSoldout;
      }

      if (touched) card.dataset.touched = '1';
    }

    ensureSheetHost() {
      if (this.sheetHost) return this.sheetHost;
      const host = document.createElement('div');
      host.className = 'rw-sheet-host';
      const scrim = document.createElement('button');
      scrim.type = 'button';
      scrim.className = 'rw__pick-scrim';
      scrim.setAttribute('data-rw-pick-close', '');
      scrim.tabIndex = -1;
      scrim.setAttribute('aria-hidden', 'true');
      host.appendChild(scrim);

      host.addEventListener('click', (e) => this.routeClick(e));
      host.addEventListener('change', (e) => {
        this.engage();
        const picker = e.target.closest('[data-rw-picker]');
        if (picker) {
          const card = this.getCardForPicker(picker);
          if (card) this.syncPickerOptions(card, picker, true);
        }
      });
      host.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.openSheet) {
          e.preventDefault();
          const card = this.openSheet.card;
          this.dockAllSheets();
          const addBtn = card && card.querySelector('[data-rw-add]');
          if (addBtn) addBtn.focus();
        }
      });

      document.body.appendChild(host);
      this.sheetHost = host;
      return host;
    }

    copyTokensToSheetHost(host) {
      const cs = getComputedStyle(this);
      for (const token of SHEET_TOKENS) {
        const val = cs.getPropertyValue(token).trim();
        if (val) host.style.setProperty(token, val);
      }
      host.style.fontFamily = cs.fontFamily;
      host.style.color = cs.color;
    }

    openPicker(card) {
      const picker = this.getPickerForCard(card);
      const addBtn = card.querySelector('[data-rw-add]');
      if (!picker || !addBtn) return;

      if (this.isMobile) {
        this.dockAllSheets();
        const host = this.ensureSheetHost();
        this.copyTokensToSheetHost(host);

        const placeholder = document.createComment('rw-picker-slot');
        card.insertBefore(placeholder, picker);
        picker.hidden = false;
        host.appendChild(picker);
        this.openSheet = { card, picker, placeholder };
        this.classList.add('rw--picking');
        requestAnimationFrame(() => host.classList.add('is-open'));
      } else {
        picker.hidden = false;
        this.revealCard(card);
      }

      card.classList.add('is-picking');
      addBtn.setAttribute('aria-expanded', 'true');

      const checked = picker.querySelector('input[type="radio"]:checked');
      if (checked) checked.focus({ preventScroll: true });
    }

    closePicker(card, returnFocus = false) {
      if (!card) return;
      const addBtn = card.querySelector('[data-rw-add]');

      if (this.openSheet && this.openSheet.card === card) {
        this.dockAllSheets();
      } else {
        const picker = card.querySelector('[data-rw-picker]');
        if (picker) picker.hidden = true;
      }

      card.classList.remove('is-picking');
      if (addBtn && !card.classList.contains('is-added')) {
        addBtn.setAttribute('aria-expanded', 'false');
        if (returnFocus) addBtn.focus({ preventScroll: true });
      }
    }

    togglePicker(card) {
      if (card.classList.contains('is-picking')) this.closePicker(card, false);
      else this.openPicker(card);
    }

    dockAllSheets() {
      if (!this.openSheet) return;
      const { card, picker, placeholder } = this.openSheet;
      picker.hidden = true;
      if (placeholder && placeholder.parentNode) {
        placeholder.parentNode.insertBefore(picker, placeholder);
        placeholder.remove();
      } else if (card) {
        card.appendChild(picker);
      }
      card.classList.remove('is-picking');
      const addBtn = card.querySelector('[data-rw-add]');
      if (addBtn && !card.classList.contains('is-added')) {
        addBtn.setAttribute('aria-expanded', 'false');
      }
      this.openSheet = null;
      this.classList.remove('rw--picking');
      if (this.sheetHost) this.sheetHost.classList.remove('is-open');
    }

    markCardAdded(card) {
      card.classList.remove('is-loading', 'is-picking');
      card.classList.add('is-added');
      this.closePicker(card, false);
      const addBtn = card.querySelector('[data-rw-add]');
      if (addBtn) {
        if (addBtn.dataset.addedLabel) {
          addBtn.setAttribute('aria-label', addBtn.dataset.addedLabel);
        }
        addBtn.removeAttribute('aria-expanded');
      }
      if (this.isMobile && !this.reducedMotion && typeof navigator.vibrate === 'function') {
        try {
          navigator.vibrate(12);
        } catch {
          // ignore
        }
      }
      const panel = card.closest('[data-rw-panel]');
      if (panel) this.checkPanelComplete(panel);
    }

    markProductAddedInActivePanel(productId) {
      const panel = this.panels[this.index];
      if (!panel) return;
      const card = panel.querySelector(`[data-product-id="${productId}"]`);
      if (card && !card.classList.contains('is-added')) {
        card.dataset.touched = '1';
        this.markCardAdded(card);
      }
    }

    syncWithBag() {
      if (!this.bag || !this.panels) return;
      const inBagProducts = new Set();
      for (const e of this.bag.entries) {
        const rec = this.bag.catalog.variantMap.get(e.id);
        if (rec && e.quantity > 0) inBagProducts.add(rec.item.id);
      }
      this.panels.forEach((panel) => {
        const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
        cards.forEach((card) => {
          const pid = card.dataset.productId;
          const present = pid && inBagProducts.has(pid);
          if (!present && card.classList.contains('is-added')) {
            card.classList.remove('is-added', 'is-loading');
            delete card.dataset.touched;
            const addBtn = card.querySelector('[data-rw-add]');
            if (addBtn) {
              addBtn.setAttribute('aria-expanded', 'false');
              addBtn.setAttribute('aria-label', `Add to bag: ${card.dataset.title || ''}`);
            }
          }
        });
        if (cards.length > 0 && cards.every((c) => c.classList.contains('is-added'))) {
          panel.classList.add('is-complete');
        } else {
          panel.classList.remove('is-complete');
        }
      });
    }

    resetAddedStates() {
      this.dockAllSheets();
      this.panels.forEach((panel) => {
        panel.classList.remove('is-complete');
        const msg = panel.querySelector('[data-rw-msg]');
        if (msg) msg.textContent = '';
        panel.querySelectorAll('[data-rw-card]').forEach((card) => {
          card.classList.remove('is-added', 'is-loading', 'is-picking');
          delete card.dataset.touched;
          const picker = card.querySelector('[data-rw-picker]');
          if (picker) picker.hidden = true;
          const addBtn = card.querySelector('[data-rw-add]');
          if (addBtn) {
            addBtn.setAttribute('aria-expanded', 'false');
            addBtn.setAttribute('aria-label', `Add to bag: ${card.dataset.title || ''}`);
          }
        });
      });
    }

    checkPanelComplete(panel) {
      const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
      if (cards.length < 2) return;
      if (cards.every((c) => c.classList.contains('is-added'))) {
        panel.classList.add('is-complete');
        const msg = panel.querySelector('[data-rw-msg]');
        if (msg) msg.textContent = '';
      }
    }

    async confirmSingleCard(card) {
      if (card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
      card.dataset.touched = '1';
      const variantId = Number(card.dataset.selected);
      const panel = card.closest('[data-rw-panel]');
      const msgEl = panel && panel.querySelector('[data-rw-msg]');
      if (msgEl) msgEl.textContent = '';

      card.classList.add('is-loading');
      try {
        await new Promise((r) => setTimeout(r, this.reducedMotion ? 0 : 260));
        await this.bag.add([{ id: variantId, quantity: 1 }]);
        const thumbImg = card.querySelector('.rw__media img');
        const pid = card.dataset.productId;
        const item = pid ? this.bag.catalog.itemMap.get(pid) : null;
        flyToCart({ sourceEl: thumbImg || card, imageSrc: item ? item.image : '' });
        this.markCardAdded(card);
      } catch {
        card.classList.remove('is-loading');
        if (msgEl) msgEl.textContent = this.msgError;
      }
    }

    ensureBundleModal() {
      if (this._bundleBound) return document.getElementById('bundle-dialog');
      const dlg = document.getElementById('bundle-dialog');
      if (!dlg) return null;
      this._bundleBound = true;

      dlg.addEventListener('cancel', (e) => {
        e.preventDefault();
        closeAnimatedDialog(dlg);
      });
      dlg.addEventListener('click', (e) => {
        if (e.target.closest('[data-dialog-close]')) {
          closeAnimatedDialog(dlg);
          return;
        }
        if (e.target === dlg) {
          const rect = dlg.getBoundingClientRect();
          const inside =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;
          if (!inside) closeAnimatedDialog(dlg);
        }
      });

      const confirmBtn = document.getElementById('bundle-dialog-confirm');
      if (confirmBtn) {
        confirmBtn.addEventListener('click', async () => {
          const state = this._bundleState;
          if (!state || confirmBtn.disabled) return;
          const body = document.getElementById('bundle-dialog-body');
          const toAdd = [];
          const addedCards = [];

          state.cards.forEach((card, idx) => {
            if (card.classList.contains('is-added')) return;
            const checked = body && body.querySelector(`input[name="bundle-opt-${idx}"]:checked`);
            const vid = checked ? Number(checked.value) : Number(card.dataset.selected || 0);
            if (vid) {
              toAdd.push({ id: vid, quantity: 1 });
              addedCards.push(card);
            }
          });

          if (toAdd.length === 0) {
            closeAnimatedDialog(dlg);
            return;
          }

          confirmBtn.disabled = true;
          try {
            await this.bag.add(toAdd);
            addedCards.forEach((card) => {
              card.dataset.touched = '1';
              this.markCardAdded(card);
            });
            closeAnimatedDialog(dlg);
          } catch {
            this.bag.toast(this.msgError);
          } finally {
            confirmBtn.disabled = false;
          }
        });
      }

      return dlg;
    }

    async addFullLook(panel, ctaBtn) {
      if (panel.classList.contains('is-complete') || ctaBtn.classList.contains('is-loading')) {
        return;
      }
      this.engage();
      const msgEl = panel.querySelector('[data-rw-msg]');
      if (msgEl) msgEl.textContent = '';

      const allCards = Array.from(panel.querySelectorAll('[data-rw-card]'));
      const remaining = allCards.filter((c) => !c.classList.contains('is-added'));
      if (remaining.length === 0) return;

      const dlg = this.ensureBundleModal();
      const body = document.getElementById('bundle-dialog-body');
      const titleEl = document.getElementById('bundle-dialog-title');
      const kickerEl = document.getElementById('bundle-dialog-kicker');
      const origEl = document.getElementById('bundle-dialog-orig');
      const totalEl = document.getElementById('bundle-dialog-total');
      const savingsEl = document.getElementById('bundle-dialog-savings');
      const ctaLabelEl = document.getElementById('bundle-dialog-cta-label');

      if (!dlg || !body) return;

      const hero = this.heroes[this.index];
      const lookName = (hero && hero.dataset.name) || 'Runway Look';
      const editLabel = this.edit === 'women' ? 'Women' : 'Men';
      const lookNum = String(this.index + 1).padStart(2, '0');
      if (kickerEl) kickerEl.textContent = `${editLabel} Look ${lookNum} · 10% Bundle`;
      if (titleEl) titleEl.textContent = lookName;

      const itemMap = this.bag.catalog.itemMap;
      let sum = 0;
      body.innerHTML = '';

      allCards.forEach((card, idx) => {
        const pid = card.dataset.productId;
        const item = itemMap.get(pid);
        if (!item) return;
        sum += item.price;

        const isAdded = card.classList.contains('is-added');
        const currentSelected = Number(card.dataset.selected || (item.variants[0] && item.variants[0].id));

        const row = document.createElement('div');
        row.className = 'bundle-row' + (isAdded ? ' is-added' : '');

        const pillsHtml = item.variants
          .map((v) => {
            const checked = v.id === currentSelected ? ' checked' : '';
            const disabled = !v.a || isAdded ? ' disabled' : '';
            return `<label class="rw__pill${v.a ? '' : ' is-unavailable'}"><input type="radio" name="bundle-opt-${idx}" value="${v.id}"${checked}${disabled}><span class="rw__pill-label">${v.o[0]}</span></label>`;
          })
          .join('');

        row.innerHTML = `
          <div class="bundle-row__top">
            <img class="bundle-row__thumb" src="${item.image}" width="72" height="90" alt="">
            <div class="bundle-row__meta">
              <span class="bundle-row__num">0${idx + 1} · ${item.vendor}</span>
              <strong class="bundle-row__name">${item.name}</strong>
              <span class="bundle-row__sub">${MONEY.format(item.price)}${item.modelFit ? ` · ${item.modelFit}` : ''}</span>
            </div>
            ${isAdded ? '<span class="bundle-row__badge">In bag</span>' : ''}
          </div>
          ${
            isAdded
              ? ''
              : `<fieldset class="rw__opt bundle-row__opt">
                  <legend class="rw__opt-name">${item.optionName}</legend>
                  <div class="rw__pills">${pillsHtml}</div>
                </fieldset>`
          }
        `;
        body.appendChild(row);
      });

      const discount = Math.round(sum * 0.1 * 100) / 100;
      const finalTotal = Math.round((sum - discount) * 100) / 100;
      if (origEl) origEl.textContent = MONEY.format(sum);
      if (totalEl) totalEl.textContent = MONEY.format(finalTotal);
      if (savingsEl) savingsEl.textContent = `Save ${MONEY.format(discount)} (10% full-look bundle)`;
      if (ctaLabelEl) {
        ctaLabelEl.textContent =
          remaining.length === allCards.length
            ? `Add full look to bag · ${MONEY.format(finalTotal)}`
            : `Add remaining ${remaining.length} piece${remaining.length > 1 ? 's' : ''} · ${MONEY.format(finalTotal)}`;
      }

      this._bundleState = { panel, cards: allCards };
      dlg.classList.remove('is-closing');
      delete dlg.dataset.closing;
      dlg.showModal();
      body.scrollTop = 0;
    }
  }

  /* ========================================================================
     7. Phase 3 Interactive Polish (FAQ Accordion & Bag CTA)
     ======================================================================== */

  function initPhase3Interactions(bag) {
    const faqList = document.getElementById('faq-list');
    if (faqList) {
      faqList.addEventListener('click', (e) => {
        const trigger = e.target.closest('.faq__trigger');
        if (!trigger) return;
        const item = trigger.closest('.faq__item');
        if (!item) return;
        const nextOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', nextOpen);
        trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      });
    }

    initThemeToggle();
  }

  /* ========================================================================
     8. Bootstrap
     ======================================================================== */

  DialogScrollLock.init();
  const catalog = validateCatalog(CATALOG_DATA);
  const bag = new StylingBag(catalog);
  const favStore = new FavoritesStore(catalog);
  const savedDrawer = new SavedDrawer(favStore, bag);

  window.KovaBag = bag;
  window.KovaFavorites = favStore;
  window.KovaSaved = savedDrawer;
  window.KovaShop = new ShopCatalog(bag, favStore);
  window.KovaCheckout = new CheckoutFlow(bag);
  window.KovaModals = new PortfolioModals(bag);
  initPhase3Interactions(bag);
  bindGlobalPulseHearts(favStore, bag);

  if (!customElements.get('runway-section')) {
    customElements.define('runway-section', RunwaySection);
  }
})();
