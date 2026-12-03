# Black box vs white box testing: coupon example

Code for the TesterPath article [Black Box vs White Box Testing: Differences with Examples](https://testerpath.com/black-box-testing-vs-white-box-testing/).

- `coupon.mjs`: the FIRST50 coupon for a made-up food-delivery app (50% off, max Rs 100, only on carts of Rs 199 or more). A developer added a `cartTotal > 5000` branch that is not in the spec.
- `coupon.blackbox.test.mjs`: 6 tests written only from the spec (boundary values 198, 199, 200, 201, a wrong code, an empty cart).
- `coupon.whitebox.test.mjs`: 2 tests written after reading the code and the coverage report.

From the repo root:

```bash
npm run bbwb:blackbox
npm run bbwb:all
```

Expected: the black box run passes 6 of 6 with uncovered lines 14-16. The full run passes 7 of 8; the Rs 5001 test fails because the hidden branch gives no discount.
