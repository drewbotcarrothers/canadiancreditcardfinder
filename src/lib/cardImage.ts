const CARDS_PREFIX = '/images/cards/';
const PLACEHOLDER_FILE = 'placeholder.webp';

/** Intrinsic size of files in `public/images/cards/` (used for CLS). */
export const CARD_IMAGE_WIDTH = 250;
export const CARD_IMAGE_HEIGHT = 200;

/**
 * Sheet filenames that exist on disk only as a placeholder copy,
 * while a real asset is stored under a nearby name.
 */
const IMAGE_FILE_ALIASES: Record<string, string> = {
    'Triangle World Elite Mastercard.png': 'Triangle® World Elite Mastercard.png',
    'Triangle World Elite Mastercard.webp': 'Triangle® World Elite Mastercard.webp',
};

export const PLACEHOLDER_IMAGE_SRC = `${CARDS_PREFIX}${encodeURIComponent(PLACEHOLDER_FILE)}`;

function extractFilename(imageFileOrPath: string | undefined | null): string | null {
    const raw = (imageFileOrPath ?? '').trim();
    if (!raw) {
        return null;
    }
    let filename = raw;
    if (raw.startsWith(CARDS_PREFIX)) {
        filename = safeDecode(raw.slice(CARDS_PREFIX.length));
    } else if (raw.startsWith('/')) {
        return null;
    }
    return IMAGE_FILE_ALIASES[filename] ?? filename;
}

/** Primary WebP card image URL (91% smaller than source PNGs). */
export function cardImageSrc(imageFileOrPath: string | undefined | null): string {
    const raw = (imageFileOrPath ?? '').trim();
    if (!raw) {
        return PLACEHOLDER_IMAGE_SRC;
    }
    if (raw.startsWith('/') && !raw.startsWith(CARDS_PREFIX)) {
        return raw;
    }
    const filename = extractFilename(raw);
    if (!filename) {
        return PLACEHOLDER_IMAGE_SRC;
    }
    const webpFilename = filename.replace(/\.png$/i, '.webp');
    return `${CARDS_PREFIX}${encodeCardFilename(webpFilename)}`;
}

/** Fallback PNG card image URL if a newly added card PNG has not been converted to WebP yet. */
export function cardImageFallbackSrc(imageFileOrPath: string | undefined | null): string {
    const raw = (imageFileOrPath ?? '').trim();
    if (!raw) {
        return PLACEHOLDER_IMAGE_SRC;
    }
    if (raw.startsWith('/') && !raw.startsWith(CARDS_PREFIX)) {
        return raw;
    }
    const filename = extractFilename(raw);
    if (!filename) {
        return PLACEHOLDER_IMAGE_SRC;
    }
    return `${CARDS_PREFIX}${encodeCardFilename(filename)}`;
}

/**
 * Encode a card filename for a URL path. Keep `+` literal so hosts that do not
 * decode `%2B` (including some static preview servers) still find files such as
 * `Scotiabank Scene+ Visa Card.webp`.
 */
function encodeCardFilename(filename: string): string {
    return encodeURIComponent(filename).replace(/%2B/g, '+');
}

function safeDecode(value: string): string {
    try {
        return decodeURIComponent(value);
    } catch {
        return value;
    }
}
