/**
 * Custom GitHub Streak Stats Generator (Dual-Theme: Architectural Obsidian Dark & Warm Ivory Light)
 * Fetches contribution data from GitHub GraphQL API and generates paired SVGs.
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const USERNAME = process.env.GITHUB_USER || 'vickyymosafan';
const TOKEN = process.env.GITHUB_TOKEN;
const OUTPUT_DIR = process.env.OUTPUT_DIR || 'dist';

const THEMES = {
  dark: {
    background: '#0e121b',
    border: '#252e40',
    divider: '#252e40',
    title: '#f5a623',
    stat: '#f5f6f8',
    label: '#cbd3de',
    date: '#96a3b5',
    ring: '#f5a623',
    ringBg: '#252e40',
    accent: '#38bdf8',
    highlight: '#fb923c',
  },
  light: {
    background: '#f8f6f0',
    border: '#d4cec1',
    divider: '#d4cec1',
    title: '#9a3412',
    stat: '#0e131b',
    label: '#283240',
    date: '#4b5768',
    ring: '#9a3412',
    ringBg: '#e2ddd1',
    accent: '#0369a1',
    highlight: '#b45309',
  },
};

/**
 * Fetch contribution data from GitHub GraphQL API
 */
async function fetchContributions(username, token) {
  const query = `
    query($username: String!) {
      user(login: $username) {
        createdAt
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
              }
            }
          }
        }
      }
    }
  `;

  const response = await new Promise((resolve, reject) => {
    const data = JSON.stringify({ query, variables: { username } });
    const options = {
      hostname: 'api.github.com',
      path: '/graphql',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        'User-Agent': 'GitHub-Streak-Stats-Generator',
      },
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch {
          reject(new Error('Failed to parse GitHub GraphQL response'));
        }
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });

  if (response.errors) {
    throw new Error(response.errors[0].message);
  }

  return response.data.user;
}

/**
 * Calculate streak statistics from contribution data
 */
function calculateStreaks(userData) {
  const calendar = userData.contributionsCollection.contributionCalendar;
  const totalContributions = calendar.totalContributions;

  const allDays = calendar.weeks
    .flatMap((week) => week.contributionDays)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const today = new Date().toISOString().split('T')[0];

  let currentStreak = 0;
  let currentStreakStart = null;
  let currentStreakEnd = null;
  let startIndex = 0;

  if (allDays[0]?.date === today && allDays[0]?.contributionCount === 0) {
    startIndex = 1;
  }

  for (let i = startIndex; i < allDays.length; i += 1) {
    const day = allDays[i];
    if (day.contributionCount > 0) {
      if (currentStreak === 0) {
        currentStreakEnd = day.date;
      }
      currentStreak += 1;
      currentStreakStart = day.date;
    } else {
      break;
    }
  }

  let longestStreak = 0;
  let longestStreakStart = null;
  let longestStreakEnd = null;
  let tempStreak = 0;
  let tempStart = null;
  let tempEnd = null;

  const sortedDays = [...allDays].reverse();

  for (const day of sortedDays) {
    if (day.contributionCount > 0) {
      if (tempStreak === 0) {
        tempStart = day.date;
      }
      tempStreak += 1;
      tempEnd = day.date;
    } else {
      if (tempStreak > longestStreak) {
        longestStreak = tempStreak;
        longestStreakStart = tempStart;
        longestStreakEnd = tempEnd;
      }
      tempStreak = 0;
    }
  }

  if (tempStreak > longestStreak) {
    longestStreak = tempStreak;
    longestStreakStart = tempStart;
    longestStreakEnd = tempEnd;
  }

  const createdAt = new Date(userData.createdAt);
  const createdAtStr = formatDate(createdAt);

  return {
    totalContributions,
    totalRange: `${createdAtStr} - Present`,
    currentStreak,
    currentStreakStart: currentStreakStart ? formatDate(new Date(currentStreakStart)) : 'N/A',
    currentStreakEnd: currentStreakEnd ? formatDate(new Date(currentStreakEnd)) : 'N/A',
    longestStreak,
    longestStreakStart: longestStreakStart ? formatDate(new Date(longestStreakStart)) : 'N/A',
    longestStreakEnd: longestStreakEnd ? formatDate(new Date(longestStreakEnd)) : 'N/A',
  };
}

