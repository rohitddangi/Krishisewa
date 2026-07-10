/* ============================================================
   MOHIT KRISHI SEWA KENDRA — Premium Agriculture Website
   Complete Redesign 2026 — JavaScript Interactivity
   ============================================================ */

// Initialize Vercel Web Analytics
import { inject } from '@vercel/analytics';
inject();

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ============================================================
  // 1. LOADING SCREEN
  // ============================================================
  const loadingScreen = document.getElementById('loadingScreen');
  const loaderBar = document.getElementById('loaderBar');
  const loaderPercent = document.getElementById('loaderPercent');
  let loadProgress = 0;

  const loadInterval = setInterval(() => {
    loadProgress += Math.random() * 15 + 5;
    if (loadProgress >= 100) {
      loadProgress = 100;
      clearInterval(loadInterval);
      setTimeout(() => {
        if (loadingScreen) {
          loadingScreen.classList.add('hidden');
        }
        document.body.classList.remove('loading');
        animateHero();
      }, 500);
    }
    if (loaderBar) {
      loaderBar.style.width = loadProgress + '%';
    }
    if (loaderPercent) {
      loaderPercent.textContent = Math.floor(loadProgress) + '%';
    }
  }, 100);

  // Fallback: hide loader after 3 seconds max
  setTimeout(() => {
    clearInterval(loadInterval);
    if (loaderBar) {
      loaderBar.style.width = '100%';
    }
    if (loaderPercent) {
      loaderPercent.textContent = '100%';
    }
    setTimeout(() => {
      if (loadingScreen) {
        loadingScreen.classList.add('hidden');
      }
      document.body.classList.remove('loading');
      animateHero();
    }, 300);
  }, 3000);

  // ============================================================
  // 2. HERO ANIMATIONS (Fade-in & Scale)
  // ============================================================
  function animateHero() {
    const heroContent = document.querySelector('.hero-content');
    const heroRight = document.querySelector('.hero-right');
    if (heroContent) {
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateY(0)';
    }
    if (heroRight) {
      setTimeout(() => {
        heroRight.style.opacity = '1';
        heroRight.style.transform = 'translateY(0)';
      }, 200);
    }
  }

  // Set initial states for transition entry
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    heroContent.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  }

  const heroRight = document.querySelector('.hero-right');
  if (heroRight) {
    heroRight.style.opacity = '0';
    heroRight.style.transform = 'translateY(30px)';
    heroRight.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  }

  // ============================================================
  // 3. SCROLL PROGRESS BAR
  // ============================================================
  const scrollProgress = document.getElementById('scrollProgress');

  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = scrollPercent + '%';
  }

  // ============================================================
  // 4. NAVBAR SCROLL & ACTIVE LAYER
  // ============================================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.navbar-link');
  const sections = document.querySelectorAll('section[id]');

  function updateNavbar() {
    if (!navbar) return;
    const scrollY = window.scrollY;

    // Toggle transparency
    if (scrollY > 50) {
      navbar.classList.remove('transparent');
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.add('transparent');
      navbar.classList.remove('scrolled');
    }

    // Dynamic active state based on viewport position
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === currentSection) {
        link.classList.add('active');
      }
    });
  }

  // ============================================================
  // 5. BACK TO TOP BUTTON
  // ============================================================
  const backToTop = document.getElementById('backToTop');

  function updateBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // 6. SCROLL LISTENERS (rAF optimization)
  // ============================================================
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateScrollProgress();
        updateNavbar();
        updateBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Initial runs
  updateScrollProgress();
  updateNavbar();
  updateBackToTop();

  // ============================================================
  // 7. MOBILE MENU DRAWER
  // ============================================================
  const hamburger = document.getElementById('navHamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileLinks = document.querySelectorAll('.mobile-menu-link');

  function toggleMobileMenu() {
    if (!hamburger || !mobileMenu || !mobileOverlay) return;
    const isOpen = !mobileMenu.classList.contains('active');
    hamburger.classList.toggle('active', isOpen);
    mobileMenu.classList.toggle('active', isOpen);
    mobileOverlay.classList.toggle('active', isOpen);
    document.body.classList.toggle('no-scroll', isOpen);
  }

  function closeMobileMenu() {
    if (!hamburger || !mobileMenu || !mobileOverlay) return;
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }

  if (hamburger) hamburger.addEventListener('click', toggleMobileMenu);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);
  if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

  // ============================================================
  // 8. THEME TOGGLE (DARK MODE)
  // ============================================================
  const themeToggles = document.querySelectorAll('.theme-toggle');
  const html = document.documentElement;

  const savedTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  updateThemeIcons(savedTheme);

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });

  function updateThemeIcons(theme) {
    themeToggles.forEach(toggle => {
      const lightIcon = toggle.querySelector('.theme-icon-light');
      const darkIcon = toggle.querySelector('.theme-icon-dark');
      if (lightIcon && darkIcon) {
        if (theme === 'dark') {
          lightIcon.style.display = 'none';
          darkIcon.style.display = 'block';
        } else {
          lightIcon.style.display = 'block';
          darkIcon.style.display = 'none';
        }
      }
    });
  }

  // ============================================================
  // 9. SCROLL REVEAL (IntersectionObserver)
  // ============================================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ============================================================
  // 10. ANIMATED COUNTERS
  // ============================================================
  const counters = document.querySelectorAll('.hero-stat-number');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.4 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) counterObserver.observe(heroStats);

  function animateCounters() {
    counters.forEach(counter => {
      const rawCount = counter.getAttribute('data-count');
      const target = parseFloat(rawCount);
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 1800;
      const start = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // Cubic ease out
        const current = eased * target;

        const num = Math.floor(current);
        if (num >= 1000) {
          counter.textContent = num.toLocaleString('en-IN') + suffix;
        } else {
          counter.textContent = num + suffix;
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString('en-IN') + suffix;
        }
      }
      requestAnimationFrame(updateCounter);
    });
  }

  // ============================================================
  // 11. PRODUCT FILTERING & SEARCH
  // ============================================================
  const productSearch = document.getElementById('productSearch');
  const productFilters = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  let activeFilter = 'all';

  productFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      productFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      filterProducts();
    });
  });

  if (productSearch) {
    productSearch.addEventListener('input', filterProducts);
  }

  function filterProducts() {
    const searchTerm = productSearch ? productSearch.value.toLowerCase().trim() : '';

    productCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const title = card.querySelector('.product-card-title').textContent.toLowerCase();
      const desc = card.querySelector('.product-card-desc').textContent.toLowerCase();

      const matchesFilter = activeFilter === 'all' || category === activeFilter;
      const matchesSearch = !searchTerm || title.includes(searchTerm) || desc.includes(searchTerm);

      if (matchesFilter && matchesSearch) {
        card.style.display = '';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
          if (card.style.opacity === '0') {
            card.style.display = 'none';
          }
        }, 250);
      }
    });
  }

  // ============================================================
  // 12. TESTIMONIAL SLIDER
  // ============================================================
  const testimonialsTrack = document.getElementById('testimonialsTrack');
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  const dots = document.querySelectorAll('.testimonial-dot');

  let currentSlide = 0;
  let slideInterval;
  const totalSlides = testimonialSlides.length;

  function goToSlide(index) {
    if (!testimonialsTrack) return;
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
    testimonialsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoSlide();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.getAttribute('data-slide')));
      resetAutoSlide();
    });
  });

  function startAutoSlide() {
    if (totalSlides > 1) {
      slideInterval = setInterval(nextSlide, 5000);
    }
  }

  function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
  }

  startAutoSlide();

  // Touch controls for slider
  let touchStartX = 0;
  let touchEndX = 0;
  const testimonialsWrapper = document.querySelector('.testimonials-wrapper');

  if (testimonialsWrapper) {
    testimonialsWrapper.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    testimonialsWrapper.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
        resetAutoSlide();
      }
    }, { passive: true });
  }

  // ============================================================
  // 13. GALLERY LIGHTBOX
  // ============================================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.getAttribute('data-img');
      const imgAlt = item.querySelector('img').getAttribute('alt');
      if (lightbox && lightboxImg) {
        lightboxImg.src = imgSrc;
        lightboxImg.alt = imgAlt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeMobileMenu();
    }
  });

  // ============================================================
  // 14. FAQ ACCORDION
  // ============================================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const content = item.querySelector('.faq-answer-content');

    if (question && answer && content) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherAnswer = otherItem.querySelector('.faq-answer');
            if (otherAnswer) otherAnswer.style.maxHeight = '0';
          }
        });

        // Toggle current
        if (isActive) {
          item.classList.remove('active');
          answer.style.maxHeight = '0';
        } else {
          item.classList.add('active');
          answer.style.maxHeight = content.scrollHeight + 24 + 'px';
        }
      });

      question.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          question.click();
        }
      });
    }
  });

  // ============================================================
  // 15. CONTACT FORM TO WHATSAPP
  // ============================================================
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !phone || !message) {
        alert('कृपया सभी आवश्यक विवरण दर्ज करें।');
        return;
      }

      const whatsappMessage = encodeURIComponent(
        `🌾 *नया परामर्श अनुरोध - मोहित कृषि सेवा केंद्र*\n\n` +
        `👤 *किसान का नाम:* ${name}\n` +
        `📞 *संपर्क मोबाइल:* ${phone}\n` +
        `💬 *समस्या/पूछताछ विवरण:* ${message}\n\n` +
        `_यह संदेश कृषि वेबसाइट से भेजा गया है_`
      );

      window.open(`https://wa.me/917389192935?text=${whatsappMessage}`, '_blank');
      contactForm.reset();
    });
  }

  // ============================================================
  // 16. BUTTON RIPPLE EFFECT
  // ============================================================
  document.querySelectorAll('.btn, .form-submit, .filter-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');

      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // ============================================================
  // 17. DYNAMIC CURRENT SEASON CROP CARD GENERATION
  // ============================================================
  const seasonalCropsData = [
    {
      id: 'kharif',
      name: 'खरीफ सीजन (Kharif)',
      period: 'जून – अक्टूबर (बरसात का मौसम)',
      emoji: '🌧️',
      months: [6, 7, 8, 9, 10],
      badge: '🌧️ मानसून फसलें',
      crops: [
        { name: 'सोयाबीन (Soybean)', info: 'बोनी का समय: जून-जुलाई | कटाई: अक्टूबर-नवंबर. प्रोटीन व तेल से भरपूर पीला सोना।' },
        { name: 'मक्का (Maize)', info: 'बोनी का समय: जून-जुलाई | कटाई: सितंबर-अक्टूबर. उच्च पोषण व बंपर पैदावार देने वाली फसल।' },
        { name: 'धान / चावल (Rice)', info: 'बोनी का समय: जून-जुलाई | कटाई: नवंबर-दिसंबर. उच्च अंकुरण और उत्तम संकर किस्में।' },
        { name: 'तुअर / अरहर (Tuur)', info: 'बोनी का समय: जून | कटाई: दिसंबर-जनवरी. महत्वपूर्ण दलहनी फसल, पानी की कम जरूरत।' }
      ]
    },
    {
      id: 'rabi',
      name: 'रबी सीजन (Rabi)',
      period: 'नवंबर – मार्च (सर्दी का मौसम)',
      emoji: '❄️',
      months: [11, 12, 1, 2, 3],
      badge: '❄️ शीतकालीन फसलें',
      crops: [
        { name: 'गेहूँ (Wheat)', info: 'बोनी का समय: अक्टूबर-नवंबर | कटाई: मार्च-अप्रैल. प्रीमियम शरबती व लोक-1 किस्में।' },
        { name: 'चना (Gram)', info: 'बोनी का समय: अक्टूबर-नवंबर | कटाई: फरवरी-मार्च. कम सिंचाई में सर्वोत्तम लाभ देने वाली दाल फसल।' },
        { name: 'सरसों (Mustard)', info: 'बोनी का समय: सितंबर-अक्टूबर | कटाई: जनवरी-फरवरी. तिलहन की रानी, अत्यधिक मुनाफा प्रदाता।' },
        { name: 'मटर (Peas)', info: 'बोनी का समय: अक्टूबर-नवंबर | कटाई: जनवरी-फरवरी. बाजार में अच्छी मांग वाली सब्जी व अनाज फसल।' }
      ]
    },
    {
      id: 'zaid',
      name: 'जायद सीजन (Zaid)',
      period: 'मार्च – जून (गर्मी का मौसम)',
      emoji: '☀️',
      months: [4, 5],
      badge: '☀️ ग्रीष्मकालीन फसलें',
      crops: [
        { name: 'मूंग (Moong)', info: 'बोनी का समय: मार्च-अप्रैल | कटाई: मई-जून. गर्मी में मात्र 60 दिन में तैयार होने वाली दलहन फसल।' },
        { name: 'तरबूज (Watermelon)', info: 'बोनी का समय: फरवरी-मार्च | कटाई: मई-जून. पानी से भरपूर ग्रीष्मकालीन नगदी फल फसल।' },
        { name: 'खीरा / ककड़ी (Cucumber)', info: 'बोनी का समय: फरवरी-मार्च | कटाई: अप्रैल-मई. कम समय व कम पानी में सलाद हेतु सर्वोत्तम।' },
        { name: 'सब्जियां (Vegetables)', info: 'बोनी का समय: फरवरी-मार्च | कटाई: मई-जून. लौकी, गिलकी, कद्दू व अन्य लतावर्गीय फसलें।' }
      ]
    }
  ];

  function renderSeasonalCrops() {
    const container = document.getElementById('seasonalCropsContainer');
    if (!container) return;

    // Get current month (1-12)
    const currentMonth = new Date().getMonth() + 1;
    let activeSeasonId = 'kharif';

    // Match season based on current month
    if (currentMonth >= 6 && currentMonth <= 10) {
      activeSeasonId = 'kharif';
    } else if (currentMonth >= 11 || currentMonth <= 3) {
      activeSeasonId = 'rabi';
    } else {
      activeSeasonId = 'zaid';
    }

    container.innerHTML = '';

    // Render cards
    seasonalCropsData.forEach((season, index) => {
      const isActive = season.id === activeSeasonId;
      const card = document.createElement('div');
      card.className = `seasonal-card reveal ${isActive ? 'active-season' : ''}`;
      card.setAttribute('data-season', season.id);
      card.style.setProperty('--i', index);

      // Create crop tags HTML
      const cropTagsHTML = season.crops.map(crop => `
        <span class="seasonal-crop-tag" title="${crop.info}">${crop.name}</span>
      `).join('');

      card.innerHTML = `
        <div class="seasonal-emoji">${season.emoji}</div>
        <h3 class="seasonal-name">${season.name}</h3>
        <p class="seasonal-period">${season.period}</p>
        
        ${isActive ? `<span class="season-badge active">⭐ वर्तमान सक्रिय सीजन</span>` : `<span class="season-badge">${season.badge}</span>`}
        
        <div class="seasonal-crops">
          ${cropTagsHTML}
        </div>
        
        <div style="margin-top: 20px; font-size: 0.8rem; color: var(--text-light); text-align: left; background: var(--bg-alt); padding: 12px; border-radius: var(--radius-md);">
          <strong>अनुशंसित फसलें एवं विवरण:</strong>
          <ul style="margin-top: 6px; padding-left: 0; list-style-type: none;">
            ${season.crops.map(crop => `<li style="margin-bottom: 6px; line-height: 1.4;">🌾 <strong>${crop.name.split(' ')[0]}:</strong> ${crop.info.split('|')[1] || crop.info}</li>`).join('')}
          </ul>
        </div>
      `;

      container.appendChild(card);
    });

    // Observe newly created cards for reveal effects
    const newReveals = container.querySelectorAll('.reveal');
    if (typeof revealObserver !== 'undefined') {
      newReveals.forEach(el => revealObserver.observe(el));
    }
  }

  renderSeasonalCrops();

  // ============================================================
  // 18. CARD TILT EFFECT (Mouse-driven)
  // ============================================================
  if (window.innerWidth > 768) {
    const tiltCards = document.querySelectorAll('.product-card, .service-card, .why-card, .seasonal-card, .tip-card');

    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.style.transition = 'transform 0.15s ease-out, box-shadow 0.25s ease-out';

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ============================================================
  // 19. SMOOTH ANCHOR NAVIGATION
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
});
