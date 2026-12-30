import type { CodeState } from '@/domain/code';
import type { OrderStatus } from '@/domain/order';

export const statusName: Record<OrderStatus, string> = {
  checking: 'Pengecekan',
  payment: 'Pembayaran',
  building: 'Pengerjaan',
  done: 'Selesai',
  cancelled: 'Batal',
};
export const codeStateName: Record<CodeState, string> = {
  active: 'Aktif',
  off: 'Dimatiin',
  expired: 'Kedaluwarsa',
  'used-up': 'Habis',
};

const timeZone = 'Asia/Kuala_Lumpur';
export const when = (iso: string) =>
  new Date(iso).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short', timeZone });
export const day = (iso: string) =>
  new Date(iso).toLocaleDateString('id-ID', { dateStyle: 'medium', timeZone });
