class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    public reverse(x: number): number {
        if (x === 0) {
            return 0;
        }

        const maxNegative32BitInt = Math.pow(2,31).toString();
        const maxPositive32BitInt = (Math.pow(2,31) - 1).toString();
        const signX = Math.sign(x);
        const absX = Math.abs(x);
        const reversedAbsX = absX.toString().split('').reverse().join('');

        if (signX === 1) {
            return reversedAbsX.length === maxPositive32BitInt.length && reversedAbsX > maxPositive32BitInt ? 0 : +reversedAbsX;
        }

        return reversedAbsX.length === maxNegative32BitInt.length && reversedAbsX > maxNegative32BitInt ? 0 : +reversedAbsX * -1;
    }
}
