/*!
 * xlsx_export.js — Zero-dependency client-side Excel (.xlsx) & UTF-8 BOM CSV generator.
 * Builds a valid OOXML multi-sheet workbook (ZIP store method + CRC-32) with styled headers,
 * explicit column widths, currency/percent formats, and clean Excel/Google Sheets compatibility.
 */
(function (global) {
  'use strict';

  var encoder = new TextEncoder();

  // Precompute CRC-32 table (IEEE 802.3 polynomial)
  var CRC_TABLE = new Uint32Array(256);
  for (var i = 0; i < 256; i++) {
    var c = i;
    for (var k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    CRC_TABLE[i] = c >>> 0;
  }

  function crc32(bytes) {
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function xmlEsc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
  }

  function colLetter(colIdx) {
    var s = '';
    var n = colIdx + 1;
    while (n > 0) {
      var r = (n - 1) % 26;
      s = String.fromCharCode(65 + r) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function buildZip(files) {
    var localParts = [];
    var centralParts = [];
    var offset = 0;

    for (var i = 0; i < files.length; i++) {
      var nameBytes = encoder.encode(files[i].name);
      var dataBytes = typeof files[i].data === 'string'
        ? encoder.encode(files[i].data)
        : files[i].data;
      var crc = crc32(dataBytes);
      var size = dataBytes.length;

      // Local file header (30 bytes + name)
      var lh = new ArrayBuffer(30 + nameBytes.length);
      var lv = new DataView(lh);
      lv.setUint32(0, 0x04034b50, true); // signature
      lv.setUint16(4, 20, true);         // version needed
      lv.setUint16(6, 0x0800, true);     // UTF-8 flag
      lv.setUint16(8, 0, true);          // method: store
      lv.setUint16(10, 0, true);         // mod time
      lv.setUint16(12, 0x5421, true);    // mod date
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      new Uint8Array(lh, 30).set(nameBytes);

      localParts.push(new Uint8Array(lh), dataBytes);

      // Central directory header (46 bytes + name)
      var ch = new ArrayBuffer(46 + nameBytes.length);
      var cv = new DataView(ch);
      cv.setUint32(0, 0x02014b50, true); // signature
      cv.setUint16(4, 20, true);         // version made by
      cv.setUint16(6, 20, true);         // version needed
      cv.setUint16(8, 0x0800, true);     // UTF-8 flag
      cv.setUint16(10, 0, true);         // method: store
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      new Uint8Array(ch, 46).set(nameBytes);

      centralParts.push(new Uint8Array(ch));
      offset += 30 + nameBytes.length + size;
    }

    var centralSize = 0;
    for (var j = 0; j < centralParts.length; j++) centralSize += centralParts[j].length;

    // End of central directory (22 bytes)
    var eocd = new ArrayBuffer(22);
    var ev = new DataView(eocd);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    var totalLen = offset + centralSize + 22;
    var out = new Uint8Array(totalLen);
    var pos = 0;
    for (var a = 0; a < localParts.length; a++) {
      out.set(localParts[a], pos);
      pos += localParts[a].length;
    }
    for (var b = 0; b < centralParts.length; b++) {
      out.set(centralParts[b], pos);
      pos += centralParts[b].length;
    }
    out.set(new Uint8Array(eocd), pos);
    return out;
  }

  /* Style indices in styles.xml:
   * 0 = Default body
   * 1 = Header (Deep Forest Green #143627 fill, white bold)
   * 2 = Title banner (Bold 13pt Deep Forest Green)
   * 3 = Currency ($#,##0.00)
   * 4 = Percent (0.0%)
   * 5 = Integer (#,##0)
   * 6 = Critical alert badge (#FCE8E6 fill, #B42318 bold)
   * 7 = High priority badge (#FEF3C7 fill, #92400E bold)
   * 8 = Bold label
   */
  var STYLES_XML =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<numFmts count="3">' +
        '<numFmt numFmtId="164" formatCode="$#,##0.00"/>' +
        '<numFmt numFmtId="165" formatCode="0.0%"/>' +
        '<numFmt numFmtId="166" formatCode="#,##0"/>' +
      '</numFmts>' +
      '<fonts count="5">' +
        '<font><sz val="10"/><color rgb="FF1C2420"/><name val="Calibri"/></font>' +
        '<font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>' +
        '<font><b/><sz val="13"/><color rgb="FF143627"/><name val="Calibri"/></font>' +
        '<font><b/><sz val="10"/><color rgb="FFB42318"/><name val="Calibri"/></font>' +
        '<font><b/><sz val="10"/><color rgb="FF92400E"/><name val="Calibri"/></font>' +
      '</fonts>' +
      '<fills count="5">' +
        '<fill><patternFill patternType="none"/></fill>' +
        '<fill><patternFill patternType="gray125"/></fill>' +
        '<fill><patternFill patternType="solid"><fgColor rgb="FF143627"/><bgColor indexed="64"/></patternFill></fill>' +
        '<fill><patternFill patternType="solid"><fgColor rgb="FFFCE8E6"/><bgColor indexed="64"/></patternFill></fill>' +
        '<fill><patternFill patternType="solid"><fgColor rgb="FFFEF3C7"/><bgColor indexed="64"/></patternFill></fill>' +
      '</fills>' +
      '<borders count="2">' +
        '<border><left/><right/><top/><bottom/><diagonal/></border>' +
        '<border>' +
          '<left style="thin"><color rgb="FFE5DFD0"/></left>' +
          '<right style="thin"><color rgb="FFE5DFD0"/></right>' +
          '<top style="thin"><color rgb="FFE5DFD0"/></top>' +
          '<bottom style="thin"><color rgb="FFE5DFD0"/></bottom>' +
          '<diagonal/>' +
        '</border>' +
      '</borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="9">' +
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" applyBorder="1"/>' +
        '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1"><alignment vertical="center"/></xf>' +
        '<xf numFmtId="0" fontId="2" fillId="0" borderId="0" applyFont="1"/>' +
        '<xf numFmtId="164" fontId="0" fillId="0" borderId="1" applyNumberFormat="1" applyBorder="1"/>' +
        '<xf numFmtId="165" fontId="0" fillId="0" borderId="1" applyNumberFormat="1" applyBorder="1"/>' +
        '<xf numFmtId="166" fontId="0" fillId="0" borderId="1" applyNumberFormat="1" applyBorder="1"/>' +
        '<xf numFmtId="0" fontId="3" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1"><alignment horizontal="center"/></xf>' +
        '<xf numFmtId="0" fontId="4" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1"><alignment horizontal="center"/></xf>' +
        '<xf numFmtId="0" fontId="2" fillId="0" borderId="1" applyFont="1" applyBorder="1"/>' +
      '</cellXfs>' +
    '</styleSheet>';

  function buildSheetXml(rows, colWidths) {
    var colsXml = '';
    if (colWidths && colWidths.length) {
      colsXml = '<cols>';
      for (var c = 0; c < colWidths.length; c++) {
        colsXml += '<col min="' + (c + 1) + '" max="' + (c + 1) + '" width="' + colWidths[c] + '" customWidth="1"/>';
      }
      colsXml += '</cols>';
    }

    var body = '<sheetData>';
    for (var r = 0; r < rows.length; r++) {
      var row = rows[r];
      var rNum = r + 1;
      body += '<row r="' + rNum + '">';
      for (var j = 0; j < row.length; j++) {
        var cell = row[j];
        var ref = colLetter(j) + rNum;
        if (cell == null) continue;
        var val = (typeof cell === 'object' && cell !== null && 'v' in cell) ? cell.v : cell;
        var style = (typeof cell === 'object' && cell !== null && 's' in cell) ? cell.s : 0;
        var type = (typeof cell === 'object' && cell !== null && 't' in cell) ? cell.t : (typeof val === 'number' ? 'n' : 'str');

        if (type === 'n' && Number.isFinite(val)) {
          body += '<c r="' + ref + '" s="' + style + '"><v>' + val + '</v></c>';
        } else {
          body += '<c r="' + ref + '" s="' + style + '" t="inlineStr"><is><t>' + xmlEsc(val) + '</t></is></c>';
        }
      }
      body += '</row>';
    }
    body += '</sheetData>';

    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      colsXml + body + '</worksheet>';
  }

  function buildWorkbookBytes(sheets) {
    var files = [];

    var ctOverrides = '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>';

    var wbSheets = '';
    var wbRels = '<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>';

    for (var i = 0; i < sheets.length; i++) {
      var idx = i + 1;
      var sheetPath = 'xl/worksheets/sheet' + idx + '.xml';
      ctOverrides += '<Override PartName="/' + sheetPath + '" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
      wbSheets += '<sheet name="' + xmlEsc(sheets[i].name.slice(0, 31)) + '" sheetId="' + idx + '" r:id="rId' + idx + '"/>';
      wbRels += '<Relationship Id="rId' + idx + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + idx + '.xml"/>';
      files.push({
        name: sheetPath,
        data: buildSheetXml(sheets[i].rows, sheets[i].widths)
      });
    }

    files.unshift(
      {
        name: '[Content_Types].xml',
        data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
          '<Default Extension="xml" ContentType="application/xml"/>' +
          ctOverrides + '</Types>'
      },
      {
        name: '_rels/.rels',
        data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
          '</Relationships>'
      },
      {
        name: 'xl/workbook.xml',
        data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
          '<sheets>' + wbSheets + '</sheets></workbook>'
      },
      {
        name: 'xl/_rels/workbook.xml.rels',
        data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          wbRels + '</Relationships>'
      },
      {
        name: 'xl/styles.xml',
        data: STYLES_XML
      }
    );

    return buildZip(files);
  }

  function triggerDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function buildSheetsData(report, options) {
    var isPro = !!(options && options.isPro);
    var rows = isPro ? report.oosSkus : report.oosSkus.slice(0, 10);
    var scopeLabel = isPro
      ? 'PRO FULL REPORT (100% of ' + report.oosSkus.length + ' OOS SKUs)'
      : 'FREE SAMPLE REPORT (Top ' + rows.length + ' of ' + report.oosSkus.length + ' OOS SKUs - Unlock Pro for 100%)';

    var summaryRows = [
      [{ v: 'ShelfRadar OS v2 - Shopify Revenue Leak Audit', s: 2 }],
      [{ v: 'Report Scope', s: 1 }, { v: scopeLabel, s: 0 }],
      [{ v: 'Store Domain', s: 1 }, { v: report.domain, s: 0 }],
      [{ v: 'Source Endpoint', s: 1 }, { v: report.sourceUrl, s: 0 }],
      [{ v: 'Scanned At (UTC)', s: 1 }, { v: report.scannedAt, s: 0 }],
      [],
      [{ v: 'Key Metric', s: 1 }, { v: 'Measured / Estimated Value', s: 1 }, { v: 'Verification Basis', s: 1 }],
      ['Total Products Scanned', { v: report.totalProducts, t: 'n', s: 5 }, 'Direct read from /products.json'],
      ['Total SKU Variants Scanned', { v: report.totalVariants, t: 'n', s: 5 }, 'Direct read from /products.json'],
      ['Out-of-Stock (OOS) SKUs', { v: report.oosVariants, t: 'n', s: 5 }, 'Variants where available === false'],
      ['Catalog Stockout Rate', { v: report.oosRate / 100, t: 'n', s: 4 }, 'OOS SKUs / Total SKUs'],
      ['Fully Sold-Out Products', { v: report.fullySoldOutProducts, t: 'n', s: 5 }, 'All variants unavailable (dead product pages)'],
      ['Partial Variant Stockouts', { v: report.partialSoldOutProducts, t: 'n', s: 5 }, 'Some sizes/options unavailable'],
      ['Idle Listed Catalog Value (Exact)', { v: report.idleListValue, t: 'n', s: 3 }, 'Sum of prices of unavailable SKUs (measured fact)'],
      ['Conservative Est. Daily Leak', { v: report.estDailyLeak, t: 'n', s: 3 }, 'Model estimate (see assumptions below)'],
      ['Conservative Est. Monthly Leak (30d)', { v: report.estMonthlyLeak, t: 'n', s: 3 }, 'Daily estimate x 30 days'],
      [],
      [{ v: 'Transparent Revenue Leak Model Assumptions', s: 1 }, { v: 'Value', s: 1 }, { v: 'Note', s: 1 }],
      ['Estimated Daily Store Sessions', { v: report.assumptions.dailySessions, t: 'n', s: 5 }, 'Editable in dashboard'],
      ['Estimated Conversion Rate', { v: report.assumptions.convRatePct / 100, t: 'n', s: 4 }, 'Conservative D2C baseline'],
      ['Midday Detection Gap (Hours/Day)', { v: report.assumptions.gapHours, t: 'n', s: 5 }, 'Morning Excel snapshot vs midday OOS discovery'],
      ['Shopper Substitution Discount', { v: 0.5, t: 'n', s: 4 }, 'Assumes 50% of shoppers buy an alternative instead of bouncing'],
      ['Next Step', 'https://getshelfradar.com/', 'Competitor Compare tab: win-now and losing-now products']
    ];

    var skuHeader = [
      'Rank', 'Priority Score', 'Tier', 'Product Title', 'Variant',
      'SKU Code', 'Category', 'Vendor', 'Unit Price ($)',
      'Stockout Type', 'Est. Daily Leak ($)', 'Est. Monthly Leak ($)',
      'Recommended Action', 'Product URL'
    ].map(function (h) { return { v: h, s: 1 }; });

    var skuRows = [skuHeader];
    for (var i = 0; i < rows.length; i++) {
      var item = rows[i];
      var tierStyle = item.tier === 'CRITICAL' ? 6 : (item.tier === 'HIGH' ? 7 : 0);
      skuRows.push([
        { v: i + 1, t: 'n', s: 5 },
        { v: item.priorityScore, t: 'n', s: 5 },
        { v: item.tier, t: 'str', s: tierStyle },
        item.productTitle,
        item.variantTitle,
        item.sku || '-',
        item.category,
        item.vendor,
        { v: item.price, t: 'n', s: 3 },
        item.isFullSoldOut ? 'Full Product Sold Out' : 'Partial Variant OOS',
        { v: item.estDailyLeak, t: 'n', s: 3 },
        { v: item.estMonthlyLeak, t: 'n', s: 3 },
        item.action,
        item.url
      ]);
    }

    if (!isPro && report.oosSkus.length > 10) {
      skuRows.push([]);
      skuRows.push([
        '', '', 'LOCKED',
        (report.oosSkus.length - 10) + ' additional OOS SKUs are locked in Free Sample mode.',
        'A ShelfRadar Pro Monthly license key ($49/mo, Gumroad) unlocks every row in the app export.'
      ]);
    }

    var catHeader = [
      'Category', 'Total SKUs', 'OOS SKUs', 'OOS Rate', 'Idle List Value ($)', 'Est. Monthly Leak ($)'
    ].map(function (h) { return { v: h, s: 1 }; });

    var catRows = [catHeader];
    for (var k = 0; k < report.categories.length; k++) {
      var cat = report.categories[k];
      catRows.push([
        cat.name,
        { v: cat.total, t: 'n', s: 5 },
        { v: cat.oos, t: 'n', s: 5 },
        { v: cat.oosRate / 100, t: 'n', s: 4 },
        { v: cat.idleValue, t: 'n', s: 3 },
        { v: cat.estMonthlyLeak, t: 'n', s: 3 }
      ]);
    }

    return [
      { name: 'Executive_Summary', rows: summaryRows, widths: [36, 26, 48] },
      { name: 'Hero_OOS_Priority', rows: skuRows, widths: [8, 14, 12, 34, 22, 18, 20, 20, 14, 22, 18, 20, 34, 42] },
      { name: 'Category_Breakdown', rows: catRows, widths: [28, 12, 12, 12, 20, 22] },
      buildCompetitorSheet(report, options)
    ];
  }

  // OS v2: 4th sheet. Win-now (competitor sold out, mine in stock) + Losing-now (mine sold out, competitor in stock).
  function buildCompetitorSheet(report, options) {
    var isPro = !!(options && options.isPro);
    var cmp = options && options.compare;
    var rows = [[{ v: 'ShelfRadar OS v2 - Competitor Stockout Opportunity', s: 2 }]];
    if (!cmp) {
      rows.push([{ v: 'Status', s: 1 }, 'No competitor comparison for ' + (report.domain || 'this store') + ' yet.']);
      rows.push([{ v: 'How to fill this sheet', s: 1 }, 'Open Competitor Compare in the app, enter your store + 1-2 competitor Shopify domains, then download again.']);
      return { name: 'Competitor_Opportunity', rows: rows, widths: [26, 90] };
    }
    var lim = isPro ? Infinity : 10;
    rows.push([{ v: 'My Store', s: 1 }, cmp.myDomain + ' (' + cmp.myProducts + ' products, read ' + (cmp.myScannedAt || '-') + ')']);
    rows.push([{ v: 'Competitors', s: 1 }, cmp.competitorDomains.map(function (d, i) {
      return d + ' (' + cmp.competitorProducts[i] + ' products, read ' + (cmp.competitorScannedAt[i] || '-') + ')';
    }).join(' | ')]);
    rows.push([{ v: 'Report Scope', s: 1 }, isPro ? 'PRO FULL (all rows)' : 'FREE SAMPLE (Top 10 rows per list)']);
    rows.push([{ v: 'Summary', s: 1 }, 'Win-now ' + cmp.opportunities.length + ' · Losing-now ' + cmp.risks.length +
      ' · Sold out everywhere ' + cmp.bothOos.length + ' · Matched ' + cmp.matchedProducts]);
    rows.push([{ v: 'Method', s: 1 }, 'Products paired by cleaned name tokens (genus + colour check). Score 0-100 = 50 x share of matched competitors in the opposite state + 30 x name match + 20 x my price vs 2x my median. Verify the competitor URL before moving budget.']);
    rows.push([]);

    var header = ['List', 'Rank', 'Score', 'My Product', 'My Price ($)', 'My Variants In Stock', 'My Category',
      'Competitor Domain', 'Competitor Product', 'Competitor State', 'Competitor Price ($)', 'Name Match',
      'Recommended Action', 'My Product URL', 'Competitor URL'].map(function (h) { return { v: h, s: 1 }; });

    function pushList(label, list, action, wantSoldOut) {
      rows.push([{ v: label + ' (' + list.length + ')', s: 8 }]);
      rows.push(header);
      var show = list.slice(0, lim);
      show.forEach(function (r, i) {
        var picks = r.competitors.filter(function (c) { return wantSoldOut ? !c.available : c.available; });
        var c = picks[0] || r.competitors[0];
        rows.push([
          label.split(' ')[0],
          { v: i + 1, t: 'n', s: 5 },
          { v: r.score, t: 'n', s: r.score >= 80 ? 6 : (r.score >= 60 ? 7 : 5) },
          r.myTitle,
          { v: r.myPrice, t: 'n', s: 3 },
          r.myVariantsInStock + '/' + r.myVariantsTotal,
          r.myType,
          picks.map(function (x) { return x.domain; }).join(', ') || c.domain,
          c.title,
          c.available ? 'In stock' : 'Sold out',
          { v: c.price || 0, t: 'n', s: 3 },
          { v: r.matchConfidence, t: 'n', s: 4 },
          action,
          r.myUrl,
          c.url
        ]);
      });
      if (list.length > show.length) {
        rows.push(['', '', 'LOCKED', (list.length - show.length) + ' more rows. A ShelfRadar Pro Monthly license key unlocks every row.']);
      }
      rows.push([]);
    }
    pushList('WIN-NOW: competitor sold out, mine in stock', cmp.opportunities, 'Raise ad bid / feature this product', true);
    pushList('LOSING-NOW: mine sold out, competitor in stock', cmp.risks, 'Restock or pause ads on this page', false);
    return { name: 'Competitor_Opportunity', rows: rows, widths: [14, 7, 8, 40, 12, 12, 18, 24, 40, 12, 14, 11, 32, 46, 46] };
  }

  function localDateTag() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function exportXlsx(report, options) {
    var sheets = buildSheetsData(report, options);
    var bytes = buildWorkbookBytes(sheets);
    var safeDomain = (report.domain || 'store').replace(/[^a-z0-9.-]/gi, '_');
    var dateTag = localDateTag();
    var suffix = ((options && options.isPro) ? 'PRO_FULL' : 'TOP10_SAMPLE') + ((options && options.compare) ? '_VS_COMPETITORS' : '');
    var filename = 'ShelfRadar_' + safeDomain + '_' + suffix + '_' + dateTag + '.xlsx';
    var blob = new Blob([bytes], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    triggerDownload(blob, filename);
    return { filename: filename, byteLength: bytes.length, rowCount: (options && options.isPro) ? report.oosSkus.length : Math.min(10, report.oosSkus.length) };
  }

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportCsv(report, options) {
    var isPro = !!(options && options.isPro);
    var rows = isPro ? report.oosSkus : report.oosSkus.slice(0, 10);
    var headers = [
      'Rank', 'Priority_Score', 'Tier', 'Store_Domain', 'Product_Title', 'Variant',
      'SKU', 'Category', 'Vendor', 'Unit_Price_USD', 'Stockout_Type',
      'Est_Daily_Leak_USD', 'Est_Monthly_Leak_USD', 'Recommended_Action', 'Product_URL'
    ];
    var lines = [headers.map(csvCell).join(',')];
    for (var i = 0; i < rows.length; i++) {
      var item = rows[i];
      lines.push([
        i + 1,
        item.priorityScore,
        item.tier,
        report.domain,
        item.productTitle,
        item.variantTitle,
        item.sku || '',
        item.category,
        item.vendor,
        item.price.toFixed(2),
        item.isFullSoldOut ? 'Full Product Sold Out' : 'Partial Variant OOS',
        item.estDailyLeak.toFixed(2),
        item.estMonthlyLeak.toFixed(2),
        item.action,
        item.url
      ].map(csvCell).join(','));
    }
    var bom = '\uFEFF';
    var csvText = bom + lines.join('\r\n') + '\r\n';
    var safeDomain = (report.domain || 'store').replace(/[^a-z0-9.-]/gi, '_');
    var dateTag = localDateTag();
    var suffix = isPro ? 'PRO_FULL' : 'TOP10_SAMPLE';
    var filename = 'ShelfRadar_' + safeDomain + '_' + suffix + '_' + dateTag + '.csv';
    var blob = new Blob([csvText], { type: 'text/csv;charset=utf-8' });
    triggerDownload(blob, filename);
    return { filename: filename, byteLength: csvText.length, rowCount: rows.length };
  }

  global.SR_EXPORT = {
    exportXlsx: exportXlsx,
    exportCsv: exportCsv,
    buildWorkbookBytes: buildWorkbookBytes
  };
})(window);
