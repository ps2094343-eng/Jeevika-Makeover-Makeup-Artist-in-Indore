import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingUrl,
  createSavedInquiry,
  filterJournalPosts,
  filterLooks,
  getNextIndex,
  hasBookingErrors,
  normalizeIndianPhone,
  validateBooking,
} from './portfolio';
import { JOURNAL_POSTS, LOOKS, STUDIO_INFO } from '../data/studio';

test('filterLooks returns all looks for "all" and narrows correctly by category', () => {
  assert.equal(filterLooks(LOOKS, 'all').length, LOOKS.length);
  const bridal = filterLooks(LOOKS, 'bridal');
  assert.ok(bridal.length > 0);
  assert.ok(bridal.every((item) => item.category === 'bridal'));

  const hair = filterLooks(LOOKS, 'hair');
  assert.ok(hair.length > 0);
  assert.ok(hair.every((item) => item.category === 'hair'));
});

test('filterJournalPosts filters Blogspot archive entries by category', () => {
  assert.equal(filterJournalPosts(JOURNAL_POSTS, 'all').length, JOURNAL_POSTS.length);
  const festive = filterJournalPosts(JOURNAL_POSTS, 'festive');
  assert.equal(festive.length, 1);
  assert.equal(festive[0].id, 'post-festive-looks');
});

test('normalizeIndianPhone handles spaces, +91 prefix, and leading zero', () => {
  assert.equal(normalizeIndianPhone('+91 98765 43210'), '9876543210');
  assert.equal(normalizeIndianPhone('098765-43210'), '9876543210');
  assert.equal(normalizeIndianPhone('7987426402'), '7987426402');
});

test('validateBooking rejects invalid inputs and accepts valid details in EN and HI', () => {
  const emptyEn = validateBooking({ name: ' ', phone: '12345', serviceId: '' }, 'en');
  assert.equal(hasBookingErrors(emptyEn), true);
  assert.ok(emptyEn.name);
  assert.ok(emptyEn.phone);
  assert.ok(emptyEn.serviceId);

  const emptyHi = validateBooking({ name: 'A', phone: '5555555555', serviceId: '' }, 'hi');
  assert.equal(hasBookingErrors(emptyHi), true);
  assert.ok(emptyHi.name?.includes('नाम'));
  assert.ok(emptyHi.phone?.includes('मोबाइल'));

  const valid = validateBooking(
    { name: 'Priya Verma', phone: '+91 98765 43210', serviceId: 'bridal-hd' },
    'en'
  );
  assert.equal(hasBookingErrors(valid), false);
});

test('buildWhatsAppBookingUrl encodes studio number and booking summary', () => {
  const url = buildWhatsAppBookingUrl(
    STUDIO_INFO.phoneRaw,
    {
      name: 'Priya Verma',
      phone: '9876543210',
      serviceId: 'bridal-hd',
      serviceLabel: 'Signature HD Bridal Makeup',
      date: '2027-02-14',
      notes: 'Mangliya venue',
    },
    'en'
  );
  assert.ok(url.startsWith('https://wa.me/917987426402?text='));
  const decoded = decodeURIComponent(url.split('text=')[1]);
  assert.ok(decoded.includes('Priya Verma'));
  assert.ok(decoded.includes('Signature HD Bridal Makeup'));
  assert.ok(decoded.includes('2027-02-14'));
});

test('createSavedInquiry produces normalized record and getNextIndex wraps cleanly', () => {
  const fixedDate = new Date('2026-12-24T10:00:00.000Z');
  const record = createSavedInquiry(
    {
      name: '  Ananya Sharma ',
      phone: '+91 98260 12345',
      serviceId: 'party-glam',
      serviceLabel: 'Party Glam',
      date: '2027-01-20',
      notes: ' Reception evening ',
    },
    fixedDate
  );
  assert.equal(record.name, 'Ananya Sharma');
  assert.equal(record.phone, '9826012345');
  assert.equal(record.createdAt, '2026-12-24T10:00:00.000Z');

  assert.equal(getNextIndex(0, 6, -1), 5);
  assert.equal(getNextIndex(5, 6, 1), 0);
  assert.equal(getNextIndex(2, 6, 1), 3);
});
