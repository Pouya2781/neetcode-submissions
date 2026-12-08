class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    public permute(nums: number[]): number[][] {
        const permutations: number[][] = [];
        const currentSet: Set<number> = new Set<number>();

        const permuteRec = (): void => {
            if (currentSet.size === nums.length) {
                permutations.push([...currentSet]);
                return;
            }

            for (let i = 0; i < nums.length; i++) {
                if (!currentSet.has(nums[i])) {
                    currentSet.add(nums[i]);
                    permuteRec();
                    currentSet.delete(nums[i]);
                }
            }
        }

        permuteRec();

        return permutations;
    }
}
