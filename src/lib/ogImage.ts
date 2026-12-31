import fs from 'node:fs';
import path from 'node:path';
import sharp, { type OverlayOptions } from 'sharp';
import { cardImageSrc } from './cardImage';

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
    /** Optional card image filename (from card.imageFile) to showcase on the right pedestal. */
    cardImageFile?: string;
}

export interface CompareOgPayload {
    layout: 'compare';
    eyebrow: string;
    cardAName: string;
    cardAIssuer: string;
    cardAFee: string;
    cardAImageFile?: string;
    cardBName: string;
    cardBIssuer: string;
    cardBFee: string;
    cardBImageFile?: string;
    angle: string;
}

export type OgPayload = StandardOgPayload | CompareOgPayload;

const FONT = 'DejaVu Sans, Liberation Sans, sans-serif';
const BRAND_BG = '#101828';
const BRAND_RED = '#e7000b';
const BRAND_RED_LIGHT = '#ff2a33';
const PANEL_BG = '#182235';
const PANEL_BORDER = '#2b3952';

const PUBLIC_DIR = path.resolve('public');
const LOGO_LOCKUP_PATH = path.join(PUBLIC_DIR, 'images', 'logo-lockup-v2-dark@2x.png');

let cachedLogoLockup: Promise<Buffer | null> | null = null;
const cardArtCache = new Map<string, Promise<Buffer | null>>();

function getLogoLockup(): Promise<Buffer | null> {
    if (!cachedLogoLockup) {
        cachedLogoLockup = fs.existsSync(LOGO_LOCKUP_PATH)
            ? sharp(LOGO_LOCKUP_PATH)
                  .resize({ height: 50, fit: 'inside', withoutEnlargement: true })
                  .png()
                  .toBuffer()
                  .catch(() => null)
            : Promise.resolve(null);
    }
    return cachedLogoLockup;
}

function resolveCardImageDiskPath(imageFile: string | undefined): string | null {
    if (!imageFile) return null;
    const urlPath = cardImageSrc(imageFile); // e.g. /images/cards/American%20Express%20Cobalt%20Card.webp
    const rel = urlPath.replace(/^\/+/, '');
    const decodedRel = rel
        .split('/')
        .map((seg) => {
            try {
                return decodeURIComponent(seg);
            } catch {
                return seg;
            }
        })
        .join('/');
    const fullPath = path.join(PUBLIC_DIR, decodedRel);
    if (fs.existsSync(fullPath)) return fullPath;
    const pngFallback = fullPath.replace(/\.webp$/i, '.png');
    if (fs.existsSync(pngFallback)) return pngFallback;
    return null;
}

function getCardArtBuffer(imageFile: string | undefined, maxW: number, maxH: number): Promise<Buffer | null> {
    const diskPath = resolveCardImageDiskPath(imageFile);
    if (!diskPath) return Promise.resolve(null);
    const cacheKey = `${diskPath}::${maxW}x${maxH}`;
    let pending = cardArtCache.get(cacheKey);
    if (!pending) {
        pending = sharp(diskPath)
            .trim({ threshold: 18 })
            .resize({ width: maxW, height: maxH, fit: 'inside', withoutEnlargement: false })
            .png()
            .toBuffer()
            .catch(() =>
                sharp(diskPath)
                    .resize({ width: maxW, height: maxH, fit: 'inside', withoutEnlargement: false })
                    .png()
                    .toBuffer()
                    .catch(() => null),
            );
        cardArtCache.set(cacheKey, pending);
    }
    return pending;
}

