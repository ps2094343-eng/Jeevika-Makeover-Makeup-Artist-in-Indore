import type {
  JournalCategory,
  JournalPost,
  Language,
  LookCategory,
  LookItem,
} from '../data/studio';

export interface BookingInput {
  name: string;
  phone: string;
  serviceId: string;
  serviceLabel: string;
  date: string;
  notes: string;
}

export interface BookingErrors {
  name?: string;
  phone?: string;
  serviceId?: string;
}

export interface SavedInquiry {
  id: string;
  name: string;
  phone: string;
  serviceLabel: string;
  date: string;
  notes: string;
  createdAt: string;
}

export function filterLooks(looks: LookItem[], category: LookCategory): LookItem[] {
  if (category === 'all') return looks;
  return looks.filter((item) => item.category === category);
}

export function filterJournalPosts(
  posts: JournalPost[],
  category: JournalCategory
): JournalPost[] {
  if (category === 'all') return posts;
  return posts.filter((post) => post.category === category);
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateBooking(
  input: Pick<BookingInput, 'name' | 'phone' | 'serviceId'>,
  lang: Language
): BookingErrors {
  const errors: BookingErrors = {};
  const trimmedName = input.name.trim();
  const normalizedPhone = normalizeIndianPhone(input.phone);

  if (trimmedName.length < 2) {
    errors.name =
      lang === 'hi'
        ? 'कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।'
        : 'Please enter your full name (at least 2 characters).';
  }

  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone =
      lang === 'hi'
        ? 'कृपया सही 10 अंकों का भारतीय मोबाइल नंबर लिखें।'
        : 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!input.serviceId.trim()) {
    errors.serviceId =
      lang === 'hi'
        ? 'कृपया एक सेवा या कोर्स चुनें।'
        : 'Please select a service or course.';
  }

  return errors;
}

export function hasBookingErrors(errors: BookingErrors): boolean {
  return Boolean(errors.name || errors.phone || errors.serviceId);
}

export function buildWhatsAppBookingUrl(
  phoneRaw: string,
  input: BookingInput,
  lang: Language
): string {
  const cleanPhone = normalizeIndianPhone(input.phone);
  const lines =
    lang === 'hi'
      ? [
          'नमस्ते जीविका मेकओवर (इंदौर),',
          `नाम: ${input.name.trim()}`,
          `फ़ोन: +91 ${cleanPhone}`,
          `सेवा / कोर्स: ${input.serviceLabel}`,
          input.date ? `पसंदीदा तारीख: ${input.date}` : '',
          input.notes.trim() ? `विवरण: ${input.notes.trim()}` : '',
          'कृपया उपलब्धता और विवरण साझा करें।',
        ]
      : [
          'Hello Jeevika Makeovers (Indore),',
          `Name: ${input.name.trim()}`,
          `Phone: +91 ${cleanPhone}`,
          `Service / Course: ${input.serviceLabel}`,
          input.date ? `Preferred Date: ${input.date}` : '',
          input.notes.trim() ? `Details: ${input.notes.trim()}` : '',
          'Please share availability and consultation details.',
        ];

  const message = lines.filter(Boolean).join('\n');
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function createSavedInquiry(input: BookingInput, now = new Date()): SavedInquiry {
  return {
    id: `inq-${now.getTime()}`,
    name: input.name.trim(),
    phone: normalizeIndianPhone(input.phone),
    serviceLabel: input.serviceLabel,
    date: input.date,
    notes: input.notes.trim(),
    createdAt: now.toISOString(),
  };
}

export function getNextIndex(current: number, total: number, delta: number): number {
  if (total <= 0) return 0;
  return (current + delta + total) % total;
}
