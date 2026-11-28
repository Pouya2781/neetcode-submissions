class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    public orangesRotting(grid: number[][]): number {
        let queue: [number, number][] = [];

        const isFruit = (row: number, col: number): boolean => {
            return grid[row][col] === 1;
        }

        const isRottenFruit = (row: number, col: number): boolean => {
            return grid[row][col] === 2;
        }

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[0].length; col++) {
                if (isRottenFruit(row, col)) {
                    queue.push([row, col]);
                }
            }
        }

        let minutes = 0;

        while (queue.length > 0) {
            console.log(grid);
            let tempQueue: [number, number][] = [];

            for (let [row, col] of queue) {
                if (row > 0 && isFruit(row - 1, col)) {
                    grid[row - 1][col] = 2;
                    tempQueue.push([row - 1, col]);
                }

                if (row < grid.length - 1 && isFruit(row + 1, col)) {
                    grid[row + 1][col] = 2;
                    tempQueue.push([row + 1, col]);
                }

                if (col > 0 && isFruit(row, col - 1)) {
                    grid[row][col - 1] = 2;
                    tempQueue.push([row, col - 1]);
                }

                if (col < grid[0].length - 1 && isFruit(row, col + 1)) {
                    grid[row][col + 1] = 2;
                    tempQueue.push([row, col + 1]);
                }
            }

            if (tempQueue.length > 0) {
                minutes++;
            }
            
            queue = tempQueue;
        }

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[0].length; col++) {
                if (isFruit(row, col)) {
                    return -1;
                }
            }
        }

        return minutes;
    }
}