function esc(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function truncate(text: string, maxChars: number): string {
    const clean = text.replace(/\s+/g, ' ').trim();
    if (clean.length <= maxChars) return clean;
    return `${clean.slice(0, Math.max(1, maxChars - 1)).trim()}…`;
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
    if (tone === 'red') return { bg: '#450a0a', border: BRAND_RED, valueFill: '#fecaca' };
    return { bg: PANEL_BG, border: PANEL_BORDER, valueFill: '#f8fafc' };
}

function renderStandardSvg(payload: StandardOgPayload, hasCardArt: boolean): string {
    const titleMaxChars = hasCardArt ? 22 : 30;
    const titleLines = wrapText(payload.title, titleMaxChars, 3);
    const titleSize = hasCardArt ? (titleLines.length <= 2 ? 48 : 42) : titleLines.length <= 2 ? 52 : 44;
    const titleLineHeight = hasCardArt ? (titleLines.length <= 2 ? 58 : 50) : titleLines.length <= 2 ? 64 : 54;
    const titleStartY = 178;

    const subtitleY = titleStartY + titleLines.length * titleLineHeight + 14;
    const subtitleMaxChars = hasCardArt ? 46 : 68;
    const subtitleLines = payload.subtitle ? wrapText(payload.subtitle, subtitleMaxChars, 2) : [];

    const chips = (payload.chips ?? []).slice(0, 3);
    const chipTotalWidth = 1056;
    const chipGap = 20;
    const chipWidth = chips.length > 0 ? Math.floor((chipTotalWidth - (chips.length - 1) * chipGap) / chips.length) : 0;

    const chipsSvg = chips
        .map((chip, idx) => {
            const x = 72 + idx * (chipWidth + chipGap);
            const y = 424;
            const c = chipColors(chip.tone);
            // Conservative character budget so DejaVu Sans bold never touches the right border
            const rawVal = chip.value.replace(/\s+/g, ' ').trim();
            const fitsLarge = rawVal.length <= Math.floor((chipWidth - 44) / 15.5);
            const fontSize = fitsLarge ? 23 : 19;
            const maxChars = Math.max(12, Math.floor((chipWidth - 44) / (fontSize * 0.68)));
            const val = truncate(rawVal, maxChars);
            return `
            <rect x="${x}" y="${y}" width="${chipWidth}" height="88" rx="14" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5" />
            <text x="${x + 22}" y="${y + 32}" font-family="${FONT}" font-size="15" font-weight="700" fill="#94a3b8" letter-spacing="0.8">${esc(chip.label.toUpperCase())}</text>
            <text x="${x + 22}" y="${y + 66}" font-family="${FONT}" font-size="${fontSize}" font-weight="700" fill="${c.valueFill}">${esc(val)}</text>
            `;
        })
        .join('');

    const pedestalSvg = hasCardArt
        ? `
  <!-- Card artwork pedestal -->
  <rect x="786" y="106" width="342" height="278" rx="22" fill="${PANEL_BG}" stroke="${PANEL_BORDER}" stroke-width="2" />
  <rect x="802" y="122" width="310" height="246" rx="14" fill="#0d1422" opacity="0.55" />`
        : '';

    const eyebrowClean = truncate(payload.eyebrow.toUpperCase(), 48);
    const eyebrowW = Math.min(hasCardArt ? 680 : 820, Math.max(220, eyebrowClean.length * 12.2 + 48));

    return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${BRAND_BG}" />
  <rect x="0" y="0" width="1200" height="12" fill="${BRAND_RED}" />
  <circle cx="1140" cy="70" r="220" fill="${BRAND_RED}" opacity="0.06" />

  <!-- Eyebrow pill -->
  <rect x="72" y="64" width="${eyebrowW}" height="40" rx="20" fill="#3a1019" stroke="${BRAND_RED}" stroke-width="1.5" />
  <text x="96" y="90" font-family="${FONT}" font-size="16" font-weight="700" fill="#fecaca" letter-spacing="1">${esc(eyebrowClean)}</text>

  ${pedestalSvg}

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
              `<text x="72" y="${subtitleY + i * 32}" font-family="${FONT}" font-size="22" font-weight="400" fill="#cbd5e1">${esc(line)}</text>`,
      )
      .join('\n  ')}

  <!-- Chips -->
  ${chipsSvg}

  <!-- Footer bar (logo lockup composited at left: 72, top: 556) -->
  <line x1="72" y1="540" x2="1128" y2="540" stroke="#243147" stroke-width="1.5" />
  <text x="1128" y="590" text-anchor="end" font-family="${FONT}" font-size="21" font-weight="700" fill="${BRAND_RED_LIGHT}">canadiancreditcardfinder.com</text>
