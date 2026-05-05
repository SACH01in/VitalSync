/**
 * VITALSYNC EMAIL TEMPLATE FACTORY
 * A unified system for high-fidelity, responsive medical ecosystem emails.
 */

const APP_NAME = "VitalSync";
const PRIMARY_COLOR = "#6366f1"; // Indigo
const ACCENT_COLOR = "#a855f7";  // Purple
const BG_COLOR = "#f8fafc";

/**
 * SHARED CSS COMPONENTS
 * Inlined because email clients (Gmail/Outlook) strip external/head styles.
 */
const BASE_STYLES = `
  font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #1e293b;
  background-color: ${BG_COLOR};
  margin: 0;
  padding: 0;
`;

const HEADER_GRADIENT = `background: linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${ACCENT_COLOR} 100%);`;

/**
 * MASTER LAYEOUT WRAPPER
 * Every email type is injected into this beautiful frame.
 */
const wrapLayout = (content, previewText) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!--[if mso]><style type="text/css">body, table, td, a { font-family: Arial, Helvetica, sans-serif !important; }</style><![endif]-->
</head>
<body style="${BASE_STYLES}">
  <div style="display: none; max-height: 0px; overflow: hidden;">${previewText}</div>
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: ${BG_COLOR};">
    <tr>
      <td align="center" style="padding: 40px 10px;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.04);">
          <!-- Brand Header -->
          <tr>
            <td align="center" style="${HEADER_GRADIENT} padding: 40px 20px;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -1px;">${APP_NAME}</h1>
              <p style="color: rgba(255,255,255,0.8); margin-top: 5px; font-size: 14px; font-weight: 500;">AI-Driven Health Ecosystem</p>
            </td>
          </tr>
          <!-- Body Content -->
          <tr>
            <td style="padding: 40px 30px;">
              ${content}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td align="center" style="padding: 0 30px 40px 30px;">
              <div style="border-top: 1px solid #f1f5f9; padding-top: 30px;">
                <p style="color: #94a3b8; font-size: 12px; margin: 0;">
                  You received this because you are part of the VitalSync Family.
                  <br>Stay healthy. Stay synced.
                </p>
                <div style="margin-top: 20px;">
                  <a href="#" style="color: ${PRIMARY_COLOR}; text-decoration: none; font-size: 12px; font-weight: 600;">Settings</a>
                  <span style="color: #cbd5e1; margin: 0 10px;">•</span>
                  <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 12px;">Unsubscribe</a>
                </div>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

/**
 * EMAIL DISPATCHER
 * Uses a switch statement to select the beautiful inner content.
 * 
 * @param {string} type - The type of email to generate (e.g., "OTP", "STATUS_UPDATE", "SUBSCRIPTION_SUCCESS").
 * @param {object} data - The dynamic data to inject into the template (e.g., { name, otp, memberName, status, url, plan, orderId, renewalDate }).
 * @returns {object} An object containing the HTML content and subject for the email.
 */
