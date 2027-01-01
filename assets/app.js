/* =========================================================
   LH MEDICAL · 정형외과 수술기구 스터디 노트 — app.js
   실시간 검색 · 카테고리 필터 · 카드 상세 모달
   ========================================================= */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var grid = $('#grid');
  if (!grid) return;

  var cards = $$('.card', grid);
  var total = cards.length;
  var chips = $$('.chip');
  var searchInput = $('#searchInput');
  var searchClear = $('#searchClear');
  var resultCount = $('#resultCount');
  var empty = $('#empty');
  var emptyReset = $('#emptyReset');
  var toolbar = $('#toolbar');
  var toTop = $('#toTop');

  var modal = $('#modal');
  var modalDialog = $('.modal__dialog', modal);
  var modalNum = $('#modalNum');
  var modalCat = $('#modalCat');
  var modalTitle = $('#modalTitle');
  var modalStatus = $('#modalStatus');
  var modalDesc = $('#modalDesc');
  var modalBlog = $('#modalBlog');
  var modalBlogLabel = $('#modalBlogLabel');

  var activeCat = 'all';
  var query = '';
  var lastFocused = null;

  /* ---------- helpers ---------- */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
  function weekdayOf(iso) {
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return WEEKDAYS[d.getDay()];
  }

  function setTitle(card, highlighted) {
    var el = $('.card__title', card);
    var original = card.dataset.title || '';
    if (!highlighted || !query) { el.textContent = original; return; }
    var lower = original.toLowerCase();
    var q = query.toLowerCase();
    var i = 0;
    var out = '';
    while (i <= original.length) {
      var idx = lower.indexOf(q, i);
      if (idx === -1) { out += escapeHtml(original.slice(i)); break; }
      out += escapeHtml(original.slice(i, idx)) + '<mark>' + escapeHtml(original.slice(idx, idx + q.length)) + '</mark>';
      i = idx + q.length;
    }
    el.innerHTML = out;
  }

  /* ---------- filtering ---------- */
  function applyFilter() {
    var q = query.trim().toLowerCase();
    var visible = 0;

    cards.forEach(function (card) {
      var catOk = activeCat === 'all' || card.dataset.cat === activeCat;
      var hay = card.dataset.search || '';
      var qOk = !q || hay.indexOf(q) !== -1;
      var show = catOk && qOk;
      card.hidden = !show;
      if (show) {
        visible++;
        setTitle(card, q.length > 0);
      } else {
        setTitle(card, false);
      }
    });

    var filtered = activeCat !== 'all' || q.length > 0;
    if (filtered) {
      resultCount.innerHTML = '전체 ' + total + '편 중 <strong>' + visible + '</strong>편 표시 중';
    } else {
      resultCount.innerHTML = '전체 <strong>' + total + '</strong>편 표시 중';
    }

    grid.style.display = visible === 0 ? 'none' : '';
    empty.hidden = visible !== 0;
  }

  function setCategory(cat) {
    activeCat = cat;
    chips.forEach(function (chip) {
      var on = chip.dataset.cat === cat;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyFilter();
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () { setCategory(chip.dataset.cat); });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      query = searchInput.value;
      if (searchClear) searchClear.hidden = query.length === 0;
      applyFilter();
    });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && searchInput.value) {
        e.stopPropagation();
        clearSearch();
      }
    });
  }

  function clearSearch() {
    query = '';
    if (searchInput) { searchInput.value = ''; searchInput.focus(); }
    if (searchClear) searchClear.hidden = true;
    applyFilter();
  }

  if (searchClear) {
    searchClear.addEventListener('click', clearSearch);
  }

  function resetAll() {
    query = '';
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.hidden = true;
    setCategory('all');
  }

  if (emptyReset) {
    emptyReset.addEventListener('click', function () {
      resetAll();
      if (searchInput) searchInput.focus();
    });
  }

  /* ---------- modal ---------- */
  var BLOG = modalBlog ? modalBlog.getAttribute('href') : 'https://blog.naver.com/lhmedical_note';

  function openModal(card) {
    var num = parseInt(card.dataset.num, 10);
    var status = card.dataset.status;
    var date = card.dataset.date || '';
    var cat = card.dataset.cat || '';
    var title = card.dataset.title || '';
    var prettyDate = date + '(' + weekdayOf(date) + ')';
    var accent = getComputedStyle(card).getPropertyValue('--cat-color').trim() || '#0B5E6F';

    modalDialog.style.setProperty('--modal-accent', accent);
    modalNum.textContent = '#' + (num < 10 ? '0' + num : num);
    modalCat.textContent = cat;
    modalTitle.textContent = title;

    if (status === 'published') {
      modalStatus.innerHTML = '<span class="badge badge--pub">✅ 발행</span>';
      modalDesc.innerHTML = '이 글은 네이버 블로그 「LH 메디칼」에 <span class="nowrap">' + prettyDate + '</span>에 발행을 마친 스터디 노트입니다. 전문은 아래 버튼으로 네이버 블로그에서 확인하실 수 있습니다.';
      modalBlogLabel.textContent = '네이버 블로그에서 보기';
    } else {
      modalStatus.innerHTML = '<span class="badge badge--soon">🕒 예정</span>';
      modalDesc.innerHTML = '아직 공개 전인 예약 대기 글입니다. <span class="nowrap">' + prettyDate + ' 08:30</span>에 네이버 블로그에 공개될 예정이며, 공개되면 아래 블로그에서 전문을 보실 수 있습니다. 본문은 공개 전까지 이 아카이브에 올라가지 않습니다.';
      modalBlogLabel.textContent = '네이버 블로그 채널 보기';
    }
    modalBlog.setAttribute('href', BLOG);

    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalDialog.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    lastFocused = null;
  }

  cards.forEach(function (card) {
    var btn = $('.card__open', card);
    if (btn) btn.addEventListener('click', function () { openModal(card); });
  });

  $$('[data-close]', modal).forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  modal.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    var focusables = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', modalDialog)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === modalDialog)) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  });

  /* ---------- keyboard shortcut ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/') return;
    var t = e.target;
    var tag = t && t.tagName ? t.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || (t && t.isContentEditable)) return;
    if (!modal.hidden) return;
    if (!searchInput) return;
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  });

  /* ---------- sticky toolbar + back to top ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      if (toolbar) {
        var stuck = toolbar.getBoundingClientRect().top <= 1 && window.scrollY > 200;
        toolbar.classList.toggle('is-stuck', stuck);
      }
      if (toTop) toTop.hidden = window.scrollY < 700;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- responsive placeholder ---------- */
  if (searchInput && window.matchMedia) {
    var mq = window.matchMedia('(max-width: 560px)');
    var setPlaceholder = function () {
      searchInput.setAttribute('placeholder', mq.matches
        ? '검색 (예: 발목, 앵커, ORIF)'
        : '제목·키워드 검색 (예: 발목, 앵커, ORIF, 수가)');
    };
    setPlaceholder();
    if (mq.addEventListener) mq.addEventListener('change', setPlaceholder);
    else if (mq.addListener) mq.addListener(setPlaceholder);
  }

  /* ---------- init ---------- */
  applyFilter();
})();
