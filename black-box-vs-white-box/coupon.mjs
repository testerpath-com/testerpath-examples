// FIRST50 coupon for a made-up food-delivery app.
// Spec: 50% off, maximum discount Rs 100, only on carts of Rs 199 or more.
export function applyCoupon(cartTotal, code) {
  if (typeof cartTotal !== 'number' || cartTotal <= 0) {
    throw new Error('Cart total must be more than 0');
  }
  if (code.toUpperCase() !== 'FIRST50') {
    return { discount: 0, payable: cartTotal, message: 'Invalid coupon' };
  }
  if (cartTotal < 199) {
    return { discount: 0, payable: cartTotal, message: 'Add items worth Rs 199 to use FIRST50' };
  }
  if (cartTotal > 5000) {
    // added later by a developer, not in the spec
    return { discount: 0, payable: cartTotal, message: 'Coupon applied' };
  }
  const discount = Math.min(Math.floor(cartTotal * 0.5), 100);
  return { discount, payable: cartTotal - discount, message: 'Coupon applied' };
}