function formatDate(date) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

/**
 * Generate SVG string matching the DESIGN.md semantic palette
 */
function generateSVG(stats, themeName) {
  const t = THEMES[themeName];
  const width = 495;
  const height = 195;
  const ringRadius = 38;
  const ringStroke = 5.5;
  const circumference = 2 * Math.PI * ringRadius;
  const maxStreak = 365;
  const progress = Math.min(stats.currentStreak / maxStreak, 1);
  const dashOffset = (circumference * (1 - progress)).toFixed(2);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="GitHub Streak Stats">
  <style>
    .title { font: 700 13px 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; fill: ${t.title}; letter-spacing: 0.8px; }
    .stat { font: 800 26px 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif; fill: ${t.stat}; }
    .stat-accent { font: 800 26px 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif; fill: ${t.ring}; }
    .label { font: 600 11.5px 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif; fill: ${t.label}; }
    .date { font: 400 10px 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace; fill: ${t.date}; }
  </style>

  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="12" fill="${t.background}" stroke="${t.border}" stroke-width="1.5"/>

  <text x="${width / 2}" y="28" class="title" text-anchor="middle">CONTRIBUTION STREAK</text>

  <line x1="165" y1="48" x2="165" y2="174" stroke="${t.divider}" stroke-width="1"/>
  <line x1="330" y1="48" x2="330" y2="174" stroke="${t.divider}" stroke-width="1"/>

  <g transform="translate(82.5, 108)">
    <text x="0" y="-8" class="stat" text-anchor="middle">${stats.totalContributions}</text>
    <text x="0" y="18" class="label" text-anchor="middle">Total Contributions</text>
    <text x="0" y="38" class="date" text-anchor="middle">${stats.totalRange}</text>
  </g>

  <g transform="translate(247.5, 102)">
    <circle cx="0" cy="-6" r="${ringRadius}" fill="none" stroke="${t.ringBg}" stroke-width="${ringStroke}"/>
    <circle cx="0" cy="-6" r="${ringRadius}" fill="none" stroke="${t.ring}" stroke-width="${ringStroke}"
      stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${dashOffset}"
      stroke-linecap="round" transform="rotate(-90 0 -6)"/>
    <text x="0" y="3" class="stat-accent" text-anchor="middle">${stats.currentStreak}</text>
    <text x="0" y="52" class="label" text-anchor="middle">Current Streak</text>
    <text x="0" y="70" class="date" text-anchor="middle">${stats.currentStreakStart} - ${stats.currentStreakEnd}</text>
  </g>

  <g transform="translate(412.5, 108)">
    <text x="0" y="-8" class="stat" text-anchor="middle">${stats.longestStreak}</text>
    <text x="0" y="18" class="label" text-anchor="middle">Longest Streak</text>
    <text x="0" y="38" class="date" text-anchor="middle">${stats.longestStreakStart} - ${stats.longestStreakEnd}</text>
  </g>
</svg>`;
}

async function main() {
  console.log(`Generating dual-theme streak stats for ${USERNAME}...`);

  if (!TOKEN) {
    throw new Error('GITHUB_TOKEN is required');
  }

  const userData = await fetchContributions(USERNAME, TOKEN);
  const stats = calculateStreaks(userData);
  console.log('Stats:', stats);

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const darkSvg = generateSVG(stats, 'dark');
  const lightSvg = generateSVG(stats, 'light');

  fs.writeFileSync(path.join(OUTPUT_DIR, 'github-streak.svg'), darkSvg);
  fs.writeFileSync(path.join(OUTPUT_DIR, 'github-streak-dark.svg'), darkSvg);
  fs.writeFileSync(path.join(OUTPUT_DIR, 'github-streak-light.svg'), lightSvg);

  console.log(`Saved github-streak.svg, github-streak-dark.svg, and github-streak-light.svg to ${OUTPUT_DIR}`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error('Error:', err.message);
    process.exit(1);
  });
}

module.exports = { calculateStreaks, generateSVG };
