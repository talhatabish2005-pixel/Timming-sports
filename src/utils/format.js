export function formatPrice(amount) {
  return `Rs. ${Number(amount).toLocaleString('en-PK')}`;
}

export function buildWhatsappOrderLink(order) {
  const number = import.meta.env.VITE_STORE_WHATSAPP_NUMBER;
  const lines = [
    `*New order from Timming Sports website*`,
    `Order ID: ${order._id}`,
    '',
    `Name: ${order.customer.name}`,
    `Phone: ${order.customer.phone}`,
    `Address: ${order.customer.address}, ${order.customer.city}`,
    order.customer.notes ? `Notes: ${order.customer.notes}` : null,
    '',
    'Items:',
    ...order.items.map((i) => `- ${i.name} x${i.qty} — ${formatPrice(i.price * i.qty)}`),
    '',
    `Total: ${formatPrice(order.totalAmount)}`,
  ].filter(Boolean);

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${number}?text=${text}`;
}
