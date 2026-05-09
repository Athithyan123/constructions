// ===== MORNING STAR INFRA PROJECTS — MAIN JS =====

document.addEventListener('DOMContentLoaded', () => {

  // ---- HEADER SCROLL ----
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ---- HAMBURGER / MOBILE MENU ----
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if(hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ---- SMOOTH SCROLL ----
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const targetId = a.getAttribute('href');
      if(targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- SCROLL REVEAL ANIMATIONS ----
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('reveal-visible');
        observer.unobserve(e.target);
      }
    });
  }, observerOptions);

  // Observe elements with reveal classes
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  revealElements.forEach(el => observer.observe(el));

  // ---- ACTIVE NAV HIGHLIGHT ON SCROLL ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 150) current = sec.id;
    });
    
    navLinks.forEach(a => {
      if (!a.classList.contains('btn-quote-nav') && !a.classList.contains('mobile-quote-link')) {
        a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
      }
    });
  }, { passive: true });

  // ---- QUOTE FORM SUBMIT ----
  const form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function handleQuoteSubmit(e) {
      e.preventDefault();
      const success = document.getElementById('form-success');
      const btn = document.querySelector('.form-submit');

      // Button loading state
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // Simulate sending (replace with real backend/emailjs call)
      setTimeout(() => {
        form.reset();
        success.style.display = 'block';
        btn.textContent = 'Submit Request';
        btn.disabled = false;
        
        // Scroll success message into view smoothly
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Hide after 6 seconds
        setTimeout(() => {
          success.style.display = 'none';
        }, 6000);
      }, 1000);
    });
  }
});
