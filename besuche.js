/* Sichtbarer Besucherzähler für mehranunterwegs.de (GoatCounter, ohne Cookies).
   Zeigt auf jeder Seite die Gesamtbesuche und (außer auf der Startseite) die Besuche dieser Seite.
   Voraussetzung: In GoatCounter unter Settings ist
   "Allow adding visitor counts on your website" eingeschaltet.
   Ist das aus oder nicht erreichbar, bleibt die Anzeige einfach unsichtbar. */
(function () {
  var GC = 'https://mehranunterwegs.goatcounter.com/counter/';
  var T = {
    de: { all: 'Besuche bei Mit Mehran unterwegs', page: 'mal gelesen', seen: 'mal angesehen' },
    en: { all: 'visits to Mit Mehran unterwegs', page: 'reads', seen: 'views' },
    fa: { all: 'بازدید از سفرهای مهران', page: 'بار خوانده شده', seen: 'بار دیده شده' }
  };
  function txt() {
    var b = document.querySelector('.langs button[aria-pressed="true"]');
    var l = b && b.dataset.l ? b.dataset.l : (document.documentElement.lang || 'de');
    return T[l.slice(0, 2)] || T.de;
  }
  var nacht = /korfu-tag-|tag-\d/.test(location.pathname);
  var start = /\/(index\.html)?$/.test(location.pathname);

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
    box.style.cssText = 'display:table;text-align:center;margin:18px auto 22px;padding:7px 18px;font-size:17px;font-weight:600;letter-spacing:.02em;color:#ffc65c;background:rgba(46,20,12,.85);border:1.5px solid #ffc65c;border-radius:999px;box-shadow:0 0 14px rgba(255,198,92,.35)';
    var ziel = document.querySelector('footer .wrap') || document.querySelector('footer');
    if (ziel) {
      box.style.margin = '12px auto 4px';
      ziel.appendChild(box);
    } else {
      document.body.appendChild(box);
    }

    var zahl = {};
    function male() {
      var t = txt(), teile = [];
      if (zahl.seite) teile.push((nacht ? '📖 ' : '👁 ') + zahl.seite + ' ' + (nacht ? t.page : t.seen));
      if (zahl.gesamt) teile.push('👣 ' + zahl.gesamt + ' ' + t.all);
      if (teile.length) { box.textContent = teile.join(' · '); box.hidden = false; }
    }
    var gesamt = hole('TOTAL').then(function (n) { zahl.gesamt = n; });
    var seite = !start ? hole(location.pathname).then(function (n) { zahl.seite = n; }) : Promise.resolve();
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
