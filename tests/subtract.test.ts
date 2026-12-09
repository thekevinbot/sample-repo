import { expect, test } from 'vitest';
import { subtract } from '../src/math.ts';

test('subtracts two numbers', () => {
  expect(subtract(5, 3)).toBe(2);
});

test('subtracts into a negative number', () => {
  expect(subtract(2, 3)).toBe(-1);
});
