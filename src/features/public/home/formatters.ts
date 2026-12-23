export type DescriptionBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "list";
      items: string[];
    };

const SOCIAL_LABEL_OVERRIDES: Record<string, string> = {
  linkedin: "LinkedIn",
  linkedln: "LinkedIn",
  github: "GitHub",
  gitlab: "GitLab",
  whatsapp: "WhatsApp",
  youtube: "YouTube",
  instagram: "Instagram",
  tiktok: "TikTok",
  x: "X",
};

const BULLET_LINE_PATTERN = /^\s*(?:[*•–—]|-(?!-))\s+(.+)$/;
const LEADING_BULLET_PATTERN = /^\s*(?:[*•–—]|-(?!-))\s+/;

export function normalizeSocialLabel(label: string, platform?: string): string {
  const trimmed = label.trim();

  if (!trimmed) {
    if (platform) {
      return SOCIAL_LABEL_OVERRIDES[platform.trim().toLowerCase()] ?? platform.trim();
    }

    return "";
  }

  const normalizedKey = trimmed.toLowerCase();

  if (SOCIAL_LABEL_OVERRIDES[normalizedKey]) {
    return SOCIAL_LABEL_OVERRIDES[normalizedKey];
  }

  if (platform && normalizedKey === "linkedln") {
    return "LinkedIn";
  }

  return trimmed;
}

export function formatGpaDisplay(gpa: number, gpaScale: number): string {
  const safeScale = gpaScale > 0 ? gpaScale : 4;

  return `${gpa.toFixed(2)} / ${safeScale.toFixed(2)}`;
}

export function stripLeadingBullet(value: string): string {
  return value.replace(LEADING_BULLET_PATTERN, "").trim();
}

function splitInlineAsteriskBullets(line: string): string[] {
  const match = line.match(BULLET_LINE_PATTERN);

  if (!match) {
    return [];
  }

  const content = match[1].trim();

  if (!content) {
    return [];
  }

  // Menangani kasus poin tersimpan dalam 1 baris dipisahkan " * "
  if (/^\s*\*\s+/.test(line) && content.includes(" * ")) {
    return content
      .split(/\s+\*\s+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [content];
}

export function parseDescriptionBlocks(text: string | null | undefined): DescriptionBlock[] {
  if (!text) {
    return [];
  }

  const normalized = text.replace(/\r\n/g, "\n").trim();

  if (!normalized) {
    return [];
  }

  const lines = normalized.split("\n");
  const blocks: DescriptionBlock[] = [];
  let paragraphLines: string[] = [];
  let listItems: string[] = [];

  const flushParagraph = () => {
    if (paragraphLines.length === 0) return;

    const combined = paragraphLines.join(" ").trim();

    if (combined) {
      blocks.push({ type: "paragraph", text: combined });
    }

    paragraphLines = [];
  };

  const flushList = () => {
    if (listItems.length === 0) return;

    blocks.push({ type: "list", items: listItems });
    listItems = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const bulletItems = splitInlineAsteriskBullets(line);

    if (bulletItems.length > 0) {
      flushParagraph();
      listItems.push(...bulletItems);
      continue;
    }

    flushList();
    paragraphLines.push(line);
  }

  flushParagraph();
  flushList();

  return blocks;
}
