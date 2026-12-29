export const OWNER_WHATSAPP_LOCAL = '0710734716';
export const OWNER_WHATSAPP_INTL = '94710734716';

export interface InquiryFormInput {
  name: string;
  service: string;
  phone: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

/**
 * Converts a Sri Lankan local or spaced phone number into wa.me international format.
 * Example: "071 073 4716" -> "94710734716"
 */
export function formatSriLankanWhatsApp(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('94') && digits.length === 11) {
    return digits;
  }
  if (digits.startsWith('0') && digits.length === 10) {
    return `94${digits.slice(1)}`;
  }
  if (digits.length === 9 && digits.startsWith('7')) {
    return `94${digits}`;
  }
  return '';
}

/**
 * Validates customer inquiry input before opening WhatsApp.
 */
export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedService = input.service.trim();
  const trimmedPhone = input.phone.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length > 80) {
    errors.name = 'Name must be under 80 characters.';
  }

  if (!trimmedService) {
    errors.service = 'Please select a service.';
  }

  if (trimmedPhone.length > 0 && !formatSriLankanWhatsApp(trimmedPhone)) {
    errors.phone = 'Enter a valid Sri Lankan number (e.g. 071 073 4716).';
  }

  if (trimmedMessage.length < 6) {
    errors.message = 'Please add a short note about your project.';
  } else if (trimmedMessage.length > 600) {
    errors.message = 'Message must be under 600 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Builds a properly encoded WhatsApp chat URL with one detail per line.
 */
export function buildWhatsAppUrl(
  messageLines: string[],
  phoneIntl: string = OWNER_WHATSAPP_INTL
): string {
  const cleanPhone = phoneIntl.replace(/\D/g, '') || OWNER_WHATSAPP_INTL;
  const text = messageLines
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .join('\n');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

/**
 * Builds the full inquiry WhatsApp URL from validated form data.
 */
export function buildInquiryWhatsAppUrl(input: InquiryFormInput): string {
  const lines = [
    'Hi Hiruka Lakdiya,',
    `Name: ${input.name.trim()}`,
    `Service: ${input.service.trim()}`,
  ];
  if (input.phone.trim()) {
    lines.push(`Phone: ${input.phone.trim()}`);
  }
  lines.push(`Details: ${input.message.trim()}`);
  return buildWhatsAppUrl(lines, OWNER_WHATSAPP_INTL);
}

/**
 * Cycles an index safely in either direction across a non-empty list.
 */
export function cycleIndex(current: number, total: number, delta: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

/**
 * Formats a zero-padded counter string like "01 / 03".
 */
export function formatCaseCounter(index: number, total: number): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.min(Math.max(index + 1, 1), Math.max(total, 1)))} / ${pad(Math.max(total, 1))}`;
}

/**
 * Filters categorized portfolio items while preserving order when "All" is selected.
 */
export function filterItemsByCategory<T extends { category: string }>(
  items: readonly T[],
  category: string
): T[] {
  if (!category || category === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}
