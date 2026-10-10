import { Resend } from 'resend';

const RECIPIENT_EMAIL = 'engr.jeremiah.m@gmail.com';

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, subject, message } = body as Record<string, unknown>;

    // Validate inputs
    if (typeof email !== 'string' || typeof subject !== 'string' || typeof message !== 'string' || !email.trim() || !subject.trim() || !message.trim()) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (email.length > 254 || subject.length > 160 || message.length > 5000) {
      return Response.json({ error: 'Message is too long' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return Response.json({ error: 'Contact form is temporarily unavailable. Please email me directly.' }, { status: 503 });
    }

    const resend = new Resend(apiKey);
    const safeEmail = escapeHtml(email.trim());
    const safeSubject = escapeHtml(subject.trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br />");

    // Send email to yourself with the visitor's information
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: RECIPIENT_EMAIL,
      replyTo: email.trim(),
      subject: `Message from Portfolio: ${subject.trim()}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
            
            <!-- Header -->
            <div style="background: #0f172a; padding: 24px 32px;">
            <p style="margin: 0; color: #94a3b8; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase;">New Message</p>
            <h1 style="margin: 4px 0 0; color: #ffffff; font-size: 20px; font-weight: 600;">Portfolio Contact</h1>
            </div>

            <!-- Meta -->
            <div style="padding: 24px 32px; border-bottom: 1px solid #e5e7eb; background: #f8fafc;">
            <table style="width: 100%; border-collapse: collapse;">
                <tr>
                <td style="padding: 6px 0; color: #64748b; font-size: 13px; width: 80px;">From</td>
                <td style="padding: 6px 0; color: #0f172a; font-size: 13px; font-weight: 600;">${safeEmail}</td>
                </tr>
                <tr>
                <td style="padding: 6px 0; color: #64748b; font-size: 13px;">Subject</td>
                <td style="padding: 6px 0; color: #0f172a; font-size: 13px; font-weight: 600;">${safeSubject}</td>
                </tr>
            </table>
            </div>

            <!-- Body -->
            <div style="padding: 32px;">
            <p style="margin: 0 0 12px; color: #64748b; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;">Message</p>
            <p style="margin: 0; color: #1e293b; font-size: 15px; line-height: 1.7;">${safeMessage}</p>
            </div>

            <!-- Footer -->
            <div style="padding: 16px 32px; background: #f8fafc; border-top: 1px solid #e5e7eb;">
            <p style="margin: 0; color: #94a3b8; font-size: 12px;">Sent via your portfolio contact form</p>
            </div>

        </div>
        `,
    });

    if (error) {
      console.error('Resend error:', error);
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json(
      { success: true, message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('API error:', error);
    return Response.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
