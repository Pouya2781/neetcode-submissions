class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    public solve(board: string[][]): void {
        const visited = new Array(board.length).fill(0).map(() => new Array(board[0].length).fill(false));
        const capturable = new Array(board.length).fill(0).map(() => new Array(board[0].length).fill(true));


        const isCapturableCell = (row: number, col: number): boolean => {
            return board[row][col] === 'O' && capturable[row][col];
        }

        const flagUncapturableRegion = (startRow: number, startCol: number): void => {
            const stack: [number, number][] = [[startRow, startCol]];

            while (stack.length > 0) {
                const [row, col] = stack.pop();
                capturable[row][col] = false;
                visited[row][col] = true;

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
        }

        for (let row = 0; row < board.length; row++) {
            if (isCapturableCell(row, 0) && !visited[row][0]) {
                flagUncapturableRegion(row, 0);
            }

            if (isCapturableCell(row, board[0].length - 1) && !visited[row][board[0].length - 1]) {
                flagUncapturableRegion(row, board[0].length - 1);
            }
        }

        for (let col = 0; col < board[0].length; col++) {
            if (isCapturableCell(0, col) && !visited[0][col]) {
                flagUncapturableRegion(0, col);
            }

            if (isCapturableCell(board.length - 1, col) && !visited[board.length - 1][col]) {
                flagUncapturableRegion(board.length - 1, col);
            }
        }

        for (let row = 0; row < board.length; row++) {
            for (let col = 0; col < board[0].length; col++) {
                if (isCapturableCell(row, col)) {
                    board[row][col] = 'X';
                }
            }
        }
    }
}
