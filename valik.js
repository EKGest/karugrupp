// „Millal tööline kohale jõuab?“ avalehel.
// ===== RAIGO MUUDAB SIIN =====
// Päevade vahemik ameti kaupa: [kõige varem, kõige hiljem]. Muutub korraga kõigis kolmes keeles.
var AJAD = {
  'Betoneerija': [7, 14],
  'Armeerija': [7, 21],
  'Müürsepp': [7, 21],
  'Puusepp': [7, 21],
  'Keevitaja': [14, 21],
  'Lukksepp': [7, 21],
  'Elektrik': [14, 21],
  'Santehnik': [7, 14],
  'Üldehitaja': [7, 14],
  'Maaler': [7, 21],
  'Fassaaditööline': [7, 21],
  'Viimistleja': [7, 21],
  'Lammutaja': [7, 14],
  'Abitööline': [7, 14],
  'Tootmistööline': [7, 14]
};
var SUUR_ALATES = 4;          // mitmest töölisest alates on brigaad suurem
var SUUR_BRIGAAD = [14, 21];  // suurema brigaadi vahemik
var VAHEL_KIIREM = { 'Abitööline': true }; // näitab lauset „vahel juba 1–3 päevaga“ (ainult väiksema arvu puhul)
// =============================
(function () {
  var k = document.getElementById('millal'), amet = document.getElementById('v-amet'), arv = document.getElementById('v-arv');
  var aeg = document.getElementById('v-aeg'), kiirem = document.getElementById('v-kiirem'), nupp = document.getElementById('v-nupp');
  if (!k || !amet || !arv) return;
  function slug(a) { return a.toLowerCase().replace(/[üöäõ]/g, function (c) { return { 'ü': 'u', 'ö': 'o', 'ä': 'a', 'õ': 'o' }[c]; }); }
  function arvuta() {
    var n = Math.min(99, Math.max(1, parseInt(arv.value, 10) || 1)), suur = n >= SUUR_ALATES, v = suur ? SUUR_BRIGAAD : AJAD[amet.value];
    var t = k.dataset.vastus.replace('{a}', v[0]).replace('{b}', v[1]);
    if (v[1] % 10 === 1 && v[1] % 100 !== 11 && k.dataset.vastus1) t = k.dataset.vastus1.replace('{a}', v[0]).replace('{b}', v[1]);
    if (aeg.textContent !== t) aeg.textContent = t;
    kiirem.hidden = suur || !VAHEL_KIIREM[amet.value];
    nupp.href = 'paring.html#' + slug(amet.value) + '-' + n;
  }
  amet.addEventListener('change', arvuta);
  arv.addEventListener('input', arvuta);
  arv.addEventListener('blur', function () { arv.value = Math.min(99, Math.max(1, parseInt(arv.value, 10) || 1)); arvuta(); });
  arvuta();
  k.hidden = false;
})();
