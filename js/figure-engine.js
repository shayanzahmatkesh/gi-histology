/* Figure engine — tiers by own detail + shared-frame pairing + clickable
   (شکل N) refs. Adapted from Bacteriology v14/v15 inline-figure component
   to this portal's inline .topic-figure markup (figures already sit beside
   their own passage in strict numeric sequence; no end-of-section gallery).
   Pairing rule (Shayan): pair ONLY when both stay readable side by side —
   tier M/S, aspect 0.8–2.2, similar aspect. Otherwise stack full-width. */
(function () {
  'use strict';
  var ASPECT = {"figures/mod01/fig-01.jpg":1.547,"figures/mod01/fig-02.jpg":0.964,"figures/mod01/fig-03.jpg":1.301,"figures/mod01/fig-04.jpg":1.264,"figures/mod01/fig-05.jpg":1.936,"figures/mod01/fig-06.jpg":1.452,"figures/mod01/fig-07.jpg":1.328,"figures/mod01/fig-08.jpg":1.763,"figures/mod01/fig-09.jpg":1.252,"figures/mod01/fig-10.jpg":1.609,"figures/mod01/fig-11.jpg":1.665,"figures/mod01/fig-12.jpg":1.004,"figures/mod01/fig-13.jpg":1.518,"figures/mod01/fig-14.jpg":1.463,"figures/mod01/fig-15.jpg":1.31,"figures/mod01/fig-16.jpg":1.429,"figures/mod01/fig-17.jpg":1.642,"figures/mod01/fig-18.jpg":1.884,"figures/mod01/fig-19.jpg":2.074,"figures/mod01/fig-20.jpg":2.667,"figures/mod01/fig-21.jpg":1.41,"figures/mod01/fig-22.jpg":1.426,"figures/mod01/fig-23.jpg":1.63,"figures/mod01/fig-24.jpg":1.774,"figures/mod01/fig-25.jpg":0.702,"figures/mod01/fig-26.jpg":1.333,"figures/mod01/fig-27.jpg":1.195,"figures/mod01/fig-28.jpg":1.308,"figures/mod01/fig-29.jpg":2.326,"figures/mod01/fig-30.jpg":1.433,"figures/mod01/fig-31.jpg":1.43,"figures/mod01/fig-32.jpg":1.748,"figures/mod01/fig-33.jpg":1.527,"figures/mod01/fig-34.jpg":1.095,"figures/mod01/fig-35.jpg":1.544,"figures/mod01/fig-36.jpg":1.397,"figures/mod01/fig-37.jpg":1.064,"figures/mod01/fig-38.jpg":1.131,"figures/mod01/fig-39.jpg":0.884,"figures/mod01/fig-40.jpg":0.839,"figures/mod01/fig-41.jpg":1.418,"figures/mod01/fig-42.jpg":1.054,"figures/mod01/fig-43.jpg":1.463,"figures/mod01/fig-44.jpg":0.928,"figures/mod01/fig-45.jpg":0.972,"figures/mod01/fig-46.jpg":1.111,"figures/mod01/fig-47.jpg":1.774,"figures/mod01/fig-48.jpg":1.806,"figures/mod01/fig-49.jpg":1.485,"figures/mod01/fig-50.jpg":0.875,"figures/mod01/fig-51.jpg":0.669,"figures/mod01/fig-52.jpg":0.881,"figures/mod02/fig-01.jpg":0.911,"figures/mod02/fig-02.jpg":1.779,"figures/mod02/fig-03.jpg":1.786,"figures/mod02/fig-04.jpg":1.741,"figures/mod02/fig-05.jpg":2.226,"figures/mod02/fig-06.jpg":1.448,"figures/mod02/fig-07.jpg":1.626,"figures/mod02/fig-08.jpg":1.781,"figures/mod02/fig-09.jpg":1.765,"figures/mod02/fig-10.jpg":1.759,"figures/mod02/fig-11.jpg":1.151,"figures/mod02/fig-12.jpg":0.889,"figures/mod02/fig-13.jpg":1.739,"figures/mod02/fig-14.jpg":0.934,"figures/mod02/fig-15.jpg":1.089,"figures/mod02/fig-16.jpg":0.836,"figures/mod02/fig-17.jpg":1.811,"figures/mod02/fig-18.jpg":0.938,"figures/mod02/fig-19.jpg":0.785,"figures/mod02/fig-20.jpg":1.741,"figures/mod02/fig-21.jpg":1.779,"figures/mod02/fig-22.jpg":1.774,"figures/mod02/fig-23.jpg":1.772,"figures/mod02/fig-24.jpg":0.501,"figures/mod02/fig-25.jpg":1.75,"figures/mod02/fig-26.jpg":1.693,"figures/mod02/fig-27.jpg":1.779,"figures/mod02/fig-28.jpg":1.783,"figures/mod02/fig-29.jpg":0.92,"figures/mod02/fig-30.jpg":1.195,"figures/mod02/fig-31.jpg":1.774,"figures/mod02/fig-32.jpg":1.735,"figures/mod02/fig-33.jpg":1.41,"figures/mod02/fig-34.jpg":1.828,"figures/mod02/fig-35.jpg":1.768,"figures/mod02/fig-36.jpg":1.533,"figures/mod02/fig-37.jpg":0.854,"figures/mod02/fig-38.jpg":1.554,"figures/mod02/fig-39.jpg":1.711,"figures/mod02/fig-40.jpg":1.754,"figures/mod02/fig-41.jpg":2.174,"figures/mod02/fig-42.jpg":1.779,"figures/mod02/fig-43.jpg":1.811,"figures/mod02/fig-44.jpg":2.006,"figures/mod02/fig-45.jpg":0.8,"figures/mod02/fig-46.jpg":2.806,"figures/mod02/fig-47.jpg":1.944,"figures/mod02/fig-48.jpg":2.02,"figures/mod02/fig-49.jpg":1.774,"figures/mod02/fig-50.jpg":1.811,"figures/mod02/fig-51.jpg":3.233,"figures/mod02/fig-52.jpg":2.504,"figures/mod02/fig-53.jpg":1.783,"figures/mod02/fig-54.jpg":0.905,"figures/mod03/fig01.jpg":1.116,"figures/mod03/fig02.jpg":1.266,"figures/mod03/fig03.jpg":0.458,"figures/mod03/fig04.jpg":1.095,"figures/mod03/fig05.jpg":1.305,"figures/mod03/fig06.jpg":0.498,"figures/mod03/fig07.jpg":2.047,"figures/mod03/fig08.jpg":1.024,"figures/mod03/fig09.jpg":0.937,"figures/mod03/fig10.jpg":1.082,"figures/mod03/fig11.jpg":3.333,"figures/mod03/fig12.jpg":1.227,"figures/mod03/fig13.jpg":2.205,"figures/mod03/fig14.jpg":1.145,"figures/mod03/fig15.jpg":0.93,"figures/mod03/fig16.jpg":1.274,"figures/mod03/fig17.jpg":2.068,"figures/mod03/fig18.jpg":1.279,"figures/mod03/fig19.jpg":1.421,"figures/mod03/fig20.jpg":1.345,"figures/mod03/fig21.jpg":1.681,"figures/mod03/fig22.jpg":2.047,"figures/mod03/fig23.jpg":2.171,"figures/mod03/fig24.jpg":1.761,"figures/mod03/fig25.jpg":1.274,"figures/mod03/fig26.jpg":2.053,"figures/mod03/fig27.jpg":1.754,"figures/mod03/fig28.jpg":1.683,"figures/mod03/fig29.jpg":1.647,"figures/mod03/fig30.jpg":1.445,"figures/mod03/fig31.jpg":1.452,"figures/mod03/fig32.jpg":1.146,"figures/mod03/fig33.jpg":1.615,"figures/mod03/fig34.jpg":1.537,"figures/mod03/fig35.jpg":1.799,"figures/mod03/fig36.jpg":0.926,"figures/mod03/fig37.jpg":0.859,"figures/mod03/fig38.jpg":0.855,"figures/mod03/fig39.jpg":1.645,"figures/mod03/fig40.jpg":0.849,"figures/mod03/fig41.jpg":1.004,"figures/mod03/fig42.jpg":1.53,"figures/mod03/fig43.jpg":1.385,"figures/mod03/fig44.jpg":2.875,"figures/mod03/fig45.jpg":2.642,"figures/mod03/fig46.jpg":0.92,"figures/mod03/fig47.jpg":0.807,"figures/mod03/fig48.jpg":0.936,"figures/mod03/fig49.jpg":1.783,"figures/mod03/fig50.jpg":1.346,"figures/mod04/fig01.jpg":0.66,"figures/mod04/fig02.jpg":1.711,"figures/mod04/fig03.jpg":3.382,"figures/mod04/fig04.jpg":2.469,"figures/mod04/fig05.jpg":1.397,"figures/mod04/fig06.jpg":1.48,"figures/mod04/fig07.jpg":1.266,"figures/mod04/fig08.jpg":0.985,"figures/mod04/fig09.jpg":2.724,"figures/mod04/fig10.jpg":0.896,"figures/mod04/fig11.jpg":2.118,"figures/mod04/fig12.jpg":0.631,"figures/mod04/fig13.jpg":1.559,"figures/mod04/fig14.jpg":1.715,"figures/mod04/fig15.jpg":1.929,"figures/mod04/fig16.jpg":1.042,"figures/mod04/fig17.jpg":0.854,"figures/mod04/fig18.jpg":0.859,"figures/mod04/fig19.jpg":0.83,"figures/mod04/fig20.jpg":2.023,"figures/mod04/fig21.jpg":0.86,"figures/mod04/fig22.jpg":1.082,"figures/mod04/fig23.jpg":1.832,"figures/mod04/fig24.jpg":0.995,"figures/mod04/fig25.jpg":1.32,"figures/mod04/fig26.jpg":0.906,"figures/mod04/fig27.jpg":0.457,"figures/mod04/fig28.jpg":1.678,"figures/mod04/fig29.jpg":2.789,"figures/mod04/fig30.jpg":1.573,"figures/mod04/fig31.jpg":1.344,"figures/mod04/fig32.jpg":1.262,"figures/mod04/fig33.jpg":0.947,"figures/mod04/fig34.jpg":1.065,"figures/mod04/fig35.jpg":1.114,"figures/mod04/fig36.jpg":0.457,"figures/mod04/fig37.jpg":0.864,"figures/mod04/fig38.jpg":1.412,"figures/mod04/fig39.jpg":1.724,"figures/mod04/fig40.jpg":0.859,"figures/mod04/fig41.jpg":1.311,"figures/mod04/fig42.jpg":1.443,"figures/mod04/fig43.jpg":2.002,"figures/mod04/fig44.jpg":2.062,"figures/mod04/fig45.jpg":1.889,"figures/mod04/fig46.jpg":1.065,"figures/mod04/fig47.jpg":1.05,"figures/mod04/fig48.jpg":1.602,"figures/mod04/fig49.jpg":0.847,"figures/mod04/fig50.jpg":1.703,"figures/mod04/fig51.jpg":0.83,"figures/mod04/fig52.jpg":1.748,"figures/mod04/fig53.jpg":1.294,"figures/mod04/fig54.jpg":0.831,"figures/mod05/fig-01.jpg":0.439,"figures/mod05/fig-02.jpg":2.303,"figures/mod05/fig-03.jpg":1.578,"figures/mod05/fig-04.jpg":1.539,"figures/mod05/fig-05.jpg":2.056,"figures/mod05/fig-06.jpg":1.005,"figures/mod05/fig-07.jpg":1.179,"figures/mod05/fig-08.jpg":1.781,"figures/mod05/fig-09.jpg":1.762,"figures/mod05/fig-10.jpg":1.822,"figures/mod05/fig-11.jpg":1.439,"figures/mod05/fig-12.jpg":1.714,"figures/mod05/fig-13.jpg":0.901,"figures/mod05/fig-14.jpg":0.712,"figures/mod05/fig-15.jpg":0.56,"figures/mod05/fig-16.jpg":4.142,"figures/mod05/fig-17.jpg":3.39,"figures/mod05/fig-18.jpg":1.733,"figures/mod05/fig-19.jpg":2.226,"figures/mod05/fig-20.jpg":0.86,"figures/mod05/fig-21.jpg":1.127,"figures/mod05/fig-22.jpg":1.038,"figures/mod05/fig-23.jpg":1.424,"figures/mod05/fig-24.jpg":2.513,"figures/mod05/fig-25.jpg":1.102,"figures/mod05/fig-26.jpg":1.421,"figures/mod05/fig-27.jpg":2.157,"figures/mod05/fig-28.jpg":0.854,"figures/mod05/fig-29.jpg":0.824,"figures/mod05/fig-30.jpg":1.047,"figures/mod05/fig-31.jpg":1.269,"figures/mod05/fig-32.jpg":0.998,"figures/mod05/fig-33.jpg":1.146,"figures/mod05/fig-34.jpg":1.087,"figures/mod05/fig-35.jpg":0.938,"figures/mod05/fig-36.jpg":1.347,"figures/mod05/fig-37.jpg":1.036,"figures/mod05/fig-38.jpg":0.725,"figures/mod05/fig-39.jpg":1.062,"figures/mod05/fig-40.jpg":0.846,"figures/mod05/fig-41.jpg":3.382,"figures/mod05/fig-42.jpg":0.813,"figures/mod05/fig-43.jpg":1.643,"figures/mod05/fig-44.jpg":1.634,"figures/mod05/fig-45.jpg":2.332,"figures/mod05/fig-46.jpg":0.63,"figures/mod05/fig-47.jpg":1.399,"figures/mod05/fig-48.jpg":0.851,"figures/mod05/fig-49.jpg":2.322,"figures/mod05/fig-50.jpg":0.884,"figures/mod05/fig-51.jpg":1.235,"figures/mod05/fig-52.jpg":0.796,"figures/mod05/fig-53.jpg":1.659,"figures/mod05/fig-54.jpg":1.135,"figures/mod05/fig-55.jpg":0.987,"figures/mod06/fig-01.jpg":1.3,"figures/mod06/fig-02.jpg":1.865,"figures/mod06/fig-03.jpg":0.866,"figures/mod06/fig-04.jpg":1.979,"figures/mod06/fig-05.jpg":1.322,"figures/mod06/fig-06.jpg":1.186,"figures/mod06/fig-07.jpg":1.323,"figures/mod06/fig-08.jpg":2.182,"figures/mod06/fig-09.jpg":2.369,"figures/mod06/fig-10.jpg":0.92,"figures/mod06/fig-11.jpg":1.347,"figures/mod06/fig-12.jpg":1.493,"figures/mod06/fig-13.jpg":0.921,"figures/mod06/fig-14.jpg":2.128,"figures/mod06/fig-15.jpg":0.854,"figures/mod06/fig-16.jpg":1.397,"figures/mod06/fig-17.jpg":1.607,"figures/mod06/fig-18.jpg":0.964,"figures/mod06/fig-19.jpg":2.029,"figures/mod06/fig-20.jpg":3.233,"figures/mod06/fig-21.jpg":0.838,"figures/mod06/fig-22.jpg":1.867,"figures/mod06/fig-23.jpg":1.347,"figures/mod06/fig-24.jpg":1.204,"figures/mod06/fig-25.jpg":0.526,"figures/mod06/fig-26.jpg":0.617,"figures/mod06/fig-27.jpg":1.259,"figures/mod06/fig-28.jpg":1.622,"figures/mod06/fig-29.jpg":1.11,"figures/mod06/fig-30.jpg":1.104,"figures/mod06/fig-31.jpg":0.798,"figures/mod06/fig-32.jpg":1.315,"figures/mod06/fig-33.jpg":0.43,"figures/mod06/fig-34.jpg":0.672,"figures/mod06/fig-35.jpg":1.205,"figures/mod06/fig-36.jpg":1.262,"figures/mod06/fig-37.jpg":1.148,"figures/mod06/fig-38.jpg":0.926,"figures/mod06/fig-39.jpg":0.926,"figures/mod06/fig-40.jpg":1.741,"figures/mod06/fig-41.jpg":1.604,"figures/mod06/fig-42.jpg":0.992,"figures/mod07/fig-01-gut-wall-layers.jpg":1.216,"figures/mod07/fig-02-gut-cross-section.jpg":1.148,"figures/mod07/fig-03-gut-segments-wall.jpg":1.306,"figures/mod07/fig-04-oral-mucosa-keratinized.jpg":1.187,"figures/mod07/fig-05-lip-section.jpg":1.892,"figures/mod07/fig-06-tongue-papillae-taste-bud.jpg":1.374,"figures/mod07/fig-07-filiform-fungiform.jpg":2.271,"figures/mod07/fig-08-circumvallate-von-ebner.jpg":1.753,"figures/mod07/fig-09-taste-buds-furrow.jpg":2.094,"figures/mod07/fig-10-tongue-micrograph.jpg":1.0,"figures/mod07/fig-11-tooth-structure.jpg":1.136,"figures/mod07/fig-12-tooth-longitudinal.jpg":0.805,"figures/mod07/fig-13-tooth-development-stages.jpg":1.619,"figures/mod07/fig-14-developing-tooth.jpg":1.37,"figures/mod07/fig-15-salivary-acini-ducts.jpg":1.364,"figures/mod07/fig-16-parotid-micrograph.jpg":1.442,"figures/mod07/fig-17-submandibular-sublingual.jpg":1.49,"figures/mod07/fig-18-submandibular-atlas.jpg":0.998,"figures/mod07/fig-19-sublingual-atlas.jpg":0.986,"figures/mod07/fig-20-esophagus-cross-section.jpg":2.032,"figures/mod07/fig-21-upper-esophagus.jpg":2.305,"figures/mod07/fig-22-lower-esophagus.jpg":2.365,"figures/mod07/fig-23-esophagus-micrograph.jpg":0.994,"figures/mod07/fig-24-stomach-wall-glands.jpg":1.11,"figures/mod07/fig-25-gastric-gland-cells.jpg":1.616,"figures/mod07/fig-26-gastroesophageal-junction.jpg":1.196,"figures/mod07/fig-27-fundus-body-mucosa.jpg":1.268,"figures/mod07/fig-28-pyloric-mucosa.jpg":1.129,"figures/mod07/fig-29-cardiac-glands.jpg":0.79,"figures/mod07/fig-30-small-intestine-villus-layers.jpg":1.393,"figures/mod07/fig-31-enterocyte-microvilli.jpg":0.955,"figures/mod07/fig-32-paneth-cells.jpg":0.791,"figures/mod07/fig-33-brunner-glands.jpg":0.745,"figures/mod07/fig-34-peyers-patches.jpg":0.515,"figures/mod07/fig-35-jejunum-atlas.jpg":1.347,"figures/mod07/fig-36-villus-crypt-diagram.jpg":2.022,"figures/mod07/fig-37-colon-mucosa.jpg":1.899,"figures/mod07/fig-38-large-intestine-mucosa.jpg":2.128,"figures/mod07/fig-39-appendix-cross-section.jpg":0.873,"figures/mod07/fig-40-appendix-atlas.jpg":1.351,"figures/mod07/fig-41-anal-canal-zones.jpg":1.445,"figures/mod07/fig-42-classic-lobule-micrograph.jpg":0.8,"figures/mod07/fig-43-lobule-sinusoid-diagram.jpg":1.782,"figures/mod07/fig-44-hepatocytes-kupffer.jpg":2.326,"figures/mod07/fig-45-space-of-disse.jpg":1.146,"figures/mod07/fig-46-lobule-models-zones.jpg":1.562,"figures/mod07/fig-47-gallbladder-wall.jpg":1.312,"figures/mod07/fig-48-rokitansky-aschoff.jpg":0.69,"figures/mod07/fig-49-pancreatic-acini.jpg":2.195,"figures/mod07/fig-50-acinus-centroacinar-diagram.jpg":2.261,"figures/mod07/fig-51-islets-of-langerhans.jpg":1.601,"figures/mod07/fig-52-islet-micrograph.jpg":1.0,"figures/mod08/fig-01-embryonic-folding.jpg":1.286,"figures/mod08/fig-02-lateral-folding-gut.jpg":2.256,"figures/mod08/fig-03-gut-derivatives-4-5wk.jpg":1.871,"figures/mod08/fig-04-mesenteries-arteries.jpg":1.531,"figures/mod08/fig-05-embryo-gut-sagittal.jpg":1.826,"figures/mod08/fig-06-dorsal-mesentery-formation.jpg":0.916,"figures/mod08/fig-07-tracheoesophageal-septum.jpg":1.844,"figures/mod08/fig-08-stomach-rotation.jpg":1.118,"figures/mod08/fig-09-stomach-rotation-vagus.jpg":2.222,"figures/mod08/fig-10-omental-bursa-formation.jpg":2.093,"figures/mod08/fig-11-greater-omentum.jpg":1.935,"figures/mod08/fig-12-foregut-transverse-sections.jpg":1.837,"figures/mod08/fig-13-liver-pancreatic-buds.jpg":2.579,"figures/mod08/fig-14-pancreatic-duct-fusion.jpg":2.821,"figures/mod08/fig-15-liver-septum-transversum.jpg":1.944,"figures/mod08/fig-16-liver-mesenteries.jpg":2.372,"figures/mod08/fig-17-vitelline-portal-veins.jpg":1.948,"figures/mod08/fig-18-pancreas-retroperitoneal.jpg":1.974,"figures/mod08/fig-19-midgut-rotation-stages.jpg":1.796,"figures/mod08/fig-20-midgut-return.jpg":1.923,"figures/mod08/fig-21-cecum-appendix-descent.jpg":2.951,"figures/mod08/fig-22-physiologic-herniation.jpg":1.329,"figures/mod08/fig-23-mesentery-fixation.jpg":1.744,"figures/mod08/fig-24-recanalization.jpg":2.536,"figures/mod08/fig-25-urorectal-septum.jpg":2.273,"figures/mod08/fig-26-cloacal-division.jpg":2.206,"figures/mod08/fig-27-hindgut-mesentery-fusion.jpg":1.596,"figures/mod08/fig-28-tracheoesophageal-fistula-types.jpg":1.331,"figures/mod08/fig-29-annular-pancreas.jpg":1.8,"figures/mod08/fig-30-gallbladder-anomalies.jpg":2.169,"figures/mod08/fig-31-omphalocele-diagram.jpg":0.675,"figures/mod08/fig-32-gastroschisis.jpg":0.807,"figures/mod08/fig-33-vitelline-remnants.jpg":3.082,"figures/mod08/fig-34-midgut-volvulus.jpg":1.483,"figures/mod08/fig-35-malrotation-types.jpg":1.844,"figures/mod08/fig-36-enteric-duplications.jpg":0.964,"figures/mod08/fig-37-intestinal-atresia-vascular.jpg":1.748,"figures/mod08/fig-38-anorectal-anomalies.jpg":1.309,"figures/mod08/fig-39-hirschsprung-megacolon.jpg":0.817,"figures/mod08/fig-40-hirschsprung-contrast.jpg":2.024};
  var root = document.getElementById('atlasContent');
  if (!root) return;

  function tierFor(img) {
    var w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return null;
    var a = w / h;
    /* Detail = pixel area + aspect: wide/detailed diagrams get the XL card,
       portrait micrographs the S card with full height (CSS max-height). */
    if (a >= 1.55 || w >= 1500) return 'fig-tier-xl';
    if (a >= 1.15) return 'fig-tier-l';
    if (a >= 0.8) return 'fig-tier-m';
    return 'fig-tier-s';
  }
  function applyTier(fig) {
    var img = fig.querySelector('img');
    if (!img || fig.dataset.tierDone) return;
    var known = ASPECT[(img.getAttribute('src') || '').replace(/^\.\//, '')];
    if (known) { /* precomputed aspect: tier before lazy load, no shift */
      fig.classList.add(known >= 1.55 ? 'fig-tier-xl' : known >= 1.15 ? 'fig-tier-l' :
        known >= 0.8 ? 'fig-tier-m' : 'fig-tier-s');
      fig.dataset.figAspect = known.toFixed(3);
      fig.dataset.tierDone = '1';
      queuePair();
      return;
    }
    var done = function () {
      var t = tierFor(img);
      if (!t) return;
      fig.classList.add(t);
      fig.dataset.figAspect = (img.naturalWidth / img.naturalHeight).toFixed(3);
      fig.dataset.tierDone = '1';
      queuePair();
    };
    if (img.complete && img.naturalWidth) done();
    else img.addEventListener('load', done, { once: true });
  }
  function pairable(fig) {
    var a = parseFloat(fig.dataset.figAspect || '0');
    return a >= 0.8 && a <= 2.2 &&
      !fig.classList.contains('fig-tier-xl') &&
      !fig.classList.contains('fig-tier-l');
  }
  var pairTimer = null;
  function queuePair() { clearTimeout(pairTimer); pairTimer = setTimeout(pairConsecutive, 120); }
  function pairConsecutive() {
    root.querySelectorAll('.spread-blocks, .atlas-spread, .content-block').forEach(function (wrap) {
      var node = wrap.firstElementChild;
      while (node) {
        var next = node.nextElementSibling;
        if (node.classList && node.classList.contains('topic-figure') &&
            next && next.classList && next.classList.contains('topic-figure') &&
            pairable(node) && pairable(next)) {
          var a1 = parseFloat(node.dataset.figAspect), a2 = parseFloat(next.dataset.figAspect);
          if (Math.abs(a1 - a2) / Math.max(a1, a2) <= 0.45) {
            var pair = document.createElement('div');
            pair.className = 'inline-fig-pair';
            pair.style.gridTemplateColumns =
              'minmax(0,' + a1.toFixed(2) + 'fr) minmax(0,' + a2.toFixed(2) + 'fr)';
            wrap.insertBefore(pair, node);
            pair.appendChild(node); pair.appendChild(next);
            node = pair.nextElementSibling;
            continue;
          }
        }
        node = next;
      }
    });
  }
  function scan() {
    root.querySelectorAll('figure.topic-figure').forEach(applyTier);
    queuePair();
  }
  new MutationObserver(scan).observe(root, { childList: true, subtree: false });
  scan();

  /* Clickable (شکل N) refs -> scroll to that figure in this module + flash. */
  document.addEventListener('click', function (e) {
    var ref = e.target.closest && e.target.closest('.fig-ref');
    if (!ref || !root.contains(ref)) return;
    var m = (ref.textContent || '').match(/شکل\s*([۰-۹0-9]+)/);
    if (!m) return;
    var num = parseInt(m[1].replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }), 10);
    var figs = root.querySelectorAll('figure.topic-figure');
    var fig = figs[num - 1];
    if (!fig) return;
    fig.scrollIntoView({ behavior: 'smooth', block: 'center' });
    fig.classList.add('fig-highlight');
    setTimeout(function () { fig.classList.remove('fig-highlight'); }, 1800);
  });
  window.GIFigureEngine = { scan: scan, pairConsecutive: pairConsecutive };
})();
