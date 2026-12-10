class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {number}
     */
    public minDistance(word1: string, word2: string): number {
        const memo = new Array(word1.length).fill(0).map(() => new Array(word2.length).fill(-1));

        const minDistanceRec = (wordIndex1: number, wordIndex2: number) => {
            if (wordIndex1 < 0 || wordIndex2 < 0) {
                return Math.max(wordIndex1, wordIndex2) + 1;
            }

            if (memo[wordIndex1][wordIndex2] !== -1) {
                return memo[wordIndex1][wordIndex2];
            }

            if (word1.charAt(wordIndex1) === word2.charAt(wordIndex2)) {
                memo[wordIndex1][wordIndex2] = minDistanceRec(wordIndex1 - 1, wordIndex2 - 1);
                return memo[wordIndex1][wordIndex2];
            }

            memo[wordIndex1][wordIndex2] = Math.min(
                minDistanceRec(wordIndex1, wordIndex2 - 1),
                minDistanceRec(wordIndex1 - 1, wordIndex2),
                minDistanceRec(wordIndex1 - 1, wordIndex2 - 1),
            ) + 1;

            return memo[wordIndex1][wordIndex2];
        }

        return minDistanceRec(word1.length - 1, word2.length - 1);
    }
}
