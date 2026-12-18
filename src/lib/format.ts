/** 1 -> '01', 12 -> '12'. */
export const pad2 = (n: number): string => String(n).padStart(2, '0');

export const clamp = (x: number, lo: number, hi: number): number => (x < lo ? lo : x > hi ? hi : x);
