class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    public solve(board: string[][]): void {
        const visited = new Array(board.length).fill(0).map(() => new Array(board[0].length).fill(false));

        const isCapturableCell = (row: number, col: number): boolean => {
            return board[row][col] === 'O';
        }

        const tryCapturingRegion = (startRow: number, startCol: number): void => {
            const stack: [number, number][] = [[startRow, startCol]];
            const cells: [number, number][] = [];
            let isCapturableRegion = true;

            while (stack.length > 0) {
                const [row, col] = stack.pop();
                cells.push([row, col]);
                visited[row][col] = true;

                if (row === 0 || row === board.length - 1 || col === 0 || col === board[0].length - 1) {
                    isCapturableRegion = false;
                }

                if (row < board.length - 1 && isCapturableCell(row + 1, col) && !visited[row + 1][col]) {
                    stack.push([row + 1, col]);
                }

                if (col > 0 && isCapturableCell(row, col - 1) && !visited[row][col - 1]) {
                    stack.push([row, col - 1]);
                }

                if (col < board[0].length - 1 && isCapturableCell(row, col + 1) && !visited[row][col + 1]) {
                    stack.push([row, col + 1]);
                }

                if (row > 0 && isCapturableCell(row - 1, col) && !visited[row - 1][col]) {
                    stack.push([row - 1, col]);
                }
            }

            if (isCapturableRegion) {
                for (let cell of cells) {
                    const [row, col] = cell;
                    board[row][col] = 'X';
                }
            }
        }

        for (let row = 0; row < board.length; row++) {
            for (let col = 0; col < board[0].length; col++) {
                if (isCapturableCell(row, col) && !visited[row][col]) {
                    tryCapturingRegion(row, col);
                }
            }
        }
    }
}
