class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    public findTargetSumWays(nums: number[], target: number): number {
        const numberSum = nums.reduce((acc, num) => acc + num, 0);
        const memo = new Array(nums.length).fill(0).map(() => new Array(numberSum * 2 + 1).fill(-1));

        for (let i = -numberSum; i <= numberSum; i++) {
            const normalizedTarget = i + numberSum;
            memo[0][normalizedTarget] = Math.abs(i) === nums[0] ? (i === 0 ? 2 : 1) : 0;
        }

        const findTargetSumWaysRec = (end: number, target: number): number => {
             if (Math.abs(target) > numberSum) {
                return 0;
            }

            const normalizedTarget = target + numberSum;

            if (memo[end][normalizedTarget] !== -1) {
                return memo[end][normalizedTarget];
            }

            memo[end][normalizedTarget] = findTargetSumWaysRec(end - 1, target - nums[end]) + findTargetSumWaysRec(end - 1, target + nums[end]);
            return memo[end][normalizedTarget];
        }
        
        return findTargetSumWaysRec(nums.length - 1, target);
    }
}
