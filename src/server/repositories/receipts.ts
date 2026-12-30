import 'server-only';
import { randomUUID } from 'node:crypto';
import { MAX_RECEIPT_BYTES, receiptTypes, type ReceiptKind } from '@/domain/receipt';
import { supabase, unwrap } from '../supabase';

const BUCKET = 'receipts';
const bucket = () => supabase().storage.from(BUCKET);

/** Private: files only open through the admin page. */
async function createBucket() {
  const { error } = await supabase().storage.createBucket(BUCKET, {
    public: false,
    fileSizeLimit: MAX_RECEIPT_BYTES,
    allowedMimeTypes: Object.values(receiptTypes),
  });
  if (error && !/already exists/i.test(error.message)) throw new Error(error.message);
}

/** Stores the file and returns its path. The bucket is made on the first upload. */
export async function saveReceipt(ref: string, bytes: Uint8Array, kind: ReceiptKind) {
  const path = `${ref}/${randomUUID()}.${kind}`;
  const upload = () => bucket().upload(path, bytes, { contentType: receiptTypes[kind] });
  let result = await upload();
  if (result.error && /bucket not found/i.test(result.error.message)) {
    await createBucket();
    result = await upload();
  }
  if (result.error) throw new Error(result.error.message);
  return path;
}

export async function readReceipt(path: string) {
  return unwrap<Blob | null>(await bucket().download(path));
}

/** A leftover file does no harm, so a failure here never stops the action it belongs to. */
export async function deleteReceipt(path: string | null) {
  if (!path) return;
  const { error } = await bucket().remove([path]);
  if (error) console.error('Deleting a receipt failed', error.message);
}
