class Solution {
    /**
     * @param {number} x
     * @param {number} n
     * @return {number}
     */
    public myPow(x: number, n: number): number {
        const powRec = (x: number, n: number) => {
            if (n === 0) {
                return 1;
            }

            if (n === 1) {
                return x;
            }

            const halfPow = powRec(x, Math.floor(n / 2));
            const fullPowEven = halfPow * halfPow;

            if (n % 2 === 0) {
                return fullPowEven;
            }

            return x * fullPowEven;
        }

        const rawPow = powRec(x, Math.abs(n));

        if (n < 0) {
            return 1 / rawPow;
        }

        return rawPow;
    }
}
