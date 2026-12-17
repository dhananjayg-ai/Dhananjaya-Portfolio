(function () {
  'use strict';

  // Theme
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}
  document.getElementById('theme').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Mobile menu
  var menu = document.getElementById('menu');
  document.getElementById('burger').addEventListener('click', function () {
    menu.classList.toggle('open');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') menu.classList.remove('open');
  });

  // Typing effect
  var words = ['Python Developer', 'AI / ML Enthusiast', 'Data Analyst', 'Problem Solver'];
  var el = document.getElementById('typed');
  var w = 0, c = 0, del = false;
  function type() {
    var word = words[w];
    el.textContent = word.slice(0, c);
    if (!del && c < word.length) { c++; setTimeout(type, 90); }
    else if (!del) { del = true; setTimeout(type, 1400); }
    else if (c > 0) { c--; setTimeout(type, 45); }
    else { del = false; w = (w + 1) % words.length; setTimeout(type, 300); }
  }
  type();

  // Reveal on scroll + counters
  var counted = false;
  function runCounters() {
    document.querySelectorAll('[data-count]').forEach(function (n) {
      var target = +n.dataset.count, cur = 0;
      var step = Math.max(1, Math.ceil(target / 30));
      var t = setInterval(function () {
        cur = Math.min(target, cur + step);
        n.textContent = cur;
        if (cur >= target) clearInterval(t);
      }, 40);
    });
  }
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          if (en.target.classList.contains('stats') && !counted) { counted = true; runCounters(); }
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (i) { io.observe(i); });
  } else {
    items.forEach(function (i) { i.classList.add('in'); });
    runCounters();
  }

  // Active nav link
  var links = document.querySelectorAll('#menu a');
  var secs = Array.prototype.map.call(links, function (a) { return document.querySelector(a.getAttribute('href')); });
  window.addEventListener('scroll', function () {
    var y = window.scrollY + 120, idx = -1;
    secs.forEach(function (s, i) { if (s && s.offsetTop <= y) idx = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === idx); });
  }, { passive: true });

  // Contact form -> mailto
  document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var subject = encodeURIComponent('Portfolio enquiry from ' + f.name.value);
    var body = encodeURIComponent(f.message.value + '\n\nFrom: ' + f.name.value + ' (' + f.email.value + ')');
    window.location.href = 'mailto:dhananjaydhananjay858@gmail.com?subject=' + subject + '&body=' + body;
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
