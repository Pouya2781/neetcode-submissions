class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    public findKthLargest(nums: number[], k: number): number {
        nums.sort((a, b) => a - b);
        nums.reverse();
        return nums[k - 1];
    }
}