/**
 * Build a Gmail compose URL with the recipient address prefilled.
 * This avoids relying on the visitor's operating-system mail application
 * or a configured `mailto:` handler.
 */
export function getEmailComposeHref(email: string): string {
  const recipient = email.trim();

  if (!recipient) {
    return "https://mail.google.com/mail/";
  }

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}`;
}
