type EmailLinkOptions = {
  subject?: string;
  body?: string;
};

/**
 * Build a universal `mailto:` URL with optional subject and body prefilled.
 */
export function getMailtoHref(email: string, options: EmailLinkOptions = {}): string {
  const recipient = email.trim();

  if (!recipient) {
    return "#contact";
  }

  const params = new URLSearchParams();

  if (options.subject?.trim()) {
    params.set("subject", options.subject.trim());
  }

  if (options.body?.trim()) {
    params.set("body", options.body.trim());
  }

  const query = params.toString();

  return query ? `mailto:${recipient}?${query}` : `mailto:${recipient}`;
}

/**
 * Build a Gmail compose URL with the recipient address and optional subject/body prefilled.
 */
export function getEmailComposeHref(email: string, options: EmailLinkOptions = {}): string {
  const recipient = email.trim();

  if (!recipient) {
    return "https://mail.google.com/mail/";
  }

  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: recipient,
  });

  if (options.subject?.trim()) {
    params.set("su", options.subject.trim());
  }

  if (options.body?.trim()) {
    params.set("body", options.body.trim());
  }

  return `https://mail.google.com/mail/?${params.toString()}`;
}
