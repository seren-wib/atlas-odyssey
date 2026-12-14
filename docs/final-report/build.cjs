const fs = require('fs');
const path = require('path');
const { parse } = require('node-html-parser');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, AlignmentType, HeadingLevel, PageBreak,
  LevelFormat, Footer, PageNumber, TabStopType, LeaderType, Tab,
} = require('docx');

// Build: NODE_PATH=<dir with docx, node-html-parser> node build.cjs out.docx [toc pages comma list]
const SRC = path.join(__dirname, 'body.html');
const OUT = process.argv[2];
const LOGO = path.join(process.env.HOME, 'VM', 'report', 'logo-000.png');

const MAC = process.env.MAC_FONTS === '1'; // PDF copy: fonts available on macOS
const FONT = MAC ? 'AppleMyungjo' : '바탕';
const GOTHIC = MAC ? 'Apple SD Gothic Neo' : '맑은 고딕';
const MONO = MAC ? 'Menlo' : 'Consolas';
const TEXT_W_DXA = 11906 - 2 * 1134; // A4, 20mm margins
const TEXT_W_PX = Math.floor(TEXT_W_DXA / 15); // 96dpi px
const MAX_H_PX = 760;
// 목차 쪽 번호: h1·h2 순서대로. 구글 문서 렌더 기준(10-04), 내용 바뀌면 PDF 보고 고칠 것
const TOC_PAGES = (process.argv[3] || '').split(',').map(Number);

function pngSize(file) {
  const b = fs.readFileSync(file);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), data: b };
}

function decode(s) {
  return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
}

function inlineRuns(node, style = {}, out = []) {
  for (const c of node.childNodes) {
    if (c.nodeType === 3) {
      const t = decode(c.rawText).replace(/\s+/g, ' ');
      if (t) out.push({ text: t, ...style });
    } else if (c.nodeType === 1) {
      const tag = c.rawTagName.toLowerCase();
      if (tag === 'br') out.push({ br: true });
      else if (tag === 'b' || tag === 'strong') inlineRuns(c, { ...style, bold: true }, out);
      else if (tag === 'code') inlineRuns(c, { ...style, code: true }, out);
      else inlineRuns(c, style, out);
    }
  }
  return out;
}

function toParagraphs(runs, opts = {}) {
  const groups = [[]];
  for (const r of runs) {
    if (r.br) groups.push([]);
    else groups[groups.length - 1].push(r);
  }
  return groups.map((g, i) => {
    if (g.length) {
      g[0].text = g[0].text.replace(/^ /, '');
      g[g.length - 1].text = g[g.length - 1].text.replace(/ $/, '');
    }
    return new Paragraph({
      ...opts,
      spacing: { before: i === 0 ? 60 : 0, after: i === groups.length - 1 ? 80 : 0, line: 300 },
      children: g.filter(r => r.text).map(r => new TextRun({
        text: r.text,
        bold: r.bold,
        font: r.code ? MONO : undefined,
        size: r.code ? 18 : undefined,
      })),
    });
  });
}

const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: '999999' };
const borders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };

function tableFrom(el) {
  const rows = el.querySelectorAll('tr');
  const ncol = rows[0].querySelectorAll('th,td').length;
  const colW = Math.floor(TEXT_W_DXA / ncol);
  const widths = Array(ncol).fill(colW);
  return new Table({
    width: { size: colW * ncol, type: WidthType.DXA },
    columnWidths: widths,
    rows: rows.map(tr => new TableRow({
      children: tr.querySelectorAll('th,td').map(cell => {
        const isTh = cell.rawTagName.toLowerCase() === 'th';
        const runs = inlineRuns(cell, isTh ? { bold: true } : {});
        return new TableCell({
          width: { size: colW, type: WidthType.DXA },
          borders,
          shading: isTh ? { type: ShadingType.CLEAR, fill: 'EEEEEE', color: 'auto' } : undefined,
          margins: { top: 40, bottom: 40, left: 100, right: 100 },
          children: toParagraphs(runs).map(p => p),
        });
      }),
    })),
  });
}

function preFrom(el) {
  const lines = decode(el.rawText).replace(/\n$/, '').split('\n');
  const b = { style: BorderStyle.SINGLE, size: 4, color: 'DDDDDD', space: 4 };
  return lines.map((line, i) => new Paragraph({
    shading: { type: ShadingType.CLEAR, fill: 'F3F3F3', color: 'auto' },
    border: {
      left: b, right: b,
      top: i === 0 ? b : undefined,
      bottom: i === lines.length - 1 ? b : undefined,
    },
    spacing: { before: i === 0 ? 80 : 0, after: i === lines.length - 1 ? 120 : 0, line: 260 },
    indent: { left: 100, right: 100 },
    keepNext: i < lines.length - 1,
    children: [new TextRun({ text: line.length ? line : ' ', font: MONO, size: 17 })],
  }));
}

