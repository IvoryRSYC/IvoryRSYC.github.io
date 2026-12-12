/* eu-i18n.js: small client-side translator for the ShelfRadar calculators.
 * Languages: en (source), nl, de, es, fr, it.
 * Picks the language from ?lang=xx, then the saved choice, then navigator.languages.
 * Only text nodes and a few attributes (placeholder, aria-label, title) change.
 * Input values, option values and the calculator scripts are never touched,
 * so every number a calculator produces stays the same in every language.
 * Dictionaries live in assets/i18n/<lang>.js and load only when needed.
 */
(function () {
  'use strict';
  var LANGS = ['en', 'nl', 'de', 'es', 'fr', 'it'];
  var NAMES = { en: 'English', nl: 'Nederlands', de: 'Deutsch', es: 'Español', fr: 'Français', it: 'Italiano' };
  var HUB = {
    nl: 'Alle rekentools in het Nederlands',
    de: 'Alle Rechner auf Deutsch',
    es: 'Todas las calculadoras en español',
    fr: 'Tous les calculateurs en français',
    it: 'Tutti i calcolatori in italiano'
  };
  var NOTE = {
    nl: 'Teksten vertaald; de rekenregels zijn dezelfde als in de Engelse versie.',
    de: 'Texte übersetzt; die Rechenwege sind dieselben wie in der englischen Fassung.',
    es: 'Textos traducidos; los cálculos son los mismos que en la versión en inglés.',
    fr: 'Textes traduits ; les calculs sont les mêmes que dans la version anglaise.',
    it: 'Testi tradotti; i calcoli sono gli stessi della versione inglese.'
  };

  /* Agricultural-engineering glossary. Every dictionary uses these renderings,
   * so the same term reads the same way on every page. Reviewed per language. */
  var GLOSSARY = {
    'greenhouse': { nl: 'kas', de: 'Gewächshaus', es: 'invernadero', fr: 'serre', it: 'serra' },
    'glasshouse': { nl: 'glazen kas', de: 'Glasgewächshaus', es: 'invernadero de vidrio', fr: 'serre en verre', it: 'serra in vetro' },
    'hoop house / polytunnel': { nl: 'tunnelkas (foliekas)', de: 'Folientunnel', es: 'invernadero tipo túnel (macrotúnel)', fr: 'tunnel plastique', it: 'serra a tunnel' },
    'heating load': { nl: 'warmtevraag', de: 'Heizlast', es: 'carga de calefacción', fr: 'besoin de chauffage', it: 'carico termico' },
    'heat loss': { nl: 'warmteverlies', de: 'Wärmeverlust', es: 'pérdida de calor', fr: 'déperdition thermique', it: 'dispersione termica' },
    'U-value': { nl: 'U-waarde', de: 'U-Wert', es: 'valor U (transmitancia)', fr: 'coefficient U', it: 'trasmittanza (valore U)' },
    'R-value': { nl: 'R-waarde (warmteweerstand)', de: 'Wärmedurchlasswiderstand (R-Wert)', es: 'resistencia térmica (valor R)', fr: 'résistance thermique (R)', it: 'resistenza termica (valore R)' },
    'dew point': { nl: 'dauwpunt', de: 'Taupunkt', es: 'punto de rocío', fr: 'point de rosée', it: 'punto di rugiada' },
    'relative humidity': { nl: 'relatieve luchtvochtigheid (RV)', de: 'relative Luftfeuchte (rF)', es: 'humedad relativa (HR)', fr: 'humidité relative (HR)', it: 'umidità relativa (UR)' },
    'vapour pressure deficit (VPD)': { nl: 'dampdrukdeficit (VPD)', de: 'Dampfdruckdefizit (VPD)', es: 'déficit de presión de vapor (DPV)', fr: 'déficit de pression de vapeur (DPV)', it: 'deficit di pressione di vapore (VPD)' },
    'psychrometrics': { nl: 'psychrometrie', de: 'Psychrometrie', es: 'psicrometría', fr: 'psychrométrie', it: 'psicrometria' },
    'ventilation': { nl: 'ventilatie', de: 'Lüftung', es: 'ventilación', fr: 'ventilation', it: 'ventilazione' },
    'roof vent': { nl: 'luchtraam', de: 'Dachlüftung', es: 'ventana cenital', fr: 'ouvrant de toiture', it: 'apertura di colmo' },
    'air changes per hour': { nl: 'luchtwisselingen per uur', de: 'Luftwechsel pro Stunde', es: 'renovaciones de aire por hora', fr: "renouvellements d'air par heure", it: "ricambi d'aria all'ora" },
    'stack effect': { nl: 'schoorsteeneffect', de: 'Kamineffekt', es: 'efecto chimenea', fr: 'effet cheminée', it: 'effetto camino' },
    'static pressure': { nl: 'statische druk', de: 'statischer Druck', es: 'presión estática', fr: 'pression statique', it: 'pressione statica' },
    'air inlet': { nl: 'luchtinlaat', de: 'Zuluftöffnung', es: 'entrada de aire', fr: "entrée d'air", it: "presa d'aria" },
    'tunnel ventilation': { nl: 'tunnelventilatie', de: 'Tunnellüftung', es: 'ventilación tipo túnel', fr: 'ventilation tunnel', it: 'ventilazione a tunnel' },
    'cooling pad (pad-and-fan)': { nl: 'koelwand (pad-and-fan)', de: 'Kühlpad (Pad-and-Fan)', es: 'panel evaporativo (pad-and-fan)', fr: 'pad cooling (panneaux évaporatifs)', it: 'pannello evaporativo (pad-and-fan)' },
    'HAF fan': { nl: 'HAF-ventilator (luchtcirculatie)', de: 'Umluftventilator (HAF)', es: 'ventilador de recirculación (HAF)', fr: 'ventilateur de brassage (HAF)', it: 'ventilatore di ricircolo (HAF)' },
    'sensor': { nl: 'sensor', de: 'Sensor', es: 'sensor', fr: 'capteur', it: 'sensore' },
    'calibration': { nl: 'kalibratie', de: 'Kalibrierung', es: 'calibración', fr: 'étalonnage', it: 'taratura' },
    'CO2 enrichment': { nl: 'CO2-dosering', de: 'CO2-Düngung', es: 'enriquecimiento con CO2', fr: 'enrichissement en CO2', it: 'arricchimento di CO2 (concimazione carbonica)' },
    'burner': { nl: 'brander', de: 'Brenner', es: 'quemador', fr: 'brûleur', it: 'bruciatore' },
    'natural gas': { nl: 'aardgas', de: 'Erdgas', es: 'gas natural', fr: 'gaz naturel', it: 'gas naturale' },
    'LPG / propane': { nl: 'propaan (lpg)', de: 'Flüssiggas (Propan)', es: 'propano (GLP)', fr: 'propane (GPL)', it: 'GPL (propano)' },
    'liquid CO2': { nl: 'vloeibare CO2', de: 'Flüssig-CO2', es: 'CO2 líquido', fr: 'CO2 liquide', it: 'CO2 liquida' },
    'daily light integral (DLI)': { nl: 'daglichtsom (DLI)', de: 'Tageslichtsumme (DLI)', es: 'integral de luz diaria (DLI)', fr: 'intégrale lumineuse journalière (DLI)', it: 'integrale luminoso giornaliero (DLI)' },
    'PPFD': { nl: 'PPFD (fotonenfluxdichtheid)', de: 'PPFD (Photonenflussdichte)', es: 'PPFD (densidad de flujo de fotones)', fr: 'PPFD (densité de flux de photons photosynthétiques)', it: 'PPFD (densità di flusso fotonico)' },
    'supplemental lighting': { nl: 'assimilatiebelichting', de: 'Assimilationsbelichtung', es: 'iluminación suplementaria', fr: "éclairage d'appoint", it: 'illuminazione supplementare' },
    'light transmission': { nl: 'lichtdoorlatendheid', de: 'Lichtdurchlässigkeit', es: 'transmisión de luz', fr: 'transmission lumineuse', it: 'trasmissione luminosa' },
    'shading': { nl: 'schaduwen (scherm of krijt)', de: 'Beschattung', es: 'sombreo', fr: 'ombrage', it: 'ombreggiamento' },
    'sun angle (solar altitude)': { nl: 'zonnehoogte', de: 'Sonnenhöhe', es: 'altura solar', fr: 'hauteur du soleil', it: 'altezza solare' },
    'covering': { nl: 'kasdek', de: 'Eindeckung', es: 'cubierta', fr: 'couverture', it: 'copertura' },
    'single poly film': { nl: 'enkele folie', de: 'Einfachfolie', es: 'plástico simple (lámina simple)', fr: 'film plastique simple', it: 'film plastico singolo' },
    'double inflated poly': { nl: 'dubbele opgeblazen folie', de: 'aufgeblasene Doppelfolie', es: 'doble lámina inflada', fr: 'double film gonflé', it: 'doppio film gonfiato' },
    'twin-wall polycarbonate': { nl: 'kanaalplaat (polycarbonaat)', de: 'Stegdoppelplatte (Polycarbonat)', es: 'policarbonato celular', fr: 'polycarbonate alvéolaire', it: 'policarbonato alveolare' },
    'hydroponics': { nl: 'hydrocultuur (watercultuur)', de: 'Hydroponik', es: 'hidroponía', fr: 'hydroponie', it: 'idroponica' },
    'nutrient solution': { nl: 'voedingsoplossing', de: 'Nährlösung', es: 'solución nutritiva', fr: 'solution nutritive', it: 'soluzione nutritiva' },
    'EC (electrical conductivity)': { nl: 'EC (geleidbaarheid)', de: 'EC (Leitfähigkeit)', es: 'CE (conductividad eléctrica)', fr: 'EC (conductivité électrique)', it: 'EC (conducibilità elettrica)' },
    'condensation': { nl: 'condensatie', de: 'Kondensation (Tauwasser)', es: 'condensación', fr: 'condensation', it: 'condensa' },
    'insulation': { nl: 'isolatie', de: 'Wärmedämmung', es: 'aislamiento', fr: 'isolation', it: 'isolamento' },
    'vapour barrier': { nl: 'dampscherm (dampremmende laag)', de: 'Dampfsperre', es: 'barrera de vapor', fr: 'pare-vapeur', it: 'barriera al vapore' },
    'cold room': { nl: 'koelcel', de: 'Kühlraum', es: 'cámara frigorífica', fr: 'chambre froide', it: 'cella frigorifera' },
    'precooling': { nl: 'voorkoeling', de: 'Vorkühlung', es: 'preenfriamiento', fr: 'pré-refroidissement', it: 'prerefrigerazione' },
    'forced-air cooling': { nl: 'geforceerde luchtkoeling', de: 'Druckdifferenzkühlung', es: 'enfriamiento por aire forzado', fr: 'refroidissement par air pulsé', it: 'refrigerazione ad aria forzata' },
    'hydrocooling': { nl: 'hydrokoeling', de: 'Hydrokühlung', es: 'hidroenfriamiento', fr: "refroidissement à l'eau (hydrocooling)", it: 'idrorefrigerazione' },
    'vacuum cooling': { nl: 'vacuümkoeling', de: 'Vakuumkühlung', es: 'enfriamiento al vacío', fr: 'refroidissement sous vide', it: 'refrigerazione sottovuoto' },
    'refrigeration load': { nl: 'koellast', de: 'Kühllast', es: 'carga frigorífica', fr: 'charge frigorifique', it: 'carico frigorifero' },
    'respiration heat': { nl: 'ademhalingswarmte', de: 'Atmungswärme', es: 'calor de respiración', fr: 'chaleur de respiration', it: 'calore di respirazione' },
    'poultry house': { nl: 'pluimveestal', de: 'Geflügelstall', es: 'nave avícola', fr: 'bâtiment avicole', it: 'capannone avicolo' },
    'broilers': { nl: 'vleeskuikens', de: 'Masthähnchen', es: 'pollos de engorde', fr: 'poulets de chair', it: 'polli da carne (broiler)' },
    'layers': { nl: 'leghennen', de: 'Legehennen', es: 'gallinas ponedoras', fr: 'poules pondeuses', it: 'galline ovaiole' },
    'pig barn': { nl: 'varkensstal', de: 'Schweinestall', es: 'nave porcina', fr: 'porcherie', it: 'porcilaia' },
    'dairy barn': { nl: 'melkveestal', de: 'Milchviehstall', es: 'nave de vacuno de leche', fr: 'stabulation laitière', it: 'stalla per vacche da latte' },
    'heat stress': { nl: 'hittestress', de: 'Hitzestress', es: 'estrés térmico', fr: 'stress thermique', it: 'stress da caldo' },
    'minimum ventilation': { nl: 'minimumventilatie', de: 'Mindestluftrate', es: 'ventilación mínima', fr: 'ventilation minimale', it: 'ventilazione minima' },
    'supplemental heat': { nl: 'bijverwarming', de: 'Zusatzheizung', es: 'calefacción de apoyo', fr: "chauffage d'appoint", it: 'riscaldamento integrativo' },
    'heater': { nl: 'kachel / luchtverhitter', de: 'Heizgerät', es: 'calefactor', fr: "générateur d'air chaud", it: 'generatore di calore' },
    'frost': { nl: 'vorst', de: 'Frost', es: 'helada', fr: 'gel', it: 'gelata' },
    'calculator': { nl: 'rekentool', de: 'Rechner', es: 'calculadora', fr: 'calculateur', it: 'calcolatore' }
  };

  var api = window.EU_I18N = window.EU_I18N || {};
  api.langs = LANGS;
  api.names = NAMES;
  api.glossary = GLOSSARY;
  api.dicts = api.dicts || {};
  api.register = function (lang, dict) { api.dicts[lang] = dict; };

  var me = document.currentScript;
  var base = me && me.src ? me.src.replace(/eu-i18n\.js(\?.*)?$/, '') : 'assets/';
  var hubBase = base.replace(/assets\/$/, '');

  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1 };
  var ATTRS = ['placeholder', 'aria-label', 'title'];
  var origText = new WeakMap();   // text node -> English text
  var origAttr = new WeakMap();   // element -> {attr: English value}
  var current = 'en';
  var obs = null;           // MutationObserver; its records for our own edits are discarded
  function flush() { if (obs) obs.takeRecords(); }
  var origTitle = document.title;

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function pick() {
    var m = /[?&]lang=([a-z]{2})\b/i.exec(location.search);
    if (m && LANGS.indexOf(m[1].toLowerCase()) >= 0) return m[1].toLowerCase();
    var saved = read('eu-lang');
    if (saved && LANGS.indexOf(saved) >= 0) return saved;
    var nav = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < nav.length; i++) {
      var p = String(nav[i] || '').slice(0, 2).toLowerCase();
      if (LANGS.indexOf(p) >= 0) return p;
    }
    return 'en';
  }
  api.detect = pick;

  function skipped(el) {
    for (var n = el; n && n !== document.body; n = n.parentNode) {
      if (n.nodeType === 1 && (SKIP_TAGS[n.tagName] || n.hasAttribute('data-i18n-skip') || n.getAttribute('translate') === 'no')) return true;
    }
    return false;
  }

  function doText(node, dict) {
    if (!origText.has(node)) origText.set(node, node.nodeValue);
    var src = origText.get(node);
    var key = norm(src);
    if (!key) return;
    var out = src;
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
      var lead = /^\s*/.exec(src)[0], trail = /\s*$/.exec(src)[0];
      out = lead + dict[key] + trail;
    }
    if (node.nodeValue !== out) node.nodeValue = out;
  }

  function doAttrs(el, dict) {
    // An <option> without a value attribute takes its text as its value. Pin it to the
    // English text first, so translating the label never changes what page scripts read.
    if (el.tagName === 'OPTION' && !el.hasAttribute('value')) el.setAttribute('value', el.value);
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var o = origAttr.get(el) || {};
      if (!(a in o)) { o[a] = el.getAttribute(a); origAttr.set(el, o); }
      var key = norm(o[a]);
      var val = dict && Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : o[a];
      if (el.getAttribute(a) !== val) el.setAttribute(a, val);
    }
  }

  function walk(root, dict) {
    if (root.nodeType === 3) { if (!skipped(root.parentNode)) doText(root, dict); return; }
    if (root.nodeType !== 1 || skipped(root)) return;
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1 && (SKIP_TAGS[n.tagName] || n.hasAttribute('data-i18n-skip') || n.getAttribute('translate') === 'no')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    if (root.nodeType === 1) doAttrs(root, dict);
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) doText(n, dict); else doAttrs(n, dict);
    }
  }

  function apply(lang) {
    var dict = lang === 'en' ? null : api.dicts[lang];
    walk(document.body, dict);
    document.documentElement.lang = lang;
    var t = dict && dict[norm(origTitle)];
    document.title = t || origTitle;
    current = lang;
    paintSwitcher();
    flush();
    document.dispatchEvent(new CustomEvent('eu-i18n:applied', { detail: { lang: lang } }));
  }

  var loading = {};
  function load(lang, cb) {
    if (lang === 'en' || api.dicts[lang]) { cb(); return; }
    if (loading[lang]) { loading[lang].push(cb); return; }
    loading[lang] = [cb];
    var s = document.createElement('script');
    s.src = base + 'i18n/' + lang + '.js';
    s.async = true;
    function done() { var q = loading[lang] || []; loading[lang] = null; q.forEach(function (f) { f(); }); }
    s.onload = done;
    s.onerror = function () { api.dicts[lang] = api.dicts[lang] || {}; done(); };
    document.head.appendChild(s);
  }

  function setLang(lang, opts) {
    if (LANGS.indexOf(lang) < 0) lang = 'en';
    opts = opts || {};
    if (opts.save) store('eu-lang', lang);
    if (opts.url && window.history && history.replaceState) {
      var u = new URL(location.href);
      if (lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
    load(lang, function () { apply(lang); });
  }
  api.setLang = setLang;
  api.current = function () { return current; };

  /* Switcher: uses a static <nav class="eu-lang"> when the page has one, else builds it. */
  var CSS = '.eu-lang{font:14px/1.4 -apple-system,Segoe UI,Roboto,sans-serif;margin:0 0 10px;color:#4d5f52;text-align:right}' +
    '.eu-lang a{color:#2f7d3c;text-decoration:none;padding:2px 3px}' +
    '.eu-lang a[aria-current]{font-weight:700;text-decoration:underline}' +
    '.eu-lang .eu-hub,.eu-lang .eu-note{display:block;font-size:13px;margin-top:2px}' +
    '.eu-lang .eu-hub[hidden],.eu-lang .eu-note[hidden]{display:none}';

  var nav;
  function buildSwitcher() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    nav = document.querySelector('nav.eu-lang');
    if (!nav) {
      nav = document.createElement('nav');
      nav.className = 'eu-lang';
      nav.setAttribute('aria-label', 'Language');
      // Korean is a separate hand-written page (ko/), not a dictionary, so it is a plain link.
      var ko = document.createElement('a');
      ko.href = hubBase + 'ko/';
      ko.hreflang = 'ko';
      ko.lang = 'ko';
      ko.textContent = 'KO';
      ko.title = '한국어';
      nav.appendChild(ko);
      LANGS.forEach(function (l) {
        nav.appendChild(document.createTextNode(' | '));
        var a = document.createElement('a');
        a.href = '?lang=' + l;
        a.hreflang = l;
        a.lang = l;
        a.textContent = l.toUpperCase();
        a.title = NAMES[l];
        nav.appendChild(a);
      });
      document.body.insertBefore(nav, document.body.firstChild);
    }
    nav.setAttribute('data-i18n-skip', '');
    var hub = document.createElement('a');
    hub.className = 'eu-hub';
    hub.hidden = true;
    nav.appendChild(hub);
    var note = document.createElement('span');
    note.className = 'eu-note';
    note.hidden = true;
    nav.appendChild(note);
    nav.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[hreflang]') : null;
      if (!a || !nav.contains(a)) return;
      var l = a.getAttribute('hreflang');
      if (LANGS.indexOf(l) < 0) return;
      e.preventDefault();
      setLang(l, { save: true, url: true });
    });
  }

  function paintSwitcher() {
    if (!nav) return;
    var links = nav.querySelectorAll('a[hreflang]');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('hreflang') === current) links[i].setAttribute('aria-current', 'true');
      else links[i].removeAttribute('aria-current');
    }
    var hub = nav.querySelector('.eu-hub'), note = nav.querySelector('.eu-note');
    if (current === 'en') { hub.hidden = true; note.hidden = true; return; }
    hub.hidden = false;
    hub.href = hubBase + current + '/';
    hub.textContent = HUB[current];
    note.hidden = false;
    note.textContent = NOTE[current];
  }

  /* Calculators rewrite their result cells on every input. Translate whatever they add. */
  function observe() {
    if (!window.MutationObserver) return;
    obs = new MutationObserver(function (muts) {
      // Every record here comes from page scripts: our own edits are dropped by flush().
      var dict = current === 'en' ? null : api.dicts[current];
      muts.forEach(function (m) {
        if (m.type === 'characterData') {
          if (m.target.parentNode && !skipped(m.target.parentNode)) {
            origText.set(m.target, m.target.nodeValue);
            if (dict) doText(m.target, dict);
          }
        } else if (dict) {
          for (var i = 0; i < m.addedNodes.length; i++) walk(m.addedNodes[i], dict);
        }
      });
      flush();
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function start() {
    buildSwitcher();
    observe();
    setLang(pick());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
