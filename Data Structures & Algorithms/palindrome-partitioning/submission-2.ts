class Solution {
    /**
     * @param {string} s
     * @return {string[][]}
     */
    public partition(s: string): string[][] {
        const result: string[][] = [];
        let currentPartitions = []

        const partitionRec = (sliceIndex: number, currentPartition: string): void => {
            if (sliceIndex === s.length - 1) {
                if (this.isPalindrome(currentPartition)) {
                    currentPartitions.push(currentPartition);
                    result.push([...currentPartitions]);
                    currentPartitions.pop();
                }

                return;
            }

            if (this.isPalindrome(currentPartition)) {
                currentPartitions.push(currentPartition);
                partitionRec(sliceIndex + 1, s.charAt(sliceIndex + 1));
                currentPartitions.pop();
            }

            partitionRec(sliceIndex + 1, currentPartition + s.charAt(sliceIndex + 1));
        }

        partitionRec(0, s.charAt(0));

        return result;
    }

    private isPalindrome(s: string): boolean {
        return s === s.split('').reverse().join('');
    }
}