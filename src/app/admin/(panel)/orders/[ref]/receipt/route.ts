import { kindFromPath, receiptTypes } from '@/domain/receipt';
import { requireAdmin } from '@/server/auth';
import { getOrder } from '@/server/repositories/orders';
import { readReceipt } from '@/server/repositories/receipts';

/** Shows the receipt of an order. Only for admins. */
export async function GET(_request: Request, { params }: { params: Promise<{ ref: string }> }) {
  await requireAdmin();
  const order = await getOrder((await params).ref);
  const path = order?.receipt_path;
  const file = path ? await readReceipt(path).catch(() => null) : null;
  if (!path || !file) return new Response('Bukti bayarnya nggak ketemu.', { status: 404 });
  return new Response(file, {
    headers: {
      'Content-Type': receiptTypes[kindFromPath(path)] ?? 'application/octet-stream',
      'Content-Disposition': 'inline',
      'Cache-Control': 'private, no-store',
    },
  });
}
