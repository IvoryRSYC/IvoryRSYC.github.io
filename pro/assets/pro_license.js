/*!
 * pro_license.js — Gumroad License Key verification & Pro state manager for ShelfRadar Pro.
 * Compatible with v14_deploy/js/pro_unlock.js (shares localStorage key `sr_pro_v1` and
 * dispatches `sr-pro-change` window events).
 *
 * Honest security posture: verifies live against POST https://api.gumroad.com/v2/licenses/verify.
 * Only HTTP 200 with success:true and non-refunded/active subscription unlocks Pro mode.
 */
(function (global) {
  'use strict';

  var STORE_KEY = 'sr_pro_v1';
  var VERIFY_URL = 'https://api.gumroad.com/v2/licenses/verify';
  var SELLER_BASE = 'https://5210279140780.gumroad.com/l/';

  var PRODUCTS = [
    {
      sku: 'monthly',
      permalink: 'shelf-radar-monthly',
      product_id: 'dPl4kHMl034pTGSI0MaAfw==',
      price: '$49/mo',
      name: 'ShelfRadar Monthly Monitor',
      recurring: true
    },
    {
      sku: 'kit',
      permalink: 'merge-kit',
      product_id: 'tRAwFyxAicyc0_oWyHHJHQ==',
      price: '$19',
      name: 'ShelfRadar Data Kit',
      recurring: false
    },
    {
      // Kept last for compatibility only: the $39 one-time audit is a done-for-you service and Gumroad issues no key for it (is_licensed=false, checked 2026-12-17).
      sku: 'audit39',
      permalink: 'shelf-radar-audit',
      product_id: '',
      price: '$39',
      name: 'ShelfRadar 1-time audit ($39)',
      recurring: false
    }
  ];

  var memState = null;

  function readState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return memState;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed.key === 'string' && parsed.key.trim() && parsed.sku) {
        return parsed;
      }
      return null;
    } catch (e) {
      return memState;
    }
  }

  function writeState(stateObj) {
    memState = stateObj;
    try {
      if (stateObj) {
        localStorage.setItem(STORE_KEY, JSON.stringify(stateObj));
      } else {
        localStorage.removeItem(STORE_KEY);
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function isUnlocked() {
    return !!readState();
  }

  function getState() {
    return readState();
  }

  function emitChange() {
    var st = readState();
    try {
      global.dispatchEvent(new CustomEvent('sr-pro-change', {
        detail: { unlocked: !!st, state: st }
      }));
    } catch (e) {}
  }

  function isPast(isoDate) {
    if (!isoDate) return false;
    var ts = Date.parse(isoDate);
    return isNaN(ts) ? true : ts <= Date.now();
  }

  function verifyAgainstProduct(product, key, increment) {
    var body = 'license_key=' + encodeURIComponent(key) +
      '&increment_uses_count=' + (increment ? 'true' : 'false') +
      (product.product_id
        ? '&product_id=' + encodeURIComponent(product.product_id)
        : '&product_permalink=' + encodeURIComponent(product.permalink));

    return fetch(VERIFY_URL, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body
    }).then(function (res) {
      return res.text().then(function (text) {
        var json = null;
        try { json = JSON.parse(text); } catch (e) {}
        if (json && json.success === true && json.purchase) {
          var p = json.purchase;
          if (p.refunded || p.chargebacked || (p.disputed && !p.dispute_won)) {
            return { status: 'revoked', why: 'refunded', product: product };
          }
          if (isPast(p.subscription_ended_at) || isPast(p.subscription_cancelled_at) || isPast(p.subscription_failed_at)) {
            return { status: 'revoked', why: 'ended', product: product };
          }
          return { status: 'ok', product: product, purchase: p };
        }
        if (json && json.success === false && (res.status === 404 || res.status === 400)) {
          return { status: 'invalid', why: json.message || 'not_found' };
        }
        return { status: 'unreachable', why: 'http-' + res.status };
      });
    }).catch(function (err) {
      return { status: 'unreachable', why: (err && err.message) || 'network' };
    });
  }

  function verifyKey(rawKey) {
    var key = String(rawKey || '').trim().toUpperCase();
    if (!key) {
      return Promise.resolve({ status: 'empty', why: 'missing_key' });
    }
    if (key.length < 8) {
      return Promise.resolve({ status: 'invalid', why: 'format_too_short' });
    }

    var seen = { revoked: null, unreachable: null, invalid: null };
    var idx = 0;

    function next() {
      if (idx >= PRODUCTS.length) {
        return Promise.resolve(seen.revoked || seen.unreachable || seen.invalid || { status: 'invalid', why: '' });
      }
      var prod = PRODUCTS[idx++];
      return verifyAgainstProduct(prod, key, true).then(function (res) {
        if (res.status === 'ok') {
          var stateObj = {
            key: key,
            sku: prod.sku,
            planName: prod.name,
            email: (res.purchase && res.purchase.email) || '',
            verifiedAt: Date.now()
          };
          var saved = writeState(stateObj);
          emitChange();
          return { status: 'ok', saved: saved, state: stateObj };
        }
        if (!seen[res.status]) seen[res.status] = res;
        return next();
      });
    }

    return next();
  }

  function lock() {
    writeState(null);
    emitChange();
  }

  function checkoutUrl(slug, campaign) {
    return SELLER_BASE + slug + '?utm_source=getshelfradar&utm_medium=pro-webapp&utm_campaign=' + encodeURIComponent(campaign || 'shelfradar-pro');
  }

  global.SR_LICENSE = {
    isUnlocked: isUnlocked,
    getState: getState,
    verifyKey: verifyKey,
    lock: lock,
    checkoutUrl: checkoutUrl,
    PRODUCTS: PRODUCTS
  };
})(window);
