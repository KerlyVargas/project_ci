function calculateSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function calculateTax(subtotal, taxRate) {
  return subtotal * taxRate;
}

function calculateTotalWithTax(items, taxRate) {
  const subtotal = calculateSubtotal(items);
  const tax = calculateTax(subtotal, taxRate);
  return subtotal + tax;
}

module.exports = {
  calculateSubtotal,
  calculateTax,
  calculateTotalWithTax
};
