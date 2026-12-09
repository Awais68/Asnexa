/** Escapes the five HTML-significant characters for text and attribute contexts. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Header values must stay on one line. */
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

/**
 * The visitor-controlled parts of the notification email. Every field is
 * escaped for HTML and the subject is kept on one line. Reply-to is set by the
 * caller from the validated address alone, so a crafted name cannot add
 * recipients.
 */
export function buildContactEmail({ name, email, subject, message }: ContactMessage) {
  return {
    subject: `Portfolio Contact: ${oneLine(subject)}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    html: `
        <h2>New contact message</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
      `,
  };
}
