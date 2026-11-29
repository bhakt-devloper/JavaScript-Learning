// A synchronous order pipeline
const validate = (order) => {
  if (!order.items.length) throw new Error("Empty order");
  return order;
};
const price = (order) => ({ ...order, total: order.items.reduce((s, i) => s + i, 0) });
const receipt = ({ id, total }) => `Order ${id}: ₹${total}`;
console.log(receipt(price(validate({ id: 1, items: [100, 250] })))); // => Order 1: ₹350
