// Black-box tests: written only from the spec, without reading coupon.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyCoupon } from './coupon.mjs';

test('Rs 198 is just below the minimum, so no discount', () => {
  assert.equal(applyCoupon(198, 'FIRST50').discount, 0);
});

test('Rs 199 is the minimum, so 50% off', () => {
  assert.equal(applyCoupon(199, 'FIRST50').discount, 99);
});

test('Rs 200 gives exactly the Rs 100 cap', () => {
  assert.equal(applyCoupon(200, 'FIRST50').discount, 100);
});

test('Rs 201 stays at the Rs 100 cap', () => {
  assert.equal(applyCoupon(201, 'FIRST50').discount, 100);
});

test('a wrong code gives no discount', () => {
  assert.equal(applyCoupon(500, 'FIRST100').message, 'Invalid coupon');
});

test('an empty cart is rejected', () => {
  assert.throws(() => applyCoupon(0, 'FIRST50'), /more than 0/);
});