const getEmailTemplate = (type, data) => {
  let content = "";
  let subject = "";
  let previewText = "";

  switch (type) {
    case "OTP":
      subject = `OTP Verification | VitalSync Official`;
      previewText = "Secure your health ecosystem access.";
      content = `
        <h2 style="font-size: 24px; color: #0f172a; margin-bottom: 10px;">Security Verification</h2>
        <p style="font-size: 16px; color: #64748b;">Hello ${data.name}, please use the code below to securely sign in to your health dashboard.</p>
        <div style="background: #f8fafc; border: 2px dashed ${PRIMARY_COLOR}; border-radius: 16px; padding: 30px; margin: 30px 0; text-align: center;">
          <span style="font-size: 42px; font-weight: 800; color: ${PRIMARY_COLOR}; letter-spacing: 12px; margin-left: 12px;">${data.otp}</span>
        </div>
        <p style="font-size: 13px; color: #94a3b8; text-align: center;">This code expires in 10 minutes. If you didn't request this, your account is still secure.</p>
      `;
      break;

    case "STATUS_UPDATE":
      subject = `VitalSync: Health Update for ${data.memberName}`;
      previewText = "New health trends are available for your family member.";
      content = `
        <h2 style="font-size: 22px; color: #0f172a;">New Health Insights</h2>
        <p style="color: #64748b;">We've processed new data for <strong>${data.memberName}</strong>. Here's a quick snapshot:</p>
        <div style="background-color: #f0fdf4; border-radius: 12px; padding: 20px; margin: 20px 0;">
          <table width="100%">
            <tr>
              <td><span style="color: #166534; font-weight: 700; font-size: 14px;">Summary:</span></td>
              <td align="right"><span style="color: #16a34a; font-size: 14px;">${data.status}</span></td>
            </tr>
          </table>
        </div>
        <a href="${data.url}" style="display: block; background-color: ${PRIMARY_COLOR}; color: #ffffff; text-decoration: none; padding: 16px; border-radius: 12px; text-align: center; font-weight: 700; margin-top: 20px;">View Full Report</a>
      `;
      break;

    case "NEW_PASSWORD":
      subject = "Reset Password Request | VitalSync Official";
      previewText = "Reset your password and login with fresh credentials.";
      content = `
        <div style="text-align: center;">
          <div style="font-size: 50px; margin-bottom: 20px;">✨</div>
          <h2 style="font-size: 26px; color: #0f172a; margin-bottom: 10px;">Reset Your Password</h2>
          <p style="color: #64748b;">You have requested to reset your password. Please click the button below to proceed.</p>
          <a href="${data.url}" style="display: inline-block; background-color: ${PRIMARY_COLOR}; color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 12px; text-align: center; font-weight: 700; margin-top: 20px;">Reset Password</a>
            <p style="color: #64748b; font-size: 12px; margin-top: 20px;">If you didn't request this, please ignore this email. Your account is still secure.</p>
          <p style="font-size: 15px; color: #64748b;">Start using your AI-driven diagnostic chat right away.</p>
          <a href="${data.url}" style="display: inline-block; background-color: ${ACCENT_COLOR}; color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 12px; text-align: center; font-weight: 700; margin-top: 20px;">Launch Dashboard</a>
        </div>
      `;
      break;
    case "SUBSCRIPTION_SUCCESS":
      subject = "Welcome to VitalSync Premium! 🎉";
      previewText = "You now have full access to AI Diagnostics.";
      content = `
        <div style="text-align: center;">
          <div style="font-size: 50px; margin-bottom: 20px;">✨</div>
          <h2 style="font-size: 26px; color: #0f172a; margin-bottom: 10px;">Subscription Activated</h2>
          <p style="color: #64748b;">Welcome to the <strong>${data.plan}</strong> tier. Your family health ecosystem is now fully unlocked.</p>
          <div style="text-align: left; background: #faf5ff; border: 1px solid #e9d5ff; border-radius: 16px; padding: 25px; margin: 30px 0;">
             <p style="margin: 0; color: #7c3aed; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; font-weight: 800;">Billing Details</p>
             <p style="margin: 10px 0 0 0; color: #5b21b6;"><b>Order ID:</b> ${data.orderId}</p>
             <p style="margin: 5px 0 0 0; color: #5b21b6;"><b>Renewal Date:</b> ${data.renewalDate}</p>
          </div>
          <p style="font-size: 15px; color: #64748b;">Start using your AI-driven diagnostic chat right away.</p>
          <a href="${data.url}" style="display: inline-block; background-color: ${ACCENT_COLOR}; color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 12px; text-align: center; font-weight: 700; margin-top: 20px;">Launch Dashboard</a>
        </div>
      `;
      break;

    default:
      subject = "VitalSync Notification";
      content = `<p>A new event has occurred in your health dashboard.</p>`;
  }

  return { 
    html: wrapLayout(content, previewText), 
    subject 
  };
};

module.exports = getEmailTemplate;