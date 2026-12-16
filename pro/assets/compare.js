/* ShelfRadar OS v2 - Competitor vs My Store stockout comparison engine.
 * Product-level match across stores using normalized title tokens.
 * Pure functions, no DOM. Works in browser (window.SR_COMPARE) and Node (module.exports) for tests.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SR_COMPARE = api;
})(typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  // Words that describe size, packaging or the generic category, not the item itself.
  var STOP = ('the a an and or of with for in inch inches pot pots planter live plant plants houseplant houseplants ' +
    'rooted cutting cuttings starter size small medium large xl mini baby gallon gal cm oz pack set lb lbs ' +
    'grower nursery assorted variety indoor outdoor rare new free shipping gift card bag box ' +
    'ground whole bean beans').split(' ');
  var STOP_SET = {};
  STOP.forEach(function (w) { STOP_SET[w] = 1; });

  // Shared descriptive words: a match needs at least one shared token outside this list and outside GENUS.
  var WEAK = ('variegated variegata pink white red green black silver gold golden yellow blue purple dark light ' +
    'hanging basket bundle tree mix mixed hi color colour stump coffee tea blend roast decaf single origin').split(' ');
  var WEAK_SET = {};
  WEAK.forEach(function (w) { WEAK_SET[w] = 1; });

  // Plant genera: when both titles name a genus, the genus must agree (stops "Philodendron Lemon Lime" == "Dracaena Lemon Lime").
  var GENUS = ('philodendron monstera alocasia anthurium begonia syngonium pothos epipremnum scindapsus hoya ' +
    'sansevieria dracaena ficus peperomia aglaonema calathea goeppertia maranta ctenanthe stromanthe spathiphyllum ' +
    'senecio curio tradescantia fittonia dieffenbachia zamioculcas zz rhaphidophora schefflera pilea haworthia ' +
    'echeveria aloe crassula sedum euphorbia cactus fern nephrolepis asplenium platycerium olea money pachira ' +
    'colocasia xanthosoma oxalis ceropegia dischidia marcgravia rhipsalis tillandsia orchid phalaenopsis ' +
    'cissus ivy hedera chlorophytum spider polka hypoestes caladium bromeliad guzmania vriesea').split(' ');
  var GENUS_SET = {};
  GENUS.forEach(function (w) { GENUS_SET[w] = 1; });
  var GENUS_ALIAS = { epipremnum: 'pothos', goeppertia: 'calathea', curio: 'senecio', zz: 'zamioculcas', prayer: 'maranta', snake: 'sansevieria' };
  GENUS_SET.prayer = 1;
  GENUS_SET.snake = 1;

  // Colour words name different cultivars ("Pink Princess" vs "White Princess"): disjoint colour sets = no match.
  var COLOR_SET = {};
  'pink white red green black silver gold golden yellow blue purple orange'.split(' ').forEach(function (w) { COLOR_SET[w] = 1; });

  var MIN_SIM = 0.5;

  function tokens(title) {
    var t = String(title || '').toLowerCase();
    t = t.replace(/\([^)]*\)/g, ' ');
    t = t.replace(/["'‘’“”`]/g, '');
    t = t.replace(/\b\d+(\.\d+)?\s*(in|inch|inches|cm|oz|gal|gallon|lb|lbs|g|kg|ml)?\b/g, ' ');
    t = t.replace(/[^a-z0-9]+/g, ' ');
    var out = [];
    var seen = {};
    t.split(' ').forEach(function (w) {
      if (w.length < 2 || STOP_SET[w] || seen[w]) return;
      seen[w] = 1;
      out.push(w);
    });
    return out;
  }

  function genusOf(tokList) {
    for (var i = 0; i < tokList.length; i++) {
      if (GENUS_SET[tokList[i]]) return GENUS_ALIAS[tokList[i]] || tokList[i];
    }
    return null;
  }

  // Normalize a raw Shopify store ({domain, products:[{title, handle, product_type, variants:[{price, available}]}]})
  function normalizeStore(raw) {
    var domain = raw.domain;
    var items = [];
    (raw.products || []).forEach(function (p) {
      var tk = tokens(p.title);
      if (!tk.length) return;
      var variants = Array.isArray(p.variants) ? p.variants : [];
      var avail = variants.filter(function (v) { return v.available !== false && v.available !== 0; });
      var prices = (avail.length ? avail : variants).map(function (v) { return parseFloat(v.price); })
        .filter(function (n) { return Number.isFinite(n) && n > 0; });
      items.push({
        title: p.title || '(Untitled)',
        handle: p.handle || '',
        type: (p.product_type && String(p.product_type).trim()) || 'Uncategorized',
        price: prices.length ? Math.min.apply(null, prices) : 0,
        available: avail.length > 0,
        variantsTotal: variants.length,
        variantsInStock: avail.length,
        url: p.handle ? ('https://' + domain + '/products/' + p.handle) : ('https://' + domain + '/'),
        tk: tk,
        tkSet: tk.reduce(function (o, w) { o[w] = 1; return o; }, {}),
        genus: genusOf(tk)
      });
    });
    return { domain: domain, name: raw.name || domain, scannedAt: raw.scanned_at || '', items: items };
  }

  function similarity(a, b) {
    if (a.genus && b.genus && a.genus !== b.genus) return 0;
    var inter = 0;
    var strong = 0;
    for (var i = 0; i < a.tk.length; i++) {
      var w = a.tk[i];
      if (b.tkSet[w]) {
        inter += 1;
        if (!WEAK_SET[w] && !GENUS_SET[w]) strong += 1;
      }
    }
    if (!strong) return 0;
    // Strong (cultivar-level) tokens must overlap by at least half ("Florida Bronze" != "Florida Beauty").
    var strongA = a.tk.filter(function (w) { return !WEAK_SET[w] && !GENUS_SET[w]; }).length;
    var strongB = b.tk.filter(function (w) { return !WEAK_SET[w] && !GENUS_SET[w]; }).length;
    if (strong / (strongA + strongB - strong) < 0.5) return 0;
    var colA = a.tk.filter(function (w) { return COLOR_SET[w]; });
    var colB = b.tk.filter(function (w) { return COLOR_SET[w]; });
    if (colA.length && colB.length && !colA.some(function (w) { return b.tkSet[w]; })) return 0;
    var union = a.tk.length + b.tk.length - inter;
    if (inter < 2 && !(a.tk.length === 1 && b.tk.length === 1)) return 0;
    return union ? inter / union : 0;
  }

  // Inverted index on strong tokens keeps live comparisons fast for 2,000+ product catalogs.
  function buildIndex(store) {
    var idx = {};
    store.items.forEach(function (it, i) {
      it.tk.forEach(function (w) {
        if (WEAK_SET[w] || GENUS_SET[w]) return;
        (idx[w] = idx[w] || []).push(i);
      });
    });
    return idx;
  }

  function findMatches(item, comp, index) {
    var cand = {};
    item.tk.forEach(function (w) {
      (index[w] || []).forEach(function (i) { cand[i] = 1; });
    });
    var out = [];
    Object.keys(cand).forEach(function (k) {
      var c = comp.items[+k];
      var s = similarity(item, c);
      if (s >= MIN_SIM) out.push({ item: c, sim: s });
    });
    out.sort(function (x, y) { return y.sim - x.sim; });
    return out;
  }

  function round2(n) { return Math.round(n * 100) / 100; }

  /**
   * compare(myRaw, [compRaw1, compRaw2]) -> { opportunities, risks, bothOos, contested, ... }
   * Opportunity: my product in stock AND at least one matched competitor has every matched listing sold out.
   * Risk: my product fully sold out AND at least one matched competitor has it in stock.
   */
  function compare(myRaw, compRaws) {
    var mine = normalizeStore(myRaw);
    var comps = compRaws.map(normalizeStore);
    var indexes = comps.map(buildIndex);

    var myPrices = mine.items.map(function (i) { return i.price; }).filter(function (n) { return n > 0; }).sort(function (a, b) { return a - b; });
    var median = myPrices.length ? myPrices[Math.floor(myPrices.length / 2)] : 25;

    var opportunities = [];
    var risks = [];
    var bothOos = [];
    var contested = [];
    var matchedProducts = 0;

    mine.items.forEach(function (m) {
      var perComp = [];
      comps.forEach(function (c, ci) {
        var matches = findMatches(m, c, indexes[ci]);
        if (!matches.length) return;
        var top = matches[0];
        var anyAvail = matches.some(function (x) { return x.item.available; });
        var availMatch = matches.filter(function (x) { return x.item.available; })[0];
        var shown = anyAvail ? availMatch : top;
        perComp.push({
          domain: c.domain,
          title: shown.item.title,
          url: shown.item.url,
          price: shown.item.price,
          available: anyAvail,
          sim: round2(top.sim),
          listings: matches.length
        });
      });
      if (!perComp.length) return;
      matchedProducts += 1;

      var compOos = perComp.filter(function (p) { return !p.available; });
      var compIn = perComp.filter(function (p) { return p.available; });
      var bestSim = Math.max.apply(null, perComp.map(function (p) { return p.sim; }));
      var row = {
        myTitle: m.title,
        myUrl: m.url,
        myType: m.type,
        myPrice: round2(m.price),
        myAvailable: m.available,
        myVariantsInStock: m.variantsInStock,
        myVariantsTotal: m.variantsTotal,
        competitors: perComp,
        compOosCount: compOos.length,
        compInCount: compIn.length,
        compMatched: perComp.length,
        matchConfidence: bestSim
      };

      if (m.available && compOos.length) {
        // 0-100: share of matched competitors sold out (50) + match confidence (30) + price weight vs my median (20)
        var priceW = Math.min(1, (m.price || 0) / (median * 2));
        row.score = Math.round(50 * (compOos.length / perComp.length) + 30 * bestSim + 20 * priceW);
        row.kind = 'OPPORTUNITY';
        opportunities.push(row);
      } else if (!m.available && compIn.length) {
        var priceW2 = Math.min(1, (m.price || 0) / (median * 2));
        row.score = Math.round(50 * (compIn.length / perComp.length) + 30 * bestSim + 20 * priceW2);
        row.kind = 'RISK';
        risks.push(row);
      } else if (!m.available) {
        row.kind = 'BOTH_OOS';
        bothOos.push(row);
      } else {
        row.kind = 'CONTESTED';
        contested.push(row);
      }
    });

    function byScore(a, b) { return b.score - a.score || b.myPrice - a.myPrice; }
    opportunities.sort(byScore);
    risks.sort(byScore);

    return {
      myDomain: mine.domain,
      myName: mine.name,
      myScannedAt: mine.scannedAt,
      competitorDomains: comps.map(function (c) { return c.domain; }),
      competitorScannedAt: comps.map(function (c) { return c.scannedAt; }),
      myProducts: mine.items.length,
      competitorProducts: comps.map(function (c) { return c.items.length; }),
      matchedProducts: matchedProducts,
      medianPrice: round2(median),
      opportunities: opportunities,
      risks: risks,
      bothOos: bothOos,
      contested: contested
    };
  }

  return { compare: compare, tokens: tokens, normalizeStore: normalizeStore, similarity: similarity, MIN_SIM: MIN_SIM };
});
