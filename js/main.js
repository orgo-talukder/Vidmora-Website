/* ==========================================================================
   Vidmora Official Website — Core UI, Theme, Animations & Particle Engine
   ========================================================================== */

(function () {
  const THEME_KEY = 'vidmora_theme';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function deriveReleaseFromUrl(url) {
    if (!url) return {};
    const cleanUrl = String(url).split('?')[0].split('#')[0];
    const filenameMatch = cleanUrl.match(/\/([^/]+\.apk)$/i);
    const apkFilename = filenameMatch ? filenameMatch[1] : '';
    const tagMatch = cleanUrl.match(/\/releases\/download\/v?([^/]+)\//i);
    const fileVerMatch = apkFilename.match(/[_-]v?(\d+(?:\.\d+)*)\.apk$/i);
    const version = (tagMatch && tagMatch[1]) || (fileVerMatch && fileVerMatch[1]) || '';
    return { apkFilename, version };
  }

  function applyConfigValues() {
    const cfg = window.VIDMORA_CONFIG;
    if (!cfg) return;

    const derived = deriveReleaseFromUrl(cfg.apkUrl);
    if (derived.apkFilename && !cfg._explicitFilename) cfg.apkFilename = derived.apkFilename;
    if (derived.version && !cfg._explicitVersion) cfg.version = derived.version;

    document.querySelectorAll('[data-config="version"]').forEach((el) => {
      el.textContent = `v${cfg.version}`;
    });
    document.querySelectorAll('[data-config="package"]').forEach((el) => {
      el.textContent = cfg.packageName;
    });
    document.querySelectorAll('[data-config="size"]').forEach((el) => {
      el.textContent = cfg.apkSize;
    });
    document.querySelectorAll('[data-config="minAndroid"]').forEach((el) => {
      el.textContent = cfg.minAndroid;
    });
    document.querySelectorAll('[data-config="sha256"]').forEach((el) => {
      el.textContent = cfg.sha256 || 'Verified via official release';
    });
    document.querySelectorAll('[data-config="apkFilename"]').forEach((el) => {
      el.textContent = cfg.apkFilename || `Vidmora_v${cfg.version}.apk`;
    });
    document.querySelectorAll('[data-apk-download]').forEach((link) => {
      link.setAttribute('href', cfg.apkUrl);
      link.setAttribute('download', cfg.apkFilename || `Vidmora_v${cfg.version}.apk`);
      if (/^https?:\/\//i.test(cfg.apkUrl)) {
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
    if (document.title.includes('Vidmora APK v')) {
      document.title = document.title.replace(/Vidmora APK v[^\s—]+/, `Vidmora APK v${cfg.version}`);
    }
  }

  function applyReleaseData(cfg, data) {
    if (data.apkUrl) {
      cfg.apkUrl = String(data.apkUrl);
      const derived = deriveReleaseFromUrl(cfg.apkUrl);
      cfg._explicitVersion = Boolean(data.version);
      cfg._explicitFilename = Boolean(data.apkFilename);
      if (derived.version) cfg.version = derived.version;
      if (derived.apkFilename) cfg.apkFilename = derived.apkFilename;
    }
    if (data.version) cfg.version = String(data.version);
    if (data.apkFilename) cfg.apkFilename = String(data.apkFilename);
    if (data.apkSize) cfg.apkSize = String(data.apkSize);
    if (typeof data.sha256 === 'string') cfg.sha256 = data.sha256;
    if (data.releaseDate) cfg.releaseDate = String(data.releaseDate);

    applyConfigValues();
    window.refreshVidmoraI18n?.();
    window.refreshVidmoraQR?.();
    window.refreshVidmoraStepper?.();
  }

  async function syncReleaseMetadata() {
    const cfg = window.VIDMORA_CONFIG;
    if (!cfg) return;
    const CACHE_KEY = 'vidmora_release_cache';
    const CACHE_TIME_KEY = 'vidmora_release_cache_time';
    const ONE_HOUR = 3600000;

    try {
      const cached = localStorage.getItem(CACHE_KEY);
      const cacheTime = localStorage.getItem(CACHE_TIME_KEY);
      if (cached && cacheTime && Date.now() - Number(cacheTime) < ONE_HOUR) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.apkUrl) {
          applyReleaseData(cfg, parsed);
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }

    try {
      const resp = await fetch('release.json', { cache: 'no-cache' });
      if (!resp.ok) return;
      const data = await resp.json();
      if (!data || !data.apkUrl) return;

      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
        localStorage.setItem(CACHE_TIME_KEY, String(Date.now()));
      } catch {
        // Ignore quota errors
      }
      applyReleaseData(cfg, data);
    } catch {
      // Keep config.js fallback silently if offline or file:// preview
    }
  }

  /* ---------- Theme Toggle (Dark OLED Default / Light Mode) ---------- */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'light';
    setTheme(saved, false);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        setTheme(next, true);
      });
    });
  }

  function setTheme(theme, announce) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const sunIcon = btn.querySelector('[data-icon="sun"]');
      const moonIcon = btn.querySelector('[data-icon="moon"]');
      if (sunIcon && moonIcon) {
        sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
        moonIcon.style.display = theme === 'light' ? 'block' : 'none';
      }
      btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    });

    if (announce && window.showToast) {
      const lang = document.documentElement.lang || 'en';
      const msg =
        theme === 'dark'
          ? lang === 'bn'
            ? 'ডার্ক অ্যামোলেড থিম চালু হয়েছে'
            : 'Dark OLED theme enabled'
          : lang === 'bn'
            ? 'লাইট থিম চালু হয়েছে'
            : 'Light Emerald theme enabled';
      window.showToast(msg);
    }
  }

  /* ---------- Navbar Scroll, Scroll Progress & Mobile Drawer ---------- */
  function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const progress = document.querySelector('.scroll-progress');
    const hamburger = document.querySelector('[data-mobile-toggle]');
    const drawer = document.querySelector('[data-mobile-drawer]');

    const onScroll = () => {
      const y = window.scrollY;
      if (navbar) {
        navbar.classList.toggle('is-scrolled', y > 24);
      }
      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
        progress.style.width = `${pct}%`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (hamburger && drawer) {
      const toggleDrawer = (forceClose) => {
        const isOpen = forceClose ? false : !drawer.classList.contains('is-open');
        drawer.classList.toggle('is-open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
      };

      hamburger.addEventListener('click', () => toggleDrawer());
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => toggleDrawer(true));
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          toggleDrawer(true);
        }
      });
    }
  }

  /* ---------- Scroll Reveal & Animated Counters ---------- */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal, .reveal-scale, .reveal-left, .reveal-right');
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const animateCounter = (el) => {
      const target = parseFloat(el.getAttribute('data-counter') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      if (prefersReducedMotion) {
        el.textContent = `${prefix}${target}${suffix}`;
        return;
      }

      const duration = 1200;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = `${prefix}${current}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((c) => obs.observe(c));
  }

  /* ---------- Cursor Spotlight & Magnetic Buttons ---------- */
  function initPointerEffects() {
    if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });

    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });

    const phoneStage = document.querySelector('[data-tilt-stage]');
    if (phoneStage) {
      const parent = phoneStage.parentElement;
      parent.addEventListener('pointermove', (e) => {
        const rect = parent.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        phoneStage.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
      });
      parent.addEventListener('pointerleave', () => {
        phoneStage.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }
  }

  /* ---------- Subtle Emerald Ambient Particle Canvas ---------- */
  function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas || prefersReducedMotion || window.innerWidth < 768) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    const count = window.innerWidth < 768 ? 18 : 34;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 0.8,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        a: Math.random() * 0.45 + 0.15
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const baseRgb = isLight ? '18, 153, 52' : '50, 215, 91';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${baseRgb}, ${p.a})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };

    requestAnimationFrame(draw);
  }

  /* ---------- Global Toast Helper ---------- */
  let toastTimer = null;
  window.showToast = function (message) {
    let toast = document.getElementById('global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'global-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span data-toast-text></span>
      `;
      document.body.appendChild(toast);
    }

    const textEl = toast.querySelector('[data-toast-text]');
    if (textEl) textEl.textContent = message;
    toast.classList.add('is-visible');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  };

  /* ---------- APK Download Feedback ---------- */
  function initDownloadFeedback() {
    document.querySelectorAll('[data-apk-download]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = document.documentElement.lang || 'en';
        const ver = window.VIDMORA_CONFIG?.version || '1.1';
        const msg =
          lang === 'bn'
            ? `Vidmora v${ver} APK ডাউনলোড শুরু হচ্ছে...`
            : `Starting Vidmora v${ver} APK download...`;
        window.showToast(msg);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyConfigValues();
    syncReleaseMetadata();
    initTheme();
    initNavigation();
    initScrollReveal();
    initCounters();
    initPointerEffects();
    initParticles();
    initDownloadFeedback();
  });
})();
