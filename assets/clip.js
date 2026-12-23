// Moving picture over a still (placeholder until real footage). The still stays for people who asked for less motion, who save data, or on slow internet.
(function () {
  var c = navigator.connection || {}, W = { so: ['Jooji muuqaalka', 'Sii wad muuqaalka'], ar: ['إيقاف الفيديو', 'تشغيل الفيديو'], en: ['Pause video', 'Play video'] };
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || c.saveData || /2g|3g/.test(c.effectiveType || '')) return;
  document.querySelectorAll('img[data-clip]').forEach(function (img) {
    var v = document.createElement('video'), b = document.createElement('button'), off = false;
    v.muted = v.loop = v.playsInline = true; v.preload = 'none'; v.className = 'clip'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.src = img.dataset.clip;
    b.type = 'button'; b.className = 'clip-b'; b.hidden = true;
    function say() { b.setAttribute('aria-label', (W[document.documentElement.lang] || W.en)[+v.paused]); b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="' + (v.paused ? 'M7 4l13 8-13 8z' : 'M6 5h4v14H6zM14 5h4v14h-4z') + '"/></svg>'; }
    b.onclick = function () { off = !v.paused; off ? v.pause() : v.play(); };
    b.onfocus = b.onmouseenter = v.onplay = v.onpause = say;
    v.addEventListener('playing', function () { v.classList.add('on'); b.hidden = false; });
    img.after(v); v.after(b);
    new IntersectionObserver(function (e) { if (e[0].isIntersecting) { if (!off) v.play().catch(function () {}); } else v.pause(); }).observe(img);
  });
})();
