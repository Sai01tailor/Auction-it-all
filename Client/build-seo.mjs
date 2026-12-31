import { answers, guidePath, guideSchema } from './src/auctionGuide.js';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pages } from './src/seoPages.js';

const origin = 'https://bidkar.in';
const home = readFileSync('dist/index.html', 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const links = Object.entries(pages).map(([path, [name]]) =>
  `<li><a href="${path}">${escape(name)}</a></li>`).join('');
// Preserve Vite's hashed entrypoint, preloads, CSS and site-wide metadata.
const shell = home
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
  .replace(/<link rel="canonical"[^>]*>|<meta\s+(?:name="(?:keywords|description|twitter:[^"]+)"|property="og:[^"]+")[^>]*>/g, '')
  .replace(/<div id="root">[\s\S]*<\/div>/, '<div id="root"></div>');
if (!shell.includes('<div id="root"></div>') || !shell.includes('type="module"')) throw Error('Unexpected Vite HTML');

function render(path, name, summary) {
  const title = escape(name + ' | BidKar.in');
  const desc = escape(summary);
  const content = path === guidePath ? answers.map(({ id, question, answer, link, label }) =>
    `<section id="${id}"><h2>${escape(question)}</h2><p>${escape(answer)}</p>
       <a href="${escape(link)}">${escape(label)}</a></section>`).join("") : "";
  const schema = path === guidePath
    ? `<script type="application/ld+json" data-seo-route-ld="true">${JSON.stringify(guideSchema).replaceAll("<", "\\u003c")}</script>`
    : "";
  const tags = path ? `
    <link rel="canonical" href="${origin}${path}">
    <meta name="description" content="${desc}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${origin}${path}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${desc}">
    <meta property="og:image" content="${origin}/hero/gavel.jpg">
    <meta name="twitter:card" content="summary_large_image">` : '';
  return shell.replace(/<title>.*?<\/title>/, `<title>${title}</title>${tags}${schema}`)
    .replace('<div id="root"></div>', `<div id="root">
      <main style="max-width:48rem;margin:4rem auto;padding:1rem;font:18px/1.6 system-ui;color:#002366">
        <a href="/">BidKar.in</a><h1>${escape(name)}</h1><p>${desc}</p>
        ${content}
        <nav><ul>${links}</ul></nav>
      </main></div>`);
}
mkdirSync('dist/legal', { recursive: true });
for (const [path, data] of Object.entries(pages)) {
  writeFileSync('dist' + path + '.html', render(path, ...data));
}
writeFileSync('dist/app.html', render(null, 'Online Auctions', 'Loading BidKar…'));
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
for (const path of ['/', ...Object.keys(pages)]) {
  if (!sitemap.includes(`<loc>${origin}${path}</loc>`)) throw Error('Missing sitemap entry ' + path);
}
