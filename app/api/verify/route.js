import { kkiapay } from '@kkiapay-org/nodejs-sdk';
import { sign } from '../../../lib/sign';

const PRICE = 200;

export async function POST(req) {
  const { transactionId, d } = await req.json().catch(() => ({}));
  if (!transactionId || !d) return Response.json({ error: 'Requête incomplète' }, { status: 400 });
  const k = kkiapay({
    privatekey: process.env.KKIAPAY_PRIVATE_KEY,
    publickey: process.env.NEXT_PUBLIC_KKIAPAY_KEY,
    secretkey: process.env.KKIAPAY_SECRET,
    sandbox: process.env.NEXT_PUBLIC_KKIAPAY_SANDBOX === 'true',
  });
  try {
    const tx = await k.verify(transactionId);
    const paid = tx && tx.status === 'SUCCESS' && (tx.amount === undefined || Number(tx.amount) >= PRICE);
    if (!paid) return Response.json({ error: 'Paiement non confirmé' }, { status: 402 });
    return Response.json({ token: sign(d) });
  } catch {
    return Response.json({ error: 'Vérification impossible' }, { status: 502 });
  }
}
