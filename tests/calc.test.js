const {
  calculateSubtotal,
  calculateTax,
  calculateTotalWithTax
} = require('../utils/calc');

describe('Cálculos', () => {
  const items = [
    { price: 10, quantity: 2 }, // 20
    { price: 5, quantity: 3 }   // 15
  ]; // subtotal = 35

  test('calculateSubtotal calcula correctamente', () => {
    expect(calculateSubtotal(items)).toBe(35);
  });

  test('calculateTax calcula el impuesto', () => {
    expect(calculateTax(100, 0.12)).toBe(12);
  });

  test('calculateTotalWithTax se mantiene igual después de refactorizar', () => {
    const total = calculateTotalWithTax(items, 0.12);
    expect(total).toBeCloseTo(39.2); // 35 + 4.2
  });
});
