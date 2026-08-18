// Shared pricing math used by both the Patient booking flow and the Admin
// pricing engine, so every portal computes prices the exact same way.

export function computePrice({ baseCost, complexity, premium, margin, discount }) {
  const subtotal = baseCost * complexity;
  const premiumAmt = subtotal * (premium / 100);
  const marginAmt = subtotal * (margin / 100);
  const discountAmt = subtotal * (discount / 100);
  const final = subtotal + premiumAmt + marginAmt - discountAmt;
  return { subtotal, premiumAmt, marginAmt, discountAmt, final };
}

// Checks a computed quote against the service's approved range, the max
// auto-approved discount, and the ±20% guardrail cap vs. the contract rate.
// Returns a list of violation reasons (empty = clean).
export function checkGuardrails({ final, discount }, service, range, maxDiscount = 15) {
  const reasons = [];

  if (range && (final < range.min || final > range.max)) {
    reasons.push(final < range.min ? "belowRange" : "aboveRange");
  }

  if (discount > maxDiscount) {
    reasons.push("discountExceeded");
  }

  if (service?.contractRate) {
    const deviation = ((final - service.contractRate) / service.contractRate) * 100;
    if (Math.abs(deviation) > 20) {
      reasons.push("capExceeded");
    }
  }

  return reasons;
}
