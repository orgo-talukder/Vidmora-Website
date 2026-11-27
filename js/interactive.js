/* ==========================================================================
   Vidmora Official Website — Interactive Widgets
   (Format Simulator, 3-Step Install Stepper, FAQ Search/Accordion, QR Modal)
   ========================================================================== */

(function () {
  /* ---------- 1. Interactive Quality & Format Simulator ---------- */
  const FORMAT_DATA = {
    video: {
      badge: 'Full HD & 4K Video',
      titleEn: 'Ultra HD Cinema Video',
      titleBn: 'আল্ট্রা এইচডি সিনেমা ভিডিও',
      options: [
        { key: '2160p', label: '2160p 4K', sub: '60 FPS Ultra HD', size: '318 MB', speed: '18.4 MB/s', codec: 'Ultra HD 4K', fill: 96 },
        { key: '1440p', label: '1440p 2K', sub: '60 FPS Quad HD', size: '186 MB', speed: '17.2 MB/s', codec: 'Quad HD 2K', fill: 84 },
        { key: '1080p', label: '1080p FHD', sub: 'Crisp Standard', size: '94 MB', speed: '16.5 MB/s', codec: 'Full HD 1080p', fill: 72 },
        { key: '720p', label: '720p HD', sub: 'Data Friendly', size: '48 MB', speed: '15.8 MB/s', codec: 'Standard 720p', fill: 58 }
      ]
    },
    audio: {
      badge: 'High-Quality Audio',
      titleEn: 'Crystal-Clear Audio Saver',
      titleBn: 'ক্রিস্টাল ক্লিয়ার অডিও সেভার',
      options: [
        { key: '320k', label: '320 kbps', sub: 'Studio Quality', size: '8.4 MB', speed: '22.0 MB/s', codec: 'Best Clarity', fill: 94 },
        { key: '256k', label: '256 kbps', sub: 'High Quality', size: '6.8 MB', speed: '21.5 MB/s', codec: 'Crisp Audio', fill: 82 },
        { key: '160k', label: '160 kbps', sub: 'Balanced Quality', size: '4.1 MB', speed: '20.2 MB/s', codec: 'Clear Sound', fill: 68 },
        { key: '128k', label: '128 kbps', sub: 'Data Saver', size: '3.2 MB', speed: '19.4 MB/s', codec: 'Compact Audio', fill: 54 }
      ]
    },
    shorts: {
      badge: 'Vertical Shorts • Instant Save',
      titleEn: 'Vertical Shorts & Reels Saver',
      titleBn: 'ভার্টিক্যাল শর্টস ও রিলস সেভার',
      options: [
        { key: '1080s', label: '1080p Vertical', sub: 'Full Crisp 9:16', size: '14.2 MB', speed: '24.1 MB/s', codec: 'Full HD 60fps', fill: 92 },
        { key: '720s', label: '720p Vertical', sub: 'Instant Share', size: '7.6 MB', speed: '23.0 MB/s', codec: 'HD 30fps', fill: 76 },
        { key: '480s', label: '480p Fast', sub: 'Low Data', size: '4.2 MB', speed: '21.0 MB/s', codec: 'Fast Save', fill: 60 },
        { key: 'mp3s', label: 'Soundtrack', sub: 'Shorts Audio', size: '1.1 MB', speed: '25.0 MB/s', codec: 'Audio Only', fill: 88 }
      ]
    },
    batch: {
      badge: 'Playlist & Queue Saver',
      titleEn: 'Playlist & Smart Queue',
      titleBn: 'প্লেলিস্ট ও স্মার্ট ডাউনলোড কিউ',
      options: [
        { key: 'pl1080', label: 'Playlist 1080p', sub: 'Auto Song Titles', size: '1.2 GB', speed: 'Fast Queue', codec: 'Full HD Playlist', fill: 90 },
        { key: 'pl720', label: 'Playlist 720p', sub: 'Balanced Batch', size: '620 MB', speed: 'Balanced Queue', codec: 'HD Playlist', fill: 78 },
        { key: 'plmp3', label: 'Album Audio', sub: 'With Cover Art', size: '112 MB', speed: 'Fast Audio', codec: 'Album Audio', fill: 95 },
        { key: 'wifi', label: 'Wi-Fi Only', sub: 'Zero Mobile Data', size: 'Auto Pause', speed: 'Auto Sync', codec: 'Wi-Fi Saver', fill: 100 }
      ]
    }
  };

  function initSimulator() {
    const root = document.querySelector('[data-simulator]');
    if (!root) return;

    let activeType = 'video';
    let activeOptIndex = 0;

    const tabs = root.querySelectorAll('[data-sim-type]');
    const qualityGrid = root.querySelector('[data-sim-qualities]');
    const badgeEl = root.querySelector('[data-sim-badge]');
    const titleEl = root.querySelector('[data-sim-title]');
    const sizeEl = root.querySelector('[data-sim-size]');
    const speedEl = root.querySelector('[data-sim-speed]');
    const codecEl = root.querySelector('[data-sim-codec]');
    const barEl = root.querySelector('[data-sim-bar]');

    const render = () => {
      const lang = document.documentElement.lang || 'en';
      const data = FORMAT_DATA[activeType];
      const opt = data.options[activeOptIndex] || data.options[0];

      tabs.forEach((t) => t.classList.toggle('is-active', t.getAttribute('data-sim-type') === activeType));

      if (badgeEl) badgeEl.textContent = data.badge;
      if (titleEl) titleEl.textContent = lang === 'bn' ? data.titleBn : data.titleEn;
      if (sizeEl) sizeEl.textContent = opt.size;
      if (speedEl) speedEl.textContent = opt.speed;
      if (codecEl) codecEl.textContent = opt.codec;
      if (barEl) barEl.style.width = `${opt.fill}%`;

      if (qualityGrid) {
        qualityGrid.innerHTML = data.options
          .map(
            (item, idx) => `
            <button type="button" class="sim-quality-btn ${idx === activeOptIndex ? 'is-active' : ''}" data-opt-idx="${idx}">
              <strong>${item.label}</strong>
              <span>${item.sub}</span>
            </button>`
          )
          .join('');

        qualityGrid.querySelectorAll('[data-opt-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeOptIndex = Number(btn.getAttribute('data-opt-idx'));
            render();
          });
        });
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeType = tab.getAttribute('data-sim-type') || 'video';
        activeOptIndex = 0;
        render();
      });
    });

    window.addEventListener('vidmora:langchange', render);
    render();
  }

  function getReleaseStrings() {
    const cfg = window.VIDMORA_CONFIG || {};
    const version = cfg.version || '1.1';
    const apkFilename = cfg.apkFilename || `Vidmora_v${version}.apk`;
    const apkSize = cfg.apkSize || '64.4 MB';
    return { version, apkFilename, apkSize };
  }

  /* ---------- 2. Interactive 3-Step Install Stepper (download.html) ---------- */
  const STEP_DATA = [
    {
      step: '01',
      titleEn: 'Download the Official Vidmora APK',
      titleBn: 'অফিশিয়াল Vidmora APK ডাউনলোড করুন',
      descEn: 'Tap the Download APK button on this page. Your browser will safely fetch {apkFilename} ({apkSize}) directly to your Android Downloads folder.',
      descBn: 'এই পেজের Download APK বাটনে ট্যাপ করুন। আপনার ব্রাউজার সরাসরি আপনার ফোনের Downloads ফোল্ডারে {apkFilename} ({apkSize}) সেভ করবে।',
      pillEn: 'Downloading {apkFilename} • 100% Verified',
      pillBn: 'ডাউনলোড হচ্ছে {apkFilename} • ১০০% নিরাপদ',
      img: 'assets/images/feature-downloader.webp'
    },
    {
      step: '02',
      titleEn: 'Allow "Install Unknown Apps" Once',
      titleBn: 'একবারের জন্য "Install Unknown Apps" অনুমতি দিন',
      descEn: 'Tap the downloaded APK file. If Android asks for permission, tap Settings and toggle ON "Allow from this source" for your browser or file manager.',
      descBn: 'ডাউনলোড করা APK ফাইলে ট্যাপ করুন। Android পারমিশন চাইলে Settings-এ গিয়ে আপনার ব্রাউজার বা ফাইল ম্যানেজারের জন্য "Allow from this source" চালু করুন।',
      pillEn: 'Settings › Security › Allow from this source ✓',
      pillBn: 'Settings › Security › এই উৎস থেকে অনুমতি দিন ✓',
      img: 'assets/images/feature-player.webp'
    },
    {
      step: '03',
      titleEn: 'Install, Complete Quick Setup & Enjoy',
      titleBn: 'ইনস্টল করুন ও দ্রুত সেটআপ করে উপভোগ করুন',
      descEn: 'Tap Install and open Vidmora. During the quick 10-second welcome setup, follow the on-screen step once to unlock 4K video and high-quality audio downloads.',
      descBn: 'Install-এ ট্যাপ করে Vidmora ওপেন করুন। প্রথম ওয়েলকাম স্ক্রিনে মাত্র ১০ সেকেন্ডের সেটআপটি সম্পন্ন করলেই 4K ভিডিও ও হাই-কোয়ালিটি অডিও ডাউনলোড চালু হয়ে যাবে।',
      pillEn: 'Ready to Stream & Save Offline • Zero Ads',
      pillBn: 'অফলাইন সেভ ও স্ট্রিমিংয়ের জন্য প্রস্তুত • অ্যাড-ফ্রি',
      img: 'assets/images/feature-engine.webp'
    }
  ];

  function initInstallStepper() {
    const root = document.querySelector('[data-install-stepper]');
    if (!root) return;

    let current = 0;
    const buttons = root.querySelectorAll('[data-step-btn]');
    const stageStep = root.querySelector('[data-stage-step]');
    const stageTitle = root.querySelector('[data-stage-title]');
    const stageDesc = root.querySelector('[data-stage-desc]');
    const stagePill = root.querySelector('[data-stage-pill]');
    const stageImg = root.querySelector('[data-stage-img]');

    const render = () => {
      const lang = document.documentElement.lang || 'en';
      const data = STEP_DATA[current];
      const { apkFilename, apkSize } = getReleaseStrings();
      const fill = (s) => s.replace(/\{apkFilename\}/g, apkFilename).replace(/\{apkSize\}/g, apkSize);

      buttons.forEach((b, idx) => b.classList.toggle('is-active', idx === current));
      if (stageStep) stageStep.textContent = `STEP ${data.step}`;
      if (stageTitle) stageTitle.textContent = fill(lang === 'bn' ? data.titleBn : data.titleEn);
      if (stageDesc) stageDesc.textContent = fill(lang === 'bn' ? data.descBn : data.descEn);
      if (stagePill) stagePill.textContent = fill(lang === 'bn' ? data.pillBn : data.pillEn);
      if (stageImg) stageImg.setAttribute('src', data.img);
    };

    window.refreshVidmoraStepper = render;

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        current = idx;
        render();
      });
    });

    window.addEventListener('vidmora:langchange', render);
    render();
  }

  /* ---------- 3. FAQ Accordion, Search & Category Filter ---------- */
  function initFaq() {
    const list = document.querySelector('[data-faq-list]');
    if (!list) return;

    const items = Array.from(list.querySelectorAll('.faq-item'));
    items.forEach((item) => {
      const trigger = item.querySelector('.faq-question');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        });
        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      });
    });

    const searchInput = document.querySelector('[data-faq-search]');
    const filterBtns = document.querySelectorAll('[data-faq-filter]');
    const emptyState = document.querySelector('[data-faq-empty]');
    let activeCat = 'all';

    const applyFilters = () => {
      const query = (searchInput?.value || '').trim().toLowerCase();
      let visibleCount = 0;

      items.forEach((item) => {
        const cat = item.getAttribute('data-faq-cat') || 'general';
        const text = item.textContent.toLowerCase();
        const matchesCat = activeCat === 'all' || cat === activeCat;
        const matchesQuery = !query || text.includes(query);
        const show = matchesCat && matchesQuery;
        item.style.display = show ? '' : 'none';
        if (show) visibleCount++;
      });

      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    };

    searchInput?.addEventListener('input', applyFilters);
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-faq-filter') || 'all';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        applyFilters();
      });
    });
  }

  /* ---------- 4. Real QR Code Rendering, Copy Code / Direct Link & Modal ---------- */
  function initQrCodes() {
    if (!window.VidmoraQR) return;
    const rawUrl = window.VIDMORA_CONFIG?.apkUrl || 'https://github.com/orgo-talukder/Vidmora-app/releases/latest';
    const fullUrl = new URL(rawUrl, window.location.href).href;
    document.querySelectorAll('[data-qr-container]').forEach((container) => {
      container.innerHTML = '';
      window.VidmoraQR.renderInto(container, fullUrl);
    });
  }
  window.refreshVidmoraQR = initQrCodes;

  function initCopyAndModal() {
    initQrCodes();
    document.querySelectorAll('[data-copy-sha]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const sha = window.VIDMORA_CONFIG?.sha256 || '';
        try {
          await navigator.clipboard.writeText(sha);
          const lang = document.documentElement.lang || 'en';
          window.showToast(lang === 'bn' ? 'নিরাপত্তা যাচাই কোড কপি করা হয়েছে!' : 'Security verification code copied!');
        } catch {
          window.showToast(sha);
        }
      });
    });

    const modal = document.getElementById('qr-modal');
    if (!modal) return;

    const openBtns = document.querySelectorAll('[data-open-qr]');
    const closeBtns = modal.querySelectorAll('[data-close-qr]');
    const copyUrlBtn = modal.querySelector('[data-copy-apk-url]');

    const toggleModal = (open) => {
      modal.classList.toggle('is-open', open);
      modal.setAttribute('aria-hidden', String(!open));
    };

    openBtns.forEach((b) => b.addEventListener('click', () => toggleModal(true)));
    closeBtns.forEach((b) => b.addEventListener('click', () => toggleModal(false)));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) toggleModal(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) toggleModal(false);
    });

    copyUrlBtn?.addEventListener('click', async () => {
      const fullUrl = new URL(window.VIDMORA_CONFIG?.apkUrl || 'download.html', window.location.href).href;
      try {
        await navigator.clipboard.writeText(fullUrl);
        const lang = document.documentElement.lang || 'en';
        window.showToast(lang === 'bn' ? 'ডাউনলোড লিংক কপি হয়েছে!' : 'APK link copied to clipboard!');
      } catch {
        window.showToast(fullUrl);
      }
    });
  }

  /* ---------- 5. Real Screenshot Catalog, Duo Toggle, App Tour & Lightbox ---------- */
  const SCREENSHOT_CATALOG = [
    {
      src: 'assets/screenshots/search-results.webp',
      alt: 'Vidmora Smart Search & Filters Screen',
      titleEn: 'Smart Search & Filters — All, Videos, Shorts & Channels',
      titleBn: 'স্মার্ট সার্চ ও ফিল্টার — অল, ভিডিও, শর্টস ও চ্যানেল'
    },
    {
      src: 'assets/screenshots/video-player.webp',
      alt: 'Vidmora HD Video Player Screen',
      titleEn: 'Cinema Video Player — Up Next, Watch Later & Local Follow',
      titleBn: 'সিনেমা ভিডিও প্লেয়ার — আপ নেক্সট, ওয়াচ লেটার ও লোকাল ফলো'
    },
    {
      src: 'assets/screenshots/download-sheet.webp',
      alt: 'Vidmora Download Bottom Sheet Screen',
      titleEn: 'All Sizes & Formats — Fast Audio, 360p, 1080p & 4K',
      titleBn: 'সব সাইজ ও ফরম্যাট — ফাস্ট অডিও, 360p, 1080p ও 4K'
    },
    {
      src: 'assets/screenshots/downloading.webp',
      alt: 'Vidmora Live Downloading Screen',
      titleEn: 'Live High-Speed Downloader — Real-Time Speed & Pause Controls',
      titleBn: 'লাইভ হাই-স্পিড ডাউনলোডার — রিয়েল-টাইম স্পিড ও পজ কন্ট্রোল'
    },
    {
      src: 'assets/screenshots/downloads-complete.webp',
      alt: 'Vidmora Completed Offline Library Screen',
      titleEn: 'Organized Offline Library — Videos & Music Saved on Device',
      titleBn: 'গোছানো অফলাইন লাইব্রেরি — ফোনে সেভ করা ভিডিও ও মিউজিক'
    },
    {
      src: 'assets/screenshots/music-player.webp',
      alt: 'Vidmora Offline Music Player Screen',
      titleEn: 'Offline Music Player — Equalizer, Playback Speed & Sleep Timer',
      titleBn: 'অফলাইন মিউজিক প্লেয়ার — ইকুয়ালাইজার, স্পিড ও স্লিপ টাইমার'
    }
  ];

  function animateScreenSwap(imgEl, nextSrc, nextAlt) {
    if (!imgEl) return;
    imgEl.classList.remove('is-screen-switching');
    void imgEl.offsetWidth;
    imgEl.setAttribute('src', nextSrc);
    if (nextAlt) imgEl.setAttribute('alt', nextAlt);
    imgEl.classList.add('is-screen-switching');
  }

  function initDuoShowcase() {
    const modeBtns = document.querySelectorAll('[data-duo-mode]');
    const duoImg = document.querySelector('[data-duo-img]');
    const duoLightbox = document.querySelector('[data-duo-lightbox]');
    if (!modeBtns.length || !duoImg) return;

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-duo-mode');
        const idx = mode === 'music' ? 5 : 1;
        const entry = SCREENSHOT_CATALOG[idx];
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        animateScreenSwap(duoImg, entry.src, entry.alt);
        if (duoLightbox) duoLightbox.setAttribute('data-lightbox-index', String(idx));
      });
    });
  }

  function initScreenshotTour() {
    const root = document.querySelector('[data-screenshot-tour]');
    if (!root) return;

    const items = Array.from(root.querySelectorAll('[data-tour-idx]'));
    const dots = Array.from(root.querySelectorAll('.tour-dot'));
    const imgEl = root.querySelector('[data-tour-img]');
    const lightboxTrigger = root.querySelector('[data-tour-lightbox]');
    const prevBtn = root.querySelector('[data-tour-prev]');
    const nextBtn = root.querySelector('[data-tour-next]');

    let current = 0;
    let autoTimer = null;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const select = (idx, animate = true) => {
      current = (idx + SCREENSHOT_CATALOG.length) % SCREENSHOT_CATALOG.length;
      const entry = SCREENSHOT_CATALOG[current];

      items.forEach((item, i) => {
        const active = i === current;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current));
      if (lightboxTrigger) lightboxTrigger.setAttribute('data-lightbox-index', String(current));

      if (animate) {
        animateScreenSwap(imgEl, entry.src, entry.alt);
      } else if (imgEl) {
        imgEl.setAttribute('src', entry.src);
        imgEl.setAttribute('alt', entry.alt);
      }
    };

    const startAuto = () => {
      if (reducedMotion) return;
      clearInterval(autoTimer);
      autoTimer = setInterval(() => select(current + 1), 4800);
    };

    const stopAuto = () => clearInterval(autoTimer);

    items.forEach((item) => {
      item.addEventListener('click', () => {
        select(Number(item.getAttribute('data-tour-idx') || 0));
        startAuto();
      });
    });

    prevBtn?.addEventListener('click', () => {
      select(current - 1);
      startAuto();
    });

    nextBtn?.addEventListener('click', () => {
      select(current + 1);
      startAuto();
    });

    root.addEventListener('mouseenter', stopAuto);
    root.addEventListener('mouseleave', startAuto);

    select(0, false);
    startAuto();
  }

  function initLightbox() {
    const modal = document.getElementById('screenshot-lightbox');
    if (!modal) return;

    const imgEl = modal.querySelector('[data-lightbox-img]');
    const captionEl = modal.querySelector('[data-lightbox-caption]');
    const counterEl = modal.querySelector('[data-lightbox-counter]');
    const closeBtn = modal.querySelector('[data-lightbox-close]');
    const prevBtn = modal.querySelector('[data-lightbox-prev]');
    const nextBtn = modal.querySelector('[data-lightbox-next]');
    let activeIdx = 0;

    const render = (idx) => {
      activeIdx = (idx + SCREENSHOT_CATALOG.length) % SCREENSHOT_CATALOG.length;
      const entry = SCREENSHOT_CATALOG[activeIdx];
      const lang = document.documentElement.lang || 'en';
      if (imgEl) {
        imgEl.setAttribute('src', entry.src);
        imgEl.setAttribute('alt', entry.alt);
      }
      if (captionEl) captionEl.textContent = lang === 'bn' ? entry.titleBn : entry.titleEn;
      if (counterEl) counterEl.textContent = `${activeIdx + 1} / ${SCREENSHOT_CATALOG.length}`;
    };

    const open = (idx) => {
      render(idx);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const close = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-lightbox-index]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const idx = Number(trigger.getAttribute('data-lightbox-index') || 0);
        open(idx);
      });
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const idx = Number(trigger.getAttribute('data-lightbox-index') || 0);
          open(idx);
        }
      });
    });

    closeBtn?.addEventListener('click', close);
    prevBtn?.addEventListener('click', () => render(activeIdx - 1));
    nextBtn?.addEventListener('click', () => render(activeIdx + 1));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') render(activeIdx - 1);
      if (e.key === 'ArrowRight') render(activeIdx + 1);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSimulator();
    initInstallStepper();
    initFaq();
    initCopyAndModal();
    initDuoShowcase();
    initScreenshotTour();
    initLightbox();
  });
})();
