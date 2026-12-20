(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Split headings into masked words */
  $$('[data-split]').forEach(function (el) {
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var i = document.createElement('span'); i.textContent = t;
            i.style.setProperty('--n', n++); w.appendChild(i); frag.appendChild(w);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1) { walk(c); }
      });
    })(el);
  });

  /* Loader + intro */
  var loader = $('#loader');
  function intro() {
    document.body.classList.add('ready');
    var h = $('.hero .split'); if (h) h.classList.add('in');
    if (loader) { loader.classList.add('done'); setTimeout(function () { loader.style.display = 'none'; }, 1300); }
    document.body.classList.remove('lock');
  }
  document.body.classList.add('lock');
  var wait = reduce ? 0 : 2200;
  window.addEventListener('load', function () { setTimeout(intro, wait); });
  setTimeout(intro, 4500); // safety net

  /* Scroll reveals */
  var targets = $$('.reveal, .reveal-img');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  } else { targets.forEach(function (t) { t.classList.add('in'); }); }

  /* Sparkles */
  var sp = $('#sparkles');
  if (sp && !reduce) {
    for (var i = 0; i < 16; i++) {
      var s = document.createElement('span'); s.className = 'spark';
      var sz = 8 + Math.random() * 14;
      s.style.cssText = 'left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;width:' + sz + 'px;height:' + sz + 'px;--t:' + (2.5 + Math.random() * 3) + 's;--dl:' + (2 + Math.random() * 4) + 's';
      sp.appendChild(s);
    }
  }

  /* Nav: scrolled / hide-on-scroll-down, progress bar, parallax */
  var nav = $('#nav'), bar = $('#progress'), lastY = 0, ticking = false;
  var par = $$('[data-speed]');
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hide', y > lastY && y > 400 && !document.body.classList.contains('menu-open'));
    lastY = y;
    bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    if (!reduce) {
      par.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        var off = (r.top + r.height / 2 - window.innerHeight / 2) * parseFloat(el.dataset.speed);
        el.style.translate = '0 ' + (-off).toFixed(1) + 'px';
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Hero mouse parallax */
  var hero = $('.hero');
  if (hero && fine && !reduce) {
    var depthEls = $$('[data-depth]', hero), mx = 0, my = 0, cx = 0, cy = 0;
    hero.addEventListener('mousemove', function (e) {
      mx = (e.clientX / window.innerWidth - 0.5); my = (e.clientY / window.innerHeight - 0.5);
    });
    (function loop() {
      cx += (mx - cx) * 0.06; cy += (my - cy) * 0.06;
      depthEls.forEach(function (el) {
        var d = parseFloat(el.dataset.depth);
        el.style.transform = 'translate3d(' + (cx * d).toFixed(2) + 'px,' + (cy * d).toFixed(2) + 'px,0)';
      });
      requestAnimationFrame(loop);
    })();
  }

  /* Custom cursor */
  if (fine) {
    var dot = $('#cursorDot'), ring = $('#cursorRing'), px = 0, py = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', function (e) {
      px = e.clientX; py = e.clientY; document.body.classList.add('cursor-on');
      dot.style.transform = 'translate(' + px + 'px,' + py + 'px)';
    });
    (function loop() {
      rx += (px - rx) * 0.16; ry += (py - ry) * 0.16;
      ring.style.transform = 'translate(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px)';
      requestAnimationFrame(loop);
    })();
    $$('a, button, input, .card, .coll').forEach(function (el) {
      el.addEventListener('mouseenter', function () { ring.classList.add('hover'); });
      el.addEventListener('mouseleave', function () { ring.classList.remove('hover'); });
    });
    document.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-on'); });
  }

  /* Mobile menu */
  var burger = $('#burger'), menu = $('#menu');
  function setMenu(open) {
    burger.classList.toggle('open', open); menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open); menu.setAttribute('aria-hidden', !open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('lock', open); document.body.classList.toggle('menu-open', open);
    if (open) nav.classList.remove('hide');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 1024) setMenu(false); });

  /* Wishlist */
  var count = 0, badge = $('#wishCount');
  $$('.wish').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on); count += on ? 1 : -1;
      badge.textContent = count; badge.classList.toggle('on', count > 0);
      b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    });
  });

  /* Card tilt */
  if (fine && !reduce) {
    $$('.stage').forEach(function (st) {
      var art = $('.art', st);
      st.addEventListener('mousemove', function (e) {
        var r = st.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        art.style.translate = (x * 14).toFixed(1) + 'px ' + (y * 14).toFixed(1) + 'px';
      });
      st.addEventListener('mouseleave', function () { art.style.translate = ''; });
    });
  }

  /* Newsletter */
  var form = $('#newsForm'), msg = $('#formMsg'), email = $('#email');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      msg.textContent = 'Please enter a valid email address.'; email.focus(); return;
    }
    msg.textContent = '✦ Thank you — sparkle is on its way.'; form.reset();
  });
})();