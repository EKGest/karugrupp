// Liikumine: pealkiri sõna kaupa, plokid tõusevad kerides kohale, üleval edenemisriba, numbrid loevad üles.
// Sisu on HTML-is alati olemas. Kui see fail ei käivitu või külastaja on liikumise välja lülitanud, on leht tavaline.
// Telefoni menüü: sama menüü, mis arvutis. Avaneb ülevalt nupust ja alumiselt ribalt, nii et seda ei pea üles kerima.
(function () {
  var nav = document.querySelector('.riba nav:not(.keeled)'), riba = document.querySelector('.pais .riba'), all = document.querySelector('.heliriba');
  if (!nav || !riba || !window.HTMLDialogElement) return;
  var s = { et: ['Menüü', 'Sulge', 'Küsi pakkumist'], ru: ['Меню', 'Закрыть', 'Запросить предложение'], en: ['Menu', 'Close', 'Get a quote'] }[document.documentElement.lang] || ['Menu', 'Close', 'Get a quote'];
  var d = document.createElement('dialog'); d.className = 'm-leht'; d.setAttribute('aria-label', s[0]);
  var kinni = document.createElement('button'); kinni.type = 'button'; kinni.className = 'm-sulge'; kinni.textContent = s[1];
  var n = document.createElement('nav'); n.setAttribute('aria-label', s[0]);
  [].slice.call(nav.querySelectorAll('a')).forEach(function (a) { n.appendChild(a.cloneNode(true)); });
  var p = document.createElement('a'); p.href = 'paring.html'; p.className = 'btn pea'; p.textContent = s[2];
  d.appendChild(kinni); d.appendChild(n); d.appendChild(p); document.body.appendChild(d);
  function nupp(k) { var b = document.createElement('button'); b.type = 'button'; b.className = k; b.textContent = s[0]; b.setAttribute('aria-haspopup', 'dialog'); b.onclick = function () { d.showModal(); }; return b; }
  var yla = nupp('m-nupp'); yla.textContent = ''; yla.setAttribute('aria-label', s[0]); riba.appendChild(yla); if (all) { all.classList.add('m-kaks'); all.appendChild(nupp('m-all')); }
  kinni.onclick = function () { d.close(); };
  d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('a')) d.close(); });
  matchMedia('(min-width:760px)').addEventListener('change', function () { if (d.open) d.close(); });
})();
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var juur = document.documentElement, karu = juur.classList, s = document.currentScript;
  var plokid = (s.dataset.plokid || '').trim(), numbrid = (s.dataset.numbrid || '').trim();
  function koik(v) { return v ? [].slice.call(document.querySelectorAll(v)) : []; }

  // 1. Pealkiri sõna kaupa. Tekst jääb samaks, sõnad lähevad ainult omaette kasti.
  var jrk = 0;
  function jaga(solm) {
    [].slice.call(solm.childNodes).forEach(function (n) {
      if (n.nodeType === 1) return jaga(n);
      if (n.nodeType !== 3 || !/\S/.test(n.data)) return;
      var f = document.createDocumentFragment();
      n.data.split(/([ \n\t]+)/).forEach(function (o) {
        if (!o) return;
        if (!/\S/.test(o)) return f.appendChild(document.createTextNode(o));
        var w = document.createElement('span');
        w.className = 'l-sona'; w.style.animationDelay = Math.min(jrk++ * 30, 240) + 'ms'; w.textContent = o;
        f.appendChild(w);
      });
      n.parentNode.replaceChild(f, n);
    });
  }
  var h1 = document.querySelector('h1');
  if (h1 && h1.getBoundingClientRect().bottom > 0) jaga(h1);

  // 2. Plokid. Peidetakse ainult need, mis on alles ekraanist allpool.
  var ootel = koik(plokid).filter(function (e, i, k) {
    return !k.some(function (m) { return m !== e && m.contains(e); }) && e.getBoundingClientRect().top > innerHeight;
  });
  ootel.forEach(function (e) { e.classList.add('l-tous'); });

  // 4. Numbrid loevad nullist üles. Tühik tuhandeliste vahel ja märgid numbri taga jäävad alles.
  var loeb = koik(numbrid).map(function (e) {
    var n = [].slice.call(e.childNodes).filter(function (x) { return x.nodeType === 3 && /\d/.test(x.data); })[0];
    var m = n && n.data.match(/^(\s*)(\d[\d\s\u00a0]*\d|\d)(.*)$/);
    return m && { e: e, n: n, lopp: n.data, arv: +m[2].replace(/\D/g, ''), ees: m[1], taga: m[3], vahe: (m[2].match(/\D/) || [''])[0] };
  }).filter(function (x) { return x && x.arv > 0 && !(x.arv > 1900 && x.arv < 2100 && !x.vahe && !x.taga); }); // aastaarv jääb paigale
  function loe(x) {
    var elav = x.e.closest('[aria-live]'), vana = elav && elav.getAttribute('aria-live'), algus;
    if (elav) elav.setAttribute('aria-live', 'off');
    (function samm(t) {
      algus = algus || t || performance.now();
      var p = Math.min(1, Math.max(0, ((t || algus) - algus) / 1300)), v = Math.round(x.arv * (1 - Math.pow(1 - p, 3)));
      x.n.data = p === 1 ? x.lopp : x.ees + (x.vahe ? String(v).replace(/\B(?=(\d{3})+$)/g, x.vahe) : v) + x.taga;
      if (p < 1) requestAnimationFrame(samm); else if (elav) setTimeout(function () { elav.setAttribute('aria-live', vana); }, 100);
    })();
  }

  // 3. Edenemisriba
  var riba = document.createElement('div');
  riba.className = 'l-riba'; riba.setAttribute('aria-hidden', 'true');
  document.body.appendChild(riba);

  var tellitud = false;
  function vaata() {
    tellitud = false;
    var k = innerHeight, max = juur.scrollHeight - k, mitu = 0;
    riba.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0) + ')';
    ootel = ootel.filter(function (e) {
      if (e.getBoundingClientRect().top > k * .94 && scrollY < max - 2) return true;
      e.style.transitionDelay = Math.min(mitu++, 4) * 70 + 'ms';
      e.classList.add('l-kohal');
      setTimeout(function () { e.classList.remove('l-tous', 'l-kohal'); e.style.transitionDelay = ''; }, 1100);
      return false;
    });
    loeb = loeb.filter(function (x) {
      var r = x.e.getBoundingClientRect();
      if (r.top > k * .92) return true;
      if (r.bottom > 0) loe(x);
      return false;
    });
  }
  function telli() { if (!tellitud) { tellitud = true; requestAnimationFrame(vaata); } }
  addEventListener('scroll', telli, { passive: true });
  addEventListener('resize', telli);
  addEventListener('beforeprint', function () { ootel.forEach(function (e) { e.classList.remove('l-tous'); }); ootel = []; });
  karu.add('liigub');
  telli();
})();
