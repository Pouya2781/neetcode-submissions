class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    public findDuplicate(nums: number[]): number {
        let current = nums[0];
        nums[0] = -1;

        for (let i = 0; i < nums.length; i++) {
            if (nums[current] === -1) {
                return current;
            }

            const visitedIndex = current;
            current = nums[visitedIndex];
            nums[visitedIndex] = -1;
        }

        return null;
    }
}
