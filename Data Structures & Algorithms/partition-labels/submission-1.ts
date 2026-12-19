class Solution {
    /**
     * @param {string} s
     * @return {number[]}
     */
    public partitionLabels(s: string): number[] {
        const letterFirstAppearancePartitionIndex: number[] = new Array(26).fill(-1);
        const partitionLengths: number[] = [];
        let currentPartitionIndex = 0;

        for (let letter of s) {
            const letterIndex = this.convertLetterToIndex(letter);

            if (letterFirstAppearancePartitionIndex[letterIndex] === -1) {
                letterFirstAppearancePartitionIndex[letterIndex] = currentPartitionIndex;
                partitionLengths[currentPartitionIndex] = 1;
                currentPartitionIndex++;
                continue;
            }

            for (let i = 0; i < 26; i++) {
                if (letterFirstAppearancePartitionIndex[i] < currentPartitionIndex && letterFirstAppearancePartitionIndex[i] > letterFirstAppearancePartitionIndex[letterIndex]) {
                    letterFirstAppearancePartitionIndex[i] = letterFirstAppearancePartitionIndex[letterIndex];
                }
            }

            partitionLengths[letterFirstAppearancePartitionIndex[letterIndex]] = partitionLengths.slice(letterFirstAppearancePartitionIndex[letterIndex], currentPartitionIndex).reduce((acc, partitionLength) => acc + partitionLength, 0) + 1;
            currentPartitionIndex = letterFirstAppearancePartitionIndex[letterIndex] + 1;
        }

        return partitionLengths.slice(0, currentPartitionIndex);
    }

    private convertLetterToIndex(letter: string): number {
        return letter.charCodeAt(0) - 'a'.charCodeAt(0);
    }
}
