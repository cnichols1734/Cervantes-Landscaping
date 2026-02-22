// Loading bar
const loadingBar = document.getElementById('loadingBar');
if (loadingBar) {
  loadingBar.classList.add('active');
  window.addEventListener('load', () => {
    loadingBar.classList.remove('active');
    loadingBar.classList.add('done');
    setTimeout(() => loadingBar.classList.add('hidden'), 500);
  });
}

// Mobile navigation
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');

if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });
  
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// Header scroll state
const header = document.getElementById('siteHeader');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.pageYOffset > 60);
  }, { passive: true });
}

// Scroll reveal
function setupReveal() {
  const revealSelectors = [
    '.section-header',
    '.service-card',
    '.about-content h2',
    '.about-lead',
    '.about-pull-quote',
    '.about-values',
    '.reviews-header',
    '.review',
    '.reviews-themes',
    '.location-info h2',
    '.hours',
    '.location-links',
    '.contact-text',
    '.contact-form'
  ];

  revealSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => el.classList.add('reveal'));
  });

  // Stagger delays
  document.querySelectorAll('.service-card.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.06}s`;
  });
  
  document.querySelectorAll('.review.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerOffset = 72;
      const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  });
});

// Contact form
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm && formSuccess) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('contactName');
    const phone = document.getElementById('contactPhone');
    
    if (!name.value.trim()) {
      name.focus();
      return;
    }
    
    if (!phone.value.trim()) {
      phone.focus();
      return;
    }
    
    formSuccess.classList.add('visible');
    contactForm.reset();
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    setTimeout(() => {
      formSuccess.classList.remove('visible');
    }, 8000);
  });
}

// Phone number auto-formatting
const phoneInput = document.getElementById('contactPhone');
if (phoneInput) {
  phoneInput.addEventListener('input', function() {
    const x = this.value.replace(/\D/g, '').substring(0, 10);
    let formatted = '';
    
    if (x.length > 0) {
      formatted = '(' + x.substring(0, 3);
    }
    
    if (x.length >= 3) {
      formatted += ') ' + x.substring(3, 6);
    }
    
    if (x.length >= 6) {
      formatted += '-' + x.substring(6, 10);
    }
    
    this.value = formatted;
  });
}

// Initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupReveal);
} else {
  setupReveal();
}
