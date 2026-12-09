export const MAX_QTY = 10;

export function formatPrice(value: number): string {
  return `${value.toFixed(value % 1 === 0 ? 0 : 2)} KM`;
}

export function generateOrderNumber(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
  return `LB-DEMO-${suffix}`;
}
