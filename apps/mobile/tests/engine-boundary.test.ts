import { expect, test } from '@jest/globals';
import { isCellInBounds } from '@ppuzzlee/puzzle-engine';

test('the Expo test environment resolves the engine through its workspace export', () => {
  expect(isCellInBounds({ column: 0, row: 0 }, { columns: 1, rows: 1 })).toBe(true);
});
