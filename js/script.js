/* ============================================
   Jack and Rose — Wedding Website Script
   Vanilla JS — Clean, modular, accessible
   ============================================ */

(function () {
  'use strict';

  /* ------------------------------------------
     CENTRAL CONFIGURATION
     Edit these values to customise the site
     ------------------------------------------ */
  const CONFIG = {
    groom: 'Abhi',
    bride: 'San',
    // IMPORTANT: Set the actual wedding date (ISO format recommended)
    // Example: '2026-12-15T11:00:00'
    weddingDate: '[WEDDING DATE]',          // Display string
    weddingDateISO: '2026-12-15T11:00:00',  // For countdown (update this!)
    weddingTime: '[TIME]',
    venueName: '[VENUE NAME]',
    venueAddress: '[FULL VENUE ADDRESS]',
    city: '[CITY, STATE]',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Wedding+Venue', // Replace with real Maps link
    airport: '[NEAREST AIRPORT NAME]',
    railway: '[NEAREST RAILWAY STATION]',
    stayContact: '[CONTACT NUMBER / EMAIL]',
    // Music: place a file at assets/music/wedding-instrumental.mp3
    // or leave empty for demo mode (no audio)
    musicSrc: 'assets/music/wedding-instrumental.mp3',
    // RSVP: set your endpoint (Formspree, Firebase, custom API, etc.)
    // Leave empty for frontend demo mode
    rsvpEndpoint: '', // e.g. 'https://formspree.io/f/xxxxxxxx'
    events: {
      haldi: { date: '[DATE]', time: '[TIME]', venue: '[VENUE]' },
      mehendi: { date: '[DATE]', time: '[TIME]', venue: '[VENUE]' },
      sangeet: { date: '[DATE]', time: '[TIME]', venue: '[VENUE]' },
      wedding: { date: '[DATE]', time: '[TIME]', venue: '[VENUE]' },
      reception: { date: '[DATE]', time: '[TIME]', venue: '[VENUE]' }
    }
  };

  /* ------------------------------------------
     DOM REFERENCES
     ------------------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const loader = $('#loader');
  const invitationOverlay = $('#invitation-overlay');
  const invitationCard = $('#invitation-card');
  const invitationCover = $('#invitation-cover');
  const mainSite = $('#main-site');
  const siteHeader = $('#site-header');
  const menuToggle = $('#menu-toggle');
  const mobileNav = $('#mobile-nav');
  const mobileNavClose = $('#mobile-nav-close');
  const musicToggle = $('#music-toggle');
  const musicPlayBtn = $('#music-play-btn');
  const bgMusic = $('#bg-music');
  const visualizer = $('#music-visualizer');
  const backToTop = $('#back-to-top');
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  const lightboxCaption = $('#lightbox-caption');
  const lightboxClose = $('#lightbox-close');
  const rsvpForm = $('#rsvp-form');
  const rsvpSuccess = $('#rsvp-success');
  const petalsContainer = $('#petals-container');

  /* ------------------------------------------
     APPLY CONFIG TO DOM
     ------------------------------------------ */
  function applyConfig() {
    // Cover
    const coverDate = $('#cover-date');
    const coverVenue = $('#cover-venue');
    const coverLocation = $('#cover-location');
    if (coverDate) coverDate.textContent = CONFIG.weddingDate;
    if (coverVenue) coverVenue.textContent = CONFIG.venueName;
    if (coverLocation) coverLocation.textContent = CONFIG.city;

    // Monogram date
    const monoDate = $('#mono-date');
    if (monoDate) monoDate.textContent = CONFIG.weddingDate;

    // Countdown display
    const countdownDateDisplay = $('#countdown-date-display');
    if (countdownDateDisplay) countdownDateDisplay.textContent = CONFIG.weddingDate;

    // Footer
    const footerDate = $('#footer-date');
    const footerVenue = $('#footer-venue');
    if (footerDate) footerDate.textContent = CONFIG.weddingDate;
    if (footerVenue) footerVenue.textContent = `${CONFIG.venueName} · ${CONFIG.city}`;

    // Travel
    const venueName = $('#venue-name');
    const venueAddress = $('#venue-address');
    const venueCity = $('#venue-city');
    const directionsBtn = $('#directions-btn');
    const airportInfo = $('#airport-info');
    const railwayInfo = $('#railway-info');
    const stayContact = $('#stay-contact');

    if (venueName) venueName.textContent = CONFIG.venueName;
    if (venueAddress) venueAddress.textContent = CONFIG.venueAddress;
    if (venueCity) venueCity.textContent = CONFIG.city;
    if (directionsBtn) {
      directionsBtn.href = CONFIG.mapsUrl;
      directionsBtn.target = '_blank';
      directionsBtn.rel = 'noopener noreferrer';
    }
    if (airportInfo) airportInfo.textContent = CONFIG.airport;
    if (railwayInfo) railwayInfo.textContent = CONFIG.railway;
    if (stayContact) stayContact.textContent = `For assistance: ${CONFIG.stayContact}`;

    // Events
    const eventMap = {
      'haldi-date': CONFIG.events.haldi.date,
      'haldi-time': CONFIG.events.haldi.time,
      'haldi-venue': CONFIG.events.haldi.venue,
      'mehendi-date': CONFIG.events.mehendi.date,
      'mehendi-time': CONFIG.events.mehendi.time,
      'mehendi-venue': CONFIG.events.mehendi.venue,
      'sangeet-date': CONFIG.events.sangeet.date,
      'sangeet-time': CONFIG.events.sangeet.time,
      'sangeet-venue': CONFIG.events.sangeet.venue,
      'wedding-date': CONFIG.events.wedding.date,
      'wedding-time': CONFIG.events.wedding.time,
      'wedding-venue': CONFIG.events.wedding.venue,
      'reception-date': CONFIG.events.reception.date,
      'reception-time': CONFIG.events.reception.time,
      'reception-venue': CONFIG.events.reception.venue
    };

    Object.entries(eventMap).forEach(([key, value]) => {
      $$(`[data-event="${key}"]`).forEach(el => {
        el.textContent = value;
      });
    });
  }

  /* ------------------------------------------
     LOADER
     ------------------------------------------ */
  function hideLoader() {
    if (!loader) return;
    loader.classList.add('hidden');
    setTimeout(() => {
      loader.style.display = 'none';
    }, 700);
  }

  /* ------------------------------------------
     INVITATION OPENING
     ------------------------------------------ */
  function createPetals(count = 18) {
    if (!petalsContainer) return;
    petalsContainer.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div');
      petal.className = 'petal';
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDelay = `${Math.random() * 1.5}s`;
      petal.style.animationDuration = `${2.5 + Math.random() * 2}s`;
      petal.style.background = [
        'var(--dusty-rose)',
        'var(--blush)',
        'var(--champagne)',
        'var(--soft-peach)'
      ][Math.floor(Math.random() * 4)];
      petal.style.width = `${8 + Math.random() * 10}px`;
      petal.style.height = petal.style.width;
      petalsContainer.appendChild(petal);
    }
  }

  function openInvitation() {
    if (!invitationCover || invitationCover.classList.contains('opening')) return;

    invitationCover.classList.add('opening');
    createPetals(22);

    // Unlock body scroll after animation
    setTimeout(() => {
      invitationOverlay.classList.add('opened');
      mainSite.classList.add('visible');
      document.body.classList.remove('invitation-locked');
      // Trigger initial reveal check
      observeReveals();
    }, 1100);
  }

  function initInvitation() {
    document.body.classList.add('invitation-locked');

    if (invitationCover) {
      invitationCover.addEventListener('click', openInvitation);
      invitationCover.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openInvitation();
        }
      });
      invitationCover.setAttribute('tabindex', '0');
      invitationCover.setAttribute('role', 'button');
      invitationCover.setAttribute('aria-label', 'Open the wedding invitation');
    }
  }

  /* ------------------------------------------
     NAVIGATION
     ------------------------------------------ */
  function initNavigation() {
    // Mobile menu
    if (menuToggle && mobileNav) {
      menuToggle.addEventListener('click', () => {
        mobileNav.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    }

    if (mobileNavClose && mobileNav) {
      mobileNavClose.addEventListener('click', closeMobileNav);
    }

    // Close on overlay click
    if (mobileNav) {
      mobileNav.addEventListener('click', (e) => {
        if (e.target === mobileNav) closeMobileNav();
      });
    }

    // Smooth scroll + close mobile
    $$('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;
        const target = $(href);
        if (target) {
          e.preventDefault();
          closeMobileNav();
          const headerOffset = 70;
          const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });

    // Header scroll state
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      if (siteHeader) {
        siteHeader.classList.toggle('scrolled', scrollY > 40);
      }
      if (backToTop) {
        backToTop.classList.toggle('visible', scrollY > 600);
      }
      lastScroll = scrollY;
      updateActiveNav();
    }, { passive: true });

    // Back to top
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function closeMobileNav() {
    if (mobileNav) mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }

  function updateActiveNav() {
    const sections = $$('section[id]');
    const scrollPos = window.pageYOffset + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = $(`.desktop-nav a[data-section="${id}"]`);

      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  }

  /* ------------------------------------------
     SCROLL REVEALS (Intersection Observer)
     ------------------------------------------ */
  function observeReveals() {
    const reveals = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      reveals.forEach(el => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(el => observer.observe(el));
  }

  /* ------------------------------------------
     COUNTDOWN TIMER
     ------------------------------------------ */
  function initCountdown() {
    const daysEl = $('#days');
    const hoursEl = $('#hours');
    const minutesEl = $('#minutes');
    const secondsEl = $('#seconds');
    const messageEl = $('#countdown-message');
    const timerEl = $('#countdown-timer');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const target = new Date(CONFIG.weddingDateISO).getTime();

    // If invalid date, show placeholder
    if (isNaN(target)) {
      daysEl.textContent = '––';
      hoursEl.textContent = '––';
      minutesEl.textContent = '––';
      secondsEl.textContent = '––';
      if (messageEl) messageEl.textContent = 'Set your wedding date in the configuration';
      return;
    }

    function update() {
      const now = Date.now();
      const diff = target - now;

      if (diff <= 0) {
        // Wedding day / after
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        if (messageEl) messageEl.textContent = 'Today, Forever Began.';
        if (timerEl) timerEl.style.opacity = '0.85';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      daysEl.textContent = String(days).padStart(2, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minutesEl.textContent = String(minutes).padStart(2, '0');
      secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }

  /* ------------------------------------------
     MUSIC PLAYER
     ------------------------------------------ */
  let isPlaying = false;

  function toggleMusic() {
    if (!bgMusic) return;

    // Demo mode if no valid source
    const hasSource = bgMusic.querySelector('source')?.src || bgMusic.src;
    if (!hasSource || hasSource.includes('wedding-instrumental.mp3')) {
      // Try to play anyway; if it fails, show gentle feedback
      const playPromise = bgMusic.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            isPlaying = true;
            updateMusicUI(true);
          })
          .catch(() => {
            // No file present – demo feedback
            isPlaying = !isPlaying;
            updateMusicUI(isPlaying);
            if (isPlaying) {
              console.info('Music demo mode: add a file at assets/music/wedding-instrumental.mp3');
            }
          });
      }
      return;
    }

    if (isPlaying) {
      bgMusic.pause();
      isPlaying = false;
    } else {
      bgMusic.play().then(() => {
        isPlaying = true;
      }).catch(() => {
        isPlaying = false;
      });
    }
    updateMusicUI(isPlaying);
  }

  function updateMusicUI(playing) {
    if (musicToggle) musicToggle.classList.toggle('playing', playing);
    if (musicPlayBtn) musicPlayBtn.classList.toggle('playing', playing);
    if (visualizer) visualizer.classList.toggle('active', playing);
  }

  function initMusic() {
    if (musicToggle) musicToggle.addEventListener('click', toggleMusic);
    if (musicPlayBtn) musicPlayBtn.addEventListener('click', toggleMusic);

    if (bgMusic) {
      bgMusic.addEventListener('ended', () => {
        isPlaying = false;
        updateMusicUI(false);
      });
    }
  }

  /* ------------------------------------------
     LIGHTBOX GALLERY
     ------------------------------------------ */
  function initLightbox() {
    $$('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const caption = item.dataset.caption || item.querySelector('figcaption')?.textContent || '';
        if (!img) return;

        lightboxImg.src = img.src.replace(/w=\d+/, 'w=1200');
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = caption;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------
     RSVP FORM
     ------------------------------------------ */
  function initRSVP() {
    if (!rsvpForm) return;

    rsvpForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(rsvpForm);
      const responseType = e.submitter?.value || 'accept';
      formData.append('response', responseType);

      const data = Object.fromEntries(formData.entries());
      // Collect checked events
      data.events = formData.getAll('events');

      const successMsg = $('#success-message');

      // Demo mode if no endpoint
      if (!CONFIG.rsvpEndpoint) {
        console.log('RSVP Demo Mode — Form data:', data);
        rsvpForm.style.display = 'none';
        if (rsvpSuccess) {
          rsvpSuccess.classList.add('show');
          if (successMsg) {
            successMsg.textContent = responseType === 'accept'
              ? 'We are overjoyed that you will celebrate with us!'
              : 'We understand and appreciate you letting us know.';
          }
        }
        return;
      }

      // Real submission
      try {
        const res = await fetch(CONFIG.rsvpEndpoint, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });

        if (res.ok) {
          rsvpForm.style.display = 'none';
          if (rsvpSuccess) {
            rsvpSuccess.classList.add('show');
            if (successMsg) {
              successMsg.textContent = responseType === 'accept'
                ? 'We are overjoyed that you will celebrate with us!'
                : 'We understand and appreciate you letting us know.';
            }
          }
        } else {
          alert('Something went wrong. Please try again or contact us directly.');
        }
      } catch (err) {
        console.error(err);
        alert('Unable to submit. Please check your connection or contact us directly.');
      }
    });
  }

  /* ------------------------------------------
     FLOATING PETALS (subtle, ongoing)
     ------------------------------------------ */
  function initFloatingPetals() {
    // Lightweight decorative petals on main site (optional, subtle)
    // Only a few, and only after invitation is opened
    const createFloatingPetal = () => {
      if (!mainSite.classList.contains('visible')) return;
      const petal = document.createElement('div');
      petal.className = 'petal';
      petal.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        top: -20px;
        width: ${6 + Math.random() * 8}px;
        height: ${6 + Math.random() * 8}px;
        background: ${['#D9A7A7', '#F3DDE0', '#D6B779'][Math.floor(Math.random() * 3)]};
        border-radius: 50% 0 50% 50%;
        opacity: 0.35;
        pointer-events: none;
        z-index: 50;
        animation: fallPetal ${8 + Math.random() * 6}s linear forwards;
      `;
      document.body.appendChild(petal);
      setTimeout(() => petal.remove(), 14000);
    };

    // Occasional petals
    setInterval(() => {
      if (Math.random() > 0.7) createFloatingPetal();
    }, 4000);
  }

  /* ------------------------------------------
     INIT
     ------------------------------------------ */
  function init() {
    applyConfig();
    initInvitation();
    initNavigation();
    initCountdown();
    initMusic();
    initLightbox();
    initRSVP();

    // Hide loader after short delay (or when fonts/images ready)
    if (document.readyState === 'complete') {
      setTimeout(hideLoader, 600);
    } else {
      window.addEventListener('load', () => setTimeout(hideLoader, 400));
    }

    // Safety: hide loader after max 3s
    setTimeout(hideLoader, 3000);

    // Start subtle petals after invitation opens
    setTimeout(initFloatingPetals, 2000);
  }

  // Run
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
