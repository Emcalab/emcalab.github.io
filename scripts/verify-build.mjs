import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const distDir = path.resolve(process.cwd(), 'dist');

const requiredFiles = [
  'index.html',
  'robots.txt',
  'app-ads.txt',
  'rss.xml',
  'sitemap-index.xml',
  'apps/index.html',
  'apps/peakshot/index.html',
  'apps/peakshot/releases/index.html',
  'apps/peakshot/releases/v0.2.1/index.html',
  'apps/peakshot/releases/v0.2.0/index.html',
  'apps/peakshot/releases/v0.1.0/index.html',
  'apps/peakshot/privacy/index.html',
  'apps/peakshot/support/index.html',
  'apps/dasfolio/index.html',
  'apps/dasfolio/releases/index.html',
  'apps/dasfolio/releases/v1.2.1/index.html',
  'apps/dasfolio/releases/v1.2.0/index.html',
  'apps/dasfolio/releases/v0.2.1/index.html',
  'apps/dasfolio/releases/v0.2.0/index.html',
  'apps/dasfolio/releases/v0.1.1/index.html',
  'apps/dasfolio/releases/v0.1.0/index.html',
  'apps/dasfolio/privacy/index.html',
  'apps/dasfolio/support/index.html',
  'apps/velo/index.html',
  'apps/velo/releases/index.html',
  'apps/velo/releases/v1.1.0/index.html',
  'apps/velo/releases/v1.0.0/index.html',
  'apps/velo/privacy/index.html',
  'apps/velo/support/index.html',
  'images/velo/card_07_space_map.jpg',
  'downloads/velo/Velo-1.1.0-universal.dmg',
  'downloads/velo/SHA256SUMS.txt',
  'apps/agentbaro/index.html',
  'apps/agentbaro/releases/index.html',
  'apps/agentbaro/releases/v1.0.2/index.html',
  'apps/agentbaro/releases/v1.0.1/index.html',
  'apps/agentbaro/releases/v1.0.0/index.html',
  'apps/agentbaro/privacy/index.html',
  'apps/agentbaro/support/index.html',
  'apps/globeroll/index.html',
  'apps/globeroll/releases/index.html',
  'apps/globeroll/releases/v0.1.0/index.html',
  'apps/globeroll/privacy/index.html',
  'apps/globeroll/support/index.html',
  'images/globeroll/feature_banner.png',
  'apps/baywatch/index.html',
  'apps/baywatch/releases/index.html',
  'apps/baywatch/releases/v0.1.0/index.html',
  'apps/baywatch/privacy/index.html',
  'apps/baywatch/support/index.html',
  'images/baywatch/icon.png',
  'notices/index.html',
];

for (const rel of requiredFiles) {
  const full = path.join(distDir, rel);
  assert.ok(fs.existsSync(full), `Missing expected build artifact: ${rel}`);
}

const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
assert.ok(homeHtml.includes('application/ld+json'), 'Home page missing JSON-LD');
assert.ok(homeHtml.includes('rel="canonical"'), 'Home page missing canonical URL');
assert.ok(homeHtml.includes('property="og:image"'), 'Home page missing og:image');
for (const appName of ['PeakShot', 'GlobeRoll', 'Dasfolio', 'Velo', 'AgentBaro', 'BayWatch']) {
  assert.ok(homeHtml.includes(appName), `Home page missing featured app: ${appName}`);
}

const appVersionExpectations = [
  ['apps/peakshot/index.html', 'v0.2.1'],
  ['apps/globeroll/index.html', 'v0.1.0'],
  ['apps/dasfolio/index.html', 'v1.2.1'],
  ['apps/velo/index.html', 'v1.1.0'],
  ['apps/agentbaro/index.html', 'v1.0.2'],
  ['apps/baywatch/index.html', 'v0.1.0'],
];

for (const [page, version] of appVersionExpectations) {
  const html = fs.readFileSync(path.join(distDir, page), 'utf8');
  assert.ok(html.includes('SoftwareApplication'), `${page} missing SoftwareApplication JSON-LD`);
  assert.ok(html.includes(version), `${page} missing latest version ${version}`);
}

for (const [page, expectedLink] of [
  ['apps/velo/index.html', 'Velo-1.1.0-universal.dmg'],
  ['apps/agentbaro/index.html', 'AgentBaro-0.1.0-macOS-adhoc.dmg'],
  ['apps/baywatch/index.html', 'BayWatch-0.1.0-macOS.dmg'],
  ['apps/dasfolio/index.html', 'Dasfolio-1.2.1-macos-arm64.dmg'],
  ['apps/peakshot/index.html', 'https://m.onestore.co.kr/v2/ko-kr/app/0001016442'],
]) {
  const html = fs.readFileSync(path.join(distDir, page), 'utf8');
  assert.ok(html.includes(expectedLink), `${page} missing expected link: ${expectedLink}`);
}

const dasfolioPage = fs.readFileSync(path.join(distDir, 'apps/dasfolio/index.html'), 'utf8');
for (let i = 1; i <= 9; i++) {
  assert.ok(dasfolioPage.includes(`card_0${i}_`), `Dasfolio page missing card_0${i}`);
}
for (let i = 1; i <= 5; i++) {
  assert.ok(dasfolioPage.includes(`mobile_0${i}_`), `Dasfolio page missing mobile_0${i}`);
}

const veloPage = fs.readFileSync(path.join(distDir, 'apps/velo/index.html'), 'utf8');
for (let i = 1; i <= 7; i++) {
  assert.ok(veloPage.includes(`card_0${i}_`), `Velo page missing card_0${i}`);
}

const globerollPage = fs.readFileSync(path.join(distDir, 'apps/globeroll/index.html'), 'utf8');
for (let i = 1; i <= 6; i++) {
  assert.ok(globerollPage.includes(`mobile_0${i}_`), `GlobeRoll page missing mobile_0${i}`);
}

for (const app of ['peakshot', 'globeroll', 'dasfolio', 'velo', 'agentbaro', 'baywatch']) {
  const relHtml = fs.readFileSync(path.join(distDir, `apps/${app}/releases/index.html`), 'utf8');
  assert.ok(relHtml.includes('class="prose"'), `${app} releases page missing rendered prose body`);
}

const rssXml = fs.readFileSync(path.join(distDir, 'rss.xml'), 'utf8');
for (const label of ['PeakShot v0.2.1', 'GlobeRoll v0.1.0', 'Dasfolio v1.2.1', 'Velo v1.1.0', 'AgentBaro v1.0.2', 'BayWatch v0.1.0']) {
  assert.ok(rssXml.includes(label), `RSS feed missing expected item: ${label}`);
}

const robotsTxt = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
assert.ok(robotsTxt.includes('Sitemap: https://emcalab.github.io/sitemap-index.xml'), 'robots.txt missing sitemap pointer');

function walkTextFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkTextFiles(full));
    } else if (/\.(html|xml|txt)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

for (const file of walkTextFiles(distDir)) {
  const content = fs.readFileSync(file, 'utf8');
  assert.ok(!/\/Users\/[A-Za-z0-9._-]+\//.test(content), `Local path leaked in ${file}`);
}

console.log(`[verify-build] OK — ${requiredFiles.length} core routes/SEO files verified across 6 apps, zero PII leaks.`);
