import {
  CefrLevel,
  IcapPassingEvaluation
} from '../components/exam/AptisCandidateReport';

export interface AptisPdfReportInput {
  candidateName: string;
  testDate: string;
  enrolmentId: string;
  organisation: string;
  testPackage: string;
  idType: string;
  idNumber: string;
  readingScore: number;
  readingGrade: CefrLevel;
  readingRaw: number;
  readingRawMax: number;
  writingScore: number;
  writingGrade: CefrLevel;
  coreScore: number;
  grammarCorrect: number;
  grammarTotal: number;
  vocabCorrect: number;
  vocabTotal: number;
  finalScaleScore: number;
  evaluation: IcapPassingEvaluation;
  readingDescriptors: { level: CefrLevel; text: string }[];
  writingDescriptors: { level: CefrLevel; text: string }[];
}

function pdfEscape(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '–' || ch === '—') return '-';
      if (ch === '’' || ch === '‘') return "'";
      if (ch === '“' || ch === '”') return '"';
      if (ch === '÷') return '/';
      if (ch === '≥') return '>=';
      if (ch === '→') return '->';
      return ' ';
    });
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if (!current) {
      current = w;
    } else if (current.length + 1 + w.length <= maxChars) {
      current += ' ' + w;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

class SimplePdfBuilder {
  private pages: string[] = [];
  private currentOps: string[] = [];

  // A4 size in points: 595.28 x 841.89
  private readonly H = 841.89;

  newPage() {
    if (this.currentOps.length > 0) {
      this.pages.push(this.currentOps.join('\n'));
      this.currentOps = [];
    }
  }

  private py(topY: number): number {
    return this.H - topY;
  }

  setFillRgb(r: number, g: number, b: number) {
    this.currentOps.push(`${(r / 255).toFixed(3)} ${(g / 255).toFixed(3)} ${(b / 255).toFixed(3)} rg`);
  }

  setStrokeRgb(r: number, g: number, b: number) {
    this.currentOps.push(`${(r / 255).toFixed(3)} ${(g / 255).toFixed(3)} ${(b / 255).toFixed(3)} RG`);
  }

  drawRect(x: number, topY: number, w: number, h: number, mode: 'f' | 'S' | 'B' = 'S', lineWidth = 1) {
    const y = this.py(topY + h);
    this.currentOps.push(`${lineWidth.toFixed(2)} w`);
    this.currentOps.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${mode}`);
  }

  drawLine(x1: number, topY1: number, x2: number, topY2: number, lineWidth = 0.75, dashed = false) {
    this.currentOps.push(`${lineWidth.toFixed(2)} w`);
    if (dashed) {
      this.currentOps.push('[2 3] 0 d');
    } else {
      this.currentOps.push('[] 0 d');
    }
    this.currentOps.push(`${x1.toFixed(2)} ${this.py(topY1).toFixed(2)} m ${x2.toFixed(2)} ${this.py(topY2).toFixed(2)} l S`);
    if (dashed) {
      this.currentOps.push('[] 0 d');
    }
  }

  drawCircle(cx: number, topCy: number, r: number, mode: 'f' | 'S' = 'f') {
    const cy = this.py(topCy);
    const k = 0.5522847498 * r;
    this.currentOps.push(
      `${(cx + r).toFixed(2)} ${cy.toFixed(2)} m ` +
      `${(cx + r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx + k).toFixed(2)} ${(cy + r).toFixed(2)} ${cx.toFixed(2)} ${(cy + r).toFixed(2)} c ` +
      `${(cx - k).toFixed(2)} ${(cy + r).toFixed(2)} ${(cx - r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx - r).toFixed(2)} ${cy.toFixed(2)} c ` +
      `${(cx - r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx - k).toFixed(2)} ${(cy - r).toFixed(2)} ${cx.toFixed(2)} ${(cy - r).toFixed(2)} c ` +
      `${(cx + k).toFixed(2)} ${(cy - r).toFixed(2)} ${(cx + r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx + r).toFixed(2)} ${cy.toFixed(2)} c ${mode}`
    );
  }

  drawText(
    text: string,
    x: number,
    topY: number,
    size = 10,
    bold = false,
    rgb: [number, number, number] = [30, 41, 59]
  ) {
    this.setFillRgb(rgb[0], rgb[1], rgb[2]);
    const fontRef = bold ? '/F2' : '/F1';
    this.currentOps.push(
      `BT ${fontRef} ${size.toFixed(1)} Tf ${x.toFixed(2)} ${this.py(topY).toFixed(2)} Td (${pdfEscape(text)}) Tj ET`
    );
  }

  build(): Uint8Array {
    if (this.currentOps.length > 0) {
      this.pages.push(this.currentOps.join('\n'));
      this.currentOps = [];
    }

    const objects: string[] = [];
    const addObj = (body: string) => {
      objects.push(body);
      return objects.length;
    };

    const fontRegularId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

    const pagesKids: number[] = [];
    const pageContentPairs: { contentId: number; pageId: number }[] = [];

    for (const stream of this.pages) {
      const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
      const pageId = addObj(''); // placeholder
      pagesKids.push(pageId);
      pageContentPairs.push({ contentId, pageId });
    }

    const pagesObjId = addObj(
      `<< /Type /Pages /Kids [${pagesKids.map((id) => `${id} 0 R`).join(' ')}] /Count ${pagesKids.length} >>`
    );

    for (const pair of pageContentPairs) {
      objects[pair.pageId - 1] =
        `<< /Type /Page /Parent ${pagesObjId} 0 R /MediaBox [0 0 595.28 841.89] ` +
        `/Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> ` +
        `/Contents ${pair.contentId} 0 R >>`;
    }

    const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesObjId} 0 R >>`);

    let pdf = '%PDF-1.4\n';
    const offsets: number[] = [0];
    for (let i = 0; i < objects.length; i++) {
      offsets.push(pdf.length);
      pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
    }

    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= objects.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    return new TextEncoder().encode(pdf);
  }
}

