/* ============================================
   GreenLeaf Properties — JavaScript
   Navigation, scroll animations, counters,
   view toggle, FAQ accordion, form handling
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ========== NAVBAR SCROLL ==========
  const navbar = document.getElementById('navbar');
  if (navbar && !navbar.classList.contains('scrolled')) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ========== MOBILE MENU ==========
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ========== SCROLL REVEAL ==========
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ========== COUNTER ANIMATION ==========
  const statNumbers = document.querySelectorAll('.hero-stat-number[data-count]');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const suffix = target >= 100 ? '+' : '+';
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      if (target >= 1000) {
        element.textContent = Math.floor(current).toLocaleString() + suffix;
      } else {
        element.textContent = Math.floor(current) + suffix;
      }
    }, 30);
  }

  // ========== GRID / LIST VIEW TOGGLE ==========
  const gridViewBtn = document.getElementById('gridView');
  const listViewBtn = document.getElementById('listView');
  const propertyGrid = document.getElementById('propertyGrid');

  if (gridViewBtn && listViewBtn && propertyGrid) {
    gridViewBtn.addEventListener('click', () => {
      propertyGrid.classList.remove('property-list');
      propertyGrid.style.gridTemplateColumns = 'repeat(3, 1fr)';
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
      
      // Hide descriptions in grid view
      propertyGrid.querySelectorAll('.property-card-description').forEach(desc => {
        desc.style.display = 'none';
      });
    });

    listViewBtn.addEventListener('click', () => {
      propertyGrid.classList.add('property-list');
      propertyGrid.style.gridTemplateColumns = '1fr';
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');

      // Show descriptions in list view
      propertyGrid.querySelectorAll('.property-card-description').forEach(desc => {
        desc.style.display = 'block';
      });
    });
  }

  // ========== SEARCH BUTTON ==========
  const searchBtn = document.getElementById('searchBtn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      window.location.href = 'properties.html';
    });
  }

  // ========== SCHEDULE VIEWING BUTTON ==========
  const scheduleBtn = document.getElementById('scheduleBtn');
  if (scheduleBtn) {
    scheduleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const originalText = scheduleBtn.textContent;
      scheduleBtn.textContent = '✓ Request Sent!';
      scheduleBtn.style.background = '#059669';
      
      setTimeout(() => {
        scheduleBtn.textContent = originalText;
        scheduleBtn.style.background = '';
      }, 3000);
    });
  }

  // ========== CONTACT FORM ==========
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = '✓ Message Sent Successfully!';
      btn.style.background = '#059669';
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        contactForm.reset();
      }, 3000);
    });
  }

  // ========== SMOOTH SCROLL ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const navHeight = navbar ? navbar.offsetHeight : 80;
        window.scrollTo({
          top: target.offsetTop - navHeight,
          behavior: 'smooth'
        });
      }
    });
  });

  // ========== PROPERTY CARD HOVER EFFECTS ==========
  const propertyCards = document.querySelectorAll('.property-card');
  propertyCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });

  // ========== HERO PARALLAX (Home Page) ==========
  const heroImg = document.querySelector('.hero-bg img');
  if (heroImg && document.querySelector('.hero')) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroImg.style.transform = `translateY(${scrolled * 0.25}px) scale(1.1)`;
      }
    });
  }

});

// ========== FAQ ACCORDION (Global function) ==========
function toggleFaq(element) {
  const faqItem = element.parentElement;
  const isActive = faqItem.classList.contains('active');
  
  // Close all FAQ items
  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Toggle the clicked one
  if (!isActive) {
    faqItem.classList.add('active');
  }
}
