/**
 * ShopMax - eCommerce HTML Template
 * Main JavaScript File
 * 
 * @author Dawood
 * @version 1.0.0
 */

'use strict';

// ============================================
// DOM READY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all components
  ShopMax.init();
});

// ============================================
// SHOPMAX NAMESPACE
// ============================================

const ShopMax = {
  // State
  state: {
    isRTL: document.documentElement.getAttribute('dir') === 'rtl',
    isDark: document.documentElement.getAttribute('data-theme') === 'dark',
    colorScheme: document.documentElement.getAttribute('data-color-scheme') || 'blue',
    scrollPosition: 0,
    isMobileMenuOpen: false,
    isQuickViewOpen: false,
    isCartOpen: false,
    cart: [],
    wishlist: [],
  },

  // Initialize
  init() {
    this.initHeader();
    this.initMobileMenu();
    this.initDropdowns();
    this.initModals();
    this.initOffcanvas();
    this.initTabs();
    this.initAccordions();
    this.initProductCard();
    this.initQuantitySelector();
    this.initCountdown();
    this.initScrollToTop();
    this.initColorSwitcher();
    this.initDarkMode();
    this.initRTL();
    this.initSwiper();
    this.initLazyLoad();
    this.initFormValidation();
    this.initToasts();
    this.initSearch();
    this.initCart();
    this.initWishlist();
    this.initQuickView();
    this.initPriceRange();
    this.initProductGallery();
    this.initStickySidebar();
  },

  // ============================================
  // HEADER
  // ============================================

  initHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;
    const scrollThreshold = 100;

    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      // Add scrolled class
      if (currentScroll > scrollThreshold) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      // Hide/show header on scroll (optional)
      // if (currentScroll > lastScroll && currentScroll > scrollThreshold) {
      //   header.classList.add('hidden');
      // } else {
      //   header.classList.remove('hidden');
      // }

      lastScroll = currentScroll;
    });
  },

  // ============================================
  // MOBILE MENU
  // ============================================

  initMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.querySelector('.mobile-menu');
    const close = document.querySelector('.mobile-menu-close');
    const backdrop = document.querySelector('.mobile-menu-backdrop');
    const submenuToggles = document.querySelectorAll('.mobile-nav-link[data-submenu]');

    if (!toggle || !menu) return;

    const openMenu = () => {
      menu.classList.add('show');
      if (backdrop) backdrop.classList.add('show');
      document.body.style.overflow = 'hidden';
      this.state.isMobileMenuOpen = true;
    };

    const closeMenu = () => {
      menu.classList.remove('show');
      if (backdrop) backdrop.classList.remove('show');
      document.body.style.overflow = '';
      this.state.isMobileMenuOpen = false;
    };

    toggle.addEventListener('click', openMenu);
    if (close) close.addEventListener('click', closeMenu);
    if (backdrop) backdrop.addEventListener('click', closeMenu);

    // Submenu toggles
    submenuToggles.forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const parent = toggle.closest('.mobile-nav-item');
        const submenu = parent.querySelector('.mobile-submenu');
        
        if (submenu) {
          parent.classList.toggle('open');
          submenu.classList.toggle('show');
        }
      });
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.state.isMobileMenuOpen) {
        closeMenu();
      }
    });
  },

  // ============================================
  // DROPDOWNS
  // ============================================

  initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
      const toggle = dropdown.querySelector('.dropdown-toggle');
      const menu = dropdown.querySelector('.dropdown-menu');

      if (!toggle || !menu) return;

      // Click toggle
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = menu.classList.contains('show');
        
        // Close all other dropdowns
        document.querySelectorAll('.dropdown-menu.show').forEach(m => {
          if (m !== menu) m.classList.remove('show');
        });
        document.querySelectorAll('.dropdown-toggle.show').forEach(t => {
          if (t !== toggle) t.classList.remove('show');
        });

        menu.classList.toggle('show');
        toggle.classList.toggle('show');
      });

      // Hover for desktop
      if (window.innerWidth >= 992) {
        dropdown.addEventListener('mouseenter', () => {
          menu.classList.add('show');
          toggle.classList.add('show');
        });

        dropdown.addEventListener('mouseleave', () => {
          menu.classList.remove('show');
          toggle.classList.remove('show');
        });
      }
    });

    // Close on outside click
    document.addEventListener('click', () => {
      document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
        menu.classList.remove('show');
      });
      document.querySelectorAll('.dropdown-toggle.show').forEach(toggle => {
        toggle.classList.remove('show');
      });
    });
  },

  // ============================================
  // MODALS
  // ============================================

  initModals() {
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal-close, [data-modal-close]');

    modalTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = trigger.getAttribute('data-modal');
        this.openModal(modalId);
      });
    });

    closeButtons.forEach(button => {
      button.addEventListener('click', () => {
        const modal = button.closest('.modal');
        if (modal) this.closeModal(modal.id);
      });
    });

    modals.forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.closeModal(modal.id);
        }
      });
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal.show');
        if (openModal) this.closeModal(openModal.id);
      }
    });
  },

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    const backdrop = document.querySelector('.modal-backdrop');
    
    if (modal) {
      if (backdrop) backdrop.classList.add('show');
      modal.classList.add('show');
      document.body.style.overflow = 'hidden';
      
      // Focus first focusable element
      const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusable) focusable.focus();
    }
  },

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    const backdrop = document.querySelector('.modal-backdrop');
    
    if (modal) {
      modal.classList.remove('show');
      if (backdrop) backdrop.classList.remove('show');
      document.body.style.overflow = '';
    }
  },

  // ============================================
  // OFFCANVAS
  // ============================================

  initOffcanvas() {
    const triggers = document.querySelectorAll('[data-offcanvas]');
    const offcanvases = document.querySelectorAll('.offcanvas');
    const closeButtons = document.querySelectorAll('.offcanvas-close, [data-offcanvas-close]');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const offcanvasId = trigger.getAttribute('data-offcanvas');
        this.openOffcanvas(offcanvasId);
      });
    });

    closeButtons.forEach(button => {
      button.addEventListener('click', () => {
        const offcanvas = button.closest('.offcanvas');
        if (offcanvas) this.closeOffcanvas(offcanvas.id);
      });
    });

    // Close on backdrop click
    document.querySelectorAll('.offcanvas-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', () => {
        const openOffcanvas = document.querySelector('.offcanvas.show');
        if (openOffcanvas) this.closeOffcanvas(openOffcanvas.id);
      });
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openOffcanvas = document.querySelector('.offcanvas.show');
        if (openOffcanvas) this.closeOffcanvas(openOffcanvas.id);
      }
    });
  },

  openOffcanvas(offcanvasId) {
    const offcanvas = document.getElementById(offcanvasId);
    const backdrop = document.querySelector('.offcanvas-backdrop');
    
    if (offcanvas) {
      if (backdrop) backdrop.classList.add('show');
      offcanvas.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
  },

  closeOffcanvas(offcanvasId) {
    const offcanvas = document.getElementById(offcanvasId);
    const backdrop = document.querySelector('.offcanvas-backdrop');
    
    if (offcanvas) {
      offcanvas.classList.remove('show');
      if (backdrop) backdrop.classList.remove('show');
      document.body.style.overflow = '';
    }
  },

  // ============================================
  // TABS
  // ============================================

  initTabs() {
    const tabGroups = document.querySelectorAll('.nav-tabs, .nav-pills');

    tabGroups.forEach(group => {
      const tabs = group.querySelectorAll('.nav-link');

      tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
          e.preventDefault();
          
          // Get target
          const target = tab.getAttribute('data-tab') || tab.getAttribute('href');
          
          // Update active tab
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');

          // Update content
          if (target && target.startsWith('#')) {
            const tabContent = document.querySelector(target);
            if (tabContent) {
              const parent = tabContent.parentElement;
              if (parent) {
                parent.querySelectorAll('.tab-pane').forEach(pane => {
                  pane.classList.remove('active');
                });
              }
              tabContent.classList.add('active');
            }
          }
        });
      });
    });
  },

  // ============================================
  // ACCORDIONS
  // ============================================

  initAccordions() {
    const accordions = document.querySelectorAll('.accordion');

    accordions.forEach(accordion => {
      const buttons = accordion.querySelectorAll('.accordion-button');

      buttons.forEach(button => {
        button.addEventListener('click', () => {
          const item = button.closest('.accordion-item');
          const collapse = item.querySelector('.accordion-collapse');
          const isOpen = button.classList.contains('active');

          // Close all items (for single open accordion)
          // accordion.querySelectorAll('.accordion-button.active').forEach(btn => {
          //   btn.classList.remove('active');
          //   btn.closest('.accordion-item').querySelector('.accordion-collapse').classList.remove('show');
          // });

          // Toggle current item
          button.classList.toggle('active');
          if (collapse) {
            collapse.classList.toggle('show');
          }
        });
      });
    });
  },

  // ============================================
  // PRODUCT CARD
  // ============================================

  initProductCard() {
    // Quick view button
    document.querySelectorAll('[data-quick-view]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const productId = btn.getAttribute('data-quick-view');
        this.openQuickView(productId);
      });
    });

    // Add to cart button
    document.querySelectorAll('[data-add-to-cart]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const productId = btn.getAttribute('data-add-to-cart');
        this.addToCart(productId);
      });
    });

    // Add to wishlist button
    document.querySelectorAll('[data-add-to-wishlist]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const productId = btn.getAttribute('data-add-to-wishlist');
        this.toggleWishlist(productId, btn);
      });
    });
  },

  // ============================================
  // QUANTITY SELECTOR
  // ============================================

  initQuantitySelector() {
    const selectors = document.querySelectorAll('.quantity-selector');

    selectors.forEach(selector => {
      const minusBtn = selector.querySelector('.quantity-btn.minus');
      const plusBtn = selector.querySelector('.quantity-btn.plus');
      const input = selector.querySelector('.quantity-input');

      if (!minusBtn || !plusBtn || !input) return;

      minusBtn.addEventListener('click', () => {
        const currentValue = parseInt(input.value) || 1;
        const min = parseInt(input.getAttribute('min')) || 1;
        if (currentValue > min) {
          input.value = currentValue - 1;
          input.dispatchEvent(new Event('change'));
        }
      });

      plusBtn.addEventListener('click', () => {
        const currentValue = parseInt(input.value) || 1;
        const max = parseInt(input.getAttribute('max')) || 999;
        if (currentValue < max) {
          input.value = currentValue + 1;
          input.dispatchEvent(new Event('change'));
        }
      });

      input.addEventListener('change', () => {
        const min = parseInt(input.getAttribute('min')) || 1;
        const max = parseInt(input.getAttribute('max')) || 999;
        let value = parseInt(input.value) || min;
        
        if (value < min) value = min;
        if (value > max) value = max;
        
        input.value = value;
      });
    });
  },

  // ============================================
  // COUNTDOWN TIMER
  // ============================================

  initCountdown() {
    const countdowns = document.querySelectorAll('.countdown');

    countdowns.forEach(countdown => {
      const endDate = countdown.getAttribute('data-end');
      if (!endDate) return;

      const updateCountdown = () => {
        const now = new Date().getTime();
        const end = new Date(endDate).getTime();
        const diff = end - now;

        if (diff <= 0) {
          countdown.innerHTML = '<span class="countdown-expired">Expired</span>';
          return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        const daysEl = countdown.querySelector('[data-days]');
        const hoursEl = countdown.querySelector('[data-hours]');
        const minutesEl = countdown.querySelector('[data-minutes]');
        const secondsEl = countdown.querySelector('[data-seconds]');

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
      };

      updateCountdown();
      setInterval(updateCountdown, 1000);
    });
  },

  // ============================================
  // SCROLL TO TOP
  // ============================================

  initScrollToTop() {
    const btn = document.querySelector('.scroll-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        btn.classList.add('show');
      } else {
        btn.classList.remove('show');
      }
    });

    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  },

  // ============================================
  // COLOR SWITCHER
  // ============================================

  initColorSwitcher() {
    const switcher = document.querySelector('.color-switcher');
    const toggle = document.querySelector('.color-switcher-toggle');
    const colors = document.querySelectorAll('.color-switcher-color');

    if (!switcher || !toggle) return;

    toggle.addEventListener('click', () => {
      switcher.classList.toggle('show');
    });

    colors.forEach(color => {
      color.addEventListener('click', () => {
        const scheme = color.getAttribute('data-color');
        
        // Update active state
        colors.forEach(c => c.classList.remove('active'));
        color.classList.add('active');

        // Apply color scheme
        document.documentElement.setAttribute('data-color-scheme', scheme);
        this.state.colorScheme = scheme;

        // Save preference
        localStorage.setItem('colorScheme', scheme);
      });
    });

    // Load saved preference
    const savedScheme = localStorage.getItem('colorScheme');
    if (savedScheme) {
      document.documentElement.setAttribute('data-color-scheme', savedScheme);
      this.state.colorScheme = savedScheme;
      const activeColor = document.querySelector(`.color-switcher-color[data-color="${savedScheme}"]`);
      if (activeColor) {
        colors.forEach(c => c.classList.remove('active'));
        activeColor.classList.add('active');
      }
    }

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!switcher.contains(e.target)) {
        switcher.classList.remove('show');
      }
    });
  },

  // ============================================
  // DARK MODE
  // ============================================

  initDarkMode() {
    const toggle = document.querySelector('.dark-mode-switch');
    if (!toggle) return;

    // Check for saved preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemDark)) {
      document.documentElement.setAttribute('data-theme', 'dark');
      toggle.classList.add('active');
      this.state.isDark = true;
    }

    toggle.addEventListener('click', () => {
      this.state.isDark = !this.state.isDark;
      
      if (this.state.isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggle.classList.add('active');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
        toggle.classList.remove('active');
        localStorage.setItem('theme', 'light');
      }
    });
  },

  // ============================================
  // RTL SUPPORT
  // ============================================

  initRTL() {
    const toggle = document.querySelector('.rtl-switch');
    if (!toggle) return;

    // Check for saved preference
    const savedRTL = localStorage.getItem('rtl');

    if (savedRTL === 'true') {
      document.documentElement.setAttribute('dir', 'rtl');
      this.state.isRTL = true;
      if (toggle) toggle.classList.add('active');
    }

    if (toggle) {
      toggle.addEventListener('click', () => {
        this.state.isRTL = !this.state.isRTL;
        
        if (this.state.isRTL) {
          document.documentElement.setAttribute('dir', 'rtl');
          localStorage.setItem('rtl', 'true');
          toggle.classList.add('active');
        } else {
          document.documentElement.setAttribute('dir', 'ltr');
          localStorage.setItem('rtl', 'false');
          toggle.classList.remove('active');
        }
      });
    }
  },

  // ============================================
  // SWIPER INITIALIZATION
  // ============================================

  initSwiper() {
    // Hero Slider
    const heroSlider = document.querySelector('.hero-slider .swiper');
    if (heroSlider && typeof Swiper !== 'undefined') {
      new Swiper(heroSlider, {
        loop: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.hero-slider .swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.hero-slider .swiper-button-next',
          prevEl: '.hero-slider .swiper-button-prev',
        },
        effect: 'fade',
        fadeEffect: {
          crossFade: true
        },
      });
    }

    // Product Slider
    const productSliders = document.querySelectorAll('.product-slider .swiper');
    productSliders.forEach(slider => {
      if (typeof Swiper !== 'undefined') {
        new Swiper(slider, {
          slidesPerView: 2,
          spaceBetween: 16,
          breakpoints: {
            576: { slidesPerView: 2, spaceBetween: 16 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            992: { slidesPerView: 4, spaceBetween: 24 },
            1200: { slidesPerView: 5, spaceBetween: 24 },
          },
          navigation: {
            nextEl: slider.closest('.product-slider').querySelector('.swiper-button-next'),
            prevEl: slider.closest('.product-slider').querySelector('.swiper-button-prev'),
          },
        });
      }
    });

    // Testimonial Slider
    const testimonialSlider = document.querySelector('.testimonial-slider .swiper');
    if (testimonialSlider && typeof Swiper !== 'undefined') {
      new Swiper(testimonialSlider, {
        slidesPerView: 1,
        spaceBetween: 24,
        breakpoints: {
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
        },
        pagination: {
          el: '.testimonial-slider .swiper-pagination',
          clickable: true,
        },
      });
    }

    // Quick View Gallery
    const quickViewGallery = document.querySelector('.quick-view-gallery .swiper');
    if (quickViewGallery && typeof Swiper !== 'undefined') {
      const thumbs = document.querySelector('.quick-view-thumbnails .swiper');
      const thumbsSwiper = thumbs ? new Swiper(thumbs, {
        spaceBetween: 10,
        slidesPerView: 4,
        freeMode: true,
        watchSlidesProgress: true,
      }) : null;

      new Swiper(quickViewGallery, {
        spaceBetween: 10,
        navigation: {
          nextEl: '.quick-view-gallery .swiper-button-next',
          prevEl: '.quick-view-gallery .swiper-button-prev',
        },
        thumbs: {
          swiper: thumbsSwiper,
        },
      });
    }
  },

  // ============================================
  // LAZY LOADING
  // ============================================

  initLazyLoad() {
    const lazyImages = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            img.classList.add('loaded');
            observer.unobserve(img);
          }
        });
      }, {
        rootMargin: '50px 0px',
        threshold: 0.01
      });

      lazyImages.forEach(img => imageObserver.observe(img));
    } else {
      // Fallback for older browsers
      lazyImages.forEach(img => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
    }
  },

  // ============================================
  // FORM VALIDATION
  // ============================================

  initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');

    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        let isValid = true;
        const inputs = form.querySelectorAll('[required]');

        inputs.forEach(input => {
          const value = input.value.trim();
          const errorEl = input.parentElement.querySelector('.invalid-feedback');

          // Remove previous error
          input.classList.remove('is-invalid');
          if (errorEl) errorEl.style.display = 'none';

          // Check if empty
          if (!value) {
            isValid = false;
            input.classList.add('is-invalid');
            if (errorEl) {
              errorEl.textContent = input.getAttribute('data-error') || 'This field is required';
              errorEl.style.display = 'block';
            }
          }

          // Email validation
          if (input.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
              isValid = false;
              input.classList.add('is-invalid');
              if (errorEl) {
                errorEl.textContent = 'Please enter a valid email address';
                errorEl.style.display = 'block';
              }
            }
          }

          // Password confirmation
          if (input.getAttribute('data-match')) {
            const matchInput = form.querySelector(input.getAttribute('data-match'));
            if (matchInput && value !== matchInput.value) {
              isValid = false;
              input.classList.add('is-invalid');
              if (errorEl) {
                errorEl.textContent = 'Passwords do not match';
                errorEl.style.display = 'block';
              }
            }
          }
        });

        if (!isValid) {
          e.preventDefault();
        }
      });

      // Real-time validation
      form.querySelectorAll('input, textarea, select').forEach(input => {
        input.addEventListener('blur', () => {
          if (input.hasAttribute('required') && !input.value.trim()) {
            input.classList.add('is-invalid');
          } else {
            input.classList.remove('is-invalid');
          }
        });
      });
    });
  },

  // ============================================
  // TOAST NOTIFICATIONS
  // ============================================

  initToasts() {
    // Create toast container if not exists
    if (!document.querySelector('.toast-container')) {
      const container = document.createElement('div');
      container.className = 'toast-container top-right';
      document.body.appendChild(container);
    }
  },

  showToast(message, type = 'info', duration = 3000) {
    const container = document.querySelector('.toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
      success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
      danger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
      warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
      info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
    };

    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <div class="toast-content">
        <p class="toast-message">${message}</p>
      </div>
      <button class="toast-close">&times;</button>
    `;

    container.appendChild(toast);

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.remove();
    });

    // Auto remove
    setTimeout(() => {
      toast.style.animation = 'toastSlideOut 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // ============================================
  // SEARCH
  // ============================================

  initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchResults = document.querySelector('.search-results');

    if (!searchInput) return;

    let debounceTimer;

    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const query = searchInput.value.trim();
        if (query.length >= 2) {
          this.performSearch(query);
        } else if (searchResults) {
          searchResults.innerHTML = '';
          searchResults.classList.remove('show');
        }
      }, 300);
    });

    // Close search results on outside click
    document.addEventListener('click', (e) => {
      if (searchResults && !searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.remove('show');
      }
    });
  },

  performSearch(query) {
    // This would typically make an API call
    // For demo purposes, we'll just show a message
    const searchResults = document.querySelector('.search-results');
    if (searchResults) {
      searchResults.innerHTML = `
        <div class="search-result-item">
          <p>Searching for "${query}"...</p>
        </div>
      `;
      searchResults.classList.add('show');
    }
  },

  // ============================================
  // CART
  // ============================================

  initCart() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.state.cart = JSON.parse(savedCart);
      this.updateCartUI();
    }
  },

  addToCart(productId, quantity = 1) {
    const existingItem = this.state.cart.find(item => item.id === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.state.cart.push({ id: productId, quantity });
    }

    this.saveCart();
    this.updateCartUI();
    this.showToast('Product added to cart!', 'success');
  },

  removeFromCart(productId) {
    this.state.cart = this.state.cart.filter(item => item.id !== productId);
    this.saveCart();
    this.updateCartUI();
    this.showToast('Product removed from cart', 'info');
  },

  updateCartQuantity(productId, quantity) {
    const item = this.state.cart.find(item => item.id === productId);
    if (item) {
      item.quantity = quantity;
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        this.saveCart();
        this.updateCartUI();
      }
    }
  },

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.state.cart));
  },

  updateCartUI() {
    const cartCount = document.querySelectorAll('.cart-count');
    const totalItems = this.state.cart.reduce((sum, item) => sum + item.quantity, 0);

    cartCount.forEach(el => {
      el.textContent = totalItems;
      el.style.display = totalItems > 0 ? 'flex' : 'none';
    });
  },

  // ============================================
  // WISHLIST
  // ============================================

  initWishlist() {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
      this.state.wishlist = JSON.parse(savedWishlist);
      this.updateWishlistUI();
    }
  },

  toggleWishlist(productId, button) {
    const index = this.state.wishlist.indexOf(productId);
    
    if (index > -1) {
      this.state.wishlist.splice(index, 1);
      if (button) button.classList.remove('active');
      this.showToast('Removed from wishlist', 'info');
    } else {
      this.state.wishlist.push(productId);
      if (button) button.classList.add('active');
      this.showToast('Added to wishlist!', 'success');
    }

    localStorage.setItem('wishlist', JSON.stringify(this.state.wishlist));
    this.updateWishlistUI();
  },

  updateWishlistUI() {
    const wishlistCount = document.querySelectorAll('.wishlist-count');
    const count = this.state.wishlist.length;

    wishlistCount.forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });

    // Update button states
    document.querySelectorAll('[data-add-to-wishlist]').forEach(btn => {
      const productId = btn.getAttribute('data-add-to-wishlist');
      if (this.state.wishlist.includes(productId)) {
        btn.classList.add('active');
      }
    });
  },

  // ============================================
  // QUICK VIEW
  // ============================================

  initQuickView() {
    // Quick view modal is handled by modals
  },

  openQuickView(productId) {
    // This would typically fetch product data
    // For demo, we'll just open the modal
    this.openModal('quickViewModal');
  },

  // ============================================
  // PRICE RANGE SLIDER
  // ============================================

  initPriceRange() {
    const priceRange = document.querySelector('.price-range');
    if (!priceRange) return;

    const minInput = priceRange.querySelector('[data-min]');
    const maxInput = priceRange.querySelector('[data-max]');
    const slider = priceRange.querySelector('.price-slider');

    if (!minInput || !maxInput) return;

    // Simple range implementation
    // For more advanced features, use a library like noUiSlider
    const updateRange = () => {
      const min = parseInt(minInput.value) || 0;
      const max = parseInt(maxInput.value) || 1000;
      
      // Update display
      const display = priceRange.querySelector('.price-display');
      if (display) {
        display.textContent = `$${min} - $${max}`;
      }
    };

    minInput.addEventListener('input', updateRange);
    maxInput.addEventListener('input', updateRange);
  },

  // ============================================
  // PRODUCT GALLERY
  // ============================================

  initProductGallery() {
    const gallery = document.querySelector('.product-gallery');
    if (!gallery) return;

    const mainImage = gallery.querySelector('.product-main-image img');
    const thumbnails = gallery.querySelectorAll('.product-thumbnail');

    thumbnails.forEach(thumb => {
      thumb.addEventListener('click', () => {
        const src = thumb.getAttribute('data-image') || thumb.querySelector('img').src;
        
        // Update main image
        if (mainImage) {
          mainImage.src = src;
        }

        // Update active state
        thumbnails.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });

    // Image zoom on hover
    if (mainImage) {
      const zoomContainer = mainImage.closest('.product-main-image');
      if (zoomContainer) {
        zoomContainer.addEventListener('mousemove', (e) => {
          const rect = zoomContainer.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          mainImage.style.transformOrigin = `${x}% ${y}%`;
        });

        zoomContainer.addEventListener('mouseenter', () => {
          mainImage.style.transform = 'scale(1.5)';
        });

        zoomContainer.addEventListener('mouseleave', () => {
          mainImage.style.transform = 'scale(1)';
        });
      }
    }
  },

  // ============================================
  // STICKY SIDEBAR
  // ============================================

  initStickySidebar() {
    const sidebar = document.querySelector('.sticky-sidebar');
    if (!sidebar) return;

    const sidebarParent = sidebar.parentElement;
    let lastScrollTop = 0;

    const updateSidebar = () => {
      const parentRect = sidebarParent.getBoundingClientRect();
      const sidebarHeight = sidebar.offsetHeight;
      const windowHeight = window.innerHeight;
      const scrollTop = window.pageYOffset;

      if (sidebarHeight < windowHeight) {
        if (parentRect.top < 0) {
          sidebar.style.position = 'fixed';
          sidebar.style.top = '20px';
          sidebar.style.width = `${sidebarParent.offsetWidth}px`;
        } else {
          sidebar.style.position = '';
          sidebar.style.top = '';
          sidebar.style.width = '';
        }
      }
    };

    window.addEventListener('scroll', updateSidebar);
    window.addEventListener('resize', updateSidebar);
  },
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

const Utils = {
  // Debounce function
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function
  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Format currency
  formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  },

  // Format number
  formatNumber(num) {
    return new Intl.NumberFormat('en-US').format(num);
  },

  // Get URL parameter
  getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  },

  // Set URL parameter
  setUrlParam(param, value) {
    const url = new URL(window.location);
    url.searchParams.set(param, value);
    window.history.pushState({}, '', url);
  },

  // Copy to clipboard
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.error('Failed to copy:', err);
      return false;
    }
  },

  // Check if element is in viewport
  isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  },

  // Smooth scroll to element
  scrollTo(element, offset = 0) {
    const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  },
};

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ShopMax, Utils };
}
  
// Mobile Search  
document.addEventListener('DOMContentLoaded', function() {  
  var mobileSearchBtn = document.getElementById('mobileSearchBtn');  
  var mobileSearchBar = document.getElementById('mobileSearchBar');  
  var mobileSearchClose = document.getElementById('mobileSearchClose');  
  
  if (mobileSearchBtn && mobileSearchBar) { 
    mobileSearchBtn.addEventListener('click', function() { 
      mobileSearchBar.classList.add('active'); 
      mobileSearchBar.querySelector('input').focus(); 
    }); 
    
    if (mobileSearchClose) { 
      mobileSearchClose.addEventListener('click', function() { 
        mobileSearchBar.classList.remove('active'); 
      }); 
    } 
  } 
});

// Lazy Loading Images
document.addEventListener('DOMContentLoaded', function() {
  const lazyImages = document.querySelectorAll('img[src*="unsplash"], img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        img.classList.add('lazy-loaded');
        observer.unobserve(img);
      }
    });
  }, {
    rootMargin: '50px 0px',
    threshold: 0.01
  });
  
  lazyImages.forEach(img => {
    imageObserver.observe(img);
  });
});

// Shop Sidebar Mobile Toggle
document.addEventListener('DOMContentLoaded', function() {
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebarClose = document.getElementById('sidebarClose');
  const shopSidebar = document.querySelector('.shop-sidebar');
  
  if (sidebarToggle && shopSidebar) {
    sidebarToggle.addEventListener('click', function() {
      shopSidebar.classList.toggle('mobile-open');
      if (sidebarClose) {
        sidebarClose.style.display = shopSidebar.classList.contains('mobile-open') ? 'flex' : 'none';
      }
    });
    
    if (sidebarClose) {
      sidebarClose.addEventListener('click', function() {
        shopSidebar.classList.remove('mobile-open');
        this.style.display = 'none';
      });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
      if (shopSidebar.classList.contains('mobile-open')) {
        const sidebarContent = shopSidebar.querySelector('.col-lg-3');
        if (sidebarContent && !sidebarContent.contains(e.target) && !sidebarToggle.contains(e.target)) {
          shopSidebar.classList.remove('mobile-open');
          if (sidebarClose) {
            sidebarClose.style.display = 'none';
          }
        }
      }
    });
  }
  
  // Color option selection
  const colorOptions = document.querySelectorAll('.color-option');
  colorOptions.forEach(option => {
    option.addEventListener('click', function() {
      this.classList.toggle('active');
    });
  });
  
  // Size option selection
  const sizeOptions = document.querySelectorAll('.size-option');
  sizeOptions.forEach(option => {
    option.addEventListener('click', function() {
      this.classList.toggle('active');
    });
  });
});