</svg>`;
}

function renderCompareSvg(payload: CompareOgPayload, hasArtA: boolean, hasArtB: boolean): string {
    const aLines = wrapText(payload.cardAName, 24, 2);
    const bLines = wrapText(payload.cardBName, 24, 2);
    const angleLines = wrapText(payload.angle, 82, 2);

    const eyebrowClean = truncate(payload.eyebrow.toUpperCase(), 48);
    const eyebrowW = Math.min(720, Math.max(240, eyebrowClean.length * 12.2 + 48));

    const nameStartYA = hasArtA ? 300 : 218;
    const nameStartYB = hasArtB ? 300 : 218;

    return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${BRAND_BG}" />
  <rect x="0" y="0" width="1200" height="12" fill="${BRAND_RED}" />

  <!-- Eyebrow -->
  <rect x="72" y="48" width="${eyebrowW}" height="38" rx="19" fill="#3a1019" stroke="${BRAND_RED}" stroke-width="1.5" />
  <text x="96" y="73" font-family="${FONT}" font-size="16" font-weight="700" fill="#fecaca" letter-spacing="1">${esc(eyebrowClean)}</text>

  <!-- Card A Panel -->
  <rect x="72" y="108" width="486" height="320" rx="20" fill="${PANEL_BG}" stroke="${PANEL_BORDER}" stroke-width="2" />
  <text x="100" y="142" font-family="${FONT}" font-size="15" font-weight="700" fill="#94a3b8" letter-spacing="0.8">${esc(truncate(payload.cardAIssuer.toUpperCase(), 32))}</text>
  ${aLines
      .map(
          (line, i) =>
              `<text x="100" y="${nameStartYA + i * 36}" font-family="${FONT}" font-size="28" font-weight="700" fill="#ffffff">${esc(line)}</text>`,
      )
      .join('\n  ')}
  <rect x="100" y="368" width="236" height="40" rx="10" fill="${BRAND_BG}" stroke="#334155" stroke-width="1.2" />
  <text x="116" y="395" font-family="${FONT}" font-size="19" font-weight="700" fill="#f8fafc">Fee: ${esc(truncate(payload.cardAFee, 16))}</text>

  <!-- Card B Panel -->
  <rect x="642" y="108" width="486" height="320" rx="20" fill="${PANEL_BG}" stroke="${PANEL_BORDER}" stroke-width="2" />
  <text x="670" y="142" font-family="${FONT}" font-size="15" font-weight="700" fill="#94a3b8" letter-spacing="0.8">${esc(truncate(payload.cardBIssuer.toUpperCase(), 32))}</text>
  ${bLines
      .map(
          (line, i) =>
              `<text x="670" y="${nameStartYB + i * 36}" font-family="${FONT}" font-size="28" font-weight="700" fill="#ffffff">${esc(line)}</text>`,
      )
      .join('\n  ')}
  <rect x="670" y="368" width="236" height="40" rx="10" fill="${BRAND_BG}" stroke="#334155" stroke-width="1.2" />
  <text x="686" y="395" font-family="${FONT}" font-size="19" font-weight="700" fill="#f8fafc">Fee: ${esc(truncate(payload.cardBFee, 16))}</text>

  <!-- Center VS Circle -->
  <circle cx="600" cy="268" r="42" fill="${BRAND_RED}" stroke="${BRAND_BG}" stroke-width="8" />
  <text x="600" y="279" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="700" fill="#ffffff">VS</text>

  <!-- Angle Summary -->
  ${angleLines
      .map(
          (line, i) =>
              `<text x="72" y="${472 + i * 30}" font-family="${FONT}" font-size="20" font-weight="400" fill="#cbd5e1">${esc(line)}</text>`,
      )
      .join('\n  ')}

  <!-- Footer bar (logo lockup composited at left: 72, top: 556) -->
  <line x1="72" y1="540" x2="1128" y2="540" stroke="#243147" stroke-width="1.5" />
  <text x="1128" y="590" text-anchor="end" font-family="${FONT}" font-size="21" font-weight="700" fill="${BRAND_RED_LIGHT}">canadiancreditcardfinder.com</text>
</svg>`;
}

export async function renderOgPng(payload: OgPayload): Promise<Buffer> {
    const composites: OverlayOptions[] = [];

    const logo = await getLogoLockup();
    if (logo) {
        composites.push({ input: logo, left: 72, top: 556 });
    }

    let svg: string;

    if (payload.layout === 'compare') {
        const [artA, artB] = await Promise.all([
            getCardArtBuffer(payload.cardAImageFile, 178, 110),
            getCardArtBuffer(payload.cardBImageFile, 178, 110),
        ]);
        svg = renderCompareSvg(payload, Boolean(artA), Boolean(artB));

        if (artA) {
            const metaA = await sharp(artA).metadata();
            const wA = metaA.width ?? 178;
            const hA = metaA.height ?? 110;
            composites.push({
                input: artA,
                left: 100 + Math.round((178 - wA) / 2),
                top: 158 + Math.round((110 - hA) / 2),
            });
        }
        if (artB) {
            const metaB = await sharp(artB).metadata();
            const wB = metaB.width ?? 178;
            const hB = metaB.height ?? 110;
            composites.push({
                input: artB,
                left: 670 + Math.round((178 - wB) / 2),
                top: 158 + Math.round((110 - hB) / 2),
            });
        }
    } else {
        const cardArt = await getCardArtBuffer(payload.cardImageFile, 286, 210);
        svg = renderStandardSvg(payload, Boolean(cardArt));
        if (cardArt) {
            const meta = await sharp(cardArt).metadata();
            const w = meta.width ?? 286;
            const h = meta.height ?? 210;
            composites.push({
                input: cardArt,
                left: 786 + Math.round((342 - w) / 2),
                top: 106 + Math.round((278 - h) / 2),
            });
        }
    }

    return sharp(Buffer.from(svg))
        .composite(composites)
        .png({ compressionLevel: 6, palette: true })
        .toBuffer();
}
