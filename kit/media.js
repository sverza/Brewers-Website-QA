/* Generato da kit/strumenti/genera-media.mjs — non modificare a mano. */
(function (g) {
  'use strict';
  const mappa = {"roster/images/new_prova.jpg":{"d":[480,640],"v":[[360,"kit/media/roster/new-prova-360-f1369199-07be9b634f.webp"],[760,"kit/media/roster/new-prova-760-f1369199-f544715d1b.webp"]]}};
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