export function generateAptisReportPdfBytes(data: AptisPdfReportInput): Uint8Array {
  const pdf = new SimplePdfBuilder();
  const NAVY: [number, number, number] = [30, 45, 107];
  const CRIMSON: [number, number, number] = [217, 4, 41];
  const GREEN: [number, number, number] = [78, 173, 78];
  const DARK: [number, number, number] = [15, 23, 42];
  const MUTED: [number, number, number] = [100, 116, 139];
  const BORDER: [number, number, number] = [203, 213, 225];

  const drawBrandHeader = () => {
    pdf.setFillRgb(...NAVY);
    pdf.drawCircle(52, 48, 5, 'f');
    pdf.drawCircle(64, 48, 5, 'f');
    pdf.drawCircle(52, 60, 5, 'f');
    pdf.drawCircle(64, 60, 5, 'f');
    pdf.drawText('CA JOURNEY', 76, 52, 12, true, NAVY);
    pdf.drawText('ICAP ECS PRACTICE', 76, 65, 8.5, false, MUTED);
  };

  // ==========================================
  // PAGE 1: APTIS CANDIDATE REPORT
  // ==========================================
  drawBrandHeader();

  // Top-right PASS / FAIL badge
  const badgeColor: [number, number, number] = data.evaluation.passed ? [16, 185, 129] : [225, 29, 72];
  pdf.setStrokeRgb(...badgeColor);
  pdf.setFillRgb(data.evaluation.passed ? 236 : 255, data.evaluation.passed ? 253 : 241, data.evaluation.passed ? 245 : 242);
  pdf.drawRect(420, 42, 130, 32, 'B', 1.5);
  pdf.drawText(`ICAP ECS: ${data.evaluation.passed ? 'PASS' : 'FAIL'}`, 436, 62, 11, true, badgeColor);

  pdf.drawText('Aptis', 46, 118, 22, true, CRIMSON);
  pdf.setStrokeRgb(...CRIMSON);
  pdf.drawLine(46, 128, 86, 128, 2);
  pdf.drawText('Candidate report', 46, 166, 30, true, GREEN);

  // Metadata Grid
  const col1 = 46;
  const col2 = 295;
  const col3 = 425;

  pdf.drawText(data.candidateName, col1, 214, 11, true, DARK);
  pdf.setStrokeRgb(...BORDER);
  pdf.drawLine(col1, 222, col2 - 18, 222, 0.75);
  pdf.drawText('Candidate name', col1, 234, 8.5, false, MUTED);

  pdf.drawText(data.testDate, col2, 214, 11, true, DARK);
  pdf.drawLine(col2, 222, col3 - 18, 222, 0.75);
  pdf.drawText('Test date', col2, 234, 8.5, false, MUTED);

  pdf.drawText(data.enrolmentId, col3, 214, 11, true, DARK);
  pdf.drawLine(col3, 222, 550, 222, 0.75);
  pdf.drawText('Enrolment ID', col3, 234, 8.5, false, MUTED);

  // Row 2
  const orgLines = wrapText(data.organisation, 34);
  orgLines.forEach((l, i) => pdf.drawText(l, col1, 268 + i * 13, 10, true, DARK));
  pdf.drawLine(col1, 290, col2 - 18, 290, 0.75);
  pdf.drawText('Organisation', col1, 302, 8.5, false, MUTED);

  pdf.drawText(data.testPackage, col2, 282, 10, true, DARK);
  pdf.drawLine(col2, 290, col3 - 18, 290, 0.75);
  pdf.drawText('Test package', col2, 302, 8.5, false, MUTED);

  pdf.drawText(data.idType, col3, 282, 10, true, DARK);
  pdf.drawLine(col3, 290, 550, 290, 0.75);
  pdf.drawText('ID type', col3, 302, 8.5, false, MUTED);

  pdf.drawText(data.idNumber, col3, 324, 10, true, DARK);
  pdf.drawLine(col3, 332, 550, 332, 0.75);
  pdf.drawText('ID number', col3, 344, 8.5, false, MUTED);

  // Green-bordered Scale Score & CEFR Skill Profile Box
  const boxTop = 378;
  const boxH = 265;
  pdf.setStrokeRgb(...GREEN);
  pdf.setFillRgb(255, 255, 255);
  pdf.drawRect(46, boxTop, 504, boxH, 'B', 2.2);

  // Left: Scale score
  pdf.drawText('Scale score', 70, boxTop + 34, 14, true, GREEN);
  pdf.drawText('Skill name', 70, boxTop + 62, 10, true, DARK);
  pdf.drawText('Skill score', 240, boxTop + 62, 10, true, DARK);
  pdf.setStrokeRgb(148, 163, 184);
  pdf.drawLine(70, boxTop + 69, 292, boxTop + 69, 1);

  const scoreRows: [string, string][] = [
    ['Reading', `${data.readingScore}/50`],
    ['Writing', `${data.writingScore}/50`],
    ['Final Scale Score', `${data.finalScaleScore}/100`],
    ['Grammar and Vocabulary', `${data.coreScore}/50`]
  ];
  scoreRows.forEach(([name, val], idx) => {
    const ry = boxTop + 92 + idx * 28;
    pdf.drawText(name, 70, ry, 10, idx === 2, DARK);
    pdf.drawText(val, 255, ry, 10, idx === 2, DARK);
    pdf.setStrokeRgb(...BORDER);
    pdf.drawLine(70, ry + 8, 292, ry + 8, 0.6);
  });

  // Right: CEFR skill profile
  pdf.drawText('CEFR skill profile', 325, boxTop + 34, 14, true, GREEN);
  pdf.drawText('CEFR grade', 325, boxTop + 62, 10, true, DARK);

  const chartLeft = 345;
  const chartRight = 520;
  const chartTop = boxTop + 88;
  const chartBottom = boxTop + 216;
  const levels: CefrLevel[] = ['C', 'B2', 'B1', 'A2', 'A1', 'A0'];
  const stepY = (chartBottom - chartTop) / 5;

  levels.forEach((lvl, idx) => {
    const ly = chartTop + idx * stepY;
    pdf.drawText(lvl, 325, ly + 3, 8.5, false, DARK);
    pdf.setStrokeRgb(203, 213, 225);
    pdf.drawLine(chartLeft, ly, chartRight, ly, idx === 5 ? 1 : 0.6);
  });

  const barHeightByLevel: Record<CefrLevel, number> = {
    A0: 14,
    A1: stepY * 1 + 12,
    A2: stepY * 2 + 12,
    B1: stepY * 3 + 12,
    B2: stepY * 4 + 12,
    C: stepY * 5
  };

  [
    { label: 'Reading', grade: data.readingGrade, x: 375 },
    { label: 'Writing', grade: data.writingGrade, x: 448 }
  ].forEach((bar) => {
    const bh = barHeightByLevel[bar.grade];
    const bTop = chartBottom - bh;
    pdf.setFillRgb(...CRIMSON);
    pdf.drawRect(bar.x, bTop, 36, bh, 'f', 0);
    pdf.drawText(bar.grade, bar.x + 11, bTop - 6, 9, true, DARK);
    pdf.drawText(bar.label, bar.x + 1, chartBottom + 14, 8.5, false, DARK);
  });

  // Bottom of Page 1
  pdf.drawText('Please turn over for ICAP ECS evaluation and CEFR skill descriptors.', 46, 675, 9, false, DARK);
  pdf.drawText('CA Journey ICAP ECS Practice Portal', 46, 795, 11, true, CRIMSON);
  pdf.drawText('Page 1 of 3', 505, 795, 8.5, false, MUTED);

  // ==========================================
  // PAGE 2: ICAP ECS PASSING CRITERIA & ROUTES
  // ==========================================
  pdf.newPage();
  drawBrandHeader();
  pdf.drawText('ICAP ECS Passing Evaluation', 46, 118, 22, true, CRIMSON);
  pdf.setStrokeRgb(...CRIMSON);
  pdf.drawLine(46, 128, 120, 128, 2);

  // Final Result Banner
  pdf.setStrokeRgb(...badgeColor);
  pdf.setFillRgb(data.evaluation.passed ? 236 : 255, data.evaluation.passed ? 253 : 241, data.evaluation.passed ? 245 : 242);
  pdf.drawRect(46, 152, 504, 84, 'B', 1.5);
  pdf.drawText(
    `FINAL RESULT: ${data.evaluation.passed ? 'PASS' : 'FAIL'}  |  ${data.evaluation.routeTitle}`,
    62,
    176,
    12,
    true,
    badgeColor
  );
  const expLines = wrapText(data.evaluation.explanation, 82);
  expLines.forEach((l, i) => pdf.drawText(l, 62, 196 + i * 14, 9.5, false, DARK));

  // Route 1 Box
  pdf.setStrokeRgb(...BORDER);
  pdf.setFillRgb(248, 250, 252);
  pdf.drawRect(46, 258, 504, 105, 'B', 1);
  pdf.drawText('Route 1 — Direct B2+ Route', 62, 282, 12, true, NAVY);
  pdf.drawText('Rule: Both Reading AND Writing must achieve CEFR Grade B2 or higher (B2 / C).', 62, 302, 9.5, false, DARK);
  pdf.drawText(
    `Your Grades: Reading = ${data.readingGrade} (${data.readingScore}/50)   |   Writing = ${data.writingGrade} (${data.writingScore}/50)`,
    62,
    322,
    9.5,
    true,
    DARK
  );
  pdf.drawText(
    `Status: ${data.evaluation.route === 'direct' ? 'MET (PASS via Direct Route)' : 'Not met — checking Route 2 if applicable'}`,
    62,
    342,
    9.5,
    true,
    data.evaluation.route === 'direct' ? GREEN : MUTED
  );

  // Route 2 Box
  pdf.setStrokeRgb(...BORDER);
  pdf.setFillRgb(248, 250, 252);
  pdf.drawRect(46, 382, 504, 175, 'B', 1);
  pdf.drawText('Route 2 — Alternative Route (One Skill B2+ & One Skill B1)', 62, 406, 12, true, NAVY);
  pdf.drawText('Formula: (Reading Score + Writing Score + Grammar & Vocabulary Core Score) / 3', 62, 426, 9.5, true, DARK);
  pdf.drawText('Benchmarks: Reading is B1 -> Avg >= 38 (Total >= 114/150)  |  Writing is B1 -> Avg >= 40 (Total >= 120/150)', 62, 444, 9, false, MUTED);

  const totalThree = data.readingScore + data.writingScore + data.coreScore;
  const calcAvg = (totalThree / 3).toFixed(2);
  pdf.drawText(
    `Calculation: (${data.readingScore} + ${data.writingScore} + ${data.coreScore}) / 3 = ${totalThree} / 3 = ${calcAvg}`,
    62,
    472,
    10,
    true,
    NAVY
  );

  if (data.evaluation.route === 'alternative') {
    pdf.drawText(
      `B1 Skill: ${data.evaluation.b1Skill}   |   Required Average: >= ${data.evaluation.requiredAverage}   |   Result: ${data.evaluation.averageMet ? 'MET (PASS)' : 'NOT MET (FAIL)'}`,
      62,
      496,
      9.5,
      true,
      data.evaluation.averageMet ? GREEN : CRIMSON
    );
  } else {
    pdf.drawText(
      data.evaluation.route === 'direct'
        ? 'Route 2 not required because Route 1 (Direct B2+) was already satisfied.'
        : 'Route 2 requires one skill at B2+ and the other at B1.',
      62,
      496,
      9.5,
      false,
      MUTED
    );
  }

  pdf.drawText(
    `Sub-breakdown: Reading Raw ${data.readingRaw}/${data.readingRawMax} | Grammar ${data.grammarCorrect}/${data.grammarTotal} | Vocab ${data.vocabCorrect}/${data.vocabTotal}`,
    62,
    534,
    8.5,
    false,
    MUTED
  );

  // Cut-scores Reference Box
  pdf.setStrokeRgb(...BORDER);
  pdf.setFillRgb(255, 255, 255);
  pdf.drawRect(46, 578, 504, 88, 'B', 1);
  pdf.drawText('Published Aptis General (Revised 2020) Cut-Score Reference', 62, 600, 10.5, true, DARK);
  pdf.drawText('Reading /50:   B1 starts at 26   |   B2 starts at 38   |   C starts at 46', 62, 622, 9.5, false, DARK);
  pdf.drawText('Writing /50:   B1 starts at 26   |   B2 starts at 40   |   C starts at 48', 62, 640, 9.5, false, DARK);
  pdf.drawText('Note: Grammar & Vocabulary is reported as Core (/50) without a separate CEFR grade.', 62, 656, 8.5, false, MUTED);

  pdf.drawText('CA Journey ICAP ECS Practice Portal', 46, 795, 11, true, CRIMSON);
  pdf.drawText('Page 2 of 3', 505, 795, 8.5, false, MUTED);

  // ==========================================
  // PAGE 3: CEFR SKILL DESCRIPTORS
  // ==========================================
  pdf.newPage();
  drawBrandHeader();

  // Top-right green circle badge
  pdf.setStrokeRgb(...GREEN);
  pdf.drawCircle(522, 60, 24, 'S');
  pdf.setStrokeRgb(...CRIMSON);
  pdf.drawRect(513, 49, 18, 22, 'S', 1.2);
  pdf.drawLine(517, 56, 527, 56, 1.2);
  pdf.drawLine(517, 61, 527, 61, 1.2);
  pdf.drawLine(517, 66, 525, 66, 1.2);

  pdf.drawText('CEFR Skill Descriptors', 46, 118, 20, true, CRIMSON);
  pdf.setStrokeRgb(...CRIMSON);
  pdf.drawLine(46, 128, 92, 128, 2);

  let cy = 164;
  const renderDescriptorSection = (title: string, rows: { level: CefrLevel; text: string }[]) => {
    pdf.drawText(title, 46, cy, 13, true, GREEN);
    pdf.setStrokeRgb(...CRIMSON);
    pdf.drawLine(46, cy + 8, 550, cy + 8, 1.5, true);
    cy += 24;

    rows.forEach((row) => {
      pdf.drawText(row.level, 46, cy, 9, true, CRIMSON);
      const lines = wrapText(row.text, 88);
      lines.forEach((l, li) => {
        pdf.drawText(l, 78, cy + li * 12, 8.8, false, DARK);
      });
      cy += Math.max(18, lines.length * 12 + 4);
      pdf.setStrokeRgb(...BORDER);
      pdf.drawLine(46, cy - 3, 550, cy - 3, 0.5);
      cy += 6;
    });
    cy += 16;
  };

  renderDescriptorSection('Reading', data.readingDescriptors);
  renderDescriptorSection('Writing', data.writingDescriptors);

  pdf.drawText('CA Journey ICAP ECS Practice Portal', 46, 795, 11, true, CRIMSON);
  pdf.drawText('Page 3 of 3', 505, 795, 8.5, false, MUTED);

  return pdf.build();
}
