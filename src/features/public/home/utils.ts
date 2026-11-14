export function localizeKnownPortfolioTerms(value: string | null | undefined): string {
  if (!value) return "";

  return value
    .replace(/Full-Stack Web Developer Intern/gi, "Peserta Magang Pengembang Web Full-Stack")
    .replace(/Full-Stack Web Developer/gi, "Pengembang Web Full-Stack")
    .replace(/Software Engineer/gi, "Insinyur Perangkat Lunak")
    .replace(/troubleshooting printer/gi, "penanganan masalah printer");
}

export function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    .map((item) => item.trim());
}

export function formatMonthYear(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("id-ID", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatDateRange(
  startDate: string,
  endDate: string | null,
  isCurrent: boolean,
): string {
  const start = formatMonthYear(startDate);

  if (isCurrent) {
    return `${start} — Sekarang`;
  }

  if (!endDate) {
    return start;
  }

  return `${start} — ${formatMonthYear(endDate)}`;
}

export function formatCertificationDate(value: string | null): string | null {
  if (!value) {
    return null;
  }

  return formatMonthYear(value);
}

export function getInitials(fullName: string): string {
  return fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}
