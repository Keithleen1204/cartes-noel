import { sign } from '../../../lib/sign';

const PRICE = 200;
const BASE = process.env.NEXT_PUBLIC_FEDAPAY_ENV === 'live' ? 'https://api.fedapay.com/v1' : 'https://sandbox-api.fedapay.com/v1';

export async function POST(req) {
  const { transactionId, d } = await req.json().catch(() => ({}));
  if (!transactionId || !d) return Response.json({ error: 'Requête incomplète' }, { status: 400 });
  try {
    const res = await fetch(`${BASE}/transactions/${encodeURIComponent(transactionId)}`, {
      headers: { Authorization: `Bearer ${process.env.FEDAPAY_SECRET_KEY}`, 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) return Response.json({ error: 'Transaction introuvable' }, { status: 402 });
    const j = await res.json();
    const t = j['v1/transaction'] || j.transaction || j;
    const paid = t && t.status === 'approved' && Number(t.amount) >= PRICE;
    if (!paid) return Response.json({ error: 'Paiement non confirmé' }, { status: 402 });
    return Response.json({ token: sign(d) });
  } catch {
    return Response.json({ error: 'Vérification impossible' }, { status: 502 });
  }
}
