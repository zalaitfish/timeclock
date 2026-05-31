const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzjwVfD1RWXTQYxLnM9K4smlc1-qBotQeRXvrMfZX1FCZXa2x_aTNH-s7auNssW9xz1jQ/exec';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);

    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: body,
      redirect: 'follow',
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { status: 'error', message: text };
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ status: 'error', message: err.message });
  }
}
