/*
  Placeholder API endpoint for creating a Bold payment session.
  You must implement Bold's server-side creation according to their docs and store API key
  as an environment variable (e.g., process.env.BOLD_API_KEY).

  This endpoint must NOT accept raw card numbers. Use Bold's secure tools (checkout or hosted pages).
*/
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  // receive { amount, currency, metadata } from body
  const { amount } = req.body || {}
  if (!amount) return res.status(400).json({ error: 'amount required' })
  // TODO: call Bold API with server-side secret key
  return res.status(200).json({ message: 'Endpoint placeholder. Implement Bold API call here.' })
}
