const Item = require('../models/item.model');

const origin = 'https://bidkar.in';
const core = ['/', '/auctions', '/how-it-works', '/contact', '/sitemap',
  '/legal/terms', '/legal/privacy', '/legal/tax-info', '/legal/it-act'];

exports.getSitemapXml = async (req, res) => {
  try {
    // Match the public catalogue. Only include sellers with public inventory.
    const items = await Item.find({ status: 'ACTIVE', endTime: { $gt: new Date() } })
      .select('_id sellerId updatedAt')
      .sort({ endTime: 1 })
      .limit(50000 - core.length)
      .lean();

    const entries = core.map(path => ({ path }));
    const sellers = new Set();
    for (const item of items) {
      entries.push({ path: `/auction/${item._id}`, modified: item.updatedAt });
      if (item.sellerId) sellers.add(String(item.sellerId));
    }
    for (const id of sellers) {
      if (entries.length >= 50000) break;
      entries.push({ path: `/seller/${id}` });
    }

    // Paths contain only fixed route names and MongoDB ObjectIds.
    const urls = entries.map(({ path, modified }) => {
      const date = modified ? `<lastmod>${modified.toISOString()}</lastmod>` : '';
      return `  <url><loc>${origin}${path}</loc>${date}</url>`;
    });
    res.header('Content-Type', 'application/xml; charset=utf-8');
    res.header('Cache-Control', 'public, max-age=60, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`);
  } catch (error) {
    console.error('Error generating sitemap.xml:', error);
    res.header('Cache-Control', 'no-store');
    return res.status(503).send('Sitemap temporarily unavailable');
  }
};
