/*!
 * app.js — ShelfRadar Pro: Shopify Revenue Leak Analyzer & 1-Click Excel Report Generator
 * Buildless static web app designed to run standalone or integrated into getshelfradar.com (v14_deploy).
 */
(function (global) {
  'use strict';

  var GUMROAD_PRO_URL = 'https://5210279140780.gumroad.com/l/shelf-radar-audit?utm_source=getshelfradar&utm_medium=pro-webapp&utm_campaign=pro-39';
  var GUMROAD_MONTHLY_URL = 'https://5210279140780.gumroad.com/l/shelf-radar-monthly?utm_source=getshelfradar&utm_medium=pro-webapp&utm_campaign=pro-monthly';
  var KMONG_URL = 'https://kmong.com/gig/897792';
  var CONTACT_EMAIL = 'hello@getshelfradar.com';

  var I18N = {
    en: {
      eyebrow: 'SHOPIFY CATALOG AUDITOR · PUBLIC /PRODUCTS.JSON ONLY',
      heroH1Pre: 'Catch midday hero SKU stockouts before ',
      heroH1Accent: 'daily Excel checks miss them.',
      heroSub: 'Most D2C teams check channel stock once each morning in Excel or Power BI. Paste any Shopify store domain to inspect sold-out SKUs, calculate conservative revenue leak, and export a formatted Excel (.xlsx) report in 1 click.',
      scanBtn: 'Analyze Store',
      scanningBtn: 'Scanning...',
      presetLabel: '1-click live-measured examples:',
      trust1: 'No Shopify login required',
      trust2: 'Runs in your browser',
      trust3: 'Free Top-10 Excel export',
      pasteBtn: 'Paste /products.json manually',
      proLockedChip: 'Unlock Pro ($39)',
      proUnlockedChip: 'Pro Unlocked',
      btnXlsxFree: 'Download Excel (.xlsx) Top 10',
      btnXlsxPro: 'Download Full Excel (.xlsx)',
      btnCsvFree: 'CSV (UTF-8) Top 10',
      btnCsvPro: 'Full CSV (UTF-8)',
      btnRefreshLive: 'Re-fetch Live',
      kpi1Label: 'Out-of-Stock SKUs',
      kpi1Badge: 'MEASURED',
      kpi2Label: 'Idle Catalog List Value',
      kpi2Badge: 'MEASURED',
      kpi3Label: 'Est. Daily Revenue Leak',
      kpi3Badge: 'ESTIMATE',
      kpi4Label: 'Est. Monthly Leak (30d)',
      kpi4Badge: 'ESTIMATE',
      assumpTitle: 'Conservative Revenue Leak Assumptions (Editable)',
      assumpNote: 'All leak numbers update live. Idle List Value is measured directly from /products.json; revenue leak is a transparent conservative estimate.',
      s1Label: 'Est. Daily Store Sessions',
      s1Help: 'Typical mid-market Shopify store: 500 to 5,000 sessions/day',
      s2Label: 'Store Conversion Rate',
      s2Help: 'Conservative D2C baseline: 1.5% to 2.5%',
      s3Label: 'Midday Detection Gap',
      s3Help: 'Hours a hero SKU stays sold out between morning Excel checks',
      formulaSummary: 'Show exact calculation formula and methodology',
      formulaBody: 'Priority Score (0 to 100) weights unit price vs store median (40%), full-product vs partial-variant stockout (35%), and recent catalog update recency (25%). Conservative Daily Leak per OOS SKU = (Daily Orders / Total Catalog SKUs) x Effective Unit Price (capped at 3x median so wholesale bulk packs do not skew retail session math) x Priority Weight x (Midday Gap Hours / 24) x 0.50 substitution discount (assumes half of shoppers buy an alternate item).',
      catChartTitle: 'Stockout Breakdown by Product Category',
      catChartSub: 'Click any category bar to filter the SKU table below.',
      gapChartTitle: 'Morning Snapshot vs 2-Hour Midday Radar',
      gapChartSub: 'Why checking Excel once at 9:00 AM misses afternoon peak demand.',
      painCalloutHtml: '<strong>D2C Ops Reality:</strong> When a hero SKU sells out at 11:30 AM, a team relying on morning Excel or Power BI exports runs paid traffic to a dead Buy button for 6 to 20 hours before the next morning refresh.',
      tableTitle: 'Hero Out-of-Stock SKU Priority Queue',
      searchPh: 'Filter by product, variant, SKU, or vendor...',
      allCats: 'All categories',
      pillAll: 'All OOS',
      pillCrit: 'Critical (80+)',
      pillFull: 'Full Product OOS',
      pillPartial: 'Partial Variant OOS',
      thScore: 'Priority',
      thProduct: 'Product / Variant',
      thPrice: 'Price',
      thType: 'Stockout Type',
      thDaily: 'Est. Daily Leak',
      thMonthly: 'Est. 30d Leak',
      thAction: 'Action',
      paywallTitlePre: 'Unlock all ',
      paywallTitlePost: ' remaining OOS SKUs + 2-hour midday alerts',
      paywallSub: 'Free preview shows your Top 10 priority stockouts and lets you download a Top-10 Excel sample. Unlock ShelfRadar Pro with your Gumroad license key for 100% catalog export and midday monitoring.',
      pwB1: 'Export 100% of out-of-stock SKUs in multi-sheet .xlsx and UTF-8 .csv',
      pwB2: 'Remove all table row locks and inspect every low-stock category',
      pwB3: 'Configure 2-hour midday stockout alert rules (Email or Webhook)',
      pwBuyBtn: 'Get ShelfRadar Pro ($39)',
      pwKeyBtn: 'Already paid? Enter license key',
      pwGuarantee: '14-day refund guarantee if no actionable stockout catch. Instant Gumroad license key.',
      middayTitle: 'Midday 2-Hour Stockout Alert Configuration',
      middayLockedNote: 'Preview mode. Enter your $39 Pro license key to activate and generate your live monitoring schedule.',
      middayUnlockedNote: 'Pro active. Configure your store check interval and generate your ready-to-activate alert profile.',
      mdInterval: 'Check Cadence',
      mdThresh: 'Alert Trigger',
      mdChannel: 'Alert Destination (Email or Slack Webhook)',
      mdGenBtn: 'Generate Alert Schedule',
      mdUnlockBtn: 'Unlock with Pro Key',
      pricingHead: 'Stop finding hero stockouts the next morning',
      pricingSub: 'Start free with instant browser audits, unlock full Pro exports via Gumroad ($39), or order a done-for-you Korean Excel/Shopify automation on Kmong.',
      p1Tag: 'Free Tool',
      p1Title: 'Instant Browser Audit',
      p1Price: '$0',
      p1Per: 'no login',
      p1Btn: 'Currently Active',
      p1L1: 'Live Shopify /products.json scan + 3 real presets',
      p1L2: 'Interactive category chart & conservative leak model',
      p1L3: 'Top 10 Hero OOS SKUs Excel (.xlsx) & CSV download',
      p2Tag: 'Recommended · Global',
      p2Title: 'ShelfRadar Pro Unlock',
      p2Price: '$39',
      p2Per: 'Gumroad license key',
      p2Btn: 'Buy Pro Key ($39)',
      p2L1: 'Unlocks 100% of OOS SKUs across every Shopify scan',
      p2L2: 'Full 3-sheet styled Excel (.xlsx) & UTF-8 CSV reports',
      p2L3: '2-hour midday stockout alert profile + 1-page audit',
      p2L4: '14-day refund guarantee if no actionable catch',
      p3Tag: 'Korea · Done-For-You',
      p3Title: 'Custom Excel / Alert Setup',
      p3Price: '5,000~59,000 KRW',
      p3Per: 'on Kmong',
      p3Btn: 'Order on Kmong',
      p3L1: '10,000 KRW first-review starter / 29,000~59,000 KRW custom automation',
      p3L2: 'Multi-channel Excel / Power BI stockout report automation',
      p3L3: 'Free 10-row sample preview before order (async chat delivery)',
      modalTitle: 'Unlock ShelfRadar Pro',
      modalDesc: 'Paste the license key from your Gumroad receipt. Verified live against Gumroad API v2 (shelf-radar-audit, shelf-radar-monthly, or merge-kit).',
      modalBtn: 'Verify & Unlock',
      modalLockBtn: 'Remove key from this browser',
      pasteModalTitle: 'Paste Shopify /products.json directly',
      pasteModalDesc: 'If a store blocks browser CORS requests, open https://yourstore.com/products.json?limit=250 in a browser tab, copy the JSON, and paste it below.',
      pasteRunBtn: 'Analyze Pasted JSON',
      badgeFull: 'Full Product OOS',
      badgePartial: 'Partial Variant',
      actFull: 'Pause ads / restock or redirect PDP',
      actPartial: 'Reorder hero size / hide OOS option',
      noMatches: 'No out-of-stock SKUs match your current filter.',
      statusLoadedPreset: 'Loaded real measured snapshot for {domain} ({count} SKUs scanned). Click Re-fetch Live to pull fresh data.',
      statusLoadedLive: 'Live scan complete for {domain} ({count} SKUs scanned via {via}).',
      statusFetching: 'Reading public /products.json for {domain}...',
      statusErrDomain: 'Enter a valid public Shopify store domain such as onyxcoffeelab.com.',
      statusErrFetch: 'Could not read {domain}/products.json directly (store may block automated requests or is not Shopify). Use "Paste /products.json manually" or try one of the 3 presets.'
    },
    ko: {
      eyebrow: 'SHOPIFY 실시간 품절 진단 · 공개 /PRODUCTS.JSON 기반',
      heroH1Pre: '아침 엑셀 점검이 놓치는 낮 시간대 ',
      heroH1Accent: '히어로 SKU 품절 누수를 1초 만에 잡으세요.',
      heroSub: '대부분 D2C 팀은 매일 아침 Excel·Power BI로 수작업 재고를 확인합니다. Shopify 도메인만 입력하면 품절 SKU, 보수적 일/월 매출 누수 추정, 우선순위 서식 Excel(.xlsx) 리포트를 클릭 한 번으로 생성합니다.',
      scanBtn: '스토어 분석',
      scanningBtn: '분석 중...',
      presetLabel: '원클릭 실측 스토어 체험:',
      trust1: '스토어 로그인 불필요',
      trust2: '브라우저 내 즉시 처리',
      trust3: '상위 10개 엑셀 무료 다운로드',
      pasteBtn: '/products.json 직접 붙여넣기',
      proLockedChip: 'Pro 잠금해제 ($39)',
      proUnlockedChip: 'Pro 활성화됨',
      btnXlsxFree: 'Excel (.xlsx) 상위 10개 무료',
      btnXlsxPro: '전체 100% Excel (.xlsx) 받기',
      btnCsvFree: 'CSV (UTF-8) 상위 10개',
      btnCsvPro: '전체 100% CSV (UTF-8)',
      btnRefreshLive: '실시간 재조회',
      kpi1Label: '품절 SKU 수',
      kpi1Badge: '실측',
      kpi2Label: '미판매 카탈로그 표시가 합계',
      kpi2Badge: '실측',
      kpi3Label: '보수적 일 매출 누수 추정',
      kpi3Badge: '추정치',
      kpi4Label: '보수적 월 매출 누수 (30일)',
      kpi4Badge: '추정치',
      assumpTitle: '보수적 매출 누수 추정 가정 (직접 조절 가능)',
      assumpNote: '미판매 표시가 합계는 /products.json 실측값이며, 매출 누수액은 아래 가정을 투명하게 반영한 보수적 추정치입니다.',
      s1Label: '일 방문 세션 수 (추정)',
      s1Help: '중소 D2C 스토어 기준 일 500 ~ 5,000 세션',
      s2Label: '스토어 구매 전환율',
      s2Help: '보수적 D2C 기준 1.5% ~ 2.5%',
      s3Label: '낮 시간대 품절 인지 공백',
      s3Help: '아침 엑셀 스냅샷 이후 히어로 상품 품절을 방치하는 시간',
      formulaSummary: '계산 공식 및 산출 근거 보기',
      formulaBody: '우선순위 점수(0~100)는 중앙값 대비 단가 비중(40%), 상품 전체 품절 vs 옵션 부분 품절(35%), 최근 업데이트 활성도(25%)를 합산합니다. SKU별 일 추정 누수 = (일 추정 주문수 / 전체 SKU 수) x 유효 판매가(도매 대용량 팩 왜곡 방지를 위해 중앙값 3배 상한 적용) x 우선순위 가중치 x (인지 공백 시간 / 24) x 0.50 대체 구매 할인(방문자 절반은 대체 상품을 구매한다고 보수적으로 가정).',
      catChartTitle: '카테고리별 품절 집중도',
      catChartSub: '카테고리 막대를 클릭하면 아래 SKU 표가 해당 카테고리로 필터링됩니다.',
      gapChartTitle: '아침 1회 엑셀 스냅샷 vs 2시간 주기 낮 감시',
      gapChartSub: '오전 9시 수동 엑셀 점검이 오후 피크타임 품절을 놓치는 구간을 비교합니다.',
      painCalloutHtml: '<strong>현업 D2C 실무 공백:</strong> 오전 9시 Excel·Power BI 스냅샷 직후 오전 11시 30분에 주력 SKU가 품절되면, 다음 날 아침까지 6~20시간 동안 광고비가 품절 페이지로 그대로 흘러갑니다.',
      tableTitle: '히어로 품절 SKU 우선순위 테이블',
      searchPh: '상품명, 옵션, SKU 코드, 브랜드 검색...',
      allCats: '전체 카테고리',
      pillAll: '전체 품절',
      pillCrit: '긴급 (80점+)',
      pillFull: '상품 전체 품절',
      pillPartial: '옵션 부분 품절',
      thScore: '우선순위',
      thProduct: '상품 / 옵션',
      thPrice: '판매가',
      thType: '품절 유형',
      thDaily: '일 추정 누수',
      thMonthly: '월(30일) 추정',
      thAction: '권장 조치',
      paywallTitlePre: '나머지 ',
      paywallTitlePost: '개 품절 SKU 전체 + 낮 2시간 주기 알림 잠금해제',
      paywallSub: '무료 체험에서는 상위 10개 히어로 품절 SKU와 엑셀 샘플 다운로드를 제공합니다. Gumroad Pro 라이선스 키를 입력하면 100% 전체 SKU와 낮 시간대 감시 설정이 즉시 열립니다.',
      pwB1: '전체 100% 품절 SKU 서식형 Excel(.xlsx) 및 UTF-8 CSV 즉시 다운로드',
      pwB2: '테이블 블러 해제 및 모든 카테고리별 누수 내역 전체 조회',
      pwB3: '낮 시간대 2시간 주기 품절 알림 스케줄 설정 (이메일·웹훅)',
      pwBuyBtn: 'Gumroad Pro 키 구매 ($39)',
      pwKeyBtn: '이미 결제하셨나요? 라이선스 키 입력',
      pwGuarantee: '실질 품절 포착 미흡 시 14일 환불 보증. 결제 즉시 라이선스 키 발급.',
      middayTitle: '낮 시간대 2시간 주기 품절 알림 설정',
      middayLockedNote: '미리보기 상태입니다. $39 Pro 라이선스 키를 입력하면 알림 주기 설정과 모니터링 프로파일 생성이 활성화됩니다.',
      middayUnlockedNote: 'Pro 활성화 완료. 스토어 감시 주기와 수신 채널을 지정해 알림 설정을 생성하세요.',
      mdInterval: '점검 주기',
      mdThresh: '알림 기준',
      mdChannel: '알림 수신처 (이메일 또는 Slack 웹훅)',
      mdGenBtn: '알림 스케줄 생성',
      mdUnlockBtn: 'Pro 키로 잠금해제',
      pricingHead: '내일 아침에야 품절을 아는 구조를 끝내세요',
      pricingSub: '브라우저 무료 진단으로 즉시 확인하고, Gumroad $39 Pro로 전체 잠금해제하거나 크몽(5,000~59,000원)에서 맞춤 엑셀 자동화를 의뢰할 수 있습니다.',
      p1Tag: '무료 체험',
      p1Title: '브라우저 즉시 진단',
      p1Price: '0원',
      p1Per: '로그인 없음',
      p1Btn: '현재 사용 중',
      p1L1: '실시간 Shopify /products.json 조회 + 실측 프리셋 3종',
      p1L2: '카테고리별 품절 차트 및 보수적 매출 누수 계산기',
      p1L3: '히어로 품절 TOP 10 Excel(.xlsx) 및 CSV 즉시 다운로드',
      p2Tag: '추천 · 즉시 해제',
      p2Title: 'ShelfRadar Pro 키',
      p2Price: '$39',
      p2Per: 'Gumroad 라이선스',
      p2Btn: 'Pro 라이선스 구매 ($39)',
      p2L1: '모든 Shopify 스캔에서 품절 SKU 100% 잠금해제',
      p2L2: '3시트 서식형 Excel(.xlsx) 및 UTF-8 CSV 전체 추출',
      p2L3: '낮 시간대 2시간 주기 품절 알림 설정 + 1페이지 진단',
      p2L4: '실질 품절 포착 미흡 시 14일 환불 보증',
      p3Tag: '국내 셀러 맞춤 의뢰',
      p3Title: '엑셀·재고 자동화 외주',
      p3Price: '10,000~59,000원',
      p3Per: '크몽 안전결제',
      p3Btn: '크몽에서 맞춤 의뢰하기',
      p3L1: '첫후기 특가 10,000원 / 맞춤 자동화 29,000~59,000원',
      p3L2: '채널별 Excel·Power BI 재고·품절 리포트 원클릭 자동화',
      p3L3: '결제 전 10행 무료 샘플 선제공 (100% 채팅 비동기 납품)',
      modalTitle: 'ShelfRadar Pro 라이선스 잠금해제',
      modalDesc: 'Gumroad 결제 영수증에 적힌 라이선스 키를 입력하세요. Gumroad 공식 API v2로 실시간 검증합니다.',
      modalBtn: '키 검증 및 해제',
      modalLockBtn: '이 브라우저에서 키 해제',
      pasteModalTitle: 'Shopify /products.json 직접 붙여넣기',
      pasteModalDesc: '스토어 보안 정책으로 자동 조회가 막힌 경우, 새 탭에서 https://도메인/products.json?limit=250 을 열어 JSON을 복사해 붙여넣으세요.',
      pasteRunBtn: '붙여넣은 JSON 분석',
      badgeFull: '상품 전체 품절',
      badgePartial: '옵션 부분 품절',
      actFull: '광고 일시정지 / 긴급 재입고',
      actPartial: '주력 옵션 발주 / 품절 옵션 숨김',
      noMatches: '현재 필터 조건에 맞는 품절 SKU가 없습니다.',
      statusLoadedPreset: '{domain} 실측 스냅샷 로드 완료 (총 {count}개 SKU). 최신 조회가 필요하면 실시간 재조회를 누르세요.',
      statusLoadedLive: '{domain} 실시간 스캔 완료 (총 {count}개 SKU, 경로: {via}).',
      statusFetching: '{domain} 공개 /products.json 데이터를 불러오는 중입니다...',
      statusErrDomain: '올바른 Shopify 스토어 도메인을 입력하세요 (예: onyxcoffeelab.com).',
      statusErrFetch: '{domain}/products.json 자동 조회에 실패했습니다(Shopify 스토어가 아니거나 CORS 차단). 하단 "직접 붙여넣기" 또는 예시 스토어 3종을 이용해 보세요.'
    }
  };

  var state = {
    lang: 'en',
    rawStore: null,
    report: null,
    assumptions: {
      dailySessions: 1200,
      convRatePct: 1.8,
      gapHours: 6
    },
    filter: {
      query: '',
      tier: 'all',
      category: 'ALL',
      sortBy: 'priorityScore',
      sortDir: 'desc'
    },
    isPro: false,
    sourceMode: 'preset'
  };

  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.en;
    var s = dict[key] || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace('{' + k + '}', String(vars[k]));
      });
    }
    return s;
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtMoney(n) {
    if (!Number.isFinite(n)) return '$0';
    if (n >= 1000) {
      return '$' + Math.round(n).toLocaleString('en-US');
    }
    return '$' + n.toFixed(2);
  }

  function fmtInt(n) {
    return Math.round(n || 0).toLocaleString('en-US');
  }

  function normalizeDomain(raw) {
    if (typeof raw !== 'string') return null;
    var s = raw.trim().toLowerCase();
    s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//, '');
    s = s.split(/[/?#\\]/)[0];
    if (s.includes('@')) s = s.split('@').pop();
    s = s.replace(/\.+$/, '');
    if (!s || s.length > 253) return null;
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(s) || s.includes(':')) return null;
    if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(s)) return null;
    if (/\.(local|localhost|internal|lan|arpa|test|invalid|example)$/.test(s)) return null;
    return s;
  }

  function computeReport(rawStore, assumptions) {
    var products = Array.isArray(rawStore.products) ? rawStore.products : [];
    var allPrices = [];
    products.forEach(function (p) {
      (p.variants || []).forEach(function (v) {
        var pr = parseFloat(v.price);
        if (Number.isFinite(pr) && pr > 0 && pr < 1000000) allPrices.push(pr);
      });
    });
    allPrices.sort(function (a, b) { return a - b; });
    var medianPrice = allPrices.length ? allPrices[Math.floor(allPrices.length / 2)] : 25;
    if (medianPrice <= 0) medianPrice = 25;

    var nowMs = Date.now();
    var totalVariants = 0;
    var oosVariants = 0;
    var fullySoldOutProducts = 0;
    var partialSoldOutProducts = 0;
    var idleListValue = 0;
    var oosSkus = [];
    var catMap = {};

    var dailyOrders = (assumptions.dailySessions * (assumptions.convRatePct / 100));
    var totalVariantsExpected = products.reduce(function (acc, p) {
      return acc + (Array.isArray(p.variants) ? p.variants.length : 0);
    }, 0);
    var variantDivisor = Math.max(20, totalVariantsExpected);
    var retailPriceCap = Math.max(medianPrice * 3, 60);
    var gapFactor = assumptions.gapHours / 24;
    var substitutionDiscount = 0.50; // conservative: assumes 50% buy an alternate item

    products.forEach(function (p) {
      var variants = Array.isArray(p.variants) ? p.variants : [];
      var catName = (p.product_type && String(p.product_type).trim()) || 'Uncategorized';
      if (!catMap[catName]) {
        catMap[catName] = { name: catName, total: 0, oos: 0, idleValue: 0, estMonthlyLeak: 0 };
      }

      var prodOosCount = 0;
      variants.forEach(function (v) {
        totalVariants += 1;
        catMap[catName].total += 1;
        if (v.available === false) {
          prodOosCount += 1;
          oosVariants += 1;
          catMap[catName].oos += 1;
        }
      });

      var isFullSoldOut = variants.length > 0 && prodOosCount === variants.length;
      if (isFullSoldOut) fullySoldOutProducts += 1;
      else if (prodOosCount > 0) partialSoldOutProducts += 1;

      var updatedMs = Date.parse(p.updated_at || '') || nowMs;
      var ageDays = Math.max(0, (nowMs - updatedMs) / 86400000);
      var recencyScore = ageDays <= 14 ? 25 : (ageDays <= 45 ? 19 : (ageDays <= 120 ? 12 : 6));

      variants.forEach(function (v) {
        if (v.available !== false) return;
        var price = parseFloat(v.price);
        if (!Number.isFinite(price) || price < 0 || price > 1000000) price = 0;
        idleListValue += price;
        catMap[catName].idleValue += price;

        var priceRatio = Math.min(2.2, price / medianPrice);
        var priceScore = Math.round((priceRatio / 2.2) * 40);
        var impactScore = isFullSoldOut ? 35 : 22;
        var priorityScore = Math.max(15, Math.min(100, priceScore + impactScore + recencyScore));
        var tier = priorityScore >= 80 ? 'CRITICAL' : (priorityScore >= 60 ? 'HIGH' : 'MEDIUM');

        // Normalized demand share per SKU (capped retail unit price prevents wholesale case packs from inflating leak)
        var trafficWeight = 0.65 + (priorityScore / 100) * 0.70;
        var effectivePrice = Math.min(price, retailPriceCap);
        var estDailyLeak = (dailyOrders / variantDivisor) * effectivePrice * trafficWeight * gapFactor * substitutionDiscount;
        estDailyLeak = Math.round(estDailyLeak * 100) / 100;
        var estMonthlyLeak = Math.round(estDailyLeak * 30 * 100) / 100;
        catMap[catName].estMonthlyLeak += estMonthlyLeak;

        oosSkus.push({
          id: String(v.id || (p.handle + '-' + v.title)),
          productTitle: p.title || '(Untitled)',
          variantTitle: (v.title && v.title !== 'Default Title') ? v.title : 'Default',
          sku: v.sku || '',
          category: catName,
          vendor: p.vendor || rawStore.name || rawStore.domain,
          price: Math.round(price * 100) / 100,
          isFullSoldOut: isFullSoldOut,
          prodOosCount: prodOosCount,
          prodTotalVariants: variants.length,
          priorityScore: priorityScore,
          tier: tier,
          estDailyLeak: estDailyLeak,
          estMonthlyLeak: estMonthlyLeak,
          action: isFullSoldOut ? t('actFull') : t('actPartial'),
          url: p.handle ? ('https://' + rawStore.domain + '/products/' + p.handle) : ('https://' + rawStore.domain + '/')
        });
      });
    });

    oosSkus.sort(function (a, b) {
      return b.priorityScore - a.priorityScore || b.estDailyLeak - a.estDailyLeak || b.price - a.price;
    });

    var estDailyLeakTotal = oosSkus.reduce(function (acc, r) { return acc + r.estDailyLeak; }, 0);
    var estMonthlyLeakTotal = estDailyLeakTotal * 30;
    var oosRate = totalVariants > 0 ? Math.round((oosVariants / totalVariants) * 1000) / 10 : 0;

    var categories = Object.keys(catMap).map(function (k) {
      var c = catMap[k];
      return {
        name: c.name,
        total: c.total,
        oos: c.oos,
        oosRate: c.total > 0 ? Math.round((c.oos / c.total) * 1000) / 10 : 0,
        idleValue: Math.round(c.idleValue * 100) / 100,
        estMonthlyLeak: Math.round(c.estMonthlyLeak * 100) / 100
      };
    }).filter(function (c) { return c.oos > 0; }).sort(function (a, b) {
      return b.oos - a.oos || b.estMonthlyLeak - a.estMonthlyLeak;
    });

    return {
      domain: rawStore.domain,
      name: rawStore.name || rawStore.domain,
      vertical: rawStore.vertical || 'Shopify Store',
      sourceUrl: rawStore.source_url || ('https://' + rawStore.domain + '/products.json?limit=250'),
      scannedAt: rawStore.scanned_at || new Date().toISOString(),
      sourceLabel: rawStore.sourceLabel || 'Measured Snapshot',
      totalProducts: products.length,
      totalVariants: totalVariants,
      oosVariants: oosVariants,
      oosRate: oosRate,
      fullySoldOutProducts: fullySoldOutProducts,
      partialSoldOutProducts: partialSoldOutProducts,
      idleListValue: Math.round(idleListValue * 100) / 100,
      estDailyLeak: Math.round(estDailyLeakTotal * 100) / 100,
      estMonthlyLeak: Math.round(estMonthlyLeakTotal * 100) / 100,
      medianPrice: Math.round(medianPrice * 100) / 100,
      assumptions: {
        dailySessions: assumptions.dailySessions,
        convRatePct: assumptions.convRatePct,
        gapHours: assumptions.gapHours
      },
      oosSkus: oosSkus,
      categories: categories
    };
  }

  // Multi-tier live Shopify fetcher
  function fetchWithTimeout(url, ms) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, ms);
    return fetch(url, { signal: ctrl.signal, cache: 'no-store' }).finally(function () {
      clearTimeout(timer);
    });
  }

  function fetchLiveStore(domain) {
    var targetUrl = 'https://' + domain + '/products.json?limit=250';
    var attempts = [
      {
        label: 'Direct /products.json',
        url: targetUrl,
        parse: function (j) { return j && Array.isArray(j.products) ? j.products : null; }
      },
      {
        label: 'CORS Proxy (AllOrigins)',
        url: 'https://api.allorigins.win/raw?url=' + encodeURIComponent(targetUrl),
        parse: function (j) { return j && Array.isArray(j.products) ? j.products : null; }
      },
      {
        label: 'CORS Proxy (corsproxy.io)',
        url: 'https://corsproxy.io/?' + encodeURIComponent(targetUrl),
        parse: function (j) { return j && Array.isArray(j.products) ? j.products : null; }
      }
    ];

    // If running on getshelfradar.com or compatible worker origin, try same-origin API first
    if (/getshelfradar\.com$/i.test(location.hostname)) {
      attempts.unshift({
        label: 'ShelfRadar Edge Worker',
        url: '/api/scan-full?domain=' + encodeURIComponent(domain),
        parse: function (j) { return j && Array.isArray(j.products) ? j.products : null; }
      });
    }

    var idx = 0;
    function next() {
      if (idx >= attempts.length) {
        return Promise.reject(new Error('all_attempts_failed'));
      }
      var cur = attempts[idx++];
      return fetchWithTimeout(cur.url, 6500).then(function (res) {
        if (!res.ok) throw new Error('http_' + res.status);
        return res.json();
      }).then(function (json) {
        var prods = cur.parse(json);
        if (!prods || !prods.length) throw new Error('empty_products');
        return {
          domain: domain,
          name: domain,
          vertical: 'Live Shopify Scan',
          scanned_at: new Date().toISOString(),
          source_url: targetUrl,
          sourceLabel: 'Live · ' + cur.label,
          products: prods.map(function (p) {
            return {
              id: p.id,
              title: p.title || '(Untitled)',
              handle: p.handle || '',
              vendor: p.vendor || domain,
              product_type: p.product_type || 'Uncategorized',
              updated_at: p.updated_at || new Date().toISOString(),
              variants: (p.variants || []).map(function (v) {
                return {
                  id: v.id,
                  title: v.title || 'Default',
                  sku: v.sku || '',
                  price: parseFloat(v.price) || 0,
                  available: Boolean(v.available)
                };
              })
            };
          })
        };
      }).catch(function () {
        return next();
      });
    }

    return next();
  }

  // DOM helpers
  function $(id) { return document.getElementById(id); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 3400);
  }

  function setStatus(msg, cls) {
    var el = $('scanStatus');
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'scan-status' + (cls ? ' ' + cls : '');
  }

  function setLoading(loading) {
    var bar = $('scanProgress');
    var btn = $('scanBtn');
    if (bar) bar.hidden = !loading;
    if (btn) {
      btn.disabled = loading;
      btn.textContent = loading ? t('scanningBtn') : t('scanBtn');
    }
  }

  function applyStaticCopy() {
    document.documentElement.lang = state.lang;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (key) nodes[i].textContent = t(key);
    }
    var phNodes = document.querySelectorAll('[data-i18n-ph]');
    for (var j = 0; j < phNodes.length; j++) {
      var pkey = phNodes[j].getAttribute('data-i18n-ph');
      if (pkey) phNodes[j].setAttribute('placeholder', t(pkey));
    }
    var callout = $('painCallout');
    if (callout) callout.innerHTML = t('painCalloutHtml');

    var enBtn = $('langEn');
    var koBtn = $('langKo');
    if (enBtn) enBtn.classList.toggle('active', state.lang === 'en');
    if (koBtn) koBtn.classList.toggle('active', state.lang === 'ko');
  }

  function renderProChrome() {
    var pill = $('proStatusBtn');
    if (pill) {
      pill.classList.toggle('unlocked', state.isPro);
      var lbl = pill.querySelector('.pro-pill-label');
      if (lbl) lbl.textContent = state.isPro ? t('proUnlockedChip') : t('proLockedChip');
    }
    var btnXlsx = $('btnExportXlsx');
    var btnCsv = $('btnExportCsv');
    if (btnXlsx) btnXlsx.querySelector('span').textContent = state.isPro ? t('btnXlsxPro') : t('btnXlsxFree');
    if (btnCsv) btnCsv.querySelector('span').textContent = state.isPro ? t('btnCsvPro') : t('btnCsvFree');

    var middayCard = $('middayCard');
    var middayNote = $('middayNote');
    var mdSubmit = $('middaySubmitBtn');
    var mdInputs = document.querySelectorAll('.midday-input');
    if (middayCard) middayCard.classList.toggle('pro-active', state.isPro);
    if (middayNote) middayNote.textContent = state.isPro ? t('middayUnlockedNote') : t('middayLockedNote');
    if (mdSubmit) mdSubmit.textContent = state.isPro ? t('mdGenBtn') : t('mdUnlockBtn');
    for (var i = 0; i < mdInputs.length; i++) {
      mdInputs[i].disabled = !state.isPro;
    }

    var lockBtn = $('modalLockBtn');
    if (lockBtn) lockBtn.hidden = !state.isPro;
  }

  function renderCategoryChart(report) {
    var host = $('categoryChart');
    if (!host) return;
    var topCats = report.categories.slice(0, 6);
    if (!topCats.length) {
      host.innerHTML = '<p class="panel-note">No out-of-stock categories detected.</p>';
      return;
    }
    var maxTotal = Math.max.apply(null, topCats.map(function (c) { return c.total; })) || 1;
    host.innerHTML = topCats.map(function (c) {
      var totalPct = Math.max(8, Math.round((c.total / maxTotal) * 100));
      var oosShare = c.total > 0 ? (c.oos / c.total) : 0;
      var oosWidth = Math.max(3, Math.round(totalPct * oosShare));
      var inWidth = Math.max(0, totalPct - oosWidth);
      var active = state.filter.category === c.name ? ' active' : '';
      return '<button type="button" class="bar-row' + active + '" data-cat="' + esc(c.name) + '">' +
        '<span class="bar-label">' + esc(c.name) + '</span>' +
        '<span class="bar-stat num">' + c.oos + ' / ' + c.total + ' OOS (' + c.oosRate + '%) · ' + fmtMoney(c.estMonthlyLeak) + '/mo</span>' +
        '<span class="bar-track" aria-hidden="true">' +
          '<span class="bar-fill-oos" style="width:' + oosWidth + '%"></span>' +
          '<span class="bar-fill-instock" style="width:' + inWidth + '%"></span>' +
        '</span>' +
      '</button>';
    }).join('');
  }

  function renderGapSvg(report) {
    var svg = $('gapSvg');
    if (!svg) return;
    var gapHrs = report.assumptions.gapHours;
    var gapPct = Math.min(100, Math.round((gapHrs / 24) * 100));
    var blindWidth = Math.max(24, Math.round((gapHrs / 24) * 308));
    var savedDaily = Math.max(0, report.estDailyLeak * 0.72);
    var labelManual = state.lang === 'ko'
      ? '아침 1회 Excel (낮 공백 ' + gapHrs + '시간 · 하루의 ' + gapPct + '%)'
      : 'Morning Excel only (' + gapHrs + 'h blind spot · ' + gapPct + '% of day)';
    var labelRadar = state.lang === 'ko'
      ? 'ShelfRadar 2시간 감시 (2시간 내 즉시 포착)'
      : 'ShelfRadar 2h Radar (caught within 2h)';
    var footerLine = state.lang === 'ko'
      ? '보수적 방어 가능 누수 추정: 일 ' + fmtMoney(savedDaily) + ' (월 ' + fmtMoney(savedDaily * 30) + ')'
      : 'Est. recoverable exposure: ' + fmtMoney(savedDaily) + '/day (' + fmtMoney(savedDaily * 30) + '/mo)';

    svg.innerHTML =
      '<rect x="0" y="0" width="380" height="148" rx="10" fill="#FBF8F0" stroke="#E0D8C7"/>' +
      '<text x="16" y="24" font-size="11" font-weight="700" fill="#B42318">' + esc(labelManual) + '</text>' +
      '<rect x="16" y="33" width="348" height="22" rx="5" fill="#E7F0EB"/>' +
      '<rect x="16" y="33" width="40" height="22" rx="5" fill="#143627"/>' +
      '<rect x="56" y="33" width="' + blindWidth + '" height="22" rx="3" fill="#B42318" opacity="0.88"/>' +
      '<text x="21" y="48" font-size="9" font-weight="700" fill="#FFFFFF">9AM</text>' +
      '<text x="61" y="48" font-size="9" font-weight="700" fill="#FFFFFF">' + gapHrs + 'h</text>' +

      '<text x="16" y="84" font-size="11" font-weight="700" fill="#143627">' + esc(labelRadar) + '</text>' +
      '<rect x="16" y="93" width="348" height="22" rx="5" fill="#E7F0EB"/>' +
      '<rect x="16" y="93" width="348" height="22" rx="5" fill="#143627" opacity="0.14"/>' +
      '<g fill="#143627">' +
        '<rect x="16" y="93" width="12" height="22" rx="2"/>' +
        '<rect x="74" y="93" width="12" height="22" rx="2"/>' +
        '<rect x="132" y="93" width="12" height="22" rx="2"/>' +
        '<rect x="190" y="93" width="12" height="22" rx="2"/>' +
        '<rect x="248" y="93" width="12" height="22" rx="2"/>' +
        '<rect x="306" y="93" width="12" height="22" rx="2"/>' +
      '</g>' +
      '<rect x="56" y="93" width="18" height="22" rx="2" fill="#D98816"/>' +
      '<text x="16" y="135" font-size="11" font-weight="700" fill="#143627">' + esc(footerLine) + '</text>';
  }

  function getFilteredRows(report) {
    var q = state.filter.query.trim().toLowerCase();
    var tier = state.filter.tier;
    var cat = state.filter.category;

    var rows = report.oosSkus.filter(function (item) {
      if (cat !== 'ALL' && item.category !== cat) return false;
      if (tier === 'critical' && item.priorityScore < 80) return false;
      if (tier === 'full' && !item.isFullSoldOut) return false;
      if (tier === 'partial' && item.isFullSoldOut) return false;
      if (q) {
        var hay = (item.productTitle + ' ' + item.variantTitle + ' ' + item.sku + ' ' + item.vendor + ' ' + item.category).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var dir = state.filter.sortDir === 'asc' ? 1 : -1;
    var by = state.filter.sortBy;
    rows.sort(function (a, b) {
      if (by === 'productTitle') return a.productTitle.localeCompare(b.productTitle) * dir;
      return ((a[by] || 0) - (b[by] || 0)) * dir;
    });
    return rows;
  }

  function renderTable(report) {
    var tbody = $('skuTbody');
    var gate = $('paywallGate');
    var countBadge = $('tableCountBadge');
    if (!tbody) return;

    var rows = getFilteredRows(report);
    if (countBadge) {
      countBadge.textContent = rows.length + ' OOS SKUs';
    }

    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--ink-subtle)">' + esc(t('noMatches')) + '</td></tr>';
      if (gate) gate.hidden = true;
      return;
    }

    var freeLimit = 10;
    var showRows = state.isPro ? rows : rows.slice(0, freeLimit + 3);
    var lockedCount = state.isPro ? 0 : Math.max(0, rows.length - freeLimit);

    tbody.innerHTML = showRows.map(function (item, idx) {
      var locked = !state.isPro && idx >= freeLimit;
      var scoreCls = item.priorityScore >= 80 ? 'score-critical' : (item.priorityScore >= 60 ? 'score-high' : 'score-med');
      var typeBadge = item.isFullSoldOut
        ? '<span class="status-pill status-full">' + esc(t('badgeFull')) + '</span>'
        : '<span class="status-pill status-partial">' + esc(t('badgePartial')) + '</span>';

      return '<tr class="' + (locked ? 'locked-row' : '') + '">' +
        '<td><span class="score-badge num ' + scoreCls + '">' + item.priorityScore + '</span></td>' +
        '<td>' +
          '<a class="sku-prod-title" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">' + esc(item.productTitle) + '</a>' +
          '<div class="sku-meta-line">' + esc(item.variantTitle) + (item.sku ? ' · SKU: ' + esc(item.sku) : '') + ' · ' + esc(item.category) + '</div>' +
        '</td>' +
        '<td class="num"><strong>' + fmtMoney(item.price) + '</strong></td>' +
        '<td>' + typeBadge + '<div class="sku-meta-line num">' + item.prodOosCount + '/' + item.prodTotalVariants + ' OOS</div></td>' +
        '<td class="num"><strong>' + fmtMoney(item.estDailyLeak) + '</strong></td>' +
        '<td class="num">' + fmtMoney(item.estMonthlyLeak) + '</td>' +
        '<td><span style="font-size:12px;color:var(--ink-muted)">' + esc(item.action) + '</span></td>' +
      '</tr>';
    }).join('');

    if (gate) {
      if (lockedCount > 0) {
        gate.hidden = false;
        var lockedLeak = rows.slice(freeLimit).reduce(function (s, r) { return s + r.estMonthlyLeak; }, 0);
        $('paywallHeadline').textContent = t('paywallTitlePre') + lockedCount + t('paywallTitlePost');
        $('paywallLeakBadge').textContent = fmtMoney(lockedLeak) + '/mo locked';
      } else {
        gate.hidden = true;
      }
    }
  }

  function renderCategoryDropdown(report) {
    var sel = $('catFilter');
    if (!sel) return;
    var cur = state.filter.category;
    var opts = '<option value="ALL">' + esc(t('allCats')) + ' (' + report.categories.length + ')</option>';
    report.categories.forEach(function (c) {
      opts += '<option value="' + esc(c.name) + '"' + (cur === c.name ? ' selected' : '') + '>' + esc(c.name) + ' (' + c.oos + ' OOS)</option>';
    });
    sel.innerHTML = opts;
  }

  function renderDashboard() {
    var r = state.report;
    if (!r) return;

    $('storeHeading').textContent = r.name;
    var badge = $('sourceBadge');
    if (badge) {
      badge.textContent = r.sourceLabel;
      badge.classList.toggle('live', state.sourceMode === 'live');
    }
    $('storeSubmeta').textContent = r.domain + ' · ' + r.totalProducts + ' products · ' + fmtInt(r.totalVariants) + ' variants · Scanned ' + r.scannedAt.slice(0, 16).replace('T', ' ') + ' UTC';

    $('kpiOosVal').textContent = fmtInt(r.oosVariants) + ' (' + r.oosRate + '%)';
    $('kpiOosSub').textContent = state.lang === 'ko'
      ? '총 ' + fmtInt(r.totalVariants) + '개 SKU · 전체 품절 ' + r.fullySoldOutProducts + ' / 부분 ' + r.partialSoldOutProducts
      : fmtInt(r.totalVariants) + ' SKUs · ' + r.fullySoldOutProducts + ' full / ' + r.partialSoldOutProducts + ' partial';

    $('kpiIdleVal').textContent = fmtMoney(r.idleListValue);
    $('kpiIdleSub').textContent = state.lang === 'ko'
      ? '중앙 판매가 ' + fmtMoney(r.medianPrice) + ' · 카탈로그 실측 합계'
      : 'Median SKU price ' + fmtMoney(r.medianPrice) + ' · Exact catalog sum';

    $('kpiDailyVal').textContent = fmtMoney(r.estDailyLeak);
    $('kpiDailySub').textContent = state.lang === 'ko'
      ? '낮 공백 ' + r.assumptions.gapHours + '시간 · 일 ' + fmtInt(r.assumptions.dailySessions) + '세션 · 전환 ' + r.assumptions.convRatePct + '%'
      : r.assumptions.gapHours + 'h midday gap · ' + fmtInt(r.assumptions.dailySessions) + ' sess/day @ ' + r.assumptions.convRatePct + '%';

    $('kpiMonthlyVal').textContent = fmtMoney(r.estMonthlyLeak);
    $('kpiMonthlySub').textContent = state.lang === 'ko'
      ? '30일 보수적 추정치 (대체 구매 50% 할인 적용)'
      : '30-day conservative estimate (50% substitution discount)';

    renderCategoryDropdown(r);
    renderCategoryChart(r);
    renderGapSvg(r);
    renderTable(r);
    renderProChrome();

    // Update active preset chip highlight
    var chips = document.querySelectorAll('.chip[data-domain]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('active', chips[i].getAttribute('data-domain') === r.domain);
    }
  }

  function loadRawStore(rawStore, mode) {
    state.rawStore = rawStore;
    state.sourceMode = mode || 'preset';
    state.filter.category = 'ALL';
    state.filter.query = '';
    state.filter.tier = 'all';
    if ($('skuSearch')) $('skuSearch').value = '';
    var pills = document.querySelectorAll('.filter-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle('active', pills[i].getAttribute('data-tier') === 'all');
    }
    state.report = computeReport(rawStore, state.assumptions);
    renderDashboard();
  }

  function loadPreset(domain) {
    var presets = global.SR_PRESETS || {};
    var p = presets[domain];
    if (!p) return false;
    var copy = Object.assign({}, p, { sourceLabel: 'Measured Snapshot (2026-12-17)' });
    $('domainInput').value = domain;
    loadRawStore(copy, 'preset');
    setStatus(t('statusLoadedPreset', { domain: domain, count: state.report.totalVariants }), 'info');
    return true;
  }

  function runScan(rawDomain, forceLive) {
    var domain = normalizeDomain(rawDomain);
    if (!domain) {
      setStatus(t('statusErrDomain'), 'error');
      return;
    }
    $('domainInput').value = domain;
    if (!forceLive && global.SR_PRESETS && global.SR_PRESETS[domain]) {
      loadPreset(domain);
      return;
    }
    setLoading(true);
    setStatus(t('statusFetching', { domain: domain }), 'info');
    fetchLiveStore(domain).then(function (liveStore) {
      setLoading(false);
      loadRawStore(liveStore, 'live');
      setStatus(t('statusLoadedLive', { domain: domain, count: state.report.totalVariants, via: liveStore.sourceLabel }), 'info');
      showToast('Live scan complete: ' + domain);
    }).catch(function () {
      setLoading(false);
      setStatus(t('statusErrFetch', { domain: domain }), 'warn');
    });
  }

  function openModal(id) {
    var m = $(id);
    if (!m) return;
    m.hidden = false;
    var firstInput = m.querySelector('input, textarea');
    if (firstInput) firstInput.focus();
  }

  function closeModal(id) {
    var m = $(id);
    if (m) m.hidden = true;
  }

  function bindEvents() {
    $('scanForm').addEventListener('submit', function (e) {
      e.preventDefault();
      runScan($('domainInput').value, false);
    });

    $('btnRefreshLive').addEventListener('click', function () {
      if (state.report) runScan(state.report.domain, true);
    });

    var chips = document.querySelectorAll('.chip[data-domain]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function () {
        loadPreset(this.getAttribute('data-domain'));
      });
    }

    // Sliders
    function updateAssumptions() {
      state.assumptions.dailySessions = parseInt($('sliderSessions').value, 10) || 1200;
      state.assumptions.convRatePct = parseFloat($('sliderConv').value) || 1.8;
      state.assumptions.gapHours = parseInt($('sliderGap').value, 10) || 6;

      $('valSessions').textContent = fmtInt(state.assumptions.dailySessions) + '/day';
      $('valConv').textContent = state.assumptions.convRatePct.toFixed(1) + '%';
      $('valGap').textContent = state.assumptions.gapHours + ' hrs/day';

      if (state.rawStore) {
        state.report = computeReport(state.rawStore, state.assumptions);
        renderDashboard();
      }
    }
    ['sliderSessions', 'sliderConv', 'sliderGap'].forEach(function (id) {
      $(id).addEventListener('input', updateAssumptions);
    });

    // Category chart click-to-filter
    $('categoryChart').addEventListener('click', function (e) {
      var btn = e.target.closest('.bar-row[data-cat]');
      if (!btn) return;
      var cat = btn.getAttribute('data-cat');
      state.filter.category = (state.filter.category === cat) ? 'ALL' : cat;
      renderDashboard();
    });

    // Search, dropdown, filter pills, sort
    $('skuSearch').addEventListener('input', function () {
      state.filter.query = this.value;
      renderTable(state.report);
    });

    $('catFilter').addEventListener('change', function () {
      state.filter.category = this.value;
      renderDashboard();
    });

    var pills = document.querySelectorAll('.filter-pill');
    for (var p = 0; p < pills.length; p++) {
      pills[p].addEventListener('click', function () {
        state.filter.tier = this.getAttribute('data-tier');
        for (var j = 0; j < pills.length; j++) pills[j].classList.remove('active');
        this.classList.add('active');
        renderTable(state.report);
      });
    }

    var sortBtns = document.querySelectorAll('.sort-btn[data-sort]');
    for (var s = 0; s < sortBtns.length; s++) {
      sortBtns[s].addEventListener('click', function () {
        var field = this.getAttribute('data-sort');
        if (state.filter.sortBy === field) {
          state.filter.sortDir = state.filter.sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          state.filter.sortBy = field;
          state.filter.sortDir = 'desc';
        }
        renderTable(state.report);
      });
    }

    // Export Excel (.xlsx) & CSV
    $('btnExportXlsx').addEventListener('click', function () {
      if (!state.report) return;
      var meta = global.SR_EXPORT.exportXlsx(state.report, { isPro: state.isPro });
      showToast('Downloaded ' + meta.filename + ' (' + meta.rowCount + ' SKUs)');
    });

    $('btnExportCsv').addEventListener('click', function () {
      if (!state.report) return;
      var meta = global.SR_EXPORT.exportCsv(state.report, { isPro: state.isPro });
      showToast('Downloaded ' + meta.filename + ' (' + meta.rowCount + ' SKUs)');
    });

    // Language switch
    $('langEn').addEventListener('click', function () {
      state.lang = 'en';
      applyStaticCopy();
      if (state.rawStore) {
        state.report = computeReport(state.rawStore, state.assumptions);
        renderDashboard();
        if (state.sourceMode === 'preset') {
          setStatus(t('statusLoadedPreset', { domain: state.report.domain, count: state.report.totalVariants }), 'info');
        }
      }
    });
    $('langKo').addEventListener('click', function () {
      state.lang = 'ko';
      applyStaticCopy();
      if (state.rawStore) {
        state.report = computeReport(state.rawStore, state.assumptions);
        renderDashboard();
        if (state.sourceMode === 'preset') {
          setStatus(t('statusLoadedPreset', { domain: state.report.domain, count: state.report.totalVariants }), 'info');
        }
      }
    });

    // License Modal triggers
    ['proStatusBtn', 'paywallUnlockBtn'].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener('click', function () { openModal('licenseModal'); });
    });

    $('licenseModalClose').addEventListener('click', function () { closeModal('licenseModal'); });
    $('licenseModal').addEventListener('click', function (e) {
      if (e.target === this) closeModal('licenseModal');
    });

    $('licenseForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var key = $('licenseKeyInput').value;
      var msg = $('licenseMsg');
      var btn = $('licenseVerifyBtn');
      msg.className = 'modal-msg info';
      msg.textContent = state.lang === 'ko' ? 'Gumroad 라이선스 키를 검증 중입니다...' : 'Verifying license key with Gumroad...';
      btn.disabled = true;

      global.SR_LICENSE.verifyKey(key).then(function (res) {
        btn.disabled = false;
        if (res.status === 'ok') {
          state.isPro = true;
          msg.className = 'modal-msg ok';
          msg.textContent = state.lang === 'ko'
            ? '잠금해제 완료. 전체 100% SKU, 무제한 Excel 내보내기, 낮 2시간 알림이 활성화되었습니다.'
            : 'Unlocked. All 100% OOS SKUs, full Excel exports, and 2-hour midday alerts are active.';
          renderDashboard();
          showToast('ShelfRadar Pro unlocked');
          setTimeout(function () { closeModal('licenseModal'); }, 900);
        } else if (res.status === 'empty') {
          msg.className = 'modal-msg err';
          msg.textContent = state.lang === 'ko' ? 'Gumroad 영수증의 라이선스 키를 먼저 입력하세요.' : 'Enter the license key from your Gumroad receipt first.';
        } else if (res.status === 'revoked') {
          msg.className = 'modal-msg err';
          msg.textContent = state.lang === 'ko' ? '환불되었거나 만료된 구독 키입니다. 잠금 상태가 유지됩니다.' : 'Gumroad reports this key as refunded or subscription ended. Pro stays locked.';
        } else if (res.status === 'unreachable') {
          msg.className = 'modal-msg err';
          msg.textContent = state.lang === 'ko' ? 'Gumroad 서버에 연결할 수 없습니다(오프라인 또는 광고차단). 네트워크를 확인해 주세요.' : 'Could not reach Gumroad to verify this key (offline or blocked). Nothing was unlocked.';
        } else {
          msg.className = 'modal-msg err';
          msg.textContent = state.lang === 'ko' ? '유효하지 않은 라이선스 키입니다. 오타를 확인해 주세요.' : 'Gumroad did not recognize this key. Check for typos and try again.';
        }
      });
    });

    $('modalLockBtn').addEventListener('click', function () {
      global.SR_LICENSE.lock();
      state.isPro = false;
      $('licenseKeyInput').value = '';
      $('licenseMsg').className = 'modal-msg info';
      $('licenseMsg').textContent = state.lang === 'ko' ? '브라우저에서 키가 제거되었습니다.' : 'License removed from this browser.';
      renderDashboard();
    });

    // Paste JSON modal
    $('openPasteBtn').addEventListener('click', function () { openModal('pasteModal'); });
    $('pasteModalClose').addEventListener('click', function () { closeModal('pasteModal'); });
    $('pasteModal').addEventListener('click', function (e) {
      if (e.target === this) closeModal('pasteModal');
    });
    $('pasteForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var dom = normalizeDomain($('pasteDomainInput').value) || 'custom-store.myshopify.com';
      var raw = $('pasteJsonInput').value.trim();
      var msg = $('pasteMsg');
      try {
        var parsed = JSON.parse(raw);
        var prods = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.products) ? parsed.products : null);
        if (!prods || !prods.length) throw new Error('No products array found');
        loadRawStore({
          domain: dom,
          name: dom,
          vertical: 'Imported /products.json',
          scanned_at: new Date().toISOString(),
          source_url: 'https://' + dom + '/products.json',
          sourceLabel: 'Manual JSON Import',
          products: prods.map(function (p) {
            return {
              id: p.id,
              title: p.title || '(Untitled)',
              handle: p.handle || '',
              vendor: p.vendor || dom,
              product_type: p.product_type || 'Uncategorized',
              updated_at: p.updated_at || new Date().toISOString(),
              variants: (p.variants || []).map(function (v) {
                return {
                  id: v.id,
                  title: v.title || 'Default',
                  sku: v.sku || '',
                  price: parseFloat(v.price) || 0,
                  available: Boolean(v.available)
                };
              })
            };
          })
        }, 'live');
        msg.textContent = '';
        closeModal('pasteModal');
        showToast('Analyzed ' + state.report.totalVariants + ' SKUs from pasted JSON');
      } catch (err) {
        msg.className = 'modal-msg err';
        msg.textContent = 'Invalid JSON. Expected Shopify /products.json object containing a "products" array.';
      }
    });

    // Midday Alert Setup Form
    $('middayForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!state.isPro) {
        openModal('licenseModal');
        return;
      }
      var cadence = $('mdCadence').value;
      var threshold = $('mdThreshold').value;
      var dest = $('mdDestination').value.trim() || CONTACT_EMAIL;
      var profile = {
        store: state.report ? state.report.domain : '',
        cadence: cadence,
        trigger: threshold,
        destination: dest,
        active_window_local: '09:00-21:00',
        top_watched_skus: (state.report ? state.report.oosSkus.slice(0, 5).map(function (x) { return x.sku || x.productTitle; }) : []),
        activated_by_license: (global.SR_LICENSE.getState() || {}).sku || 'pro',
        created_at: new Date().toISOString()
      };
      var out = $('alertOutput');
      out.textContent = JSON.stringify(profile, null, 2);
      out.hidden = false;
      var mailBtn = $('alertMailtoBtn');
      mailBtn.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Activate 2h Midday Radar: ' + profile.store) +
        '&body=' + encodeURIComponent('ShelfRadar Pro Alert Profile:\n\n' + JSON.stringify(profile, null, 2));
      mailBtn.hidden = false;
      showToast('2-hour midday alert profile generated');
    });

    // Escape closes modals
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal('licenseModal');
        closeModal('pasteModal');
      }
    });

    // Sync cross-tab or external pro_unlock.js change events
    global.addEventListener('sr-pro-change', function () {
      state.isPro = global.SR_LICENSE.isUnlocked();
      renderDashboard();
    });
  }

  function init() {
    state.isPro = global.SR_LICENSE ? global.SR_LICENSE.isUnlocked() : false;

    // Set Gumroad & Kmong checkout URLs consistently
    var proLinks = document.querySelectorAll('[data-checkout="pro39"]');
    for (var i = 0; i < proLinks.length; i++) proLinks[i].href = GUMROAD_PRO_URL;
    var monthlyLinks = document.querySelectorAll('[data-checkout="monthly"]');
    for (var j = 0; j < monthlyLinks.length; j++) monthlyLinks[j].href = GUMROAD_MONTHLY_URL;
    var kmongLinks = document.querySelectorAll('[data-checkout="kmong"]');
    for (var k = 0; k < kmongLinks.length; k++) kmongLinks[k].href = KMONG_URL;

    // Detect ?lang=ko if linked from getshelfradar.com/ko/
    try {
      var qs = new URLSearchParams(location.search);
      if (qs.get('lang') === 'ko') state.lang = 'ko';
    } catch (e) {}

    applyStaticCopy();
    bindEvents();

    // Instant zero-friction first load with real measured store
    var initialDomain = 'onyxcoffeelab.com';
    try {
      var qd = new URLSearchParams(location.search).get('domain');
      if (qd && normalizeDomain(qd)) initialDomain = normalizeDomain(qd);
    } catch (e) {}

    if (!loadPreset(initialDomain)) {
      loadPreset('onyxcoffeelab.com');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
