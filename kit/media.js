/* Generato da kit/strumenti/genera-media.mjs — non modificare a mano. */
(function (g) {
  'use strict';
  const mappa = {"articoli_per_news/images/2099-12-03_g_000000000000000000000001.jpg":{"d":[476,356],"v":[[640,"kit/media/copertine/2099-12-03-g-000000000000000000000001-640-c998bc92-98f914b3cb.webp"]]},"images/sponsor/qa-moved.jpg":{"d":[800,1000],"v":[[900,"kit/media/sponsor/qa-moved-900-1f00d0ba-3ea86f32b7.webp"],[1600,"kit/media/sponsor/qa-moved-1600-1f00d0ba-1c67fac884.webp"]]},"images/storia/qa-alpha-extra.png":{"d":[640,480],"v":[[800,"kit/media/storia/qa-alpha-extra-800-1b284f3d-460bae6254.webp"],[1600,"kit/media/storia/qa-alpha-extra-1600-1b284f3d-6256b4f941.webp"]]},"images/storia/qa-cmyk.jpg":{"i":"9fe5451f"},"images/storia/qa-exif.jpg":{"d":[600,900],"v":[[800,"kit/media/storia/qa-exif-800-94f75bff-3d12c373e7.webp"],[1600,"kit/media/storia/qa-exif-1600-94f75bff-8e16b03e16.webp"]]},"images/storia/qa-foto-a.png":{"d":[850,650],"v":[[800,"kit/media/storia/qa-foto-a-800-62075b52-d6fc679bfb.webp"],[1600,"kit/media/storia/qa-foto-a-1600-62075b52-e5366a8fcb.webp"]]},"images/storia/qa-p3.jpg":{"d":[850,650],"v":[[800,"kit/media/storia/qa-p3-800-6c409433-9aa40a8480.webp"],[1600,"kit/media/storia/qa-p3-1600-6c409433-1bfa744ab1.webp"]]},"images/storia/qa-renamed.jpg":{"d":[1000,640],"v":[[800,"kit/media/storia/qa-renamed-800-f596de25-9d23ba3a58.webp"],[1600,"kit/media/storia/qa-renamed-1600-f596de25-f475df7193.webp"]]},"roster/images/new_broken.jpg":{"d":[480,640],"v":[[360,"kit/media/roster/new-broken-360-d17dcd12-14cf8f395b.webp"],[760,"kit/media/roster/new-broken-760-d17dcd12-af9efb87b4.webp"]]},"roster/images/new_prova.jpg":{"d":[480,640],"v":[[360,"kit/media/roster/new-prova-360-f1369199-80968e4f43.webp"],[760,"kit/media/roster/new-prova-760-f1369199-fc2c0c5dc5.webp"]]},"roster/images/qa-alpha.png":{"d":[640,480],"v":[[360,"kit/media/roster/qa-alpha-360-50e8e85d-3819f7ddfd.webp"],[760,"kit/media/roster/qa-alpha-760-50e8e85d-bf36908ee1.webp"]]}};
  const chiave = p => { try { return decodeURIComponent(String(p || '')).replace(/^https?:\/\/[^/]+\//, '').replace(/^(\.{0,2}\/)+/, ''); } catch (_) { return ''; } };
  // Restituisce la versione leggera più adatta, oppure il percorso originale.
  function foto(p, larghezza) {
    const v = mappa[chiave(p)]?.v;
    if (!v) return p;
    const t = (larghezza || 800) * Math.min(2, g.devicePixelRatio || 1);
    return (v.find(x => x[0] >= t * .8) || v[v.length - 1])[1];
  }
  // Larghezza e altezza note prima di scaricare la foto: servono a riservarle lo spazio.
  // Si arriva alla stessa voce anche da una versione leggera, pure se è quella di prima di un aggiornamento: conta l'identità scritta nel nome.
  let indice = null; const identita = c => /^kit\/media\/.*-([0-9a-f]{8})-[0-9a-f]{10}\.webp$/.exec(c)?.[1];
  const daLeggera = c => { indice ||= Object.fromEntries(Object.entries(mappa).map(([src, m]) => [m.i || (m.v ? identita(m.v[0][1]) : ''), src])); return indice[identita(c) || '-']; };
  const voce = p => { const c = chiave(p); return mappa[c] || mappa[daLeggera(c)]; };
  const misura = p => voce(p)?.d || null;
  const fuoco = p => voce(p)?.f ?? null;   // copertine verticali: altezza del punto da tenere, in %
  const versioni = p => mappa[chiave(p)]?.v || [];
  // Se una versione leggera non arriva si passa all'originale, prima che la pagina consideri persa la foto.
  const radice = new URL('../', document.currentScript.src);
  document.addEventListener('error', e => {
    const i = e.target; if (i.tagName !== 'IMG' || i.dataset.originale) return;
    const src = daLeggera(chiave(i.currentSrc || i.src).slice(radice.pathname.length - 1)); if (!src) return;
    e.stopImmediatePropagation(); i.dataset.originale = 'sì'; i.removeAttribute('srcset'); i.src = new URL(src.split('/').map(encodeURIComponent).join('/'), radice).href;
  }, true);
  g.BrewersMedia = Object.freeze({foto, misura, versioni, fuoco});
})(window);
