import { describe, it, expect } from 'vitest';
import { isOwnCheckoutSession } from './stripe';

describe('isOwnCheckoutSession', () => {
  it('rejects missing metadata (foreign Payment Link)', () => {
    expect(isOwnCheckoutSession(null)).toBe(false);
    expect(isOwnCheckoutSession(undefined)).toBe(false);
    expect(isOwnCheckoutSession({})).toBe(false);
    expect(isOwnCheckoutSession({ public_id: 'x' })).toBe(false);
    expect(isOwnCheckoutSession({ reservation_id: '' })).toBe(false);
  });
  it('rejects mismatched ids', () => {
    expect(isOwnCheckoutSession({ reservation_id: 'a', public_id: 'b' })).toBe(false);
    expect(isOwnCheckoutSession({ reservation_id: 'a' })).toBe(false);
  });
  it('accepts matching ids stamped at store checkout', () => {
    expect(isOwnCheckoutSession({ reservation_id: 'ord_1', public_id: 'ord_1' })).toBe(true);
  });
});
