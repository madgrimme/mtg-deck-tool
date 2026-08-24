// Vercel serverless function: proxies requests to Anthropic's API.
// The browser calls /api/generate; this function reads ANTHROPIC_API_KEY from
// environment variables and forwards to api.anthropic.com. Key never touches
// the client.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'Server misconfiguration: ANTHROPIC_API_KEY not set in Vercel environment variables.'
    });
  }

  try {
    const anthropicResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(req.body),
    });

    const data = await anthropicResponse.json();

    if (!anthropicResponse.ok) {
      console.error('Anthropic API error:', anthropicResponse.status, data);
      return res.status(anthropicResponse.status).json({
        error: data.error?.message || `Anthropic API returned ${anthropicResponse.status}`,
        details: data
      });
    }

    return res.status(200).json(data);
  } catch (err) {
    console.error('Proxy error:', err);
    return res.status(500).json({ error: 'Proxy failed: ' + err.message });
  }
}

// Vercel-specific: allow larger request bodies (card pool payload can be big)
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
  maxDuration: 60,  // Hobby plan cap; production plans allow up to 300s
};
