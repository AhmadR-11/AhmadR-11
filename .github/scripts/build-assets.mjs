#!/usr/bin/env node
// Generates the static README graphics (header banner + link buttons) into ./assets.
// Usage: node .github/scripts/build-assets.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FONT_MONO, FONT_SANS, THEMES, esc, estimateTextWidth, icon } from './theme.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'assets');

const PROFILE = {
  eyebrow: 'SOFTWARE ENGINEER · LAHORE, PAKISTAN',
  name: 'Ahmad Raza',
  tagline: ['Building AI automation, full-stack products', 'and the cloud infrastructure they run on.'],
  focus: ['AI Automation', 'Full-Stack', 'Cloud & DevOps'],
};

const LINKS = [
  { file: 'portfolio', label: 'Portfolio', icon: 'globe', primary: true },
  { file: 'linkedin', label: 'LinkedIn', icon: 'linkedin' },
  { file: 'email', label: 'Email', icon: 'mail' },
  { file: 'leetcode', label: 'LeetCode', icon: 'leetcode' },
];

function banner(t) {
  const W = 1200;
  const H = 400;

  // Focus pills (monospace, so their width is predictable on any system font).
  let pillX = 72;
  const pills = PROFILE.focus
    .map((label) => {
      const w = Math.ceil(label.length * 14 * 0.62) + 32;
      const svg = `<g>
      <rect x="${pillX + 0.5}" y="288.5" width="${w - 1}" height="35" rx="17.5" fill="${t.surface}" stroke="${t.border}"/>
      <text x="${pillX + w / 2}" y="311" text-anchor="middle" class="mono" font-size="14" fill="${t.textMuted}">${esc(label)}</text>
    </g>`;
      pillX += w + 10;
      return svg;
    })
    .join('\n    ');

  // Workflow graph: webhook -> AI agent (with model + vector store) -> deploy.
  const nodeStroke = `fill="${t.surface}" stroke="${t.borderStrong}" stroke-width="1.5"`;
  const handle = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="${t.bg}" stroke="${t.borderStrong}" stroke-width="1.5"/>`;
  const diamond = (x, y) =>
    `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" transform="rotate(45 ${x} ${y})" fill="${t.bg}" stroke="${t.borderStrong}" stroke-width="1.5"/>`;
  const label = (x, y, text) =>
    `<text x="${x}" y="${y}" text-anchor="middle" class="mono" font-size="13" fill="${t.textSubtle}">${esc(text)}</text>`;

  const graph = `<g transform="translate(940 200) scale(1.1) translate(-940 -200)">
    <path d="M830 135H884M996 135H1050" stroke="${t.borderStrong}" stroke-width="1.5"/>
    <path class="flow" d="M830 135H884M996 135H1050" stroke="${t.accent}" stroke-width="1.5"/>
    <path d="M1110 135H1200" stroke="url(#tail)" stroke-width="1.5"/>
    <path d="M900 167V233M980 167V233" stroke="${t.borderStrong}" stroke-width="1.5" stroke-dasharray="3 5"/>

    <path d="M800 105H818Q830 105 830 117V153Q830 165 818 165H800A30 30 0 0 1 800 105Z" ${nodeStroke}/>
    ${icon('bolt', 788, 123, 24, t.textMuted)}

    <rect class="pulse" x="884" y="103" width="112" height="64" rx="14" fill="${t.glow}" filter="url(#blur)"/>
    <rect x="884" y="103" width="112" height="64" rx="14" fill="${t.surface}" stroke="${t.accent}" stroke-width="1.5"/>
    ${icon('sparkle', 927, 122, 26, t.accent, 1.7)}

    <rect x="1050" y="105" width="60" height="60" rx="14" ${nodeStroke}/>
    ${icon('cloud', 1068, 123, 24, t.textMuted)}

    <circle cx="900" cy="255" r="22" ${nodeStroke}/>
    ${icon('chip', 891, 246, 18, t.textMuted)}
    <circle cx="980" cy="255" r="22" ${nodeStroke}/>
    ${icon('database', 971, 246, 18, t.textMuted)}

    ${handle(830, 135)} ${handle(884, 135)} ${handle(996, 135)} ${handle(1050, 135)} ${handle(1110, 135)}
    ${diamond(900, 167)} ${diamond(980, 167)}

    ${label(800, 190, 'webhook')} ${label(940, 190, 'ai agent')} ${label(1080, 190, 'deploy')}
    ${label(900, 299, 'llm')} ${label(980, 299, 'vector db')}
  </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
  <title id="title">${esc(PROFILE.name)} — Software Engineer</title>
  <desc id="desc">${esc(PROFILE.tagline.join(' '))}</desc>
  <defs>
    <clipPath id="frame"><rect width="${W}" height="${H}" rx="24"/></clipPath>
    <radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="960" cy="140" r="470">
      <stop offset="0" stop-color="${t.glow}" stop-opacity="${t.glowOpacity}"/>
      <stop offset="1" stop-color="${t.glow}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" gradientUnits="userSpaceOnUse" cx="60" cy="430" r="440">
      <stop offset="0" stop-color="#6366F1" stop-opacity="${(t.glowOpacity * 0.4).toFixed(3)}"/>
      <stop offset="1" stop-color="#6366F1" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="11" cy="11" r="1.1" fill="${t.dot}" fill-opacity="${t.dotOpacity}"/>
    </pattern>
    <radialGradient id="dotsFade" gradientUnits="userSpaceOnUse" cx="940" cy="200" r="420">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset="0.55" stop-color="#FFFFFF" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <mask id="dotsMask"><rect width="${W}" height="${H}" fill="url(#dotsFade)"/></mask>
    <linearGradient id="nameFill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${t.text}"/>
      <stop offset="1" stop-color="${t.text}" stop-opacity="0.74"/>
    </linearGradient>
    <linearGradient id="topEdge" gradientUnits="userSpaceOnUse" x1="200" y1="0" x2="1000" y2="0">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="0"/>
      <stop offset="0.5" stop-color="${t.accent}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="tail" gradientUnits="userSpaceOnUse" x1="1110" y1="0" x2="1200" y2="0">
      <stop offset="0" stop-color="${t.borderStrong}"/>
      <stop offset="1" stop-color="${t.borderStrong}" stop-opacity="0"/>
    </linearGradient>
    <filter id="blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <style>
    .sans { font-family: ${FONT_SANS}; }
    .mono { font-family: ${FONT_MONO}; }
    .flow { stroke-dasharray: 4 8; animation: flow 1.4s linear infinite; }
    .pulse { opacity: 0.45; animation: pulse 3.2s ease-in-out infinite; }
    @keyframes flow { to { stroke-dashoffset: -24; } }
    @keyframes pulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.75; } }
    @media (prefers-reduced-motion: reduce) { .flow, .pulse { animation: none; } }
  </style>
  <g clip-path="url(#frame)">
    <rect width="${W}" height="${H}" fill="${t.bg}"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <rect width="${W}" height="${H}" fill="url(#glow2)"/>
    <rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#dotsMask)"/>
    <path d="M200 0.75H1000" stroke="url(#topEdge)" stroke-width="1.5"/>

    <text x="72" y="96" class="mono" font-size="15" letter-spacing="2.8" fill="${t.accent}">${esc(PROFILE.eyebrow)}</text>
    <text x="69" y="176" class="sans" font-size="76" font-weight="700" letter-spacing="-2.2" fill="url(#nameFill)">${esc(PROFILE.name)}</text>
    <text class="sans" font-size="22" fill="${t.textMuted}">
      <tspan x="72" y="224">${esc(PROFILE.tagline[0])}</tspan>
      <tspan x="72" y="256">${esc(PROFILE.tagline[1])}</tspan>
    </text>
    ${pills}

    ${graph}
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="23.5" fill="none" stroke="${t.border}"/>
</svg>
`;
}

