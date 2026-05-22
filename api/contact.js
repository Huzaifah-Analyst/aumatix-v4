const { Resend } = require('resend')

const resend = new Resend(process.env.RESEND_API_KEY)

module.exports = async function handler(req, res) {
  // CORS setup
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, service, message } = req.body

  if (!name || !email || !service || !message) {
    return res.status(400).json({ error: 'All fields (name, email, service, message) are required' })
  }

  try {
    const result = await resend.emails.send({
      from: 'Aumatix Contact Form <onboarding@resend.dev>',
      to: process.env.TO_EMAIL || 'aumatixsolutions@gmail.com',
      subject: `New Inquiry: ${service} — ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background-color: #efe9d8; color: #0e0d0a; border: 2.5px solid #0e0d0a; border-radius: 12px; overflow: hidden; box-shadow: 6px 6px 0px #0e0d0a;">
          <div style="background: #0e0d0a; padding: 24px; text-align: center; border-bottom: 2.5px solid #0e0d0a;">
            <h2 style="color: #efe9d8; margin: 0; font-family: sans-serif; font-size: 24px; font-weight: 800; letter-spacing: -0.04em;">Aumatix Solutions</h2>
            <p style="color: #ff3d6e; margin: 4px 0 0; font-family: monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;">New Project Inquiry filed</p>
          </div>
          <div style="padding: 24px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #3a3528; font-family: monospace; font-size: 11px; text-transform: uppercase; width: 120px;">Name</td>
                <td style="padding: 8px 0; color: #0e0d0a; font-weight: 700; font-size: 15px;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #3a3528; font-family: monospace; font-size: 11px; text-transform: uppercase;">Email</td>
                <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #ff3d6e; font-weight: 700; text-decoration: underline;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #3a3528; font-family: monospace; font-size: 11px; text-transform: uppercase;">Service</td>
                <td style="padding: 8px 0; color: #0e0d0a; font-weight: 700;">${service}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding-top: 16px; border-top: 1.5px dashed rgba(14,13,10,0.25);">
              <p style="color: #3a3528; font-family: monospace; font-size: 11px; text-transform: uppercase; margin: 0 0 8px;">Message</p>
              <p style="color: #0e0d0a; line-height: 1.6; white-space: pre-wrap; margin: 0; font-size: 14px;">${message}</p>
            </div>
            <div style="margin-top: 24px; padding: 12px 16px; background: #c8ff2a; border: 2px solid #0e0d0a; border-radius: 8px; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #0e0d0a; font-weight: 700; font-family: monospace; text-transform: uppercase; letter-spacing: 0.05em;">
                Reply directly to this email to contact ${name}
              </p>
            </div>
          </div>
        </div>
      `,
    })

    console.log('Resend email dispatched:', result)
    res.status(200).json({ success: true })
  } catch (err) {
    console.error('Resend execution error:', err)
    res.status(500).json({ error: err.message || 'Failed to dispatch email via Resend' })
  }
}
