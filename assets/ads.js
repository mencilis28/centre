/* Reklam yükleyici (Adsterra). Anahtarları burada değiştir; sayfalara dokunmana gerek yok.
   - data-ad="banner": masaüstünde 728x90, mobilde (<800px) 320x50 yüklenir
   - data-ad="side"  : 160x600, yalnızca ≥1200px ekranda yüklenir
   Reklamlar sayfa yüklendikten SONRA ve sırayla yüklenir (hız + atOptions çakışması olmasın diye). */
(() => {
  const ADS = {
    desktop: { key: '2de242a88fa8fc6ab6898c7d112debfc', w: 728, h: 90 },
    mobile:  { key: 'c43dc144fa8273cb80007b5f2bbcc670', w: 320, h: 50 },
    side:    { key: '39b3a76af18d2520a97e87fcf430f732', w: 160, h: 600 }
  };
  /* Kutuya bağlı olmayan, sayfaya global eklenen script(ler). Kapatmak için listeyi boşalt: [] */
  const GLOBAL_SCRIPTS = ['https://bauval.org/14/9af9f40d46ba386d6f65ed02c3cd5503'];

  const isMobile = matchMedia('(max-width:799px)').matches, isWide = matchMedia('(min-width:1200px)').matches;
  const jobs = [];
  document.querySelectorAll('.ad-box[data-ad]').forEach(box => {
    if (box.closest('[hidden]')) return;
    const ad = box.dataset.ad === 'side' ? (isWide && ADS.side) : (isMobile ? ADS.mobile : ADS.desktop);
    if (ad) jobs.push([box, ad]);
  });

  const load = (src, parent) => new Promise(done => {
    const s = document.createElement('script');
    s.async = true; s.setAttribute('data-cfasync', 'false'); s.src = src;
    s.onload = s.onerror = done; setTimeout(done, 5000);   /* takılırsa sıradakine geç */
    parent.appendChild(s);
  });

  async function run() {
    for (const [box, ad] of jobs) {
      window.atOptions = { key: ad.key, format: 'iframe', height: ad.h, width: ad.w, params: {} };
      await load('https://bauval.org/22/' + ad.key, box);
    }
    for (const src of GLOBAL_SCRIPTS) await load(src, document.body);
  }
  addEventListener('load', () => setTimeout(run, 300));
})();
