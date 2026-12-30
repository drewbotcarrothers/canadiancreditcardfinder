import sharp from 'sharp';

export interface OgChip {
    label: string;
    value: string;
    tone?: 'neutral' | 'green' | 'amber' | 'red';
}

export interface StandardOgPayload {
    layout: 'standard';
    eyebrow: string;
    title: string;
    subtitle?: string;
    chips?: OgChip[];
}

export interface CompareOgPayload {
    layout: 'compare';
    eyebrow: string;
    cardAName: string;
    cardAIssuer: string;
    cardAFee: string;
    cardBName: string;
    cardBIssuer: string;
    cardBFee: string;
    angle: string;
}

export type OgPayload = StandardOgPayload | CompareOgPayload;

const FONT = 'DejaVu Sans, Liberation Sans, sans-serif';

function esc(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function wrapText(text: string, maxChars: number, maxLines: number): string[] {
    const clean = text.replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const words = clean.split(' ');
    const lines: string[] = [];
    let current = '';

    for (const word of words) {
        const next = current ? `${current} ${word}` : word;
        if (next.length <= maxChars) {
            current = next;
        } else {
            if (current) lines.push(current);
            current = word;
            if (lines.length === maxLines - 1) {
                break;
            }
        }
    }
    if (current && lines.length < maxLines) {
        lines.push(current);
    }

    // Truncate final line cleanly if text was cut off
    const joined = lines.join(' ');
    if (joined.length < clean.length && lines.length > 0) {
        const last = lines[lines.length - 1];
        lines[lines.length - 1] =
            last.length > maxChars - 1 ? `${last.slice(0, maxChars - 2).trim()}…` : `${last}…`;
    }
    return lines;
}

function chipColors(tone: OgChip['tone']): { bg: string; border: string; valueFill: string } {
    if (tone === 'green') return { bg: '#064e3b', border: '#10b981', valueFill: '#a7f3d0' };
    if (tone === 'amber') return { bg: '#451a03', border: '#f59e0b', valueFill: '#fde68a' };
    if (tone === 'red') return { bg: '#450a0a', border: '#ef4444', valueFill: '#fecaca' };
    return { bg: '#1e293b', border: '#334155', valueFill: '#f8fafc' };
}

function renderStandardSvg(payload: StandardOgPayload): string {
    const titleLines = wrapText(payload.title, 30, 3);
    const titleSize = titleLines.length <= 2 ? 54 : 46;
    const titleLineHeight = titleLines.length <= 2 ? 66 : 56;
    const titleStartY = 190;

    const subtitleY = titleStartY + titleLines.length * titleLineHeight + 18;
    const subtitleLines = payload.subtitle ? wrapText(payload.subtitle, 66, 2) : [];

    const chips = (payload.chips ?? []).slice(0, 3);
    const chipWidth = chips.length > 0 ? Math.floor((1056 - (chips.length - 1) * 20) / chips.length) : 0;

    const chipsSvg = chips
        .map((chip, idx) => {
            const x = 72 + idx * (chipWidth + 20);
            const y = 432;
            const c = chipColors(chip.tone);
            const val = wrapText(chip.value, Math.max(14, Math.floor(chipWidth / 14)), 1)[0] ?? chip.value;
            return `
            <rect x="${x}" y="${y}" width="${chipWidth}" height="92" rx="14" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5" />
            <text x="${x + 22}" y="${y + 34}" font-family="${FONT}" font-size="17" font-weight="600" fill="#94a3b8">${esc(chip.label.toUpperCase())}</text>
            <text x="${x + 22}" y="${y + 70}" font-family="${FONT}" font-size="25" font-weight="700" fill="${c.valueFill}">${esc(val)}</text>
            `;
        })
        .join('');

    return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#1e293b" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect x="0" y="0" width="1200" height="12" fill="#dc2626" />
  <circle cx="1120" cy="90" r="180" fill="#dc2626" opacity="0.09" />

  <!-- Eyebrow pill -->
  <rect x="72" y="68" width="${Math.min(720, Math.max(220, payload.eyebrow.length * 13 + 48))}" height="42" rx="21" fill="#7f1d1d" stroke="#dc2626" stroke-width="1.5" />
  <text x="96" y="95" font-family="${FONT}" font-size="18" font-weight="700" fill="#fecaca" letter-spacing="1">${esc(payload.eyebrow.toUpperCase())}</text>

  <!-- Main Title -->
  ${titleLines
      .map(
          (line, i) =>
              `<text x="72" y="${titleStartY + i * titleLineHeight}" font-family="${FONT}" font-size="${titleSize}" font-weight="700" fill="#ffffff">${esc(line)}</text>`,
      )
      .join('\n  ')}

  <!-- Subtitle -->
  ${subtitleLines
      .map(
          (line, i) =>
              `<text x="72" y="${subtitleY + i * 34}" font-family="${FONT}" font-size="24" font-weight="400" fill="#cbd5e1">${esc(line)}</text>`,
      )
      .join('\n  ')}

  <!-- Chips -->
  ${chipsSvg}

  <!-- Footer bar -->
  <line x1="72" y1="556" x2="1128" y2="556" stroke="#334155" stroke-width="1.5" />
  <text x="72" y="594" font-family="${FONT}" font-size="22" font-weight="700" fill="#f8fafc">Canadian Credit Card Finder</text>
  <text x="1128" y="594" text-anchor="end" font-family="${FONT}" font-size="20" font-weight="600" fill="#94a3b8">canadiancreditcardfinder.com</text>
</svg>`;
}

function renderCompareSvg(payload: CompareOgPayload): string {
    const aLines = wrapText(payload.cardAName, 21, 3);
    const bLines = wrapText(payload.cardBName, 21, 3);
    const angleLines = wrapText(payload.angle, 76, 2);

    return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#1e293b" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect x="0" y="0" width="1200" height="12" fill="#dc2626" />

  <!-- Eyebrow -->
  <rect x="72" y="56" width="${Math.min(620, Math.max(260, payload.eyebrow.length * 13 + 48))}" height="40" rx="20" fill="#7f1d1d" stroke="#dc2626" stroke-width="1.5" />
  <text x="96" y="82" font-family="${FONT}" font-size="17" font-weight="700" fill="#fecaca" letter-spacing="1">${esc(payload.eyebrow.toUpperCase())}</text>

  <!-- Card A Panel -->
  <rect x="72" y="128" width="486" height="292" rx="20" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <text x="102" y="172" font-family="${FONT}" font-size="18" font-weight="700" fill="#94a3b8">${esc(payload.cardAIssuer.toUpperCase())}</text>
  ${aLines
      .map(
          (line, i) =>
              `<text x="102" y="${224 + i * 44}" font-family="${FONT}" font-size="34" font-weight="700" fill="#ffffff">${esc(line)}</text>`,
      )
      .join('\n  ')}
  <rect x="102" y="352" width="230" height="44" rx="10" fill="#0f172a" stroke="#475569" stroke-width="1" />
  <text x="118" y="381" font-family="${FONT}" font-size="21" font-weight="700" fill="#f8fafc">Fee: ${esc(payload.cardAFee)}</text>

  <!-- Card B Panel -->
  <rect x="642" y="128" width="486" height="292" rx="20" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <text x="672" y="172" font-family="${FONT}" font-size="18" font-weight="700" fill="#94a3b8">${esc(payload.cardBIssuer.toUpperCase())}</text>
  ${bLines
      .map(
          (line, i) =>
              `<text x="672" y="${224 + i * 44}" font-family="${FONT}" font-size="34" font-weight="700" fill="#ffffff">${esc(line)}</text>`,
      )
      .join('\n  ')}
  <rect x="672" y="352" width="230" height="44" rx="10" fill="#0f172a" stroke="#475569" stroke-width="1" />
  <text x="688" y="381" font-family="${FONT}" font-size="21" font-weight="700" fill="#f8fafc">Fee: ${esc(payload.cardBFee)}</text>

  <!-- Center VS Circle -->
  <circle cx="600" cy="274" r="44" fill="#dc2626" stroke="#0f172a" stroke-width="8" />
  <text x="600" y="286" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="#ffffff">VS</text>

  <!-- Angle Summary -->
  ${angleLines
      .map(
          (line, i) =>
              `<text x="72" y="${468 + i * 32}" font-family="${FONT}" font-size="22" font-weight="400" fill="#cbd5e1">${esc(line)}</text>`,
      )
      .join('\n  ')}

  <!-- Footer bar -->
  <line x1="72" y1="556" x2="1128" y2="556" stroke="#334155" stroke-width="1.5" />
  <text x="72" y="594" font-family="${FONT}" font-size="22" font-weight="700" fill="#f8fafc">Canadian Credit Card Finder</text>
  <text x="1128" y="594" text-anchor="end" font-family="${FONT}" font-size="20" font-weight="600" fill="#94a3b8">canadiancreditcardfinder.com</text>
</svg>`;
}

export async function renderOgPng(payload: OgPayload): Promise<Buffer> {
    const svg = payload.layout === 'compare' ? renderCompareSvg(payload) : renderStandardSvg(payload);
    return sharp(Buffer.from(svg))
        .png({ compressionLevel: 6, palette: true })
        .toBuffer();
}
