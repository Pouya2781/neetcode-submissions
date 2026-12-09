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
            for (let currentGroupCount = 0; currentGroupCount < groupedNumbers[index][1]; currentGroupCount++) {
                currentSubset.push(groupedNumbers[index][0]);
                subsets.push([...currentSubset]);

                for (let groupIndex = index + 1; groupIndex < groupedNumbers.length; groupIndex++) {
                    subRec(groupIndex);
                }
            }

            currentSubset.splice(currentSubset.length - groupedNumbers[index][1], groupedNumbers[index][1]);
        }

        for (let groupIndex = 0; groupIndex < groupedNumbers.length; groupIndex++) {
            subRec(groupIndex);
        }

        return subsets;
    }
}
