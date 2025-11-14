// 5. Challenge Activity
const products = [
  { name: "Keyboard", price: 2500, qty: 2 },
  { name: "Mouse", price: 1500, qty: 3 },
  { name: "Monitor", price: 22000, qty: 1 }
];

const totalValue = products.reduce((total, product) => {
  return total + (product.price * product.qty);
}, 0); // 0 is the starting value for 'total'

console.log("Total value of all products: Rs." + totalValue);
// (2500 * 2) + (1500 * 3) + (22000 * 1) = 5000 + 4500 + 22000 = 31500