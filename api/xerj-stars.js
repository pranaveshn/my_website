const XERJ_STARS_URL = 'https://hub.xerj.org/api/hub-stars?kind=contributor'
const CONTRIBUTOR_ID = 'pranavesh-n'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const upstream = await fetch(XERJ_STARS_URL, {
      signal: AbortSignal.timeout(5000),
      headers: { Accept: 'application/json' },
    })

    if (!upstream.ok) {
      return res.status(502).json({ error: 'Upstream unavailable' })
    }

    const data = await upstream.json()
    const rawCount = data?.counts?.[CONTRIBUTOR_ID]
    const stars = typeof rawCount === 'number' && Number.isFinite(rawCount) ? rawCount : 0

    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
    return res.status(200).json({ stars })
  } catch {
    return res.status(502).json({ error: 'Failed to fetch hub stars' })
  }
}
