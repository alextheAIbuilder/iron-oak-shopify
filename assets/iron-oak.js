/* ============================================
   IRON & OAK — Theme JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initCartDrawer();
  initProductPage();
  initScrollAnimations();
});

/* --- Sticky Header --- */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 60);
    lastScroll = y;
  }, { passive: true });
}

/* --- Mobile Menu --- */
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
  });
}

/* --- Cart Drawer --- */
function initCartDrawer() {
  const overlay = document.querySelector('.cart-drawer-overlay');
  const drawer = document.querySelector('.cart-drawer');
  const openBtns = document.querySelectorAll('[data-cart-toggle]');
  const closeBtns = document.querySelectorAll('[data-cart-close]');

  if (!drawer) return;

  function openCart() {
    drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  openBtns.forEach(btn => btn.addEventListener('click', openCart));
  closeBtns.forEach(btn => btn.addEventListener('click', closeCart));
  if (overlay) overlay.addEventListener('click', closeCart);
}

/* --- Product Page --- */
function initProductPage() {
  // Thumbnail gallery
  const thumbs = document.querySelectorAll('.product-thumbnails button');
  const mainImage = document.querySelector('.product-main-image img');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      if (mainImage) {
        mainImage.src = thumb.dataset.src;
        mainImage.srcset = thumb.dataset.srcset || '';
      }
    });
  });

  // Variant selector
  const variantOptions = document.querySelectorAll('.variant-option');
  variantOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      const group = opt.closest('.variant-picker');
      group.querySelectorAll('.variant-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });

  // Quantity
  const qtyInput = document.querySelector('.quantity-selector input');
  const qtyMinus = document.querySelector('[data-qty-minus]');
  const qtyPlus = document.querySelector('[data-qty-plus]');

  if (qtyInput) {
    qtyMinus?.addEventListener('click', () => {
      const val = parseInt(qtyInput.value) || 1;
      qtyInput.value = Math.max(1, val - 1);
    });
    qtyPlus?.addEventListener('click', () => {
      const val = parseInt(qtyInput.value) || 1;
      qtyInput.value = val + 1;
    });
  }
}

/* --- Scroll Animations --- */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}

/* --- AJAX Cart --- */
async function addToCart(formData) {
  try {
    const res = await fetch('/cart/add.js', {
      method: 'POST',
      body: formData,
    });
    const item = await res.json();
    updateCartDrawer();
    openCartDrawer();
    return item;
  } catch (err) {
    console.error('Add to cart failed:', err);
  }
}

async function updateCartDrawer() {
  try {
    const res = await fetch('/cart.js');
    const cart = await res.json();
    const countEls = document.querySelectorAll('.cart-count');
    countEls.forEach(el => {
      el.textContent = cart.item_count;
      el.style.display = cart.item_count > 0 ? 'flex' : 'none';
    });
  } catch (err) {
    console.error('Cart update failed:', err);
  }
}

function openCartDrawer() {
  const drawer = document.querySelector('.cart-drawer');
  const overlay = document.querySelector('.cart-drawer-overlay');
  if (drawer) drawer.classList.add('open');
  if (overlay) overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
