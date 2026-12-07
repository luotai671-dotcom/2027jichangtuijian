'use strict';

hexo.extend.filter.register('after_render:html', function (str, data) {
  if (!data || !data.path) return str;
  const parts = data.path.replace(/\\/g, '/').split('/').filter(Boolean);
  const depth = Math.max(0, parts.length - 1);
  const prefix = depth === 0 ? '' : '../'.repeat(depth);

  // Convert root-relative asset URLs so both HTTP and file:// work seamlessly
  let out = str
    .replace(/(href|src)="\/(css|js|images|data|pagefind)\//g, `$1="${prefix}$2/`)
    .replace(/href="\/(index\.html|methodology\.html|sitemap\.xml|llms\.txt|(?:best|guides|wiki|help)\/[^"]+\.html|recommend\/|ranking\/|compare\/|reviews\/|tutorial\/|topics\/|nav\/|tools\/|search\/|sitemap-html\/|seo-matrix\/|about\/|archives\/|brands\/[^"]+\/|categories\/[^"]+\/|tags\/[^"]+\/)"/g, function (_, p1) {
      if (p1.endsWith('/')) return `href="${prefix}${p1}index.html"`;
      return `href="${prefix}${p1}"`;
    })
    .replace(/href="\/(go\.html\?[^"]+)"/g, `href="${prefix}$1"`)
    .replace(/href="\/(\d{4}\/\d{2}\/\d{2}\/[^"]+\/)"/g, `href="${prefix}$1index.html"`)
    .replace(/href="\/"/g, `href="${prefix}index.html"`)
    .replace(/<a([^>]*href="[^"]*go\.html\?id=[^"]*"[^>]*)>/gi, function (_, attrs) {
      const updated = attrs
        .replace(/\s*target="[^"]*"/gi, '')
        .replace(/\s*rel="[^"]*"/gi, '');
      return `<a${updated} target="_blank" rel="nofollow sponsored noopener noreferrer">`;
    });

  return out;
});
