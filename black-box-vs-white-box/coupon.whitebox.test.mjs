// White-box test: written after reading coupon.mjs and the coverage report.
// Lines 14-16 (the cartTotal > 5000 branch) were never run by the black-box tests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyCoupon } from './coupon.mjs';

test('Rs 5001 goes through the > 5000 branch and should still get Rs 100 off', () => {
  // The spec has no upper limit, so the expected discount is the Rs 100 cap.
  assert.equal(applyCoupon(5001, 'FIRST50').discount, 100);
});

test('Rs 5000 stays on the normal path', () => {
  assert.equal(applyCoupon(5000, 'FIRST50').discount, 100);
});
