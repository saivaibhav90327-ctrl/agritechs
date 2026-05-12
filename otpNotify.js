/**
 * Sends OTP to a registered Indian mobile via Twilio SMS and/or WhatsApp.
 * Set TWILIO_* and AGRO_OTP_CHANNEL in .env — see .env.example
 */

function otpMessage(otp) {
  return `Your AgroSphere login OTP is ${otp}. Valid for 10 minutes. Do not share it with anyone.`;
}

async function twilioPost(accountSid, authToken, params) {
  const auth = Buffer.from(`${accountSid}:${authToken}`).toString('base64');
  const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
  const body = new URLSearchParams(params);
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Twilio error ${res.status}: ${text}`);
  }
  return res.json();
}

/**
 * @param {string} phone10 - 10-digit Indian mobile without country code
 * @param {string} otp - 6-digit code
 * @returns {Promise<{ demo: boolean, channels?: string[], error?: string }>}
 */
async function sendOtpToPhone(phone10, otp) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const channel = (process.env.AGRO_OTP_CHANNEL || 'sms').toLowerCase();
  const msg = otpMessage(otp);
  const toNational = `+91${phone10}`;

  if (!sid || !token) {
    return { demo: true, channels: [], message: 'Twilio not configured — using demo mode' };
  }

  const sent = [];
  const errors = [];

  if (channel === 'sms' || channel === 'both') {
    const from = process.env.TWILIO_SMS_FROM;
    if (!from) {
      errors.push('TWILIO_SMS_FROM missing for SMS');
    } else {
      try {
        await twilioPost(sid, token, {
          To: toNational,
          From: from,
          Body: msg,
        });
        sent.push('sms');
      } catch (e) {
        errors.push(`SMS: ${e.message}`);
      }
    }
  }

  if (channel === 'whatsapp' || channel === 'both') {
    const fromWa = process.env.TWILIO_WHATSAPP_FROM;
    if (!fromWa) {
      errors.push('TWILIO_WHATSAPP_FROM missing for WhatsApp');
    } else {
      try {
        await twilioPost(sid, token, {
          To: `whatsapp:${toNational}`,
          From: fromWa.startsWith('whatsapp:') ? fromWa : `whatsapp:${fromWa}`,
          Body: msg,
        });
        sent.push('whatsapp');
      } catch (e) {
        errors.push(`WhatsApp: ${e.message}`);
      }
    }
  }

  if (sent.length > 0) {
    return { demo: false, channels: sent };
  }

  return {
    demo: true,
    channels: [],
    error: errors.join('; ') || 'No channel sent',
  };
}

module.exports = { sendOtpToPhone, otpMessage };
