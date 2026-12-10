import nodemailer from 'nodemailer'

const MAX_BODY_BYTES = 10_000

const reply = (status, body) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

// Removes line breaks and control characters (blocks email header injection).
const oneLine = (value) => value.replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, ' ').trim()

export default async (req) => {
  if (req.method !== 'POST') return reply(405, { error: 'Method not allowed' })

  // Only accept requests coming from this website.
  const origin = req.headers.get('origin')
  if (!origin || origin !== new URL(req.url).origin) return reply(403, { error: 'Forbidden' })

  if (!req.headers.get('content-type')?.startsWith('application/json')) {
    return reply(415, { error: 'Unsupported content type' })
  }

  let data
  try {
    const raw = await req.text()
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return reply(413, { error: 'Message is too large' })
    data = JSON.parse(raw)
  } catch {
    return reply(400, { error: 'Invalid request' })
  }

  const text = (value) => (typeof value === 'string' ? value.trim() : '')

  // Honeypot filled = bot. Pretend success and send nothing.
  if (text(data?.website)) return reply(200, { ok: true })

  const name = oneLine(text(data?.name))
  const mobile = text(data?.mobile)
  const message = text(data?.message)

  if (name.length < 2 || name.length > 80) return reply(400, { error: 'Please enter your name.' })
  if (!/^[0-9+ -]{10,16}$/.test(mobile)) return reply(400, { error: 'Please enter a valid mobile number.' })
  if (message.length < 5 || message.length > 2000) return reply(400, { error: 'Message must be 5 to 2000 characters.' })

  const { SMTP_HOST, SMTP_PORT = '465', SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Missing SMTP environment variables')
    return reply(500, { error: 'Could not send your enquiry. Please call us.' })
  }

  const port = Number(SMTP_PORT)
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: true, // never send the password without encryption
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  })

  try {
    // Plain text only, so visitor input can never run as HTML.
    await transporter.sendMail({
      from: { name: 'Website Enquiry', address: SMTP_USER },
      to: CONTACT_TO || SMTP_USER,
      subject: `New enquiry from ${name}`,
      text: `Name: ${name}\nMobile: ${mobile}\n\nMessage:\n${message}`,
    })
    return reply(200, { ok: true })
  } catch (error) {
    console.error('SMTP send failed:', error.code, error.responseCode)
    return reply(502, { error: 'Could not send your enquiry. Please call us.' })
  }
}

export const config = {
  path: '/api/contact',
  // 5 requests per minute for each visitor IP
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
}