function figureFrom(el) {
  const img = el.querySelector('img');
  const file = img.getAttribute('src').replace('file://', '');
  const { w, h, data } = pngSize(file);
  const cls = el.getAttribute('class') || '';
  const frac = cls === 's' ? 0.6 : cls === 'm' ? 0.8 : 1.0;
  let dw = Math.min(TEXT_W_PX * frac, w);
  let dh = dw * h / w;
  if (dh > MAX_H_PX) { dh = MAX_H_PX; dw = dh * w / h; }
  const cap = el.querySelector('figcaption');
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      keepNext: true,
      spacing: { before: 140, after: 40 },
      children: [new ImageRun({
        type: 'png', data,
        transformation: { width: Math.round(dw), height: Math.round(dh) },
        outline: { type: 'solidFill', solidFillType: 'rgb', value: 'BBBBBB' },
      })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: inlineRuns(cap).map(r => new TextRun({ text: r.text.trim() ? r.text : r.text, size: 18, bold: r.bold, font: r.code ? MONO : undefined })),
    }),
  ];
}

function listFrom(el) {
  return el.querySelectorAll('li').flatMap(li =>
    toParagraphs(inlineRuns(li), { numbering: { reference: 'bullets', level: 0 } }));
}

function blocks(node, out = []) {
  for (const c of node.childNodes) {
    if (c.nodeType !== 1) continue;
    const tag = c.rawTagName.toLowerCase();
    const cls = c.getAttribute('class') || '';
    if (tag === 'div' && cls.includes('sec')) out.push(new Paragraph({ children: [new PageBreak()] }));
    else if (tag === 'div') blocks(c, out);
    else if (tag === 'h1') out.push(new Paragraph({ heading: HeadingLevel.HEADING_1, keepNext: true, children: [new TextRun(c.text.trim())] }));
    else if (tag === 'h2') out.push(new Paragraph({ heading: HeadingLevel.HEADING_2, keepNext: true, children: [new TextRun(c.text.trim())] }));
    else if (tag === 'p') out.push(...toParagraphs(inlineRuns(c)));
    else if (tag === 'pre') out.push(...preFrom(c));
    else if (tag === 'table') { out.push(tableFrom(c)); out.push(new Paragraph({ spacing: { after: 60 }, children: [] })); }
    else if (tag === 'figure') out.push(...figureFrom(c));
    else if (tag === 'ul') out.push(...listFrom(c));
  }
  return out;
}

const html = parse(fs.readFileSync(SRC, 'utf8'), { blockTextElements: { pre: true, script: false, style: false } });
const body = blocks(html.querySelector('body'));

const logo = pngSize(LOGO);
const cover = [
  new Paragraph({ spacing: { before: 1400, after: 200 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'atlas-odyssey', size: 72, font: GOTHIC })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 160 }, children: [new TextRun({ text: '근거로 기록하는 개인 학습 지도', size: 36, font: GOTHIC })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 1200 }, children: [new TextRun({ text: 'CUVIC 바이브 코딩 대회 최종 보고서', size: 30, font: GOTHIC })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, children: [new ImageRun({ type: 'png', data: logo.data, transformation: { width: 240, height: 240 } })] }),
  new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 2200 }, children: [new TextRun({ text: '제출일 2026-12-14', size: 24, font: GOTHIC })] }),
  new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: '작성자 ' + (process.env.REPORT_AUTHOR || 'seren-wib (개인 출품)'), size: 24, font: GOTHIC })] }),
];

const toc = [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 240, after: 360 }, children: [new TextRun({ text: '목차', bold: true, size: 32 })] }),
  ...html.querySelectorAll('h1,h2').map((h, i) => new Paragraph({
    tabStops: [{ type: TabStopType.RIGHT, position: TEXT_W_DXA, leader: LeaderType.DOT }],
    indent: h.rawTagName.toLowerCase() === 'h2' ? { left: 360 } : undefined,
    spacing: { before: h.rawTagName.toLowerCase() === 'h1' ? 160 : 40, after: 40 },
    children: [new TextRun({ text: h.text.trim(), bold: h.rawTagName.toLowerCase() === 'h1' }), new TextRun({ children: [new Tab(), String(TOC_PAGES[i] ?? '')] })],
  })),
];

const doc = new Document({
  creator: 'seren-wib',
  title: 'atlas-odyssey 최종 보고서',
  styles: {
    default: { document: { run: { font: { ascii: FONT, hAnsi: FONT, eastAsia: FONT }, size: 20 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 26, bold: true, color: '000000' }, paragraph: { spacing: { before: 120, after: 120 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 22, bold: true, color: '000000' }, paragraph: { spacing: { before: 360, after: 80 }, outlineLevel: 1 } },
    ],
  },
  numbering: {
    config: [{ reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] }],
  },
  sections: [
    { properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1247, bottom: 1134, left: 1134, right: 1134 } } }, children: cover },
    { properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1247, bottom: 1134, left: 1134, right: 1134 } } }, children: toc },
    {
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1247, bottom: 1134, left: 1134, right: 1134 }, pageNumbers: { start: 1 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], size: 18 })] })] }) },
      children: body,
    },
  ],
});

Packer.toBuffer(doc).then(buf => { fs.writeFileSync(OUT, buf); console.log('wrote', OUT, buf.length); });
