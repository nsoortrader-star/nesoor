// Vercel function: returns the real member count of the public Telegram channel.
module.exports = async (req, res) => {
  try {
    const r = await fetch('https://t.me/elhoot2222', { signal: AbortSignal.timeout(6000) });
    const m = (await r.text()).match(/tgme_page_extra">\s*([\d\s\u00a0]+?)\s*(?:subscribers|members)/);
    if (!m) throw new Error('count not found');
    res.setHeader('Cache-Control', 'public, s-maxage=25, stale-while-revalidate=30');
    res.status(200).json({ count: Number(m[1].replace(/\D/g, '')) });
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: 'unavailable' });
  }
};