function button({ label, icon: iconName, primary }, t) {
  const H = 40;
  const fontSize = 14;
  const iconSize = 16;
  const padX = 16;
  const gap = 9;
  const W = Math.round(padX + iconSize + gap + estimateTextWidth(label, fontSize) + padX);
  const bg = primary ? t.primaryBg : t.bg;
  const stroke = primary ? t.primaryBg : t.border;
  const fg = primary ? t.primaryText : t.text;
  const iconColor = primary ? t.primaryText : t.textMuted;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">
  <title>${esc(label)}</title>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="${bg}" stroke="${stroke}"/>
  ${icon(iconName, padX, (H - iconSize) / 2, iconSize, iconColor, 1.7)}
  <text x="${padX + iconSize + gap}" y="${H / 2 + fontSize * 0.35}" font-family="${esc(FONT_SANS)}" font-size="${fontSize}" font-weight="600" fill="${fg}">${esc(label)}</text>
</svg>
`;
}

await mkdir(OUT, { recursive: true });
let written = 0;
for (const t of Object.values(THEMES)) {
  await writeFile(join(OUT, `banner-${t.name}.svg`), banner(t));
  for (const link of LINKS) {
    await writeFile(join(OUT, `link-${link.file}-${t.name}.svg`), button(link, t));
  }
  written += 1 + LINKS.length;
}
console.log(`Wrote ${written} files to ${OUT}`);
