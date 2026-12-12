const nodemailer = require("nodemailer");

function hasSmtpConfig() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_HOST.trim() &&
      process.env.SMTP_USER &&
      process.env.SMTP_USER.trim() &&
      process.env.SMTP_PASS &&
      process.env.SMTP_PASS.trim()
  );
}

function hasSmsConfig() {
  return Boolean(
    process.env.SMS_PROVIDER_API_KEY &&
      process.env.SMS_PROVIDER_API_KEY.trim() &&
      process.env.SMS_SENDER_ID &&
      process.env.SMS_SENDER_ID.trim()
  );
}

function createMailTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST.trim(),
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER.trim(),
      pass: process.env.SMTP_PASS.trim()
    }
  });
}

async function sendEmail({ to, subject, text }) {
  if (!to || !String(to).trim()) {
    return { delivered: false, reason: "missing_recipient" };
  }
  if (!hasSmtpConfig()) {
    return { delivered: false, reason: "smtp_not_configured" };
  }

  const transport = createMailTransport();
  await transport.sendMail({
    from: process.env.SMTP_USER.trim(),
    to: String(to).trim(),
    subject,
    text
  });
  return { delivered: true, channel: "email" };
}

async function sendSms({ phone, message }) {
  if (!phone || !String(phone).trim()) {
    return { delivered: false, reason: "missing_phone" };
  }
  if (!hasSmsConfig()) {
    return { delivered: false, reason: "sms_not_configured" };
  }

  // Gateway hook ready for Indian SMS / DLT provider wiring once credentials are configured.
  console.log(`[SMS -> ${String(phone).trim()}]: ${String(message).slice(0, 160)}`);
  return { delivered: true, channel: "sms" };
}

async function notifyAdminOfNewSubmission({ type, referenceCode, summaryLine }) {
  const adminEmail = (process.env.NOTIFY_ADMIN_EMAIL || "pankajlicbokaro@gmail.com").trim();
  const adminPhone = (process.env.NOTIFY_ADMIN_PHONE || "9931178910").trim();

  const emailResult = await sendEmail({
    to: adminEmail,
    subject: `New ${type} (${referenceCode}) - Pankaj Kumar Financial Services`,
    text: `A new ${type} has been submitted.\nReference: ${referenceCode}\nDetails: ${summaryLine}\nReview in Admin Dashboard.`
  });

  const smsResult = await sendSms({
    phone: adminPhone,
    message: `PKFS ${type} ${referenceCode}: ${summaryLine}`
  });

  return { emailResult, smsResult };
}

async function notifyUserOfConfirmedSlot({
  recipientName,
  email,
  phone,
  referenceCode,
  dateLabel,
  slotLabel,
  contextLabel
}) {
  const safeName = recipientName || "Client";
  const body = `Hello ${safeName}, your ${contextLabel} (${referenceCode}) has been confirmed for ${dateLabel} during ${slotLabel} at Pankaj Kumar Financial Services, Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City (Mon-Sat, 10 AM-6 PM). Contact: 9931178910.`;

  const emailResult = email
    ? await sendEmail({
        to: email,
        subject: `Confirmation: ${contextLabel} (${referenceCode})`,
        text: body
      })
    : { delivered: false, reason: "no_email_provided" };

  const smsResult = await sendSms({
    phone,
    message: `PKFS Confirmed (${referenceCode}): ${dateLabel}, ${slotLabel}. Office: Sec 4, Bokaro. Ph: 9931178910.`
  });

  return { emailResult, smsResult };
}

module.exports = {
  hasSmtpConfig,
  hasSmsConfig,
  sendEmail,
  sendSms,
  notifyAdminOfNewSubmission,
  notifyUserOfConfirmedSlot
};