import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export interface SendLetterNotificationParams {
  recipientEmail: string
  recipientName: string
  senderName?: string
}

export async function sendLetterNotification({
  recipientEmail,
  recipientName,
  senderName = 'Someone',
}: SendLetterNotificationParams) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  try {
    const { data, error } = await resend.emails.send({
      from: 'Farewell Letters <onboarding@resend.dev>', // Replace with your domain
      to: recipientEmail,
      subject: '✉️ You have a letter waiting for you',
      html: generateEmailHTML({
        recipientName,
        senderName,
        appUrl,
      }),
    })

    if (error) {
      throw error
    }

    return { success: true, messageId: data?.id }
  } catch (error) {
    console.error('Failed to send email:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }
  }
}

function generateEmailHTML({
  recipientName,
  senderName,
  appUrl,
}: {
  recipientName: string
  senderName: string
  appUrl: string
}) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>You have a letter</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica', sans-serif;
            line-height: 1.6;
            color: #3E3E3E;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #FAF9F6;
          }
          .container {
            background: #FFFFFF;
            border: 1px solid #E5E1DA;
            border-radius: 8px;
            padding: 40px;
            text-align: center;
          }
          .letter-icon {
            font-size: 64px;
            margin-bottom: 20px;
          }
          h1 {
            font-size: 24px;
            margin-bottom: 16px;
            color: #3E3E3E;
            font-weight: 600;
          }
          p {
            font-size: 16px;
            color: #3E3E3E;
            margin-bottom: 24px;
            line-height: 1.8;
          }
          .button {
            display: inline-block;
            background: #8B7355;
            color: #FFFFFF;
            padding: 14px 32px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 500;
            margin: 16px 0;
          }
          .footer {
            margin-top: 32px;
            font-size: 14px;
            color: #8B7355;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="letter-icon">✉️</div>
          <h1>Hello ${recipientName},</h1>
          <p>You have a letter waiting for you.</p>
          <p>Sign in with your email address to read it.</p>
          <a href="${appUrl}/postbox" class="button">View Your Letter</a>
          <p class="footer">
            This email was sent because someone sent you a farewell letter.
          </p>
        </div>
      </body>
    </html>
  `
}

export async function sendBulkLetterNotifications(
  letters: SendLetterNotificationParams[]
) {
  const results = await Promise.allSettled(
    letters.map(letter => sendLetterNotification(letter))
  )

  return results.map((result, index) => ({
    email: letters[index].recipientEmail,
    success: result.status === 'fulfilled' && result.value.success,
    messageId: result.status === 'fulfilled' ? result.value.messageId : null,
    error: result.status === 'rejected' ? result.reason :
           result.status === 'fulfilled' && !result.value.success ?
           result.value.error : null,
  }))
}
