import { describe, expect, it } from 'vitest';
import { codeState, isUsable, normalizeCode, type RedeemCode } from './code';
import { cleanContact, contactProblem, nextStage, normalizeRef } from './order';

const code: RedeemCode = {
  code: 'HEMAT10',
  percent: 10,
  max_uses: 2,
  used: 0,
  expires_at: null,
  active: true,
  note: '',
  created_at: '2026-12-01T00:00:00Z',
};

describe('redeem codes', () => {
  it('knows why a code no longer works', () => {
    const now = new Date('2026-12-30T00:00:00Z');
    expect(codeState(code, now)).toBe('active');
    expect(codeState({ ...code, active: false }, now)).toBe('off');
    expect(codeState({ ...code, used: 2 }, now)).toBe('used-up');
    expect(codeState({ ...code, expires_at: '2026-12-29T00:00:00Z' }, now)).toBe('expired');
    expect(isUsable(null)).toBe(false);
  });
  it('reads a code the way people type it', () => {
    expect(normalizeCode('  hemat 10 ')).toBe('HEMAT10');
  });
});

describe('contact details', () => {
  const problem = (name: string, contact: string) => contactProblem(cleanContact({ name, contact }))?.field;
  it('needs a name and a way to answer', () => {
    expect(problem('', '60123456789')).toBe('name');
    expect(problem('Aina', 'hello')).toBe('contact');
    expect(problem('Aina', 'aina@mail')).toBe('contact');
    expect(problem('Aina', '+60 12-345 6789')).toBeUndefined();
    expect(problem('Aina', 'aina@mail.com')).toBeUndefined();
  });
  it('cuts text that is too long', () => {
    expect(cleanContact({ notes: 'x'.repeat(2000) }).notes).toHaveLength(600);
  });
});

describe('order progress', () => {
  it('moves one step at a time and stops at the end', () => {
    expect(nextStage('checking')).toBe('payment');
    expect(nextStage('payment')).toBe('building');
    expect(nextStage('building')).toBe('done');
    expect(nextStage('done')).toBeNull();
    expect(nextStage('cancelled')).toBeNull();
  });
  it('reads an order code the way people type it', () => {
    for (const typed of ['WX-7KQM4RTP', 'wx 7kqm 4rtp', '7KQM4RTP']) {
      expect(normalizeRef(typed)).toBe('WX-7KQM4RTP');
    }
    expect(normalizeRef('WX-QQS7KX')).toBe('WX-QQS7KX');
    expect(normalizeRef('hello')).toBeNull();
    expect(normalizeRef('../../admin')).toBeNull();
  });
});
