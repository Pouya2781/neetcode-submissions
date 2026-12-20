class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    public isInterleave(s1: string, s2: string, s3: string): boolean {
        if (s1.length + s2.length !== s3.length) {
            return false;
        }

        const memo: boolean[][] = new Array(s1.length).fill(0).map(() => new Array(s2.length).fill(null));

        const isInterleaveRec = (firstStringEnd: number, secondStringEnd: number): boolean => {
            const targetStringEnd = firstStringEnd + secondStringEnd + 1;

            if (firstStringEnd === -1) {
                let isMatching = true;

                for (let i = 0; i <= secondStringEnd; i++) {
                    if (s2.charAt(i) !== s3.charAt(i)) {
                        isMatching = false;
                    }
                }

                return isMatching;
            }

            if (secondStringEnd === -1) {
                let isMatching = true;

                for (let i = 0; i <= firstStringEnd; i++) {
                    if (s1.charAt(i) !== s3.charAt(i)) {
                        isMatching = false;
                    }
                }

                return isMatching;
            }

            if (memo[firstStringEnd][secondStringEnd] !== null) {
                return memo[firstStringEnd][secondStringEnd];
            }

            memo[firstStringEnd][secondStringEnd] = 
                (
                    s1.charAt(firstStringEnd) === s3.charAt(targetStringEnd) &&
                    isInterleaveRec(firstStringEnd - 1, secondStringEnd)
                ) ||
                (
                    s2.charAt(secondStringEnd) === s3.charAt(targetStringEnd) &&
                    isInterleaveRec(firstStringEnd, secondStringEnd - 1)
                );

           return memo[firstStringEnd][secondStringEnd];
        }

        return isInterleaveRec(s1.length - 1, s2.length - 1);
    }
}
