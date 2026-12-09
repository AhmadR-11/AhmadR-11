#!/usr/bin/env node
// Builds the "GitHub activity" card shown in the profile README (dark + light SVG).
//
// In CI (.github/workflows/profile-assets.yml) it reads public profile data from the
// GitHub GraphQL API with the workflow's GITHUB_TOKEN, and the cards are published to
// the `output` branch alongside the snake animation. No third-party stats service is
// involved, so the card can't be rate-limited or taken offline by someone else.
//
// Usage:
//   GITHUB_TOKEN=... node .github/scripts/build-stats.mjs --user AhmadR-11 --out dist
//   node .github/scripts/build-stats.mjs --fixture profile.json --out dist   # offline
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { FONT_MONO, FONT_SANS, THEMES, esc } from './theme.mjs';

// Markup, styling and build files say little about the code someone writes.
const EXCLUDED_LANGUAGES = new Set([
  'HTML', 'CSS', 'SCSS', 'Sass', 'Less', 'Stylus', 'EJS', 'Handlebars', 'Jinja', 'Twig',
  'Mustache', 'Smarty', 'Procfile', 'Nix', 'Makefile', 'Batchfile',
]);
const TOP_LANGUAGES = 5;

const PROFILE_QUERY = `query ($login: String!) {
  user(login: $login) {
    repositories(ownerAffiliations: OWNER, privacy: PUBLIC) { totalCount }
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

const REPOSITORIES_QUERY = `query ($login: String!, $cursor: String) {
  user(login: $login) {
    repositories(first: 100, after: $cursor, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) {
      pageInfo { hasNextPage endCursor }
      nodes {
        name
        languages(first: 20, orderBy: { field: SIZE, direction: DESC }) {
          edges { size node { name color } }
        }
      }
    }
  }
}`;

async function graphql(query, variables, token) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'profile-readme-activity-card',
    },
    body: JSON.stringify({ query, variables }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.errors || !body.data) {
    throw new Error(`GitHub GraphQL request failed (HTTP ${res.status}): ${JSON.stringify(body.errors ?? body)}`);
  }
  return body.data;
}

async function fetchProfile(login, token) {
  const { user } = await graphql(PROFILE_QUERY, { login }, token);
  if (!user) throw new Error(`GitHub user "${login}" not found`);

  const repositories = [];
  let cursor = null;
  do {
    const page = (await graphql(REPOSITORIES_QUERY, { login, cursor }, token)).user.repositories;
    repositories.push(...page.nodes);
    cursor = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (cursor);

  return {
    login,
    publicRepositories: user.repositories.totalCount,
    calendar: user.contributionsCollection.contributionCalendar,
    repositories,
  };
}

// Each repository counts in proportion to log2(1 + its size in KiB): one big repo
// (or a committed build folder) can't drown out everything else, and a 200-byte
// experiment doesn't weigh as much as a real project.
function rankLanguages(repositories) {
  const scores = new Map();
  const colors = new Map();
  for (const repo of repositories) {
    const edges = (repo.languages?.edges ?? []).filter((e) => !EXCLUDED_LANGUAGES.has(e.node.name));
    const total = edges.reduce((sum, e) => sum + e.size, 0);
    if (!total) continue;
    const weight = Math.log2(1 + total / 1024);
    for (const { size, node } of edges) {
      scores.set(node.name, (scores.get(node.name) ?? 0) + (weight * size) / total);
      if (node.color) colors.set(node.name, node.color);
    }
  }
  const sum = [...scores.values()].reduce((a, b) => a + b, 0);
  if (!sum) return [];

  const ranked = [...scores]
    .sort((a, b) => b[1] - a[1])
    .map(([name, score]) => ({ name, color: colors.get(name) ?? null, share: score / sum }));
  const top = ranked.slice(0, TOP_LANGUAGES);
  const rest = ranked.slice(TOP_LANGUAGES).reduce((sum, l) => sum + l.share, 0);
  if (rest >= 0.001) top.push({ name: 'Other', color: null, share: rest });
  return top;
}

function summarize(profile) {
  const days = profile.calendar.weeks
    .flatMap((w) => w.contributionDays)
    .sort((a, b) => a.date.localeCompare(b.date));

  let activeDays = 0;
  let longestStreak = 0;
  let run = 0;
  for (const day of days) {
    run = day.contributionCount > 0 ? run + 1 : 0;
    if (run) activeDays += 1;
    longestStreak = Math.max(longestStreak, run);
  }

  const ownRepo = profile.login.toLowerCase();
  return {
    contributions: profile.calendar.totalContributions,
    activeDays,
    longestStreak,
    publicRepositories: profile.publicRepositories,
    weeks: profile.calendar.weeks.map((w) => w.contributionDays.reduce((sum, d) => sum + d.contributionCount, 0)),
    from: days[0]?.date,
    to: days.at(-1)?.date,
    // The profile README repo only holds these scripts; leave it out of the language mix.
    languages: rankLanguages(profile.repositories.filter((r) => r.name.toLowerCase() !== ownRepo)),
  };
}

// Linguist colours are picked for white backgrounds; lift the darkest ones on dark.
function visibleOn(t, hex) {
  if (!hex) return t.textSubtle;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  if (t.name !== 'dark' || luminance >= 0.08) return hex;
  const mix = (c) => Math.round((c + (1 - c) * 0.45) * 255).toString(16).padStart(2, '0');
  return `#${mix(r)}${mix(g)}${mix(b)}`;
}

