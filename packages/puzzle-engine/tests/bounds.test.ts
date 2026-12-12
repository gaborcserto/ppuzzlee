import { expect, test } from 'vite-plus/test';

import { isCellInBounds } from '@ppuzzlee/puzzle-engine';

const size = { columns: 3, rows: 2 };

test('includes the first and last cells of a rectangular board', () => {
  expect(isCellInBounds({ column: 0, row: 0 }, size)).toBe(true);
  expect(isCellInBounds({ column: 2, row: 1 }, size)).toBe(true);
});

test.each([
  { column: -1, row: 0 },
  { column: 0, row: -1 },
  { column: 3, row: 1 },
  { column: 2, row: 2 },
  { column: 1.5, row: 0 },
  { column: 0, row: Number.NaN },
])('rejects invalid or out-of-range cells %j', (cell) => {
  expect(isCellInBounds(cell, size)).toBe(false);
});

test.each([
  { columns: 0, rows: 2 },
  { columns: 3, rows: -1 },
  { columns: 3, rows: 1.5 },
  { columns: Number.POSITIVE_INFINITY, rows: 2 },
])('rejects invalid dimensions %j', (invalidSize) => {
  expect(isCellInBounds({ column: 0, row: 0 }, invalidSize)).toBe(false);
});
