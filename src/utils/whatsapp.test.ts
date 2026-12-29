import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OWNER_WHATSAPP_INTL,
  buildInquiryWhatsAppUrl,
  buildWhatsAppUrl,
  cycleIndex,
  filterItemsByCategory,
  formatCaseCounter,
  formatSriLankanWhatsApp,
  validateInquiryForm,
} from './whatsapp';

test('formatSriLankanWhatsApp normalizes local, spaced, and international formats', () => {
  assert.equal(formatSriLankanWhatsApp('0710734716'), '94710734716');
  assert.equal(formatSriLankanWhatsApp('071 073 4716'), '94710734716');
  assert.equal(formatSriLankanWhatsApp('+94 71 073 4716'), '94710734716');
  assert.equal(formatSriLankanWhatsApp('710734716'), '94710734716');
  assert.equal(formatSriLankanWhatsApp('12345'), '');
  assert.equal(formatSriLankanWhatsApp('abc'), '');
});

test('validateInquiryForm rejects blank or invalid inputs and accepts valid details', () => {
  const empty = validateInquiryForm({ name: '', service: '', phone: '', message: '' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.service);
  assert.ok(empty.errors.message);

  const badPhone = validateInquiryForm({
    name: 'Kasun',
    service: 'Web Design',
    phone: '07123',
    message: 'Need a business website.',
  });
  assert.equal(badPhone.valid, false);
  assert.ok(badPhone.errors.phone);

  const valid = validateInquiryForm({
    name: 'Kasun Perera',
    service: 'Creative Web Design',
    phone: '077 123 4567',
    message: 'I want a modern shop website.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildWhatsAppUrl encodes multiline messages for Hiruka WhatsApp number', () => {
  const url = buildWhatsAppUrl(['Hi Hiruka', 'Service: Web Design', ''], OWNER_WHATSAPP_INTL);
  assert.equal(
    url,
    'https://wa.me/94710734716?text=Hi%20Hiruka%0AService%3A%20Web%20Design'
  );
});

test('buildInquiryWhatsAppUrl includes optional phone when provided', () => {
  const url = buildInquiryWhatsAppUrl({
    name: 'Nimal',
    service: 'Brand Banners',
    phone: '071 073 4716',
    message: 'Need 3 banners for my launch.',
  });
  assert.ok(url.startsWith('https://wa.me/94710734716?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Name: Nimal'));
  assert.ok(decoded.includes('Service: Brand Banners'));
  assert.ok(decoded.includes('Phone: 071 073 4716'));
  assert.ok(decoded.includes('Details: Need 3 banners for my launch.'));
});

test('cycleIndex wraps forward and backward safely', () => {
  assert.equal(cycleIndex(0, 3, 1), 1);
  assert.equal(cycleIndex(2, 3, 1), 0);
  assert.equal(cycleIndex(0, 3, -1), 2);
  assert.equal(cycleIndex(1, 3, -1), 0);
  assert.equal(cycleIndex(0, 0, 1), 0);
});

test('formatCaseCounter formats zero-padded indices', () => {
  assert.equal(formatCaseCounter(0, 3), '01 / 03');
  assert.equal(formatCaseCounter(1, 3), '02 / 03');
  assert.equal(formatCaseCounter(2, 3), '03 / 03');
});

test('filterItemsByCategory returns all items for All and filters exact matches', () => {
  const sample = [
    { id: '1', category: 'Coffee & Drinks' },
    { id: '2', category: 'Food & Burgers' },
    { id: '3', category: 'Coffee & Drinks' },
  ];
  assert.equal(filterItemsByCategory(sample, 'All').length, 3);
  assert.deepEqual(
    filterItemsByCategory(sample, 'Coffee & Drinks').map((i) => i.id),
    ['1', '3']
  );
  assert.deepEqual(
    filterItemsByCategory(sample, 'Desserts').map((i) => i.id),
    []
  );
});
