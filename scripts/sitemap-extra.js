'use strict';

const fs = require('fs');
const path = require('path');

hexo.extend.filter.register('after_generate', function () {
  const sitemapPath = path.join(hexo.public_dir, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) return;

  let xml = fs.readFileSync(sitemapPath, 'utf8');
  const siteUrl = (hexo.config.url || 'https://2027jichangtj.vip').replace(/\/$/, '');
  const nowIso = '2026-12-07T04:00:00.000Z';

  const extraUrls = [];
  try {
    const matrix = JSON.parse(fs.readFileSync(path.join(hexo.base_dir, 'src', 'data', 'matrix-pages.json'), 'utf8'));
    ['best', 'guides', 'wiki', 'help'].forEach((dir) => {
      (matrix[dir] || []).forEach((item) => {
        extraUrls.push(`${siteUrl}/${dir}/${item.slug}.html`);
      });
    });
    const services = JSON.parse(fs.readFileSync(path.join(hexo.base_dir, 'src', 'data', 'services.json'), 'utf8'));
    (services.services || []).forEach((s) => {
      extraUrls.push(`${siteUrl}/brands/${s.id}/`);
    });
    extraUrls.push(`${siteUrl}/methodology.html`);
  } catch (e) {
    return;
  }

  const additions = extraUrls
    .filter((u) => xml.indexOf(u) === -1)
    .map((u) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${nowIso}</lastmod>\n  </url>`)
    .join('\n');

  if (additions) {
    xml = xml.replace('</urlset>', `${additions}\n</urlset>`);
    fs.writeFileSync(sitemapPath, xml, 'utf8');
  }
});
