class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    public subsetsWithDup(nums: number[]): number[][] {
        const numberMap = new Map<number, number>()
        for (let num of nums) {
            numberMap.set(num, (numberMap.get(num) ?? 0) + 1)
        }

        const subsets = [[]];
        const currentSubset = [];
        const groupedNumbers = [...numberMap.entries()];

        const subRec = (index: number) => {
            for (let currentGroupCount = 1; currentGroupCount <= groupedNumbers[index][1]; currentGroupCount++) {

                currentSubset.push(...new Array(currentGroupCount).fill(groupedNumbers[index][0]));
                subsets.push([...currentSubset]);

                for (let groupIndex = index + 1; groupIndex < groupedNumbers.length; groupIndex++) {
                    subRec(groupIndex);
                }

                currentSubset.splice(currentSubset.length - currentGroupCount, currentGroupCount);
            }
        }

        for (let groupIndex = 0; groupIndex < groupedNumbers.length; groupIndex++) {
            subRec(groupIndex);
        }

        return subsets;
    }
}
