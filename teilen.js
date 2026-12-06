/* Teilen-Leiste für jedes Märchen von "Mit Mehran unterwegs".
   Setzt unter die Navigation (oben und unten) eine Leiste mit:
   Teilen (Handy-Menü), WhatsApp, Facebook, Telegram, E-Mail, Link kopieren.
   Texte folgen der gewählten Sprache (de, en, fa). */
(function () {
  var T = {
    de: { pdf: 'Als PDF lesen', lead: 'Dieses Märchen teilen', share: 'Teilen …', mail: 'E-Mail', copy: 'Link kopieren', done: 'Kopiert ✓', hi: 'Ein Märchen von unterwegs für dich:' },
    en: { pdf: 'Read as PDF', lead: 'Share this tale', share: 'Share …', mail: 'Email', copy: 'Copy link', done: 'Copied ✓', hi: 'A tale from the road for you:' },
    fa: { pdf: 'خواندن به صورت PDF', lead: 'این قصه را به اشتراک بگذار', share: 'اشتراک …', mail: 'ایمیل', copy: 'کپی لینک', done: 'کپی شد ✓', hi: 'قصه‌ای از سفر برای تو:' }
  };
  function sprache() {
    var b = document.querySelector('.langs button[aria-pressed="true"]');
    var l = b && b.dataset.l ? b.dataset.l : (document.documentElement.lang || 'de');
    return T[l.slice(0, 2)] ? l.slice(0, 2) : 'de';
  }
  function titel() {
    var h = document.querySelector('.lang:not([hidden]) h1.etitle');
    return (h ? h.textContent : document.title).trim() + ' · Mit Mehran unterwegs';
  }
  var url = location.origin + location.pathname;
  var PDF = {};
  var pm = document.querySelector('meta[name="mm-pdf"]');
  if (pm) pm.content.split(/\s*,\s*/).forEach(function (x) { var p = x.split(':'); if (p[1]) PDF[p[0]] = p[1]; });

  var css = document.createElement('style');
  css.textContent =
    '.mm-teilen{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;max-width:1100px;margin:6px auto 16px;padding:0 max(4vw,12px)}' +
    '.mm-teilen .lead{width:100%;text-align:center;font-size:14px;opacity:.8;margin:0 0 2px}' +
    '.mm-teilen a,.mm-teilen button,.mm-teilen-oben{font-family:inherit;font-weight:600;font-size:14px;line-height:1;border:1px solid var(--gold,#c9a24a);background:transparent;color:inherit;border-radius:20px;padding:9px 14px;min-height:38px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}' +
    '.mm-teilen a:hover,.mm-teilen button:hover,.mm-teilen .nativ{background:var(--gold,#c9a24a);color:#0d1b4c}' +
    '.mm-teilen [hidden],.mm-teilen-oben[hidden]{display:none!important}' +
    '.mm-teilen svg,.mm-teilen-oben svg{width:16px;height:16px;fill:currentColor}' +
    '.mm-teilen-oben{border:1px solid var(--gold,#c9a24a);background:transparent;color:inherit;border-radius:22px;padding:9px 16px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}';
  document.head.appendChild(css);

  var ICON = {
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>',
    fb: '<svg viewBox="0 0 24 24"><path d="M14 8V6.5c0-.7.2-1.2 1.2-1.2H17V2.2A23 23 0 0 0 14.5 2C12 2 10.4 3.5 10.4 6.2V8H8v3.3h2.4V22H14V11.3h2.7l.4-3.3z"/></svg>',
    tg: '<svg viewBox="0 0 24 24"><path d="M21.4 3.6 2.9 10.7c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.4-1.4zM8.6 13.4l9.6-6.1c.5-.3.9-.1.5.2l-8 7.3-.3 3.4z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3z"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a3 3 0 0 1 4.2 4.2l-2 2a1 1 0 1 1-1.4-1.4l2-2a1 1 0 0 0-1.4-1.4L12 13.4a1 1 0 0 1-1.4 0zm2.8-2.8a1 1 0 0 1 0 1.4l-3.5 3.5a3 3 0 0 1-4.2-4.2l2-2A1 1 0 1 1 9.1 10.7l-2 2a1 1 0 0 0 1.4 1.4L12 10.6a1 1 0 0 1 1.4 0z"/></svg>',
    pdf: '<svg viewBox="0 0 24 24"><path d="M6 2h8l6 6v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm7 1.5V9h5.5zM8 13v5h1.3v-1.7h.8c1.1 0 1.8-.6 1.8-1.7S11.2 13 10.1 13zm1.3 1.1h.7c.4 0 .6.2.6.5s-.2.6-.6.6h-.7zM12.6 13v5h1.6c1.5 0 2.4-.9 2.4-2.5S15.7 13 14.2 13zm1.3 1.1h.3c.7 0 1.1.5 1.1 1.4s-.4 1.4-1.1 1.4h-.3z"/></svg>',
    share: '<svg viewBox="0 0 24 24"><path d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7l-6.7 3.4a3 3 0 1 0 0 3.2L15 17a3 3 0 1 0 3-1z"/></svg>'
  };

  function leiste() {
    var box = document.createElement('div');
    box.className = 'mm-teilen';
    box.innerHTML =
      '<p class="lead"></p>' +
      '<a data-a="pdf" class="nativ" target="_blank" rel="noopener" hidden>' + ICON.pdf + '<span></span></a>' +
      (navigator.share ? '<button type="button" class="nativ" data-a="share">' + ICON.share + '<span></span></button>' : '') +
      '<a data-a="wa" target="_blank" rel="noopener">' + ICON.wa + 'WhatsApp</a>' +
      '<a data-a="fb" target="_blank" rel="noopener">' + ICON.fb + 'Facebook</a>' +
      '<a data-a="tg" target="_blank" rel="noopener">' + ICON.tg + 'Telegram</a>' +
      '<a data-a="mail">' + ICON.mail + '<span></span></a>' +
      '<button type="button" data-a="copy">' + ICON.link + '<span></span></button>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var t = T[sprache()];
      if (b.dataset.a === 'share') {
        navigator.share({ title: titel(), text: t.hi, url: url }).catch(function () {});
      } else if (b.dataset.a === 'copy') {
        var s = b.querySelector('span');
        (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject())
          .then(function () { s.textContent = t.done; setTimeout(function () { s.textContent = t.copy; }, 1800); })
          .catch(function () { window.prompt(t.copy, url); });
      }
    });
    return box;
  }

  function aktualisiere() {
    var l = sprache(), t = T[l], ti = titel();
    var msg = t.hi + ' ' + ti;
    document.querySelectorAll('.mm-teilen-oben:not(.mm-pdf-oben) span').forEach(function (e) { e.textContent = t.share.replace(' …', ''); });
    document.querySelectorAll('.mm-pdf-oben, .mm-teilen [data-a=pdf]').forEach(function (e) {
      if (PDF[l]) { e.href = PDF[l]; e.hidden = false; e.querySelector('span').textContent = t.pdf; } else { e.hidden = true; }
    });
    document.querySelectorAll('.mm-teilen').forEach(function (box) {
      box.dir = l === 'fa' ? 'rtl' : 'ltr';
      box.querySelector('.lead').textContent = t.lead;
      var n = box.querySelector('[data-a=share] span'); if (n) n.textContent = t.share;
      box.querySelector('[data-a=mail] span').textContent = t.mail;
      box.querySelector('[data-a=copy] span').textContent = t.copy;
      box.querySelector('[data-a=wa]').href = 'https://wa.me/?text=' + encodeURIComponent(msg + ' ' + url);
      box.querySelector('[data-a=fb]').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
      box.querySelector('[data-a=tg]').href = 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(msg);
      box.querySelector('[data-a=mail]').href = 'mailto:?subject=' + encodeURIComponent(ti) + '&body=' + encodeURIComponent(t.hi + '\n\n' + ti + '\n' + url);
    });
  }

  function start() {
    var navs = document.querySelectorAll('.nightnav');
    if (!navs.length) return;
    var unten = navs[navs.length - 1];
    var bar = leiste();
    bar.id = 'teilen';
    unten.parentNode.insertBefore(bar, unten.nextSibling);
    if (navs.length > 1) {
      var k = document.createElement('button');
      k.type = 'button';
      k.className = 'mm-teilen-oben';
      k.innerHTML = ICON.share + '<span></span>';
      k.addEventListener('click', function () {
        if (navigator.share) {
          navigator.share({ title: titel(), text: T[sprache()].hi, url: url }).catch(function () {});
        } else {
          bar.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      navs[0].appendChild(k);
      var pt = document.createElement('a');
      pt.className = 'mm-teilen-oben mm-pdf-oben';
      pt.target = '_blank'; pt.rel = 'noopener'; pt.hidden = true;
      pt.innerHTML = ICON.pdf + '<span></span>';
      navs[0].appendChild(pt);
    }
    aktualisiere();
    new MutationObserver(aktualisiere).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['aria-pressed'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
