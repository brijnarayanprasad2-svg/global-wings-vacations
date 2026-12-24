
const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });

const emailLayout = (content: string): string => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:30px;background:#f2f8fc;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;">
    <div style="padding:25px;text-align:center;background:#eaf6fc;">
      <h1 style="margin:0;color:#176b87;">GLOBAL WINGS VACATIONS</h1>
      <p style="color:#587987;margin-bottom:0;">Explore Beyond Boundaries.</p>
    </div>

    <div style="padding:30px;color:#263b4a;line-height:1.7;">
      ${content}
    </div>

    <div style="padding:20px;text-align:center;background:#f5f9fc;color:#71808c;font-size:12px;">
      Global Wings Vacations<br>
      For assistance: globalwingsvacations@gmail.com
    </div>
  </div>
</body>
</html>
`;

export const bookingReceivedEmail = (
  customerName: string,
  bookingReference: string
): string => emailLayout(`
  <h2>Booking Request Received!</h2>
  <p>Hello ${escapeHtml(customerName)},</p>
  <p>Thank you for choosing Global Wings Vacations.</p>
  <p>We have received your booking request successfully.</p>
  <p><strong>Booking Reference:</strong>
  ${escapeHtml(bookingReference)}</p>
  <p>Our team will review your request and contact you with an update.</p>
  <p>Thank you for trusting us!</p>
`);

export const adminNewBookingEmail = (
  customerName: string,
  customerEmail: string,
  bookingReference: string,
  serviceType: string
): string => emailLayout(`
  <h2>New Booking Request</h2>
  <p><strong>Customer:</strong> ${escapeHtml(customerName)}</p>
  <p><strong>Email:</strong> ${escapeHtml(customerEmail)}</p>
  <p><strong>Booking Reference:</strong> ${escapeHtml(bookingReference)}</p>
  <p><strong>Service:</strong> ${escapeHtml(serviceType)}</p>
  <p>Please log in to the admin dashboard to review this request.</p>
`);

export const bookingStatusEmail = (
  customerName: string,
  bookingReference: string,
  status: "accepted" | "rejected",
  adminNotes?: string
): string => emailLayout(`
  <h2>Booking Status Update</h2>
  <p>Hello ${escapeHtml(customerName)},</p>
  <p>Your booking reference is <strong>${escapeHtml(bookingReference)}</strong>.</p>
  <p>Your booking request has been <strong>${status.toUpperCase()}</strong>.</p>
  ${
    adminNotes
      ? `<p><strong>Message from our team:</strong><br>${escapeHtml(adminNotes)}</p>`
      : ""
  }
  <p>Thank you for choosing Global Wings Vacations.</p>
`);

export const bookingQuoteEmail = (
  customerName: string,
  bookingReference: string,
  amount: number,
  currency: string,
  description: string,
  validUntil?: string
): string => emailLayout(`
  <h2>Your Travel Quotation</h2>
  <p>Hello ${escapeHtml(customerName)},</p>
  <p>We have prepared a quotation for your booking.</p>
  <p><strong>Booking Reference:</strong> ${escapeHtml(bookingReference)}</p>
  <p><strong>Quotation Amount:</strong> ${escapeHtml(currency)} ${amount.toFixed(2)}</p>
  <p><strong>Details:</strong><br>${escapeHtml(description)}</p>
  ${
    validUntil
      ? `<p><strong>Valid Until:</strong> ${escapeHtml(validUntil)}</p>`
      : ""
  }
  <p>Please reply to this email if you would like to proceed.</p>
  <p>Thank you for choosing Global Wings Vacations!</p>
`);
export const contactReceivedEmail = (
  customerName: string,
  subject: string
): string => emailLayout(`
  <h2>Your Enquiry Has Been Received!</h2>
  <p>Hello ${escapeHtml(customerName)},</p>
  <p>Thank you for contacting Global Wings Vacations.</p>
  <p>We have successfully received your enquiry regarding:</p>
  <p><strong>${escapeHtml(subject)}</strong></p>
  <p>Our team will review your message and get back to you.</p>
  <p>Thank you for reaching out to us!</p>
`);

export const adminContactEnquiryEmail = (
  customerName: string,
  customerEmail: string,
  customerPhone: string,
  subject: string,
  message: string
): string => emailLayout(`
  <h2>New Website Contact Enquiry</h2>
  <p><strong>Customer:</strong> ${escapeHtml(customerName)}</p>
  <p><strong>Email:</strong> ${escapeHtml(customerEmail)}</p>
  <p><strong>Phone:</strong> ${escapeHtml(customerPhone || "Not provided")}</p>
  <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
  <p><strong>Message:</strong></p>
  <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
  <p>Please contact the customer regarding this enquiry.</p>
`);
