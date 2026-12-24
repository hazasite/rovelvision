/* Shared data store, YouTube URL helpers, mobile navigation, and scroll animations for Rovel Vision */
(function (global) {
  'use strict';

  var SIZE_LIST = [
    { size: '6x8',   large: false, tag: 'Desk & Gift',  img: 'images/image_3.png', desc: 'Compact tabletop or bedside print in Frameless or Framed.' },
    { size: '8x10',  large: false, tag: 'Portrait',     img: 'images/image_2.png', desc: 'Classic vertical portrait for shelves and walls.' },
    { size: '8x12',  large: false, tag: 'Popular',      img: 'images/image_5.png', desc: 'Balanced 2:3 ratio for couple & event photos.' },
    { size: '10x15', large: false, tag: 'Best Seller',  img: 'images/image_1.png', desc: 'Our most-ordered wall statement size.' },
    { size: '12x18', large: true,  tag: 'Wall Art',     img: 'images/image_4.png', desc: 'Large living room focal print or multi-collage.' },
    { size: '16x24', large: true,  tag: 'Gallery',      img: 'images/image_1.png', desc: 'Studio-scale wedding & family wall centerpiece.' },
    { size: '20x30', large: true,  tag: 'Grand',        img: 'images/image_4.png', desc: 'Oversized panoramic exhibition photo frame.' }
  ];

  var DEFAULT_PRICES = {
    '6x8':   { frameless: 1200,  framed: 1200 },
    '8x10':  { frameless: 1700,  framed: 1700 },
    '8x12':  { frameless: 2200,  framed: 2200 },
    '10x15': { frameless: 2500,  framed: 2500 },
    '12x18': { frameless: 3600,  framed: 3600 },
    '16x24': { frameless: 8000,  framed: 8000 },
    '20x30': { frameless: 11000, framed: 11000 }
  };

  var DEFAULT_DELIVERY = { local: 350, island: 450, extra: 100 };

  var DEFAULT_REVIEWS = [
    {
      name: 'Kavindi Jayasinghe',
      size: '10x15" Frameless',
      rating: 5,
      text: 'The glass-look finish is super clear and glossy. Delivered safely to Galle within two days!',
      screenshot: 'images/image_1.png'
    },
    {
      name: 'Nadeesha Fernando',
      size: '12x18" Frameless',
      rating: 5,
      text: 'Ordered a custom couple design for our anniversary. Worth every rupee and looks neat on the wall.',
      screenshot: ''
    },
    {
      name: 'Tharindu Bandara',
      size: '8x12" Framed',
      rating: 5,
      text: 'Clean packaging and fast WhatsApp response from Induwara. Both framed and frameless options look premium.',
      screenshot: ''
    },
    {
      name: 'Sachini Perera',
      size: '16x24" Framed',
      rating: 5,
      text: 'Ordered the 16x24 Classic Framed portrait for our living room. Super sharp print quality!',
      screenshot: ''
    }
  ];

  var DEFAULT_VIDEOS = [
    { id: 'v1', title: '12x18" Couple Sunset Glass-Look', type: 'frameless', size: '12x18', youtubeUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' },
    { id: 'v2', title: '10x15" Classic Black Border Portrait', type: 'framed', size: '10x15', youtubeUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4' },
    { id: 'v3', title: '16x24" 4-Photo Travel Collage', type: 'frameless', size: '16x24', youtubeUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ' }
  ];

  function loadPrices() {
    var result = {};
    Object.keys(DEFAULT_PRICES).forEach(function (k) {
      result[k] = { frameless: DEFAULT_PRICES[k].frameless, framed: DEFAULT_PRICES[k].framed };
    });
    try {
      var savedV2 = JSON.parse(localStorage.getItem('rovel_prices_v2') || 'null');
      if (savedV2 && typeof savedV2 === 'object') {
        Object.keys(result).forEach(function (sz) {
          if (savedV2[sz] && typeof savedV2[sz] === 'object') {
            if (savedV2[sz].frameless !== undefined) result[sz].frameless = Number(savedV2[sz].frameless) || 0;
            if (savedV2[sz].framed !== undefined) result[sz].framed = Number(savedV2[sz].framed) || 0;
          }
        });
        return result;
      }
      // Migrate legacy single-price store if present
      var savedLegacy = JSON.parse(localStorage.getItem('rovel_prices') || 'null');
      if (savedLegacy && typeof savedLegacy === 'object') {
        Object.keys(result).forEach(function (sz) {
          if (savedLegacy[sz] !== undefined) {
            var p = Number(savedLegacy[sz]) || 0;
            result[sz] = { frameless: p, framed: p };
          }
        });
      }
    } catch (e) {}
    return result;
  }

  function savePrices(pricesObj) {
    try {
      localStorage.setItem('rovel_prices_v2', JSON.stringify(pricesObj));
    } catch (e) {}
  }

  function loadDelivery() {
    var del = { local: DEFAULT_DELIVERY.local, island: DEFAULT_DELIVERY.island, extra: DEFAULT_DELIVERY.extra };
    try {
      var saved = JSON.parse(localStorage.getItem('rovel_delivery') || 'null');
      if (saved && typeof saved === 'object') {
        del.local = saved.local !== undefined ? Number(saved.local) : del.local;
        del.island = saved.island !== undefined ? Number(saved.island) : del.island;
        del.extra = saved.extra !== undefined ? Number(saved.extra) : del.extra;
      }
    } catch (e) {}
    return del;
  }

  function saveDelivery(delObj) {
    try {
      localStorage.setItem('rovel_delivery', JSON.stringify(delObj));
    } catch (e) {}
  }

  function loadReviews() {
    try {
      var saved = JSON.parse(localStorage.getItem('rovel_reviews') || 'null');
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch (e) {}
    return DEFAULT_REVIEWS.slice();
  }

  function saveReviews(list) {
    try {
      localStorage.setItem('rovel_reviews', JSON.stringify(list));
    } catch (e) {}
  }

  function loadVideos() {
    try {
      var saved = JSON.parse(localStorage.getItem('rovel_videos') || 'null');
      if (Array.isArray(saved)) return saved;
    } catch (e) {}
    return DEFAULT_VIDEOS.slice();
  }

  function saveVideos(list) {
    try {
      localStorage.setItem('rovel_videos', JSON.stringify(list));
    } catch (e) {}
  }

  /**
   * Extract an 11-char YouTube video ID from any YouTube URL format
   * (standard watch, youtu.be, shorts, embed, live, unlisted share links).
   */
  function extractYouTubeId(url) {
    if (!url || typeof url !== 'string') return null;
    var trimmed = url.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    var patterns = [
      /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
      /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
      /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
      /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
      /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
      /[?&]v=([a-zA-Z0-9_-]{11})/
    ];
    for (var i = 0; i < patterns.length; i++) {
      var m = trimmed.match(patterns[i]);
      if (m && m[1]) return m[1];
    }
    return null;
  }

  function buildYouTubeEmbedUrl(videoId, autoplay) {
    var params = [
      'enablejsapi=1',
      'autoplay=' + (autoplay ? '1' : '0'),
      'mute=1',
      'loop=1',
      'playlist=' + encodeURIComponent(videoId),
      'controls=0',
      'modestbranding=1',
      'rel=0',
      'playsinline=1',
      'iv_load_policy=3'
    ];
    return 'https://www.youtube.com/embed/' + encodeURIComponent(videoId) + '?' + params.join('&');
  }

  function isLargeSize(sizeStr) {
    var found = SIZE_LIST.find(function (s) { return s.size === sizeStr; });
    return Boolean(found && found.large);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initMobileNav() {
    var toggle = document.getElementById('mobile-menu-btn');
    var panel = document.getElementById('mobile-menu-panel');
    if (!toggle || !panel) return;
    toggle.addEventListener('click', function () {
      var open = panel.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      var icon = toggle.querySelector('.material-symbols-outlined');
      if (icon) icon.textContent = open ? 'close' : 'menu';
    });
  }

  function initRevealAnimations() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    items.forEach(function (el) { obs.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initRevealAnimations();
  });

  global.RovelStore = {
    SIZE_LIST: SIZE_LIST,
    DEFAULT_PRICES: DEFAULT_PRICES,
    DEFAULT_DELIVERY: DEFAULT_DELIVERY,
    DEFAULT_REVIEWS: DEFAULT_REVIEWS,
    DEFAULT_VIDEOS: DEFAULT_VIDEOS,
    loadPrices: loadPrices,
    savePrices: savePrices,
    loadDelivery: loadDelivery,
    saveDelivery: saveDelivery,
    loadReviews: loadReviews,
    saveReviews: saveReviews,
    loadVideos: loadVideos,
    saveVideos: saveVideos,
    extractYouTubeId: extractYouTubeId,
    buildYouTubeEmbedUrl: buildYouTubeEmbedUrl,
    isLargeSize: isLargeSize,
    escapeHtml: escapeHtml,
    initRevealAnimations: initRevealAnimations
  };
})(window);
