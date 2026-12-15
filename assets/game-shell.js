/* Ortak oyun çerçevesi davranışları. Yeni oyun eklerken yalnızca GAMES listesini güncelle. */
(() => {
  const GAMES = [
    { id:'gece-maci',      n:'Gece Maçı (2D Futbol)',       k:'Aksiyon',    c:'#f5c22b', url:'https://oyun.mencilis2834.fun',      ext:1 },
    { id:'balonrount',     n:'BalonRount',                  k:'Strateji',   c:'#ff3b4e', url:'https://balonrount.mencilis2834.fun', ext:1 },
    { id:'9a-ozel',        n:'9-A ÖZEL',                    k:'Simülasyon', c:'#a855f7', url:'https://makara.zekisim.fun',          ext:1 },
    { id:'kor-bekcisi',    n:'Kor Bekçisi',                 k:'Aksiyon',    c:'#f97316', url:'https://rpg.mencilis2834.fun',        ext:1 },
    { id:'pixel-siege',    n:'Pixel Siege',                 k:'Aksiyon',    c:'#34d399', url:'https://pixelsiege.mencilis2834.fun', ext:1 },
    { id:'asfalt',         n:'Asfalt Kıvılcımı',            k:'Simülasyon', c:'#ff7a00', url:'https://racer.mencilis2834.fun',      ext:1 },
    { id:'oyuncu-koltugu', n:'Oyuncu Koltuğu',              k:'Aksiyon',    c:'#f5a524', url:'../oyuncu-koltugu/' },
    { id:'nukleer-fetih',  n:'Dünya Savaşı: Nükleer Fetih', k:'Strateji',   c:'#60a5fa', url:'../nukleer-fetih/' },
    { id:'kaos-atolyesi',  n:'Kaos Atölyesi',               k:'Simülasyon', c:'#f2c230', url:'../kaos-atolyesi/' }
  ];
  const $ = s => document.querySelector(s), cur = document.body.dataset.gameId;

  /* Hızlı geçiş menüsü */
  const btn = $('#gs-menu-btn'), menu = $('#gs-menu');
  menu.innerHTML = GAMES.map(g =>
    `<a role="menuitem" href="${g.url}"${g.ext ? ' rel="noopener"' : ''}${g.id === cur ? ' aria-current="page"' : ''} style="--c:${g.c}">` +
    `<i></i><span>${g.n}<small>${g.k}</small></span>${g.ext ? '<em aria-hidden="true">↗</em>' : ''}</a>`).join('');
  const toggle = open => { menu.hidden = !open; btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', e => { e.stopPropagation(); toggle(menu.hidden); });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) toggle(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { toggle(false); btn.focus(); } });

  /* Tam ekran (iOS Safari desteklemiyorsa düğme gizlenir) */
  const frame = $('#gs-frame'), fs = $('#gs-fs'), ifr = frame.querySelector('iframe');
  const req = frame.requestFullscreen || frame.webkitRequestFullscreen;
  if (req) fs.addEventListener('click', () => (document.fullscreenElement ? document.exitFullscreen() : req.call(frame)));
  else fs.hidden = true;

  /* Klavye (WASD vb.) oyuna gitsin: fare çerçeveye girince/yüklenince odağı iframe'e ver */
  const focusGame = () => { try { ifr.contentWindow.focus(); } catch (_) {} };
  frame.addEventListener('mouseenter', focusGame);
  ifr.addEventListener('load', focusGame);

  /* "Nasıl Oynanır?" tercihi hatırlansın */
  const how = $('.howto');
  try { const v = localStorage.getItem('gs-howto'); if (v !== null) how.open = v === '1'; } catch (_) {}
  how.addEventListener('toggle', () => { try { localStorage.setItem('gs-howto', how.open ? '1' : '0'); } catch (_) {} });
})();
