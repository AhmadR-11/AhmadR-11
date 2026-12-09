// Shared design tokens for the profile README graphics.
// Every SVG ships in a dark and a light variant; the README picks one with
// <picture> + prefers-color-scheme, so both palettes must stay in step.

export const FONT_SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif";
export const FONT_MONO =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";

export const THEMES = {
  dark: {
    name: 'dark',
    bg: '#09090B',
    surface: '#111114',
    raised: '#18181B',
    border: '#27272A',
    borderStrong: '#3F3F46',
    text: '#FAFAFA',
    textMuted: '#A1A1AA',
    textSubtle: '#71717A',
    accent: '#A78BFA',
    glow: '#7C3AED',
    glowOpacity: 0.34,
    dot: '#FFFFFF',
    dotOpacity: 0.09,
    primaryBg: '#FAFAFA',
    primaryText: '#09090B',
  },
  light: {
    name: 'light',
    bg: '#FFFFFF',
    surface: '#FAFAFA',
    raised: '#F4F4F5',
    border: '#E4E4E7',
    borderStrong: '#D4D4D8',
    text: '#09090B',
    textMuted: '#52525B',
    textSubtle: '#71717A',
    accent: '#7C3AED',
    glow: '#8B5CF6',
    glowOpacity: 0.16,
    dot: '#09090B',
    dotOpacity: 0.08,
    primaryBg: '#09090B',
    primaryText: '#FAFAFA',
  },
};

export function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Rough advance widths (em) for a semibold system sans, erring on the wide
// side. Only used to size the link buttons around their labels.
const WIDE = { m: 0.89, w: 0.78, M: 0.83, W: 0.94, C: 0.72, D: 0.72, P: 0.67, E: 0.67 };
const NARROW = { i: 0.28, l: 0.28, I: 0.28, j: 0.28, t: 0.33, f: 0.33, r: 0.39, ' ': 0.28 };
export function estimateTextWidth(text, fontSize) {
  let em = 0;
  for (const ch of text) em += WIDE[ch] ?? NARROW[ch] ?? (ch === ch.toUpperCase() ? 0.67 : 0.58);
  return em * fontSize;
}

// 24x24 icons. The LeetCode mark is from Simple Icons (CC0); the rest are drawn here.
export const ICONS = {
  linkedin: {
    d: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 10.5v6M8 7.5v.01M12 16.5v-6M12 13.25c0-1.6 1-2.75 2.4-2.75S16.5 11.4 16.5 13v3.5',
  },
  leetcode: {
    fill: true,
    d: 'M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z',
  },
  globe: {
    d: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM3 12h18M12 3c2.5 2.6 3.75 5.6 3.75 9S14.5 18.4 12 21M12 3C9.5 5.6 8.25 8.6 8.25 12S9.5 18.4 12 21',
  },
  mail: {
    d: 'M4 5h16a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 4 5zM3 6.5l9 6.5 9-6.5',
  },
  bolt: { d: 'M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z' },
  sparkle: {
    d: 'M11 3.5c.7 4.6 2.9 6.8 7.5 7.5-4.6.7-6.8 2.9-7.5 7.5-.7-4.6-2.9-6.8-7.5-7.5 4.6-.7 6.8-2.9 7.5-7.5zM18.5 3v4M16.5 5h4',
  },
  cloud: {
    d: 'M7.5 18.5h9.25a4.25 4.25 0 0 0 .6-8.46A6 6 0 0 0 5.9 11.3 3.6 3.6 0 0 0 7.5 18.5zM12 15.5v-5M9.75 12.5 12 10.25l2.25 2.25',
  },
  chip: {
    d: 'M8 8h8v8H8zM10 4.5V8M14 4.5V8M10 16v3.5M14 16v3.5M4.5 10H8M4.5 14H8M16 10h3.5M16 14h3.5',
  },
  database: {
    d: 'M5 6c0-1.4 3.1-2.5 7-2.5s7 1.1 7 2.5-3.1 2.5-7 2.5S5 7.4 5 6zM5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5',
  },
};

// Draws one of ICONS at (x, y) with the given pixel size.
export function icon(name, x, y, size, color, strokeWidth = 1.6) {
  const { d, fill } = ICONS[name];
  const scale = size / 24;
  const paint = fill
    ? `fill="${color}"`
    : `fill="none" stroke="${color}" stroke-width="${(strokeWidth / scale).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"`;
  return `<path transform="translate(${x} ${y}) scale(${scale})" d="${d}" ${paint}/>`;
}
