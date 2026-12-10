export const add = (a: number, b: number): number => a + b;

export const multiply = (a: number, b: number): number => a * b;

export const subtract = (a: number, b: number): number => a - b;

export const negate = (a: number): number => -a;

export const isEven = (n: number): boolean => n % 2 === 0;

export const isOdd = (n: number): boolean => Math.abs(n % 2) === 1;

export const clamp = (n: number, min: number, max: number): number =>
  Math.min(Math.max(n, min), max);

export const power = (a: number, b: number): number => a ** b;

export const modulo = (a: number, b: number): number => a % b;

export const average = (xs: number[]): number =>
  xs.reduce((sum, x) => sum + x, 0) / xs.length;

export const square = (n: number): number => n * n;

export const cube = (n: number): number => n ** 3;

export const halve = (n: number): number => n / 2;

export const double = (n: number): number => n * 2;

export const triple = (n: number): number => n * 3;
