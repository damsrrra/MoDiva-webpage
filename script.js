// Logo click: glide back to the top of the page (only for logos that link to "#top" on the same page)
document.querySelectorAll('a.logo[href^="#"]').forEach(function (logo) {
  logo.addEventListener('click', function (e) {
    e.preventDefault();
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', location.pathname + location.search);
  });
});

// Custom MoDiva cursor: a red dot that tracks the pointer and a ring that follows it smoothly.
// Only on devices with a real mouse; touch screens keep their normal behaviour.
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = document.createElement('style');
  css.textContent = [
    'html.has-cursor, html.has-cursor * { cursor: none !important; }',
    'html.has-cursor input, html.has-cursor textarea, html.has-cursor select, html.has-cursor [contenteditable="true"] { cursor: auto !important; }',
    '.md-cursor-dot, .md-cursor-ring { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 2147483647; border-radius: 50%; opacity: 0; transition: opacity .2s; will-change: transform; }',
    '.md-cursor-dot { width: 8px; height: 8px; margin: -4px 0 0 -4px; background: #E2472B; }',
    '.md-cursor-ring { width: 36px; height: 36px; margin: -18px 0 0 -18px; border: 1.5px solid rgba(226,71,43,.75); background: rgba(226,71,43,0); transition: opacity .2s, width .25s, height .25s, margin .25s, background-color .25s, border-color .25s; }',
    '.md-cursor-visible .md-cursor-dot, .md-cursor-visible .md-cursor-ring { opacity: 1; }',
    '.md-cursor-hover .md-cursor-ring { width: 58px; height: 58px; margin: -29px 0 0 -29px; background: rgba(226,71,43,.14); border-color: rgba(226,71,43,.9); }',
    '.md-cursor-hover .md-cursor-dot { opacity: 0; }',
    '.md-cursor-down .md-cursor-ring { width: 26px; height: 26px; margin: -13px 0 0 -13px; background: rgba(226,71,43,.25); }',
    '.md-cursor-text .md-cursor-dot, .md-cursor-text .md-cursor-ring { opacity: 0 !important; }'
  ].join('\n');
  document.head.appendChild(css);

  var dot = document.createElement('div');
  var ring = document.createElement('div');
  dot.className = 'md-cursor-dot';
  ring.className = 'md-cursor-ring';
  dot.setAttribute('aria-hidden', 'true');
  ring.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dot);
  document.body.appendChild(ring);
  document.documentElement.classList.add('has-cursor');

  var root = document.body;
  var mouseX = -100, mouseY = -100, ringX = -100, ringY = -100;
  var interactive = 'a, button, [role="button"], label, summary, .btn, .fcard, .team-card';
  var textField = 'input, textarea, select, [contenteditable="true"]';

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = 'translate(' + mouseX + 'px,' + mouseY + 'px)';
    if (reduce) ring.style.transform = dot.style.transform;
    root.classList.add('md-cursor-visible');
  });

  document.addEventListener('mouseover', function (e) {
    var t = e.target;
    root.classList.toggle('md-cursor-text', !!(t.closest && t.closest(textField)));
    root.classList.toggle('md-cursor-hover', !!(t.closest && t.closest(interactive)));
  });

  document.addEventListener('mousedown', function () { root.classList.add('md-cursor-down'); });
  document.addEventListener('mouseup', function () { root.classList.remove('md-cursor-down'); });
  document.documentElement.addEventListener('mouseleave', function () { root.classList.remove('md-cursor-visible'); });

  if (!reduce) {
    (function follow() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = 'translate(' + ringX + 'px,' + ringY + 'px)';
      requestAnimationFrame(follow);
    })();
  }
})();
