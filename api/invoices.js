// Optional cloud backup for Manash Fabrics invoices.
// Deploy on Vercel with a Blob store attached (BLOB_READ_WRITE_TOKEN env var).
// The app works fully offline without this — it only enables syncing
// invoices across devices when a private "sync code" is set in Settings.

const { put, list } = require('@vercel/blob');

function blobPath(code) {
  const safe = String(code).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  if (!safe) throw new Error('invalid code');
  return `manash-invoices/${safe}.json`;
}

module.exports = async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const code = req.query.code;
      if (!code) return res.status(400).json({ error: 'code is required' });
      const path = blobPath(code);
      const { blobs } = await list({ prefix: path });
      const match = blobs.find((b) => b.pathname === path);
      if (!match) return res.status(200).json({ invoices: [] });
      const data = await fetch(match.url).then((r) => r.json());
      return res.status(200).json({ invoices: data.invoices || [] });
    }

    if (req.method === 'POST') {
      const { code, invoices } = req.body || {};
      if (!code) return res.status(400).json({ error: 'code is required' });
      if (!Array.isArray(invoices)) return res.status(400).json({ error: 'invoices must be an array' });
      const path = blobPath(code);
      await put(path, JSON.stringify({ invoices, updatedAt: new Date().toISOString() }), {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/json',
      });
      return res.status(200).json({ ok: true, count: invoices.length });
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'method not allowed' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'server error' });
  }
};
