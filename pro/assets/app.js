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
      cmpEyebrow: 'NEW IN OS v2 · COMPETITOR STOCKOUT COMPARE',
      cmpTitle: 'Where your competitor is sold out and you are not',
      cmpSub: 'Enter your store and 1 or 2 competitor Shopify stores. Matching products are paired by name. You see what you can win today and what you are losing today.',
      cmpMyLabel: 'My store',
      cmpC1Label: 'Competitor 1',
      cmpC2Label: 'Competitor 2 (optional)',
      cmpBtn: 'Compare stores',
      cmpPresetBtn: 'Example: bwhplantco.com vs heyrooted.com + gabriellaplants.com (measured 2026-12-17 03:11 KST)',
      cmpKpiOpp: 'Win-now products',
      cmpKpiOppSub: 'In stock with you, sold out at a competitor',
      cmpKpiRisk: 'Losing-now products',
      cmpKpiRiskSub: 'Sold out with you, in stock at a competitor',
      cmpKpiBoth: 'Sold out everywhere',
      cmpKpiBothSub: 'Nobody can sell it today',
      cmpKpiMatched: 'Matched products',
      cmpKpiMatchedSub: 'Paired by product name',
      cmpOppTitle: 'Win-now list: put ad budget and promos here',
      cmpRiskTitle: 'Losing-now list: restock or pause ads',
      cmpThScore: 'Score',
      cmpThMine: 'My product',
      cmpThPrice: 'My price',
      cmpThComp: 'Competitor match',
      cmpThConf: 'Match',
      cmpThAction: 'Do this',
      cmpActOpp: 'Raise ad bid / feature on home page',
      cmpActRisk: 'Restock or pause ads on this page',
      cmpSoldOut: 'sold out',
      cmpInStock: 'in stock',
      cmpXlsx: 'Download Excel (4 sheets incl. Competitor_Opportunity)',
      cmpEmpty: 'No products in this list for these stores.',
      cmpLockedRows: '{n} more rows unlock with a Pro Monthly key',
      cmpStatusLoading: 'Reading public /products.json for {domains}...',
      cmpStatusPreset: 'Loaded the measured snapshot from 2026-12-17 03:11 KST. Use Compare stores for a live read.',
      cmpStatusDone: 'Live compare done: {n} matched products.',
      cmpStatusErr: 'Could not read {domain}/products.json from the browser. The store may block it or is not on Shopify. Try the example.',
      cmpStatusErrInput: 'Enter your store and at least 1 different competitor domain.',
      cmpMethod: 'How matching works: product names are cleaned (pot sizes and words like "plant" removed), then paired when they share the cultivar or product words, with a genus and colour check. Match % shows how close the names are. Check the competitor link before moving budget. Live mode reads up to 1,000 products per store.',
      eyebrow: 'SHOPIFY CATALOG AUDITOR · PUBLIC /PRODUCTS.JSON ONLY',
      heroH1Pre: 'See which products your competitor just sold out of, ',
      heroH1Accent: 'and which ones you are losing to them.',
      heroSub: 'A product that sells out at noon stays sold out until someone checks again. Compare your Shopify store with 1-2 competitors, or audit one store, and export a 4-sheet Excel (.xlsx) report in 1 click.',
      scanBtn: 'Analyze Store',
      scanningBtn: 'Scanning...',
      presetLabel: '1-click live-measured examples:',
      trust1: 'No Shopify login required',
      trust2: 'Runs in your browser',
      trust3: 'Free Top-10 Excel (4 sheets)',
      pasteBtn: 'Paste /products.json manually',
      proLockedChip: 'Pro key ($49/mo)',
      proUnlockedChip: 'Pro Unlocked',
      btnXlsxFree: 'Download Excel (.xlsx) Top 10',
      btnXlsxPro: 'Download Full Excel (.xlsx)',
      btnCsvFree: 'CSV (UTF-8) Top 10',
      btnCsvPro: 'Full CSV (UTF-8)',
      btnRefreshLive: 'Re-fetch Live',
      kpi1Label: 'Out-of-Stock SKUs',
      kpi1Badge: 'MEASURED',
      kpi2Label: 'Sold-Out Options at List Price',
      kpi2Badge: 'MEASURED',
      kpi3Label: 'Est. Daily Revenue Leak',
      kpi3Badge: 'ESTIMATE',
      kpi4Label: 'Est. Monthly Leak (30d)',
      kpi4Badge: 'ESTIMATE',
      assumpTitle: 'Conservative Revenue Leak Assumptions (Editable)',
      assumpNote: 'The list-price total is read directly from /products.json. The leak figures are an estimate built only from the three inputs below, so replace them with your own numbers.',
      s1Label: 'Est. Daily Store Sessions',
      s1Help: 'Replace with your own daily sessions from Shopify Analytics. 1,200 is only a starting value.',
      s2Label: 'Store Conversion Rate',
      s2Help: 'Replace with your own conversion rate from Shopify Analytics.',
      s3Label: 'Midday Detection Gap',
      s3Help: 'Hours a hero SKU stays sold out between morning Excel checks',
      formulaSummary: 'Show exact calculation formula and methodology',
      formulaBody: 'Priority Score (0 to 100) weights unit price vs store median (40%), full-product vs partial-variant stockout (35%), and recent catalog update recency (25%). Conservative Daily Leak per OOS SKU = (Daily Orders / Total Catalog SKUs) x Effective Unit Price (capped at 3x median so wholesale bulk packs do not skew retail session math) x Priority Weight x (Midday Gap Hours / 24) x 0.50 substitution discount (assumes half of shoppers buy an alternate item).',
      catChartTitle: 'Stockout Breakdown by Product Category',
      catChartSub: 'Click any category bar to filter the SKU table below.',
      gapChartTitle: 'Morning Snapshot vs Re-checking Every 2 Hours',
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
      paywallTitlePost: ' remaining OOS SKUs and the full Excel export',
      paywallSub: 'The free preview shows your Top 10 stockouts and a Top-10 Excel sample. A ShelfRadar Pro Monthly license key from Gumroad unlocks every row in this app.',
      pwB1: 'Export 100% of out-of-stock SKUs in multi-sheet .xlsx and UTF-8 .csv',
      pwB2: 'Remove all table row locks and inspect every low-stock category',
      pwB3: 'Daily 07:00 KST email: competitor products that sold out, came back or changed price (3 store URLs)',
      pwBuyBtn: 'Get Pro Monthly key ($49/mo)',
      pwKeyBtn: 'Already paid? Enter license key',
      pwGuarantee: 'Gumroad monthly membership. The license key is in your Gumroad receipt. Prefer one payment? The $39 one-time audit is below.',
      middayTitle: 'Daily Competitor Stockout Alert Profile',
      middayLockedNote: 'Preview. Pro Monthly members enter their license key, then send this profile so the daily 07:00 KST report starts.',
      middayUnlockedNote: 'Pro active. Pick a trigger and destination, generate the profile, then email it to start the daily report.',
      mdInterval: 'Check Cadence',
      mdThresh: 'Alert Trigger',
      mdChannel: 'Alert email',
      mdOptDaily: 'Daily 07:00 KST report (Pro Monthly)',
      modalNeedKey: 'Need a key? Pro Monthly ($49/mo)',
      kmongNote: 'Korean sellers: custom Excel stock-report automation on Kmong, from 10,000 KRW.',
      kmongLink: 'Kmong #897792',
      mdGenBtn: 'Generate Alert Profile',
      mdUnlockBtn: 'Unlock with Pro Key',
      pricingHead: 'Stop finding hero stockouts the next morning',
      pricingSub: 'Use the browser tool free. Pay once for a done-for-you competitor audit, or subscribe for a daily competitor report and full exports.',
      p1Tag: 'Free Tool',
      p1Title: 'Instant Browser Audit',
      p1Price: '$0',
      p1Per: 'no login',
      p1Btn: 'Currently Active',
      p1L1: 'Live /products.json scan, 3 store presets + 1 competitor preset',
      p1L2: 'Interactive category chart & conservative leak model',
      p1L3: 'Top 10 rows per list in a 4-sheet Excel (.xlsx) + CSV',
      p2Tag: 'One-time · No subscription',
      p2Title: 'Competitor Stockout Audit',
      p2Price: '$39',
      p2Per: 'one payment on Gumroad',
      p2Btn: 'Order the $39 audit',
      p2L1: 'One competitor catalog read once by hand',
      p2L2: 'One-page PDF + 10-row CSV of what to act on',
      p2L3: 'Delivered within 24 hours by email',
      p2L4: 'Does not include an in-app license key',
      p3Tag: 'Monthly · License key',
      p3Title: 'ShelfRadar Pro Monthly',
      p3Price: '$49',
      p3Per: 'per month on Gumroad',
      p3Btn: 'Start Pro Monthly',
      p3L1: 'Daily 07:00 KST report on 3 Shopify store URLs',
      p3L2: 'Sold out, back in stock and price changes',
      p3L3: 'License key unlocks every row and full Excel in this app',
      modalTitle: 'Unlock ShelfRadar Pro',
      modalDesc: 'Paste the license key from your ShelfRadar Pro Monthly Gumroad receipt. It is checked live against the Gumroad license API.',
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
      cmpEyebrow: 'OS v2 신규 · 경쟁사 품절 비교',
      cmpTitle: '경쟁사는 품절이고 우리는 재고가 있는 상품',
      cmpSub: '내 스토어와 경쟁 Shopify 스토어 1~2곳을 넣으세요. 같은 상품을 이름으로 짝지어 오늘 가져올 수 있는 매출과 오늘 뺏기는 매출을 나눠 보여 줍니다.',
      cmpMyLabel: '내 스토어',
      cmpC1Label: '경쟁사 1',
      cmpC2Label: '경쟁사 2 (선택)',
      cmpBtn: '스토어 비교',
      cmpPresetBtn: '예시: bwhplantco.com vs heyrooted.com + gabriellaplants.com (2026-12-17 03:11 KST 실측)',
      cmpKpiOpp: '지금 가져올 상품',
      cmpKpiOppSub: '우리는 재고 있음, 경쟁사는 품절',
      cmpKpiRisk: '지금 뺏기는 상품',
      cmpKpiRiskSub: '우리는 품절, 경쟁사는 재고 있음',
      cmpKpiBoth: '모두 품절',
      cmpKpiBothSub: '오늘은 아무도 못 파는 상품',
      cmpKpiMatched: '짝지은 상품',
      cmpKpiMatchedSub: '상품명 기준 매칭',
      cmpOppTitle: '가져올 목록: 광고비·프로모션을 여기에',
      cmpRiskTitle: '뺏기는 목록: 재입고 또는 광고 중지',
      cmpThScore: '점수',
      cmpThMine: '내 상품',
      cmpThPrice: '내 가격',
      cmpThComp: '경쟁사 매칭',
      cmpThConf: '일치',
      cmpThAction: '할 일',
      cmpActOpp: '광고 입찰가 올리기 / 메인 노출',
      cmpActRisk: '재입고 또는 이 페이지 광고 중지',
      cmpSoldOut: '품절',
      cmpInStock: '재고 있음',
      cmpXlsx: '엑셀 받기 (Competitor_Opportunity 포함 4시트)',
      cmpEmpty: '이 스토어 조합에는 해당 상품이 없습니다.',
      cmpLockedRows: '나머지 {n}행은 Pro 월간 키로 열립니다',
      cmpStatusLoading: '{domains} 공개 /products.json을 읽는 중입니다...',
      cmpStatusPreset: '2026-12-17 03:11 KST 실측 스냅샷을 불러왔습니다. 실시간 비교는 스토어 비교 버튼을 누르세요.',
      cmpStatusDone: '실시간 비교 완료: 짝지은 상품 {n}개.',
      cmpStatusErr: '{domain}/products.json을 브라우저에서 읽지 못했습니다. 차단됐거나 Shopify 스토어가 아닙니다. 예시를 눌러 보세요.',
      cmpStatusErrInput: '내 스토어와 서로 다른 경쟁사 도메인을 1개 이상 넣으세요.',
      cmpMethod: '매칭 방식: 상품명에서 화분 크기·"plant" 같은 말을 빼고, 품종·상품 단어가 겹치면 짝짓습니다. 속(genus)과 색 이름이 다르면 제외합니다. 일치 %는 이름이 얼마나 같은지입니다. 예산을 옮기기 전에 경쟁사 링크를 열어 확인하세요. 실시간 모드는 스토어당 최대 1,000개 상품을 읽습니다.',
      eyebrow: 'SHOPIFY 실시간 품절 진단 · 공개 /PRODUCTS.JSON 기반',
      heroH1Pre: '경쟁사가 방금 품절된 상품, ',
      heroH1Accent: '그리고 우리가 뺏기고 있는 상품을 한 화면에.',
      heroSub: '정오에 품절된 상품은 누군가 다시 확인할 때까지 품절인 채로 남습니다. 내 Shopify 스토어를 경쟁사 1~2곳과 비교하거나 스토어 1곳을 진단하고, 4시트 Excel(.xlsx) 리포트를 클릭 한 번에 받으세요.',
      scanBtn: '스토어 분석',
      scanningBtn: '분석 중...',
      presetLabel: '원클릭 실측 스토어 체험:',
      trust1: '스토어 로그인 불필요',
      trust2: '브라우저 내 즉시 처리',
      trust3: '상위 10행 엑셀 무료 (4시트)',
      pasteBtn: '/products.json 직접 붙여넣기',
      proLockedChip: 'Pro 키 (월 $49)',
      proUnlockedChip: 'Pro 활성화됨',
      btnXlsxFree: 'Excel (.xlsx) 상위 10개 무료',
      btnXlsxPro: '전체 100% Excel (.xlsx) 받기',
      btnCsvFree: 'CSV (UTF-8) 상위 10개',
      btnCsvPro: '전체 100% CSV (UTF-8)',
      btnRefreshLive: '실시간 재조회',
      kpi1Label: '품절 SKU 수',
      kpi1Badge: '실측',
      kpi2Label: '품절 옵션 정가 합계',
      kpi2Badge: '실측',
      kpi3Label: '보수적 일 매출 누수 추정',
      kpi3Badge: '추정치',
      kpi4Label: '보수적 월 매출 누수 (30일)',
      kpi4Badge: '추정치',
      assumpTitle: '보수적 매출 누수 추정 가정 (직접 조절 가능)',
      assumpNote: '정가 합계는 /products.json에서 바로 읽은 값입니다. 누수액은 아래 세 입력값으로만 계산한 추정치이니, 내 가게 숫자로 바꿔 넣으세요.',
      s1Label: '일 방문 세션 수 (추정)',
      s1Help: 'Shopify 애널리틱스의 내 일 방문 수로 바꾸세요. 1,200은 시작값일 뿐입니다.',
      s2Label: '스토어 구매 전환율',
      s2Help: 'Shopify 애널리틱스의 내 구매 전환율로 바꾸세요.',
      s3Label: '낮 시간대 품절 인지 공백',
      s3Help: '아침 엑셀 스냅샷 이후 히어로 상품 품절을 방치하는 시간',
      formulaSummary: '계산 공식 및 산출 근거 보기',
      formulaBody: '우선순위 점수(0~100)는 중앙값 대비 단가 비중(40%), 상품 전체 품절 vs 옵션 부분 품절(35%), 최근 업데이트 활성도(25%)를 합산합니다. SKU별 일 추정 누수 = (일 추정 주문수 / 전체 SKU 수) x 유효 판매가(도매 대용량 팩 왜곡 방지를 위해 중앙값 3배 상한 적용) x 우선순위 가중치 x (인지 공백 시간 / 24) x 0.50 대체 구매 할인(방문자 절반은 대체 상품을 구매한다고 보수적으로 가정).',
      catChartTitle: '카테고리별 품절 집중도',
      catChartSub: '카테고리 막대를 클릭하면 아래 SKU 표가 해당 카테고리로 필터링됩니다.',
      gapChartTitle: '아침 1회 엑셀 스냅샷 vs 2시간마다 재확인',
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
      paywallTitlePost: '개 품절 SKU 전체와 전체 엑셀 잠금해제',
      paywallSub: '무료로 상위 10개 품절 SKU와 상위 10개 엑셀 샘플을 받습니다. Gumroad의 ShelfRadar Pro 월간 라이선스 키를 넣으면 이 앱의 모든 행이 열립니다.',
      pwB1: '전체 100% 품절 SKU 서식형 Excel(.xlsx) 및 UTF-8 CSV 즉시 다운로드',
      pwB2: '테이블 블러 해제 및 모든 카테고리별 누수 내역 전체 조회',
      pwB3: '매일 오전 7시(KST) 경쟁사 품절·재입고·가격 변동 메일 (스토어 3곳)',
      pwBuyBtn: 'Pro 월간 키 받기 (월 $49)',
      pwKeyBtn: '이미 결제하셨나요? 라이선스 키 입력',
      pwGuarantee: 'Gumroad 월간 멤버십입니다. 라이선스 키는 Gumroad 영수증에 있습니다. 한 번만 결제하려면 아래 $39 1회 진단을 고르세요.',
      middayTitle: '경쟁사 품절 일일 알림 프로필',
      middayLockedNote: '미리보기입니다. Pro 월간 회원이 라이선스 키를 넣고 이 프로필을 보내면 매일 오전 7시(KST) 리포트가 시작됩니다.',
      middayUnlockedNote: 'Pro 활성화됨. 알림 기준과 수신처를 고르고 프로필을 만든 뒤 메일로 보내면 일일 리포트가 시작됩니다.',
      mdInterval: '점검 주기',
      mdThresh: '알림 기준',
      mdChannel: '알림 받을 이메일',
      mdOptDaily: '매일 오전 7시(KST) 리포트 (Pro 월간)',
      modalNeedKey: '키가 없나요? Pro 월간 (월 $49)',
      kmongNote: '국내 셀러: 엑셀 재고 리포트 맞춤 자동화는 크몽에서 10,000원부터.',
      kmongLink: '크몽 #897792 보기',
      mdGenBtn: '알림 프로필 생성',
      mdUnlockBtn: 'Pro 키로 잠금해제',
      pricingHead: '내일 아침에야 품절을 아는 구조를 끝내세요',
      pricingSub: '브라우저 도구는 무료입니다. 경쟁사 진단을 한 번 맡기거나, 월간 구독으로 매일 경쟁사 리포트와 전체 엑셀을 받으세요.',
      p1Tag: '무료 체험',
      p1Title: '브라우저 즉시 진단',
      p1Price: '0원',
      p1Per: '로그인 없음',
      p1Btn: '현재 사용 중',
      p1L1: '실시간 /products.json 조회, 스토어 프리셋 3종 + 경쟁사 비교 프리셋 1종',
      p1L2: '카테고리별 품절 차트 및 보수적 매출 누수 계산기',
      p1L3: '목록별 상위 10행, 4시트 Excel(.xlsx) + CSV',
      p2Tag: '1회 결제 · 구독 없음',
      p2Title: '경쟁사 품절 진단 (대행)',
      p2Price: '$39',
      p2Per: 'Gumroad 1회 결제',
      p2Btn: '$39 진단 주문',
      p2L1: '경쟁사 카탈로그 1곳을 사람이 1회 판독',
      p2L2: '1페이지 PDF + 바로 실행할 10행 CSV',
      p2L3: '24시간 안에 이메일로 납품',
      p2L4: '앱 라이선스 키는 포함되지 않음',
      p3Tag: '월간 · 라이선스 키',
      p3Title: 'ShelfRadar Pro 월간',
      p3Price: '$49',
      p3Per: '월 · Gumroad',
      p3Btn: 'Pro 월간 시작',
      p3L1: 'Shopify 스토어 3곳, 매일 오전 7시(KST) 리포트',
      p3L2: '품절·재입고·가격 변동 정리',
      p3L3: '라이선스 키로 이 앱의 모든 행·전체 엑셀 해제',
      modalTitle: 'ShelfRadar Pro 라이선스 잠금해제',
      modalDesc: 'ShelfRadar Pro 월간 Gumroad 영수증의 라이선스 키를 넣으세요. Gumroad 라이선스 API로 바로 확인합니다.',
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
    sourceMode: 'preset',
    compare: null,
    compareSourceLabel: ''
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
      ? '2시간마다 실시간 재조회 (2시간 안에 확인)'
      : 'Re-fetch Live every 2h (seen within 2h)';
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
        $('paywallLeakBadge').textContent = (state.lang === 'ko' ? '잠긴 행 추정 ' + fmtMoney(lockedLeak) + '/월' : 'Locked rows: est. ' + fmtMoney(lockedLeak) + '/mo');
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
    renderCompare();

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
    var copy = Object.assign({}, p, { sourceLabel: 'Measured snapshot ' + String(p.scanned_at || '').slice(0, 16).replace('T', ' ') + ' UTC' });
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

  // ---------- OS v2: Competitor vs My Store compare mode ----------
  var CMP_FREE_ROWS = 10;

  function loadScriptOnce(src) {
    return new Promise(function (resolve, reject) {
      if (document.querySelector('script[data-src="' + src + '"]')) { resolve(); return; }
      var el = document.createElement('script');
      el.src = src;
      el.async = true;
      el.setAttribute('data-src', src);
      el.onload = function () { resolve(); };
      el.onerror = function () { reject(new Error('load_failed')); };
      document.head.appendChild(el);
    });
  }

  // Expand compact preset store into the raw Shopify shape used by computeReport and SR_COMPARE.
  function expandPresetStore(c) {
    return {
      domain: c.domain,
      name: c.name,
      vertical: 'Houseplants D2C',
      scanned_at: c.scanned_at,
      source_url: c.source_url,
      products: c.p.map(function (row, i) {
        return {
          id: c.domain + '-' + i,
          title: row[0],
          handle: row[1],
          vendor: c.name,
          product_type: row[2] || 'Uncategorized',
          updated_at: row[3],
          variants: row[4].map(function (v, j) {
            var full = v.length === 4;
            return {
              id: c.domain + '-' + i + '-' + j,
              title: full ? (v[0] || 'Default') : 'Default',
              sku: full ? v[1] : '',
              price: full ? v[2] : v[0],
              available: (full ? v[3] : v[1]) === 1
            };
          })
        };
      })
    };
  }

  // Multi-page live read: up to maxPages x 250 products, using the first fetch route that works.
  function fetchLiveStorePages(domain, maxPages) {
    return fetchLiveStore(domain).then(function (first) {
      if (first.products.length < 250 || maxPages <= 1) return first;
      var via = first.sourceLabel;
      var page = 2;
      function more() {
        if (page > maxPages) return Promise.resolve(first);
        var target = 'https://' + domain + '/products.json?limit=250&page=' + page;
        var url = /AllOrigins/.test(via) ? 'https://api.allorigins.win/raw?url=' + encodeURIComponent(target)
          : (/corsproxy/.test(via) ? 'https://corsproxy.io/?' + encodeURIComponent(target) : target);
        page += 1;
        return fetchWithTimeout(url, 8000).then(function (res) {
          if (!res.ok) throw new Error('http_' + res.status);
          return res.json();
        }).then(function (j) {
          var prods = (j && Array.isArray(j.products)) ? j.products : [];
          prods.forEach(function (p) {
            first.products.push({
              id: p.id, title: p.title || '(Untitled)', handle: p.handle || '', vendor: p.vendor || domain,
              product_type: p.product_type || 'Uncategorized', updated_at: p.updated_at || new Date().toISOString(),
              variants: (p.variants || []).map(function (v) {
                return { id: v.id, title: v.title || 'Default', sku: v.sku || '', price: parseFloat(v.price) || 0, available: Boolean(v.available) };
              })
            });
          });
          return prods.length === 250 ? more() : first;
        }).catch(function () { return first; });
      }
      return more();
    });
  }

  function setCmpStatus(msg, cls) {
    var el = $('cmpStatus');
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'scan-status' + (cls ? ' ' + cls : '');
  }

  function cmpCompCell(row, wantSoldOut) {
    return row.competitors.filter(function (c) { return wantSoldOut ? !c.available : c.available; }).map(function (c) {
      return '<div class="cmp-comp">' +
        '<a href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">' + esc(c.title) + '</a>' +
        '<div class="sku-meta-line"><span class="mono">' + esc(c.domain) + '</span> · ' +
        '<span class="cmp-state ' + (c.available ? 'in' : 'out') + '">' + esc(c.available ? t('cmpInStock') : t('cmpSoldOut')) + '</span>' +
        (c.price ? ' · ' + fmtMoney(c.price) : '') + '</div></div>';
    }).join('');
  }

  function renderCmpTable(tbodyId, rows, kind) {
    var tbody = $(tbodyId);
    if (!tbody) return;
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="cmp-empty">' + esc(t('cmpEmpty')) + '</td></tr>';
      return;
    }
    var show = state.isPro ? rows : rows.slice(0, CMP_FREE_ROWS);
    var html = show.map(function (r) {
      var scoreCls = r.score >= 80 ? 'score-critical' : (r.score >= 60 ? 'score-high' : 'score-med');
      return '<tr>' +
        '<td><span class="score-badge num ' + scoreCls + '">' + r.score + '</span></td>' +
        '<td><a class="sku-prod-title" href="' + esc(r.myUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(r.myTitle) + '</a>' +
          '<div class="sku-meta-line num">' + fmtMoney(r.myPrice) + ' · ' + r.myVariantsInStock + '/' + r.myVariantsTotal + ' ' + esc(t('cmpInStock')) + '</div></td>' +
        '<td>' + cmpCompCell(r, kind === 'opp') + '</td>' +
        '<td class="num">' + Math.round(r.matchConfidence * 100) + '%</td>' +
        '<td><span class="cmp-action">' + esc(kind === 'opp' ? t('cmpActOpp') : t('cmpActRisk')) + '</span></td>' +
      '</tr>';
    }).join('');
    if (!state.isPro && rows.length > CMP_FREE_ROWS) {
      html += '<tr class="cmp-locked"><td colspan="5"><button type="button" class="text-link-btn cmp-unlock">' +
        esc(t('cmpLockedRows', { n: rows.length - CMP_FREE_ROWS })) + '</button></td></tr>';
    }
    tbody.innerHTML = html;
  }

  function renderCompare() {
    var res = state.compare;
    var box = $('cmpResults');
    if (!box) return;
    if (!res) { box.hidden = true; return; }
    box.hidden = false;
    $('cmpKpiOpp').textContent = fmtInt(res.opportunities.length);
    $('cmpKpiRisk').textContent = fmtInt(res.risks.length);
    $('cmpKpiBoth').textContent = fmtInt(res.bothOos.length);
    $('cmpKpiMatched').textContent = fmtInt(res.matchedProducts);
    $('cmpScope').textContent = res.myDomain + ' (' + fmtInt(res.myProducts) + ') vs ' +
      res.competitorDomains.map(function (d, i) { return d + ' (' + fmtInt(res.competitorProducts[i]) + ')'; }).join(' + ') +
      ' · ' + (state.compareSourceLabel || '');
    renderCmpTable('cmpOppTbody', res.opportunities, 'opp');
    renderCmpTable('cmpRiskTbody', res.risks, 'risk');
  }

  function runCompareFromRaw(myRaw, compRaws, mode, sourceLabel) {
    state.compare = global.SR_COMPARE.compare(myRaw, compRaws);
    state.compareSourceLabel = sourceLabel;
    // Keep the main dashboard on "my store" so the 4-sheet Excel describes one store consistently.
    loadRawStore(Object.assign({}, myRaw, { sourceLabel: sourceLabel }), mode);
    renderCompare();
  }

  function loadComparePreset() {
    setCmpStatus(t('cmpStatusLoading', { domains: 'bwhplantco.com, heyrooted.com, gabriellaplants.com' }), 'info');
    return loadScriptOnce('./assets/compare_preset.js').then(function () {
      var P = global.SR_COMPARE_PRESET;
      var myRaw = expandPresetStore(P.stores[P.my]);
      var comps = P.competitors.map(function (d) { return expandPresetStore(P.stores[d]); });
      $('cmpMy').value = P.my;
      $('cmpC1').value = P.competitors[0] || '';
      $('cmpC2').value = P.competitors[1] || '';
      $('domainInput').value = P.my;
      runCompareFromRaw(myRaw, comps, 'preset', 'Measured snapshot ' + P.label);
      setCmpStatus(t('cmpStatusPreset'), 'info');
    }).catch(function () {
      setCmpStatus(t('cmpStatusErr', { domain: 'compare_preset.js' }), 'warn');
    });
  }

  function runLiveCompare() {
    var my = normalizeDomain($('cmpMy').value);
    var comps = [normalizeDomain($('cmpC1').value), normalizeDomain($('cmpC2').value)]
      .filter(function (d, i, arr) { return d && d !== my && arr.indexOf(d) === i; });
    if (!my || !comps.length) {
      setCmpStatus(t('cmpStatusErrInput'), 'error');
      return Promise.resolve();
    }
    var all = [my].concat(comps);
    var btn = $('cmpRunBtn');
    if (btn) btn.disabled = true;
    setCmpStatus(t('cmpStatusLoading', { domains: all.join(', ') }), 'info');
    var results = [];
    var chain = Promise.resolve();
    all.forEach(function (d) {
      chain = chain.then(function () {
        return fetchLiveStorePages(d, 4).then(function (raw) { results.push(raw); }, function () {
          throw new Error(d);
        });
      });
    });
    return chain.then(function () {
      runCompareFromRaw(results[0], results.slice(1), 'live', 'Live read ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC');
      setCmpStatus(t('cmpStatusDone', { n: state.compare.matchedProducts }), 'info');
    }).catch(function (err) {
      setCmpStatus(t('cmpStatusErr', { domain: err.message }), 'warn');
    }).then(function () {
      if (btn) btn.disabled = false;
    });
  }

  function currentCompareFor(report) {
    return (state.compare && report && state.compare.myDomain === report.domain) ? state.compare : null;
  }

  function bindCompareEvents() {
    var form = $('cmpForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      runLiveCompare();
    });
    $('cmpPresetBtn').addEventListener('click', function () { loadComparePreset(); });
    $('cmpExportBtn').addEventListener('click', function () {
      if (!state.report) return;
      var meta = global.SR_EXPORT.exportXlsx(state.report, { isPro: state.isPro, compare: currentCompareFor(state.report) });
      showToast('Downloaded ' + meta.filename);
    });
    $('cmpResults').addEventListener('click', function (e) {
      if (e.target.closest('.cmp-unlock')) openModal('licenseModal');
    });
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
      var meta = global.SR_EXPORT.exportXlsx(state.report, { isPro: state.isPro, compare: currentCompareFor(state.report) });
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
            ? '잠금해제 완료. 모든 행과 전체 Excel 내보내기가 열렸습니다.'
            : 'Unlocked. Every row and the full Excel export are now open.';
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
        report_time: '07:00 KST daily',
        competitors: (state.compare && state.compare.competitorDomains) || [],
        top_watched_skus: (state.report ? state.report.oosSkus.slice(0, 5).map(function (x) { return x.sku || x.productTitle; }) : []),
        activated_by_license: (global.SR_LICENSE.getState() || {}).sku || 'pro',
        created_at: new Date().toISOString()
      };
      var out = $('alertOutput');
      out.textContent = JSON.stringify(profile, null, 2);
      out.hidden = false;
      var mailBtn = $('alertMailtoBtn');
      mailBtn.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Start daily competitor report: ' + profile.store) +
        '&body=' + encodeURIComponent('ShelfRadar Pro Alert Profile:\n\n' + JSON.stringify(profile, null, 2));
      mailBtn.hidden = false;
      showToast('Alert profile generated');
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
      renderCompare();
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
      state.autoCompare = qs.get('compare') === 'example';
    } catch (e) {}

    applyStaticCopy();
    bindEvents();
    bindCompareEvents();

    // Instant zero-friction first load with real measured store
    var initialDomain = 'onyxcoffeelab.com';
    try {
      var qd = new URLSearchParams(location.search).get('domain');
      if (qd && normalizeDomain(qd)) initialDomain = normalizeDomain(qd);
    } catch (e) {}

    if (!loadPreset(initialDomain)) {
      loadPreset('onyxcoffeelab.com');
    }
    if (state.autoCompare) loadComparePreset();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
