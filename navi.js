/* Feste Navigationsleiste für alle Unterseiten: ‹ Zurück · ⌂ Startseite · Weiter ›
   Bei den Nächten führen ‹ und › zur vorigen bzw. nächsten Nacht.
   Neue Nacht? Einfach unten in SERIE an der richtigen Stelle eintragen. */
(function () {
  var SERIE = [
    'aegypten-tag-1.html',
    'marokko-tag-1.html',
    'korfu-tag-2.html',
    'korfu-tag-3.html',
    'korfu-tag-5.html',
    'korfu-tag-10.html',
    'naechte.html?modus=lesen#tag-11'
  ];
  var seite = location.pathname.split('/').pop() || 'index.html';
  if (seite === 'index.html') return;

  var i = SERIE.indexOf(seite);
  var vor = i > 0 ? SERIE[i - 1] : null;
  var nach = i >= 0 && i < SERIE.length - 1 ? SERIE[i + 1] : null;

  var css = document.createElement('style');
  css.textContent =
    '#mmnav{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);' +
    'z-index:9999;display:flex;gap:8px;padding:6px;border-radius:40px;background:rgba(43,26,18,.92);' +
    'border:1px solid #e0a526;box-shadow:0 6px 22px rgba(0,0,0,.35);direction:ltr}' +
    '#mmnav a{display:flex;align-items:center;justify-content:center;min-width:46px;height:46px;padding:0 14px;' +
    'border-radius:30px;color:#fbefd9;font:600 15px/1 system-ui,sans-serif;text-decoration:none;cursor:pointer}' +
    '#mmnav a:hover,#mmnav a:focus{background:#c8553d;outline:none}' +
    '#mmnav a.home{background:#e0a526;color:#2b1a12;font-size:20px}' +
    '#mmnav a.aus{opacity:.35;pointer-events:none}' +
    'body{padding-bottom:84px!important}@media print{#mmnav{display:none}}';
  document.head.appendChild(css);

  function knopf(text, titel, ziel, klasse) {
    var a = document.createElement('a');
    a.textContent = text;
    a.title = titel;
    a.setAttribute('aria-label', titel);
    if (klasse) a.className = klasse;
    if (typeof ziel === 'string') a.href = ziel;
    else if (ziel) { a.href = '#'; a.addEventListener('click', function (e) { e.preventDefault(); ziel(); }); }
    else a.className = (klasse ? klasse + ' ' : '') + 'aus';
    return a;
  }

  function zurueck() {
    var gleicheSeite = document.referrer && document.referrer.indexOf(location.host) > -1;
    if (gleicheSeite && history.length > 1) history.back();
    else location.href = 'index.html';
  }

  var nav = document.createElement('nav');
  nav.id = 'mmnav';
  nav.setAttribute('aria-label', 'Navigation');
  nav.appendChild(i >= 0
    ? knopf('‹', 'Vorige Nacht', vor)
    : knopf('‹', 'Zurück', zurueck));
  nav.appendChild(knopf('⌂', 'Startseite', 'index.html', 'home'));
  nav.appendChild(i >= 0
    ? knopf('›', 'Nächste Nacht', nach)
    : knopf('›', 'Vorwärts', function () { history.forward(); }));

  function rein() { document.body.appendChild(nav); }
  if (document.body) rein(); else document.addEventListener('DOMContentLoaded', rein);
})();