const number = new Intl.NumberFormat('en-US');
const month = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const formatMonth = (date) => (date ? month.format(new Date(`${date}T00:00:00Z`)) : '');
const percent = (share) => `${(share * 100).toFixed(1)}%`;

function card(m, t) {
  const W = 1200;
  const H = 320;
  const left = 56;
  const right = 656;
  const rightWidth = 1144 - right;

  const kpis = [
    { value: number.format(m.contributions), label: 'contributions' },
    { value: number.format(m.activeDays), label: 'active days' },
    { value: number.format(m.longestStreak), unit: m.longestStreak === 1 ? 'day' : 'days', label: 'longest streak' },
    { value: number.format(m.publicRepositories), label: 'public repos' },
  ]
    .map((k, i) => {
      const x = left + i * 136;
      const unit = k.unit
        ? `<tspan dx="6" font-size="18" font-weight="500" letter-spacing="0" fill="${t.textMuted}">${k.unit}</tspan>`
        : '';
      return `<text x="${x}" y="130" class="sans" font-size="44" font-weight="600" letter-spacing="-1" fill="${t.text}">${k.value}${unit}</text>
    <text x="${x}" y="160" class="sans" font-size="16" fill="${t.textMuted}">${k.label}</text>`;
    })
    .join('\n    ');

  // Contributions per week, oldest on the left.
  const chartWidth = 584 - left;
  const chartTop = 198;
  const chartHeight = 54;
  const slot = chartWidth / Math.max(m.weeks.length, 1);
  const barWidth = Math.max(2, Math.min(7, slot - 3.5));
  const peak = Math.max(...m.weeks, 1);
  const bars = m.weeks
    .map((count, i) => {
      const x = (left + i * slot + (slot - barWidth) / 2).toFixed(1);
      if (!count) {
        return `<rect x="${x}" y="${chartTop + chartHeight - 2}" width="${barWidth.toFixed(1)}" height="2" rx="1" fill="${t.border}"/>`;
      }
      const h = Math.max(4, (count / peak) * chartHeight);
      const opacity = (0.45 + 0.55 * (count / peak)).toFixed(2);
      return `<rect x="${x}" y="${(chartTop + chartHeight - h).toFixed(1)}" width="${barWidth.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="${t.accent}" fill-opacity="${opacity}"/>`;
    })
    .join('');

  // Language bar + legend (column-major, three rows).
  const gap = 3;
  const usable = rightWidth - gap * Math.max(m.languages.length - 1, 0);
  let cursor = right;
  const segments = m.languages
    .map((lang) => {
      const w = Math.max(2, lang.share * usable);
      const rect = `<rect x="${cursor.toFixed(1)}" y="96" width="${w.toFixed(1)}" height="10" fill="${visibleOn(t, lang.color)}"/>`;
      cursor += w + gap;
      return rect;
    })
    .join('');
  const legend = m.languages
    .map((lang, i) => {
      const x = right + Math.floor(i / 3) * 256;
      const y = 152 + (i % 3) * 40;
      return `<circle cx="${x + 6}" cy="${y - 6}" r="5.5" fill="${visibleOn(t, lang.color)}"/>
    <text x="${x + 22}" y="${y}" class="sans" font-size="17" fill="${t.text}">${esc(lang.name)}</text>
    <text x="${x + 232}" y="${y}" text-anchor="end" class="mono" font-size="15" fill="${t.textMuted}">${percent(lang.share)}</text>`;
    })
    .join('\n    ');

  const summary = `${m.contributions} contributions in the last year across ${m.activeDays} active days; longest streak ${m.longestStreak} days; ${m.publicRepositories} public repositories. Most-used languages: ${m.languages
    .map((l) => `${l.name} ${percent(l.share)}`)
    .join(', ')}.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
  <title id="title">GitHub activity</title>
  <desc id="desc">${esc(summary)}</desc>
  <defs>
    <clipPath id="frame"><rect width="${W}" height="${H}" rx="24"/></clipPath>
    <clipPath id="langBar"><rect x="${right}" y="96" width="${rightWidth}" height="10" rx="5"/></clipPath>
    <radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="1180" cy="340" r="520">
      <stop offset="0" stop-color="${t.glow}" stop-opacity="${(t.glowOpacity * 0.45).toFixed(3)}"/>
      <stop offset="1" stop-color="${t.glow}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="topEdge" gradientUnits="userSpaceOnUse" x1="200" y1="0" x2="1000" y2="0">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="0"/>
      <stop offset="0.5" stop-color="${t.accent}" stop-opacity="0.4"/>
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <style>
    .sans { font-family: ${FONT_SANS}; }
    .mono { font-family: ${FONT_MONO}; }
  </style>
  <g clip-path="url(#frame)">
    <rect width="${W}" height="${H}" fill="${t.bg}"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <path d="M200 0.75H1000" stroke="url(#topEdge)" stroke-width="1.5"/>

    <text x="${left}" y="62" class="mono" font-size="14" letter-spacing="2.6" fill="${t.accent}">ACTIVITY · LAST 12 MONTHS</text>
    ${kpis}
    ${bars}
    <text x="${left}" y="283" class="mono" font-size="13" fill="${t.textSubtle}">${formatMonth(m.from)}</text>
    <text x="584" y="283" text-anchor="end" class="mono" font-size="13" fill="${t.textSubtle}">${formatMonth(m.to)}</text>

    <path d="M620 48V272" stroke="${t.border}"/>

    <text x="${right}" y="62" class="mono" font-size="14" letter-spacing="2.6" fill="${t.accent}">MOST-USED LANGUAGES</text>
    <g clip-path="url(#langBar)">${segments}</g>
    ${legend}
    <text x="${right}" y="283" class="mono" font-size="13" fill="${t.textSubtle}">across public repositories · markup excluded</text>
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="23.5" fill="none" stroke="${t.border}"/>
</svg>
`;
}

const { values: args } = parseArgs({
  options: {
    user: { type: 'string', default: process.env.GITHUB_REPOSITORY_OWNER },
    out: { type: 'string', default: 'dist' },
    fixture: { type: 'string' },
  },
});

let profile;
if (args.fixture) {
  profile = JSON.parse(await readFile(args.fixture, 'utf8'));
} else {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('Set GITHUB_TOKEN, or pass --fixture to render from saved data.');
  if (!args.user) throw new Error('Pass --user <login> (defaults to GITHUB_REPOSITORY_OWNER in Actions).');
  profile = await fetchProfile(args.user, token);
}

const model = summarize(profile);
await mkdir(args.out, { recursive: true });
for (const t of Object.values(THEMES)) {
  await writeFile(join(args.out, `activity-${t.name}.svg`), card(model, t));
}
console.log(JSON.stringify({ ...model, weeks: `${model.weeks.length} weeks` }, null, 2));
