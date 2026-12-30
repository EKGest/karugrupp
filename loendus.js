// Loeb kokku, mitu korda lehte avati, mitu korda vajutati telefoni- ja WhatsAppi-linki ning mitu päringut saadeti.
// Küpsiseid ei kasuta, seadmesse midagi ei salvesta, külastajat ei tuvasta.
// Aadress on RGK tabeli „RGK lehe loendus“ skript. Tühja aadressiga ei saadeta midagi.
(function () {
  var AADRESS = 'https://script.google.com/macros/s/AKfycbxmDdoNJzTP_du1HiRCt5pkxVnKZoMBSNOV61sm9jdJq8m16Th26OoacjO214v3eJ0uJw/exec';
  window.loe = function (liik) {
    if (!AADRESS || navigator.globalPrivacyControl) return;
    try {
      fetch(AADRESS, {
        method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, referrerPolicy: 'no-referrer',
        body: JSON.stringify({ liik: liik, leht: location.pathname.replace(/index\.html$/, '') })
      }).catch(function () {});
    } catch (e) {}
  };
  // Külastus: tuldi lehele mujalt. Edasi: liiguti ühelt meie lehelt teisele. Värskendust ja roboteid ei loeta.
  // Eelmist aadressi ei saadeta, seda vaadatakse ainult siinsamas.
  var liikumine = (performance.getEntriesByType('navigation')[0] || {}).type;
  if (location.hostname === 'karugrupp.ee' && !navigator.webdriver && liikumine !== 'reload' && liikumine !== 'back_forward')
    loe(document.referrer.indexOf(location.origin + '/') === 0 ? 'edasi' : 'kylastus');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (/^tel:/.test(a.href)) loe('telefon');
    else if (/^https:\/\/wa\.me\//.test(a.href)) loe('whatsapp');
  });
})();
