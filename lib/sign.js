import crypto from 'crypto';
export const sign = (d) =>
  crypto.createHmac('sha256', process.env.JWT_SECRET || '').update(d).digest('hex');
export function check(d, t) {
  if (!d || !t || !process.env.JWT_SECRET) return false;
  const a = Buffer.from(sign(d));
  const b = Buffer.from(String(t));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
