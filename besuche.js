/* Sichtbarer Besucherzähler für mehranunterwegs.de (GoatCounter, ohne Cookies).
   Zeigt die Gesamtbesuche der Seite und auf jeder Nacht die Besuche dieser Seite.
   Voraussetzung: In GoatCounter unter Settings ist
   "Allow adding visitor counts on your website" eingeschaltet.
   Ist das aus oder nicht erreichbar, bleibt die Anzeige einfach unsichtbar. */
(function () {
  var GC = 'https://mehranunterwegs.goatcounter.com/counter/';
  var T = {
    de: { all: 'Besuche bei Mit Mehran unterwegs', page: 'mal gelesen' },
    en: { all: 'visits to Mit Mehran unterwegs', page: 'reads' },
    fa: { all: 'بازدید از سفرهای مهران', page: 'بار خوانده شده' }
  };
  function txt() {
    var b = document.querySelector('.langs button[aria-pressed="true"]');
    var l = b && b.dataset.l ? b.dataset.l : (document.documentElement.lang || 'de');
    return T[l.slice(0, 2)] || T.de;
  }
  var nacht = /korfu-tag-|tag-\d/.test(location.pathname);

  function hole(pfad) {
    return fetch(GC + encodeURIComponent(pfad) + '.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return d && d.count ? String(d.count).trim() : null; })
      .catch(function () { return null; });
  }

  function zeige() {
    var box = document.createElement('p');
    box.className = 'mm-besuche';
    box.hidden = true;
    box.setAttribute('aria-live', 'polite');
    box.style.cssText = 'text-align:center;margin:18px auto 22px;font-size:14px;letter-spacing:.02em;opacity:.85';
    var ziel = document.querySelector('footer .wrap') || document.querySelector('footer');
    if (ziel) {
      box.style.margin = '6px 0 0';
      box.style.width = '100%';
      ziel.appendChild(box);
    } else {
      document.body.appendChild(box);
    }

    var zahl = {};
    function male() {
      var t = txt(), teile = [];
      if (zahl.seite) teile.push('📖 ' + zahl.seite + ' ' + t.page);
      if (zahl.gesamt) teile.push('👣 ' + zahl.gesamt + ' ' + t.all);
      if (teile.length) { box.textContent = teile.join(' · '); box.hidden = false; }
    }
    var gesamt = hole('TOTAL').then(function (n) { zahl.gesamt = n; });
    var seite = nacht ? hole(location.pathname).then(function (n) { zahl.seite = n; }) : Promise.resolve();
    Promise.all([gesamt, seite]).then(function () {
      male();
      new MutationObserver(male).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['lang', 'aria-pressed'] });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', zeige);
  } else {
    zeige();
  }
})();
