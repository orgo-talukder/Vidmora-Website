/* ==========================================================================
   Vidmora Official Website — Bilingual i18n Engine (English Default + Bangla)
   ========================================================================== */

(function () {
  const LANG_KEY = 'vidmora_lang';

  const TRANSLATIONS = {
    en: {
      /* Navigation & Footer */
      'nav.home': 'Home',
      'nav.features': 'Features',
      'nav.download': 'Download APK',
      'nav.faq': 'FAQ',
      'nav.about': 'About',
      'nav.privacy': 'Privacy',
      'nav.cta': 'Download APK',
      'footer.tagline': 'Guest-first, ultra-fast Android video streaming, Shorts discovery & offline media downloader — built with privacy at the core.',
      'footer.col1': 'Explore',
      'footer.col2': 'Support',
      'footer.col3': 'Legal & Trust',
      'footer.rights': '© 2026 Vidmora. All rights reserved.',
      'footer.pkgLabel': 'Official Release:',

      /* Hero & Home */
      'home.eyebrow': 'Official Release v{version} • Android 7.0+',
      'home.heroTitle': 'Stream Beyond Limits. <span class="gradient-text">Save Everything Offline.</span>',
      'home.heroDesc': 'Discover trending videos & Shorts, stream in silky-smooth HD, and download up to 4K video or crystal-clear audio — with zero login, zero ads, and complete privacy.',
      'home.btnDownload': 'Download Vidmora APK',
      'home.btnQr': 'Scan QR for Mobile',
      'home.btnFeatures': 'Explore Features',
      'home.metaFree': '100% Free & Ad-Free',
      'home.metaNoLogin': 'No Account Required',
      'home.metaSafe': 'Verified Safe APK',
      'hero.pillVideo': '4K Video',
      'hero.pillMusic': '320k Music',
      'hero.pillShorts': 'Shorts',
      'hero.trustTitle': '100% Clean & Guest-First App',
      'hero.trustSub': 'Click any phone screenshot to view in full resolution',

      /* Duo Flagship Showcase */
      'duo.eyebrow': 'Real Android Interface',
      'duo.title': 'Built for Effortless Streaming & Instant Saving',
      'duo.sub': 'Vidmora combines a cinema-grade video & music player with a one-tap download sheet — clean, responsive, and completely ad-free.',
      'duo.c1.title': 'HD Video & Music Player',
      'duo.c1.desc': 'Stream videos with Up Next queues & Watch Later, or switch to the built-in Offline Music Player with Equalizer & Sleep Timer.',
      'duo.c1.tabVideo': 'Video Player',
      'duo.c1.tabMusic': 'Music Player',
      'duo.c2.title': 'All Sizes & Formats',
      'duo.c2.desc': 'Pick exact quality before downloading — Fast Audio (M4A/MP3), 360p data-saver, 1080p Full HD, or up to 4K Ultra HD in one tap.',

      /* Interactive App Tour */
      'tour.eyebrow': 'Interactive App Tour',
      'tour.title': 'See Every Screen Inside Vidmora',
      'tour.sub': 'Tap any screen below to explore Vidmora’s real search, player, format selector, live downloader, and offline library.',
      'tour.s0.title': 'Smart Search & Filters',
      'tour.s0.desc': 'Filter cleanly across All, Videos, Shorts, and Channels with instant results and zero login.',
      'tour.s1.title': 'Cinema Video Player',
      'tour.s1.desc': 'Follow creators locally, save to Watch Later, and queue Up Next videos effortlessly.',
      'tour.s2.title': 'Clean Format Bottom Sheet',
      'tour.s2.desc': 'See real file sizes upfront before saving Fast Audio, 360p, 1080p, or higher formats.',
      'tour.s3.title': 'High-Speed Live Downloader',
      'tour.s3.desc': 'Track real-time download speed, ETA, and pause/resume anytime with smart queue controls.',
      'tour.s4.title': 'Organized Offline Library',
      'tour.s4.desc': 'Filter saved files by Videos or Music, ready to play offline in your device Gallery & Player.',
      'tour.s5.title': 'Dedicated Offline Music Player',
      'tour.s5.desc': 'Built-in Equalizer, Playback Speed, Sleep Timer, and Queue — all styled in crisp Emerald.',

      /* Supported More Sites */
      'sites.eyebrow': 'Multi-Platform Link Support',
      'sites.title': 'Download Video & Music from More Sites',
      'sites.sub': 'Paste or share any public media link directly into Vidmora — save HD videos, Shorts, Reels, and crystal-clear audio from top platforms.',
      'sites.more': '1500+',
      'sites.moreLabel': 'More Sites',
      'sites.note': 'Just copy or share any video/audio link to Vidmora — smart link detection automatically prepares quality & download options.',

      /* Capabilities Grid */
      'cap.eyebrow': 'Everything You Need',
      'cap.title': 'Stream & Save Video, Music & Shorts',
      'cap.sub': 'One lightweight Android app packed with fast video streaming, format conversion, and smart offline playback.',
      'cap.t1': 'HD & 4K Video',
      'cap.t2': 'Vertical Shorts',
      'cap.t3': 'Audio Saver',
      'cap.t4': 'Subtitles',
      'cap.t5': 'Playlists',
      'cap.t6': 'Background Play',
      'cap.t7': 'Ambient Glow',
      'cap.t8': 'Link Receiver',
      'cap.t9': 'Wi-Fi Only Mode',
      'cap.t10': 'Zero Trackers',

      /* Phone Mockup */
      'phone.chipAll': 'For You',
      'phone.chipMusic': 'Music',
      'phone.chipGaming': 'Gaming',
      'phone.chipShorts': 'Shorts',
      'phone.vidTitle': 'Cyberpunk Emerald Night — 4K HDR Visuals',
      'phone.vidSub': 'Vidmora Showcase • 1.8M views',
      'phone.dlBtn': 'Save 4K',
      'phone.sheetTitle': 'Fast Download',
      'phone.sheetStatus': '24.6 MB/s • Ready',

      /* Marquee */
      'mq.1': 'Up to 4K 60fps Video',
      'mq.2': '320kbps High-Quality Audio',
      'mq.3': 'Full-Screen Shorts Player',
      'mq.4': 'Zero Ads & Zero Trackers',
      'mq.5': 'AMOLED Pure Black + 6 Themes',
      'mq.6': 'Gesture Brightness & Volume',
      'mq.7': 'Background & Offline Playback',
      'mq.8': 'No Google Account Needed',

      /* Home Stats */
      'stat.1.val': '4K',
      'stat.1.lbl': 'Max Video Resolution',
      'stat.2.val': '0',
      'stat.2.lbl': 'Ads, Popups or Logins',
      'stat.3.val': '320k',
      'stat.3.lbl': 'Clear Audio Quality',
      'stat.4.val': '100%',
      'stat.4.lbl': 'Private on Your Phone',

      /* Home Bento Features */
      'home.featEyebrow': 'Why Choose Vidmora',
      'home.featTitle': 'Everything Snaptube Users Love — Reimagined Faster & Cleaner',
      'home.featSub': 'Engineered from the ground up for effortless Android streaming, instant offline saving, and complete control over your data.',
      'bento.1.title': 'Blazing-Fast 4K & Audio Downloader',
      'bento.1.desc': 'Save any video in up to 4K Ultra HD quality, or download audio in top quality — all saved directly to your phone Gallery and Music app.',
      'bento.2.title': 'Guest-First Privacy Vault',
      'bento.2.desc': 'No sign-in walls. No analytics or cloud tracking. Your watch history, liked videos, playlists, and downloads never leave your phone.',
      'bento.3.title': 'Cinema Gesture Player & Ambient Glow',
      'bento.3.desc': 'Swipe left or right for brightness and volume, double-tap to seek, press-and-hold for instant 2× speed, and enjoy immersive Ambient Mode.',
      'bento.4.title': 'Shorts Shelf & Smart Personalization',
      'bento.4.desc': 'Pick your favorite topics once and enjoy a tailored discovery feed plus a dedicated full-screen vertical Shorts player.',

      /* Home Simulator */
      'sim.eyebrow': 'Interactive Preview',
      'sim.title': 'Pick Your Quality. See the Size.',
      'sim.sub': 'See how Vidmora lets you pick the video or audio quality that suits you — before you tap Download.',
      'sim.tabVideo': 'Video',
      'sim.tabAudio': 'Audio',
      'sim.tabShorts': 'Shorts',
      'sim.tabBatch': 'Playlist',
      'sim.specSize': 'File Size',
      'sim.specSpeed': 'Download Speed',
      'sim.specCodec': 'Quality Level',
      'sim.readyNote': 'Saved directly to your phone Gallery & Music app — ready to play anytime, even offline.',

      /* Home Install Preview */
      'install.eyebrow': '3-Step Quick Setup',
      'install.title': 'Install Vidmora APK in Under 60 Seconds',
      'install.sub': 'Like other popular media apps, Vidmora is downloaded directly from our official website — not the Google Play Store.',
      'install.s1.title': '1. Download Official APK',
      'install.s1.desc': 'Tap the green Download APK button to save {apkFilename} ({apkSize}) directly to your Android device.',
      'install.s2.title': '2. Allow Apps from this Source',
      'install.s2.desc': 'Open the downloaded file and tap "Allow from this source" once when your phone asks for permission.',
      'install.s3.title': '3. Install & Complete Quick Setup',
      'install.s3.desc': 'Open Vidmora and complete the short first-time setup (10 seconds) to unlock 4K video and high-quality audio downloads.',
      'install.fullGuide': 'View Full Visual Install Guide →',

      /* Home Mini FAQ & CTA */
      'home.faqTitle': 'Quick Answers Before You Download',
      'home.faqSub': 'Clear, honest answers about safety, APK installation, and offline quality.',
      'home.faqMore': 'Browse All FAQs →',
      'home.aboutTitle': 'About Vidmora',
      'home.aboutBadge': 'Guest-First Android App • Zero Ads • Pure Local Privacy',
      'home.aboutDesc': 'Vidmora is a modern, lightweight Android video streaming and offline downloader built for users who want speed, 4K clarity, and full privacy without annoying popups or mandatory logins.',
      'home.aboutH1': 'Stream & download up to 4K 60fps video or 320kbps MP3/M4A audio',
      'home.aboutH2': 'Dedicated Offline Music Player with Equalizer, Speed & Sleep Timer',
      'home.aboutH3': 'Zero accounts, zero analytics, and 100% local watch history vault',
      'home.aboutH4': 'AMOLED Pure Black + Emerald Green + 6 custom accent themes',
      'cta.title': 'Ready for Ad-Free Streaming & 4K Downloads?',
      'cta.desc': 'Join thousands of Android users enjoying fast, private, and limitless media with Vidmora v{version}.',

      /* Features Page */
      'feat.heroEyebrow': 'Complete Capabilities',
      'feat.heroTitle': 'Built for <span class="gradient-text">Speed, Quality & Control</span>',
      'feat.heroDesc': 'Every detail inside Vidmora is crafted to give you a flagship media experience — from instant video loading to high-quality offline downloads.',
      'feat.sec1Title': 'Streaming & Discovery',
      'feat.sec1Sub': 'Browse trending feeds, search with smart filters, and jump straight into full-screen Shorts without logging in.',
      'feat.c1.t': 'Instant Video Loading',
      'feat.c1.d': 'Videos start playing in under a second. You can also choose how much to pre-load — perfect for slow or fast connections.',
      'feat.c2.t': 'Dedicated Shorts Player',
      'feat.c2.d': 'Swipe seamlessly through vertical short-form videos with dedicated playback controls and one-tap offline saving.',
      'feat.c3.t': 'Direct Link Receiver',
      'feat.c3.d': 'Share or paste any video link from another app to open, stream, or download it inside Vidmora immediately.',
      'feat.c4.t': 'Smart Search Filters',
      'feat.c4.d': 'Filter results by Videos, Shorts, Channels, or Playlists — plus upload date, duration, and relevance sorting.',
      'feat.c5.t': 'Smart Topic Personalization',
      'feat.c5.d': 'Customize your home feed across Music, Gaming, Tech, Education, Sports, and more — all done privately on your device.',
      'feat.c6.t': 'Safe Content Guard',
      'feat.c6.d': 'Optional mature content filter blurs sensitive thumbnails automatically for safer family browsing.',

      'feat.sec2Title': 'Player & Downloads',
      'feat.sec2Sub': 'Watch comfortably anywhere and save files directly to your phone Gallery and Music library.',
      'feat.p1.t': 'Swipe & Hold Gestures',
      'feat.p1.d': 'Swipe left or right to adjust brightness and volume. Double-tap to skip forward, press-and-hold for 2× speed playback.',
      'feat.p2.t': 'Ambient Mode & Zoom',
      'feat.p2.d': 'Dynamic color glow that matches the video, with pinch-to-zoom fullscreen support and variable playback speed.',
      'feat.p3.t': 'Background Audio Play',
      'feat.p3.d': 'Keep listening with the screen off — choose Always On, Headphones Only, or Off mode.',
      'feat.p4.t': 'Wi-Fi Only & Quick Presets',
      'feat.p4.d': 'Save mobile data with Wi-Fi-only mode, and instantly download in your preferred quality with one-tap presets.',

      'feat.themeTitle': 'AMOLED Pure Black + 6 Accent Themes',
      'feat.themeDesc': 'Vidmora ships with Emerald Green as its signature look, alongside Dark, Light, and true AMOLED Black modes plus 5 extra accent themes.',

      /* Download Page */
      'dl.heroEyebrow': 'Official Android App',
      'dl.heroTitle': 'Download <span class="gradient-text">Vidmora APK</span>',
      'dl.heroDesc': 'Always download directly from the official Vidmora website to get a genuine, ad-free, and safe installation file.',
      'dl.cardTitle': 'Vidmora Official Android App',
      'dl.cardSub': 'Official release • Tested on Android 7 through Android 16',
      'dl.copySha': 'Copy',
      'dl.secCodeLabel': 'Security Verification Code:',
      'dl.techToggle': 'Technical Details (Optional)',
      'dl.qrTitle': 'Download on Phone',
      'dl.qrDesc': 'Scan with your Android camera or copy the direct link below.',
      'dl.copyLink': 'Copy Direct APK Link',
      'dl.stepperTitle': 'Interactive Installation Guide',
      'dl.stepperSub': 'Click any step below to preview how easy it is to install Vidmora on your phone.',
      'dl.reqTitle': 'App Details',
      'dl.thPkg': 'App ID',
      'dl.thVer': 'Version',
      'dl.thSize': 'Download Size',
      'dl.thMin': 'Minimum Android Version',
      'dl.thTarget': 'Latest Supported Android',
      'dl.thRoot': 'Special Permissions',
      'dl.noRoot': 'None — works on any standard phone',
      'dl.clTitle': 'What\'s New — v{version}',
      'dl.cl1': 'First public release with no-login streaming and a full-screen Shorts player.',
      'dl.cl2': 'Download videos in any quality from low-data to 4K, and save audio in high quality.',
      'dl.cl3': 'Gesture-based video player, ambient screen glow, background listening, and green AMOLED theme.',
      'dl.cl4': 'A short first-time setup keeps the app small and fast to download.',

      /* FAQ Page */
      'faq.heroEyebrow': 'Help Center',
      'faq.heroTitle': 'Frequently Asked <span class="gradient-text">Questions</span>',
      'faq.heroDesc': 'Everything you need to know about downloading, installing, and getting the best speed out of Vidmora.',
      'faq.searchPlaceholder': 'Search questions (e.g. Play Store, MP3, safe, 4K)...',
      'faq.fAll': 'All Topics',
      'faq.fInstall': 'Download & Install',
      'faq.fFeatures': 'Features & Quality',
      'faq.fPrivacy': 'Safety & Privacy',
      'faq.empty': 'No matching questions found. Try a different keyword.',

      'faq.q1': 'Is Vidmora completely free to use?',
      'faq.a1': 'Yes! Vidmora is 100% free with no subscriptions, no paywalled resolutions, and zero ads.',
      'faq.q2': 'Why is Vidmora not listed on the Google Play Store?',
      'faq.a2': 'Just like Snaptube, Google Play policies do not permit apps that allow saving videos directly from third-party streaming platforms. That is why we distribute the verified official APK directly here.',
      'faq.q3': 'Is the Vidmora APK safe to install on my phone?',
      'faq.a3': 'Absolutely. Vidmora requires no special device access, collects zero personal data, and every official download includes a Security Verification Code so you know the file is genuine.',
      'faq.q4': 'Why does Vidmora ask to do a short setup on first launch?',
      'faq.a4': 'To keep the app small and quick to download, the first time you open Vidmora it completes a short one-time setup (10–60 seconds) that enables high-quality video and audio downloads. This happens only once and is stored privately on your device.',
      'faq.q5': 'What video and audio quality options are available?',
      'faq.a5': 'You can download videos in 360p, 480p, 720p, 1080p Full HD, 1440p (2K), and 2160p (4K). For audio, save in high-quality MP3 (up to 320kbps) or other popular audio formats.',
      'faq.q6': 'Do I need to sign in with a Google account?',
      'faq.a6': 'Never. Vidmora is guest-first — you can search, follow channels, build playlists, and save Watch Later queues locally without creating or connecting any account.',
      'faq.q7': 'Where are my downloaded videos and songs saved?',
      'faq.a7': 'Finished downloads appear automatically in your phone’s Gallery / Movies and Music folders, so any player app on your device can open them right away.',
      'faq.q8': 'Can I play videos in the background or with the screen off?',
      'faq.a8': 'Yes. Enable Background Play in Settings → Player & Gestures and pick Always On or Headphones Only.',

      /* About Page */
      'about.heroEyebrow': 'Our Mission',
      'about.heroTitle': 'Built for <span class="gradient-text">Freedom, Speed & Privacy</span>',
      'about.heroDesc': 'Vidmora was created with a simple belief: watching and saving media on Android should feel fast, modern, and private — without intrusive ads or forced sign-ins.',
      'about.m1.t': 'Guest-First Design',
      'about.m1.d': 'Start watching and organizing playlists the second you open the app — no accounts, no email verification, and no tracking profiles.',
      'about.m2.t': 'Private on Your Phone',
      'about.m2.d': 'Your watch history, search history, followed creators, and downloads stay strictly inside your own device storage.',
      'about.m3.t': 'Crafted Like a Flagship',
      'about.m3.d': 'Designed with clean Emerald Green contrast, pure AMOLED black support, and smooth animations tailored for modern Android phones.',
      'about.contactTitle': 'Get in Touch',
      'about.contactDesc': 'Have feedback, spotted a bug, or want to suggest a feature for the next Vidmora update? Reach our team anytime.',

      /* Privacy Page */
      'priv.heroEyebrow': 'Privacy & Terms',
      'priv.heroTitle': 'Your Data Stays <span class="gradient-text">On Your Device</span>',
      'priv.heroDesc': 'We designed Vidmora from day one so we never collect, sell, or even see your viewing habits.',
      'priv.s1.t': '1. No Account & No Tracking Policy',
      'priv.s1.p': 'Vidmora does not require registration or login details. The app contains no ad networks, no trackers, and collects zero personal usage data.',
      'priv.s2.t': '2. Everything Stays on Your Phone',
      'priv.s2.p': 'All your settings, Watch Later items, liked videos, followed channels, playlists, watch history, and search history are stored only on your Android phone. You can pause or clear your history anytime from Settings.',
      'priv.s3.t': '3. Website Privacy',
      'priv.s3.p': 'This official website only uses your browser memory to remember your chosen theme (Dark/Light) and language preference (English/Bangla). No tracking cookies are used.',
      'priv.s4.t': '4. Terms of Use & Responsibility',
      'priv.s4.p': 'Vidmora is provided for personal, non-commercial media viewing and offline convenience. Users are responsible for respecting content creators’ copyrights and applicable local laws when saving media offline.',

      /* QR Modal */
      'qr.title': 'Scan to Download on Android',
      'qr.desc': 'Point your phone camera at this badge or copy the direct APK URL to transfer to your Android device.'
    },

    bn: {
      /* Navigation & Footer */
      'nav.home': 'হোম',
      'nav.features': 'ফিচারসমূহ',
      'nav.download': 'APK ডাউনলোড',
      'nav.faq': 'প্রশ্নোত্তর',
      'nav.about': 'পরিচিতি',
      'nav.privacy': 'প্রাইভেসি',
      'nav.cta': 'APK ডাউনলোড',
      'footer.tagline': 'লগইন-মুক্ত, সুপার ফাস্ট Android ভিডিও স্ট্রিমিং, শর্টস এবং অফলাইন মিডিয়া ডাউনলোডার — শতভাগ প্রাইভেসিকে অগ্রাধিকার দিয়ে তৈরি।',
      'footer.col1': 'এক্সপ্লোর',
      'footer.col2': 'সহায়তা',
      'footer.col3': 'নীতিমালা ও তথ্য',
      'footer.rights': '© ২০২৬ Vidmora. সর্বস্বত্ব সংরক্ষিত।',
      'footer.pkgLabel': 'অফিশিয়াল রিলিজ:',

      /* Hero & Home */
      'home.eyebrow': 'অফিশিয়াল রিলিজ v{version} • Android 7.0+',
      'home.heroTitle': 'সীমাহীন স্ট্রিমিং। <span class="gradient-text">ফুল স্পিডে অফলাইন সেভ।</span>',
      'home.heroDesc': 'ট্রেন্ডিং ভিডিও ও শর্টস দেখুন, ঝকঝকে HD স্ট্রিম করুন এবং 4K ভিডিও বা ক্রিস্টাল-ক্লিয়ার অডিও ডাউনলোড করুন — কোনো লগইন, বিজ্ঞাপন বা ট্র্যাকিং ছাড়াই।',
      'home.btnDownload': 'Vidmora APK ডাউনলোড করুন',
      'home.btnQr': 'মোবাইলে QR স্ক্যান করুন',
      'home.btnFeatures': 'সব ফিচার দেখুন',
      'home.metaFree': '১০০% ফ্রি ও অ্যাড-ফ্রি',
      'home.metaNoLogin': 'অ্যাকাউন্টের প্রয়োজন নেই',
      'home.metaSafe': 'যাচাইকৃত নিরাপদ APK',
      'hero.pillVideo': '4K ভিডিও',
      'hero.pillMusic': '320k মিউজিক',
      'hero.pillShorts': 'শর্টস',
      'hero.trustTitle': '১০০% ক্লিন ও লগইন-মুক্ত অ্যাপ',
      'hero.trustSub': 'যেকোনো ফোন স্ক্রিনশটে ক্লিক করে বড় আকারে দেখুন',

      /* Duo Flagship Showcase */
      'duo.eyebrow': 'আসল Android ইন্টারফেস',
      'duo.title': 'সহজ স্ট্রিমিং ও দ্রুত অফলাইন সেভের জন্য তৈরি',
      'duo.sub': 'একই অ্যাপে সিনেমা-গ্রেড ভিডিও ও মিউজিক প্লেয়ার এবং এক ট্যাপেই ডাউনলোড ফরম্যাট সিলেক্টর — ঝকঝকে, দ্রুত ও বিজ্ঞাপন-মুক্ত।',
      'duo.c1.title': 'HD ভিডিও ও মিউজিক প্লেয়ার',
      'duo.c1.desc': 'Up Next কিউ ও Watch Later সহ ভিডিও দেখুন, অথবা Equalizer ও Sleep Timer যুক্ত অফলাইন মিউজিক প্লেয়ার ব্যবহার করুন।',
      'duo.c1.tabVideo': 'ভিডিও প্লেয়ার',
      'duo.c1.tabMusic': 'মিউজিক প্লেয়ার',
      'duo.c2.title': 'সব সাইজ ও ফরম্যাট',
      'duo.c2.desc': 'ডাউনলোডের আগেই আসল ফাইল সাইজ দেখে Fast Audio (M4A/MP3), 360p, 1080p Full HD বা 4K বেছে নিন।',

      /* Interactive App Tour */
      'tour.eyebrow': 'ইন্টার‍্যাক্টিভ অ্যাপ ট্যুর',
      'tour.title': 'Vidmora অ্যাপের প্রতিটি স্ক্রিন ঘুরে দেখুন',
      'tour.sub': 'নিচের যেকোনো ধাপে ক্লিক করে Vidmora-র আসল সার্চ, প্লেয়ার, ফরম্যাট শিট, লাইভ ডাউনলোডার ও অফলাইন লাইব্রেরি দেখুন।',
      'tour.s0.title': 'স্মার্ট সার্চ ও ফিল্টার',
      'tour.s0.desc': 'লগইন ছাড়াই All, Videos, Shorts ও Channels অনুযায়ী তাৎক্ষণিক সার্চ ফলাফল দেখুন।',
      'tour.s1.title': 'সিনেমা ভিডিও প্লেয়ার',
      'tour.s1.desc': 'ফোনেই চ্যানেল ফলো করুন, Watch Later-এ সেভ করুন ও Up Next লিস্ট চালান।',
      'tour.s2.title': 'ক্লিন ফরম্যাট বটম শিট',
      'tour.s2.desc': 'ডাউনলোডের আগেই Fast Audio, 360p, 1080p সহ প্রতিটি ফরম্যাটের আসল সাইজ দেখুন।',
      'tour.s3.title': 'হাই-স্পিড লাইভ ডাউনলোডার',
      'tour.s3.desc': 'রিয়েল-টাইম স্পিড, অবশিষ্ট সময় (ETA) দেখুন এবং যেকোনো সময় Pause/Resume করুন।',
      'tour.s4.title': 'গোছানো অফলাইন লাইব্রেরি',
      'tour.s4.desc': 'Videos ও Music ট্যাব দিয়ে সেভ করা ফাইল ফিল্টার করুন এবং অফলাইনে প্লে করুন।',
      'tour.s5.title': 'ডেডিকেটেড অফলাইন মিউজিক প্লেয়ার',
      'tour.s5.desc': 'Equalizer, প্লেব্যাক স্পিড, স্লিপ টাইমার ও কিউ সহ দারুণ Emerald ডিজাইন।',

      /* Supported More Sites */
      'sites.eyebrow': 'মাল্টি-প্ল্যাটফর্ম লিংক সাপোর্ট',
      'sites.title': 'আরও অনেক সাইট থেকে ভিডিও ও মিউজিক ডাউনলোড করুন',
      'sites.sub': 'যেকোনো পাবলিক মিডিয়া লিংক কপি বা শেয়ার করে সরাসরি Vidmora-তে দিন — জনপ্রিয় সব প্ল্যাটফর্ম থেকে HD ভিডিও, শর্টস, রিলস ও অডিও সেভ করুন।',
      'sites.more': '১৫০০+',
      'sites.moreLabel': 'আরও সাইট',
      'sites.note': 'ভিডিও বা অডিওর লিংক কপি করে পেস্ট বা শেয়ার করলেই Vidmora স্বয়ংক্রিয়ভাবে কোয়ালিটি ও ডাউনলোড অপশন তৈরি করে।',

      /* Capabilities Grid */
      'cap.eyebrow': 'প্রয়োজনীয় সব সুবিধা',
      'cap.title': 'ভিডিও, মিউজিক ও শর্টস — সব এক অ্যাপে',
      'cap.sub': 'দ্রুত স্ট্রিমিং, ফরম্যাট কনভার্সন ও স্মার্ট অফলাইন প্লেব্যাকের জন্য হালকা একটি Android অ্যাপ।',
      'cap.t1': 'HD ও 4K ভিডিও',
      'cap.t2': 'ভার্টিক্যাল শর্টস',
      'cap.t3': 'অডিও সেভার',
      'cap.t4': 'সাবটাইটেল',
      'cap.t5': 'প্লেলিস্ট',
      'cap.t6': 'ব্যাকগ্রাউন্ড প্লে',
      'cap.t7': 'Ambient গ্লো',
      'cap.t8': 'লিংক রিসিভার',
      'cap.t9': 'Wi-Fi Only মোড',
      'cap.t10': 'ট্র্যাকার-মুক্ত',

      /* Phone Mockup */
      'phone.chipAll': 'আপনার জন্য',
      'phone.chipMusic': 'মিউজিক',
      'phone.chipGaming': 'গেমিং',
      'phone.chipShorts': 'শর্টস',
      'phone.vidTitle': 'এমারেল্ড নাইট ভিজ্যুয়ালস — 4K HDR ডেমো',
      'phone.vidSub': 'Vidmora শোকেস • ১.৮M ভিউ',
      'phone.dlBtn': 'সেভ 4K',
      'phone.sheetTitle': 'দ্রুত ডাউনলোড',
      'phone.sheetStatus': '২৪.৬ MB/s • প্রস্তুত',

      /* Marquee */
      'mq.1': 'সর্বোচ্চ 4K 60fps ভিডিও',
      'mq.2': '৩২০kbps হাই-কোয়ালিটি অডিও',
      'mq.3': 'ফুল-স্ক্রিন শর্টস প্লেয়ার',
      'mq.4': 'কোনো বিজ্ঞাপন বা ট্র্যাকার নেই',
      'mq.5': 'AMOLED পিওর ব্ল্যাক + ৬টি থিম',
      'mq.6': 'সোয়াইপ ব্রাইটনেস ও ভলিউম',
      'mq.7': 'ব্যাকগ্রাউন্ড ও অফলাইন প্লেব্যাক',
      'mq.8': 'Google অ্যাকাউন্ট ছাড়াই চলবে',

      /* Home Stats */
      'stat.1.val': '4K',
      'stat.1.lbl': 'সর্বোচ্চ ভিডিও রেজোলিউশন',
      'stat.2.val': '0',
      'stat.2.lbl': 'বিজ্ঞাপন, পপআপ বা লগইন',
      'stat.3.val': '320k',
      'stat.3.lbl': 'ক্রিস্টাল অডিও কোয়ালিটি',
      'stat.4.val': '100%',
      'stat.4.lbl': 'আপনার ফোনেই সুরক্ষিত',

      /* Home Bento Features */
      'home.featEyebrow': 'কেন Vidmora সেরা',
      'home.featTitle': 'Snaptube ইউজারদের পছন্দের সব সুবিধা — আরও ফাস্ট ও ক্লিন রূপে',
      'home.featSub': 'Android-এ ঝামেলাহীন স্ট্রিমিং, দ্রুত অফলাইন ডাউনলোড এবং নিজের ডেটার পূর্ণ নিয়ন্ত্রণের জন্য নতুন করে নির্মিত।',
      'bento.1.title': 'সুপার-ফাস্ট 4K ও অডিও ডাউনলোডার',
      'bento.1.desc': '360p ডেটা-সেভার থেকে শুরু করে 4K আল্ট্রা এইচডি ভিডিও, কিংবা হাই-কোয়ালিটি অডিও ডাউনলোড করুন — সরাসরি আপনার ফোনের গ্যালারি ও মিউজিক অ্যাপে সেভ হবে।',
      'bento.2.title': 'লগইন-মুক্ত প্রাইভেসি ভল্ট',
      'bento.2.desc': 'কোনো সাইন-ইন বা ট্র্যাকিং নেই। আপনার ওয়াচ হিস্ট্রি, লাইক করা ভিডিও, প্লেলিস্ট এবং ডাউনলোড সবসময় আপনার ফোনেই সুরক্ষিত থাকে।',
      'bento.3.title': 'সিনেমা গেসচার প্লেয়ার ও Ambient গ্লো',
      'bento.3.desc': 'বাম-ডানে সোয়াইপ করে ব্রাইটনেস ও ভলিউম কন্ট্রোল, ডাবল-ট্যাপে ফাস্ট-ফরওয়ার্ড, হোল্ড করে ২× স্পিড এবং চমৎকার Ambient Mode।',
      'bento.4.title': 'ডেডিকেটেড শর্টস ও স্মার্ট ফিড',
      'bento.4.desc': 'একবার আপনার পছন্দের টপিক বাছাই করুন আর উপভোগ করুন পার্সোনালাইজড হোম ফিড ও ফুল-স্ক্রিন ভার্টিক্যাল শর্টস প্লেয়ার।',

      /* Home Simulator */
      'sim.eyebrow': 'ইন্টার‍্যাক্টিভ প্রিভিউ',
      'sim.title': 'পছন্দের কোয়ালিটি বাছুন, স্পিড দেখুন',
      'sim.sub': 'ডাউনলোডে ট্যাপ করার আগেই Vidmora-তে কীভাবে রেজোলিউশন, অডিও বিটরেট, শর্টস বা পুরো প্লেলিস্ট বাছাই করা যায় তা পরীক্ষা করে দেখুন।',
      'sim.tabVideo': 'ভিডিও',
      'sim.tabAudio': 'অডিও',
      'sim.tabShorts': 'শর্টস',
      'sim.tabBatch': 'প্লেলিস্ট',
      'sim.specSize': 'আনুমানিক সাইজ',
      'sim.specSpeed': 'সর্বোচ্চ স্পিড',
      'sim.specCodec': 'মানের স্তর',
      'sim.readyNote': 'ডাউনলোডের সাথে সাথে আপনার ফোনের গ্যালারি ও মিউজিক অ্যাপে অফলাইনে চলবে।',

      /* Home Install Preview */
      'install.eyebrow': '৩ ধাপে সহজ সেটআপ',
      'install.title': '১ মিনিটেরও কম সময়ে Vidmora APK ইনস্টল করুন',
      'install.sub': 'অন্যান্য জনপ্রিয় মিডিয়া অ্যাপের মতোই Vidmora Google Play Store-এ নেই — সরাসরি আমাদের অফিশিয়াল ওয়েবসাইট থেকেই নিরাপদ APK ডাউনলোড করা যায়।',
      'install.s1.title': '১. অফিশিয়াল APK ডাউনলোড করুন',
      'install.s1.desc': 'সবুজ Download APK বাটনে ট্যাপ করে সরাসরি আপনার ফোনে {apkFilename} ({apkSize}) সেভ করুন।',
      'install.s2.title': '২. এই সোর্স থেকে অনুমতি দিন',
      'install.s2.desc': 'ডাউনলোড করা ফাইলটি খুলুন এবং ফোন যখন অনুমতি চাইবে তখন "Allow from this source" একবার ট্যাপ করুন।',
      'install.s3.title': '৩. ইনস্টল ও দ্রুত সেটআপ সম্পন্ন করুন',
      'install.s3.desc': 'Vidmora খুলুন এবং প্রথমবারের ছোট সেটআপ (১০ সেকেন্ড) সম্পন্ন করুন — এরপরই 4K ভিডিও ও হাই-কোয়ালিটি অডিও ডাউনলোড চালু হবে।',
      'install.fullGuide': 'সম্পূর্ণ ভিজ্যুয়াল ইনস্টল গাইড দেখুন →',

      /* Home Mini FAQ & CTA */
      'home.faqTitle': 'ডাউনলোডের আগে সাধারণ কিছু প্রশ্নোত্তর',
      'home.faqSub': 'নিরাপত্তা, APK ইনস্টল ও অফলাইন কোয়ালিটি সম্পর্কে সহজ ও স্পষ্ট উত্তর।',
      'home.faqMore': 'সব প্রশ্নোত্তর দেখুন →',
      'home.aboutTitle': 'Vidmora সম্পর্কে',
      'home.aboutBadge': 'লগইন-মুক্ত Android অ্যাপ • বিজ্ঞাপন-মুক্ত • ১০০% লোকাল প্রাইভেসি',
      'home.aboutDesc': 'Vidmora হলো আধুনিক ও হালকা একটি Android ভিডিও স্ট্রিমিং ও অফলাইন ডাউনলোডার অ্যাপ — যেখানে কোনো বিরক্তিকর পপআপ বা লগইন ছাড়াই দ্রুত গতি ও 4K কোয়ালিটি পাবেন।',
      'home.aboutH1': 'সর্বোচ্চ 4K 60fps ভিডিও বা 320kbps MP3/M4A অডিও স্ট্রিম ও সেভ করুন',
      'home.aboutH2': 'Equalizer, স্পিড ও স্লিপ টাইমারসহ ডেডিকেটেড অফলাইন মিউজিক প্লেয়ার',
      'home.aboutH3': 'কোনো অ্যাকাউন্ট বা অ্যানালিটিক্স নেই — ওয়াচ হিস্ট্রি কেবল আপনার ফোনে থাকে',
      'home.aboutH4': 'AMOLED পিওর ব্ল্যাক + Emerald Green সহ ৬টি কাস্টম অ্যাকসেন্ট থিম',
      'cta.title': 'অ্যাড-ফ্রি স্ট্রিমিং ও 4K ডাউনলোডের জন্য প্রস্তুত?',
      'cta.desc': 'লগইন ছাড়াই দ্রুত, নিরাপদ ও সীমাহীন বিনোদন উপভোগ করতে আজই Vidmora v{version} ডাউনলোড করুন।',

      /* Features Page */
      'feat.heroEyebrow': 'সম্পূর্ণ ফিচার তালিকা',
      'feat.heroTitle': 'গতি, কোয়ালিটি ও <span class="gradient-text">পূর্ণ নিয়ন্ত্রণের জন্য তৈরি</span>',
      'feat.heroDesc': 'দ্রুত ভিডিও লোডিং থেকে শুরু করে হাই-কোয়ালিটি অফলাইন ডাউনলোড — Vidmora-র প্রতিটি অংশ সাজানো হয়েছে সহজ ও সেরা অভিজ্ঞতা দেওয়ার জন্য।',
      'feat.sec1Title': 'স্ট্রিমিং ও ডিসকভারি',
      'feat.sec1Sub': 'কোনো লগইন ছাড়াই ট্রেন্ডিং ফিড দেখুন, স্মার্ট ফিল্টার দিয়ে সার্চ করুন এবং ফুল-স্ক্রিন শর্টস উপভোগ করুন।',
      'feat.c1.t': 'তাৎক্ষণিক ভিডিও লোডিং',
      'feat.c1.d': '১ সেকেন্ডেরও কম সময়ে ভিডিও চলা শুরু হয়। আপনার ইন্টারনেটের গতি অনুযায়ী ভিডিও কতটুকু আগে থেকে লোড হবে তা সহজেই বেছে নিতে পারবেন।',
      'feat.c2.t': 'ডেডিকেটেড শর্টস প্লেয়ার',
      'feat.c2.d': 'সোয়াইপ করে বিরতিহীন ভার্টিক্যাল শর্টস দেখুন এবং এক ট্যাপেই অফলাইনে সেভ করুন।',
      'feat.c3.t': 'ডাইরেক্ট লিংক রিসিভার',
      'feat.c3.d': 'অন্য যেকোনো অ্যাপ থেকে ভিডিও লিংক শেয়ার বা পেস্ট করলেই সাথে সাথে Vidmora-তে প্লে বা ডাউনলোড করা যাবে।',
      'feat.c4.t': 'স্মার্ট সার্চ ফিল্টার',
      'feat.c4.d': 'ভিডিও, শর্টস, চ্যানেল বা প্লেলিস্ট অনুযায়ী ফিল্টার করুন — সাথে আপলোড ডেট, সময়সীমা ও ভিউ অনুযায়ী সাজিয়ে নিন।',
      'feat.c5.t': 'স্মার্ট টপিক পার্সোনালাইজেশন',
      'feat.c5.d': 'মিউজিক, গেমিং, টেক, এডুকেশন বা স্পোর্টস — পছন্দের বিষয় বাছাই করুন, আর সব সুপারিশ তৈরি হবে সম্পূর্ণ আপনার ডিভাইসে।',
      'feat.c6.t': 'সেফ কন্টেন্ট গার্ড',
      'feat.c6.d': 'ঐচ্ছিক সেন্সিটিভ কন্টেন্ট ফিল্টার অন থাকলে স্পর্শকাতর থাম্বনেইল স্বয়ংক্রিয়ভাবে ব্লার হয়ে যাবে।',

      'feat.sec2Title': 'প্লেয়ার ও স্মার্ট ডাউনলোড',
      'feat.sec2Sub': 'যেকোনো জায়গায় আরামে দেখুন এবং সরাসরি ফোনের গ্যালারি ও মিউজিক লাইব্রেরিতে সেভ করুন।',
      'feat.p1.t': 'সোয়াইপ ও হোল্ড গেসচার',
      'feat.p1.d': 'বাম/ডানে সোয়াইপ করে ব্রাইটনেস ও ভলিউম কমান-বাড়ান। ডাবল-ট্যাপে ভিডিও সামনে-পেছনে নিন এবং চেপে ধরে ২× স্পিডে দেখুন।',
      'feat.p2.t': 'Ambient মোড ও জুম',
      'feat.p2.d': 'ভিডিওর রঙের সাথে মিলিয়ে ব্যাকগ্রাউন্ড গ্লো, ফুল-স্ক্রিন জুম এবং নিজের পছন্দমতো প্লেব্যাক স্পিড কন্ট্রোল।',
      'feat.p3.t': 'ব্যাকগ্রাউন্ড অডিও প্লে',
      'feat.p3.d': 'স্ক্রিন বন্ধ রেখেও অডিও শুনুন — Always On, Headphones Only অথবা Off মোডের সুবিধা।',
      'feat.p4.t': 'Wi-Fi Only ও কুইক প্রিসেট',
      'feat.p4.d': 'মোবাইল ডেটা বাঁচাতে Wi-Fi Only মোড এবং এক ট্যাপেই পছন্দের কোয়ালিটিতে (1080p, 720p বা অডিও) ডাউনলোড।',

      'feat.themeTitle': 'AMOLED পিওর ব্ল্যাক + ৬টি অ্যাকসেন্ট থিম',
      'feat.themeDesc': 'Vidmora-র সিগনেচার Emerald Green থিমের পাশাপাশি Dark, Light ও পিওর AMOLED Black মোড এবং আরও ৫টি কালার প্যালেট রয়েছে।',

      /* Download Page */
      'dl.heroEyebrow': 'অফিশিয়াল Android অ্যাপ',
      'dl.heroTitle': 'ডাউনলোড করুন <span class="gradient-text">Vidmora APK</span>',
      'dl.heroDesc': 'ম্যালওয়্যার-মুক্ত, অ্যাড-ফ্রি ও আসল অ্যাপ পেতে সবসময় আমাদের অফিশিয়াল ওয়েবসাইট থেকেই APK ডাউনলোড করুন।',
      'dl.cardTitle': 'Vidmora অফিশিয়াল Android অ্যাপ',
      'dl.cardSub': 'অফিশিয়াল রিলিজ • Android 7 থেকে Android 16 পর্যন্ত পরীক্ষিত',
      'dl.copySha': 'কপি',
      'dl.secCodeLabel': 'নিরাপত্তা যাচাই কোড:',
      'dl.techToggle': 'টেকনিক্যাল তথ্য (ঐচ্ছিক)',
      'dl.qrTitle': 'ফোনে ডাউনলোড করুন',
      'dl.qrDesc': 'ফোনের ক্যামেরা দিয়ে স্ক্যান করুন অথবা নিচের সরাসরি লিংক কপি করুন।',
      'dl.copyLink': 'ডাইরেক্ট APK লিংক কপি করুন',
      'dl.stepperTitle': 'ইন্টার‍্যাক্টিভ ইনস্টলেশন গাইড',
      'dl.stepperSub': 'ফোনে Vidmora ইনস্টল করা কত সহজ তা দেখতে নিচের প্রতিটি ধাপে ক্লিক করুন।',
      'dl.reqTitle': 'অ্যাপ সম্পর্কিত তথ্য',
      'dl.thPkg': 'অ্যাপ আইডি',
      'dl.thVer': 'বর্তমান ভার্সন',
      'dl.thSize': 'ডাউনলোড সাইজ',
      'dl.thMin': 'ন্যূনতম Android ভার্সন',
      'dl.thTarget': 'সর্বশেষ সাপোর্টেড Android',
      'dl.thRoot': 'বিশেষ পারমিশন',
      'dl.noRoot': 'লাগবে না — যেকোনো সাধারণ ফোনেই চলবে',
      'dl.clTitle': 'নতুন কী কী থাকছে — v{version}',
      'dl.cl1': 'লগইন-মুক্ত স্ট্রিমিং ও ফুল-স্ক্রিন শর্টস প্লেয়ারসহ Vidmora-র প্রথম পাবলিক রিলিজ।',
      'dl.cl2': 'ডেটা-সেভার থেকে শুরু করে 4K পর্যন্ত যেকোনো কোয়ালিটিতে ভিডিও এবং হাই-কোয়ালিটি অডিও ডাউনলোড সুবিধা।',
      'dl.cl3': 'সহজ গেসচার প্লেয়ার, Ambient গ্লো, ব্যাকগ্রাউন্ড প্লে এবং সবুজ AMOLED থিম।',
      'dl.cl4': 'অ্যাপের সাইজ ছোট ও দ্রুত ডাউনলোডযোগ্য রাখতে প্রথমবার খোলার সময় ছোট একটি সেটআপ।',

      /* FAQ Page */
      'faq.heroEyebrow': 'সহায়তা কেন্দ্র',
      'faq.heroTitle': 'সচরাচর জিজ্ঞাসিত <span class="gradient-text">প্রশ্ন ও উত্তর</span>',
      'faq.heroDesc': 'Vidmora ডাউনলোড, ইনস্টলেশন এবং সর্বোচ্চ স্পিড পাওয়ার সব প্রশ্নের উত্তর এখানে পাবেন।',
      'faq.searchPlaceholder': 'প্রশ্ন খুঁজুন (যেমন: Play Store, MP3, নিরাপদ, 4K)...',
      'faq.fAll': 'সব বিষয়',
      'faq.fInstall': 'ডাউনলোড ও ইনস্টল',
      'faq.fFeatures': 'ফিচার ও কোয়ালিটি',
      'faq.fPrivacy': 'নিরাপত্তা ও প্রাইভেসি',
      'faq.empty': 'মিলে যাওয়া কোনো প্রশ্ন পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন।',

      'faq.q1': 'Vidmora ব্যবহার করা কি সম্পূর্ণ ফ্রি?',
      'faq.a1': 'হ্যাঁ! Vidmora ১০০% ফ্রি — এতে কোনো সাবস্ক্রিপশন, পেইড কোয়ালিটি লক বা বিজ্ঞাপন নেই।',
      'faq.q2': 'Vidmora কেন Google Play Store-এ নেই?',
      'faq.a2': 'Snaptube-এর মতোই, Google Play-এর নীতিমালা অনুযায়ী তৃতীয় পক্ষের স্ট্রিমিং প্ল্যাটফর্ম থেকে সরাসরি ভিডিও ডাউনলোডের সুবিধা দেওয়া অ্যাপ সেখানে রাখা যায় না। তাই আমরা সরাসরি এখান থেকে যাচাইকৃত APK দিচ্ছি।',
      'faq.q3': 'Vidmora APK ফোনে ইনস্টল করা কি নিরাপদ?',
      'faq.a3': 'অবশ্যই নিরাপদ। Vidmora-তে কোনো বিশেষ পারমিশন বা ব্যক্তিগত তথ্য লাগে না এবং ডাউনলোড পেজে ফাইল যাচাইয়ের জন্য আসল নিরাপত্তা যাচাই কোড দেওয়া আছে।',
      'faq.q4': 'প্রথমবার অ্যাপ খোলার পর একটি ছোট সেটআপ করতে বলে কেন?',
      'faq.a4': 'মূল অ্যাপের ফাইল সাইজ ছোট ও দ্রুত ডাউনলোডযোগ্য রাখতে, প্রথমবার খোলার সময় একবারের জন্য ছোট একটি সেটআপ (১০–৬০ সেকেন্ড) সম্পন্ন হয়। এর ফলেই 4K ভিডিও ও হাই-কোয়ালিটি অডিও ডাউনলোড চালু হয় এবং সবকিছু আপনার ফোনেই নিরাপদে থাকে।',
      'faq.q5': 'কোন কোন ভিডিও ও অডিও কোয়ালিটি সাপোর্ট করে?',
      'faq.a5': 'ভিডিওতে 360p, 480p, 720p, 1080p Full HD, 1440p (2K) এবং 2160p (4K) পর্যন্ত — আর অডিওতে MP3 (৩২০kbps পর্যন্ত) সহ জনপ্রিয় সব অডিও কোয়ালিটি সাপোর্ট করে।',
      'faq.q6': 'অ্যাপ চালাতে কি Google অ্যাকাউন্টে লগইন করতে হবে?',
      'faq.a6': 'একদমই না। কোনো অ্যাকাউন্ট বা লগইন ছাড়াই আপনি সার্চ করতে, চ্যানেল ফলো করতে, প্লেলিস্ট তৈরি করতে এবং Watch Later তালিকা সংরক্ষণ করতে পারবেন।',
      'faq.q7': 'ডাউনলোড করা ভিডিও ও গান ফোনের কোথায় সেভ হয়?',
      'faq.a7': 'ডাউনলোড শেষ হওয়ার সাথে সাথেই ফাইলগুলো আপনার ফোনের গ্যালারি (Movies) এবং মিউজিক প্লেয়ার ফোল্ডারে স্বয়ংক্রিয়ভাবে যুক্ত হয়ে যায়।',
      'faq.q8': 'স্ক্রিন বন্ধ রেখে বা ব্যাকগ্রাউন্ডে কি অডিও শোনা যায়?',
      'faq.a8': 'হ্যাঁ। Settings › Player & Gestures থেকে Background Play চালু করে Always On অথবা Headphones Only মোড বেছে নিতে পারবেন।',

      /* About Page */
      'about.heroEyebrow': 'আমাদের লক্ষ্য',
      'about.heroTitle': 'স্বাধীনতা, গতি ও <span class="gradient-text">প্রাইভেসির জন্য নির্মিত</span>',
      'about.heroDesc': 'একটি সহজ বিশ্বাস থেকে Vidmora-র জন্ম: Android-এ মিডিয়া দেখা ও সেভ করা হওয়া উচিত দ্রুত, আধুনিক এবং বিরক্তিকর বিজ্ঞাপন বা জোরপূর্বক লগইন-মুক্ত।',
      'about.m1.t': 'লগইন-মুক্ত ব্যবহার',
      'about.m1.d': 'অ্যাপ খোলার সাথে সাথেই দেখা শুরু করুন এবং নিজের প্লেলিস্ট সাজান — কোনো ইমেইল ভেরিফিকেশন বা অ্যাকাউন্টের ঝামেলা নেই।',
      'about.m2.t': 'আপনার ফোনেই সুরক্ষিত',
      'about.m2.d': 'আপনার ওয়াচ হিস্ট্রি, সার্চ হিস্ট্রি, ফলো করা চ্যানেল এবং ডাউনলোড শুধু আপনার ডিভাইসের ভেতরেই সংরক্ষিত থাকে।',
      'about.m3.t': 'ফ্ল্যাগশিপ ডিজাইন',
      'about.m3.d': 'চোখের আরামদায়ক Emerald Green কনট্রাস্ট, পিওর AMOLED ব্ল্যাক এবং আধুনিক মসৃণ অ্যানিমেশনে তৈরি।',
      'about.contactTitle': 'যোগাযোগ করুন',
      'about.contactDesc': 'কোনো পরামর্শ, বাগ রিপোর্ট বা নতুন ফিচারের অনুরোধ জানাতে চাইলে আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন।',

      /* Privacy Page */
      'priv.heroEyebrow': 'প্রাইভেসি ও শর্তাবলী',
      'priv.heroTitle': 'আপনার সব ডেটা <span class="gradient-text">আপনার ডিভাইসেই থাকে</span>',
      'priv.heroDesc': 'আমরা Vidmora এমনভাবে তৈরি করেছি যাতে আপনার দেখার অভ্যাস কখনোই আমরা সংগ্রহ, সংরক্ষণ বা শেয়ার না করি।',
      'priv.s1.t': '১. অ্যাকাউন্ট ও ট্র্যাকিং-মুক্ত নীতি',
      'priv.s1.p': 'Vidmora ব্যবহারের জন্য কোনো নিবন্ধন বা ব্যক্তিগত তথ্য লাগে না। অ্যাপে কোনো বিজ্ঞাপন নেটওয়ার্ক, ট্র্যাকার বা ডেটা সংগ্রহের ব্যবস্থা নেই।',
      'priv.s2.t': '২. সবকিছু আপনার ফোনেই থাকে',
      'priv.s2.p': 'আপনার সেটিংস, Watch Later, লাইক করা ভিডিও, ফলো করা চ্যানেল, প্লেলিস্ট এবং ওয়াচ হিস্ট্রি কেবল আপনার Android ফোনেই সেভ থাকে। আপনি যেকোনো সময় Settings থেকে হিস্ট্রি বন্ধ বা ডিলিট করতে পারবেন।',
      'priv.s3.t': '৩. ওয়েবসাইটের প্রাইভেসি',
      'priv.s3.p': 'এই ওয়েবসাইটটি শুধু আপনার পছন্দ করা থিম (Dark/Light) এবং ভাষা (English/বাংলা) মনে রাখার জন্য আপনার ব্রাউজার মেমোরি ব্যবহার করে। কোনো ট্র্যাকিং কুকি ব্যবহার করা হয় না।',
      'priv.s4.t': '৪. ব্যবহারের শর্তাবলী ও দায়িত্ব',
      'priv.s4.p': 'Vidmora শুধুমাত্র ব্যক্তিগত ও অ-বাণিজ্যিক মিডিয়া দেখা এবং অফলাইন সুবিধার জন্য তৈরি। অফলাইনে কন্টেন্ট সংরক্ষণের ক্ষেত্রে ক্রিয়েটরের কপিরাইট ও স্থানীয় আইন মেনে চলা ব্যবহারকারীর দায়িত্ব।',

      /* QR Modal */
      'qr.title': 'Android-এ ডাউনলোড করতে স্ক্যান করুন',
      'qr.desc': 'আপনার ফোনের ক্যামেরা দিয়ে স্ক্যান করুন অথবা সরাসরি APK লিংক কপি করে ফোনে খুলুন।'
    }
  };

  function interpolateRelease(text) {
    const cfg = window.VIDMORA_CONFIG || {};
    const version = cfg.version || '1.1';
    const apkFilename = cfg.apkFilename || `Vidmora_v${version}.apk`;
    const apkSize = cfg.apkSize || '64.4 MB';
    return String(text)
      .replace(/\{version\}/g, version)
      .replace(/\{apkFilename\}/g, apkFilename)
      .replace(/\{apkSize\}/g, apkSize);
  }

  function applyLanguage(lang) {
    const chosen = TRANSLATIONS[lang] ? lang : 'en';
    const dict = TRANSLATIONS[chosen];

    document.documentElement.lang = chosen;
    localStorage.setItem(LANG_KEY, chosen);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = interpolateRelease(dict[key]);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = interpolateRelease(dict[key]);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', interpolateRelease(dict[key]));
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const btnLang = btn.getAttribute('data-lang-btn');
      btn.classList.toggle('is-active', btnLang === chosen);
      btn.setAttribute('aria-pressed', btnLang === chosen ? 'true' : 'false');
    });

    window.dispatchEvent(new CustomEvent('vidmora:langchange', { detail: { lang: chosen } }));
  }

  window.refreshVidmoraI18n = () => applyLanguage(document.documentElement.lang || 'en');

  document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem(LANG_KEY) || 'en';
    applyLanguage(saved);

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang-btn') || 'en';
        applyLanguage(nextLang);
      });
    });
  });
})();
