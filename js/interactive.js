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
      img: 'assets/images/feature-downloader.png'
    },
    {
      step: '02',
      titleEn: 'Allow "Install Unknown Apps" Once',
      titleBn: 'একবারের জন্য "Install Unknown Apps" অনুমতি দিন',
      descEn: 'Tap the downloaded APK file. If Android asks for permission, tap Settings and toggle ON "Allow from this source" for your browser or file manager.',
      descBn: 'ডাউনলোড করা APK ফাইলে ট্যাপ করুন। Android পারমিশন চাইলে Settings-এ গিয়ে আপনার ব্রাউজার বা ফাইল ম্যানেজারের জন্য "Allow from this source" চালু করুন।',
      pillEn: 'Settings › Security › Allow from this source ✓',
      pillBn: 'Settings › Security › এই উৎস থেকে অনুমতি দিন ✓',
      img: 'assets/images/feature-player.png'
    },
    {
      step: '03',
      titleEn: 'Install, Complete Quick Setup & Enjoy',
      titleBn: 'ইনস্টল করুন ও দ্রুত সেটআপ করে উপভোগ করুন',
      descEn: 'Tap Install and open Vidmora. During the quick 10-second welcome setup, follow the on-screen step once to unlock 4K video and high-quality audio downloads.',
      descBn: 'Install-এ ট্যাপ করে Vidmora ওপেন করুন। প্রথম ওয়েলকাম স্ক্রিনে মাত্র ১০ সেকেন্ডের সেটআপটি সম্পন্ন করলেই 4K ভিডিও ও হাই-কোয়ালিটি অডিও ডাউনলোড চালু হয়ে যাবে।',
      pillEn: 'Ready to Stream & Save Offline • Zero Ads',
      pillBn: 'অফলাইন সেভ ও স্ট্রিমিংয়ের জন্য প্রস্তুত • অ্যাড-ফ্রি',
      img: 'assets/images/feature-engine.png'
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

  document.addEventListener('DOMContentLoaded', () => {
    initSimulator();
    initInstallStepper();
    initFaq();
    initCopyAndModal();
  });
})();
