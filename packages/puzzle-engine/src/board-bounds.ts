/** Coordinates use integer column and row indices, starting at zero. */
export interface Cell {
  readonly column: number;
  readonly row: number;
}

/** Rectangular bounds for a board. A future board mask defines its playable cells. */
export interface BoardSize {
  readonly columns: number;
  readonly rows: number;
}

/** Whether an integer cell falls within positive integer rectangular bounds. */
export function isCellInBounds(cell: Cell, size: BoardSize): boolean {
  return (
    Number.isSafeInteger(size.columns) &&
    Number.isSafeInteger(size.rows) &&
    Number.isSafeInteger(cell.column) &&
    Number.isSafeInteger(cell.row) &&
    cell.column >= 0 &&
    cell.row >= 0 &&
    cell.column < size.columns &&
    cell.row < size.rows
  );
}
