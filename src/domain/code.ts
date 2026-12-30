export type RedeemCode = {
  code: string;
  percent: number;
  max_uses: number | null;
  used: number;
  expires_at: string | null;
  active: boolean;
  note: string;
  created_at: string;
};
export type NewRedeemCode = Pick<RedeemCode, 'code' | 'percent' | 'max_uses' | 'expires_at' | 'note'>;
export type CodeState = 'active' | 'off' | 'expired' | 'used-up';

export const MAX_CODE_LENGTH = 24;

export function normalizeCode(raw: unknown) {
  return String(raw ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, MAX_CODE_LENGTH);
}

export function codeState(code: RedeemCode, now = new Date()): CodeState {
  if (!code.active) return 'off';
  if (code.expires_at && new Date(code.expires_at) < now) return 'expired';
  if (code.max_uses !== null && code.used >= code.max_uses) return 'used-up';
  return 'active';
}

export const isUsable = (code: RedeemCode | null | undefined): code is RedeemCode =>
  !!code && codeState(code) === 'active';
