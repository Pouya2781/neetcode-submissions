class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    public maxProfit(prices: number[]): number {
        const maxProfit = new Array(prices.length).fill(0).map(() => [null, null]);
        maxProfit[0][0] = 0;
        maxProfit[0][1] = -prices[0];
        
        const maxProfitRec = (end: number, hasStuck: number): number => {
            if (end < 0) {
                return 0;
            }

            if (maxProfit[end][hasStuck] != null) {
                return maxProfit[end][hasStuck];
            }

            maxProfit[end][hasStuck] = hasStuck === 1 ?
                Math.max(maxProfitRec(end - 2, 0) - prices[end], maxProfitRec(end - 1, 1)) :
                Math.max(maxProfitRec(end - 1, 0), maxProfitRec(end - 1, 1) + prices[end]);

            return maxProfit[end][hasStuck];
        }

        return maxProfitRec(prices.length - 1, 0);
    }
}
