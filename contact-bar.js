/* Phone-only Call / Request an estimate bar. Appears after the first screen
   and steps aside once the footer's own contact form comes into view. */
(function () {
  var css = '.contact-bar{position:fixed;left:0;right:0;bottom:0;z-index:35;display:none;gap:10px;' +
    'padding:10px 16px;padding-bottom:max(10px,env(safe-area-inset-bottom));background:#FFFFFF;border-top:1px solid #DDE1E5;' +
    'transform:translateY(110%);visibility:hidden;transition:transform 250ms ease,visibility 250ms}' +
    '.contact-bar.is-on{transform:none;visibility:visible}' +
    '.contact-bar a{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:2px;' +
    'font:600 15px Inter,system-ui,sans-serif;text-decoration:none;border:1.5px solid #10264A;color:#10264A}' +
    '.contact-bar a.call{flex:0 0 96px}' +
    '.contact-bar a.estimate{flex:1;background:#10264A;color:#FFFFFF}' +
    '@media (max-width:899px){.contact-bar{display:flex}}' +
    '@media (prefers-reduced-motion:reduce){.contact-bar{transition:none}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var bar = document.createElement('div');
  bar.className = 'contact-bar';
  bar.innerHTML = '<a class="call" href="tel:+12424708131">Call</a><a class="estimate" href="/contact">Request an estimate</a>';
  document.body.appendChild(bar);

  function update() {
    var end = document.getElementById('contact') || document.querySelector('footer');
    var reachedEnd = end && end.getBoundingClientRect().top < window.innerHeight;
    bar.classList.toggle('is-on', window.scrollY > window.innerHeight * 0.95 && !reachedEnd);
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
