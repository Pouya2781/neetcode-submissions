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

        const memo: boolean[][][] = new Array(s1.length).fill(0).map(() => new Array(s2.length).fill(0).map(() => [null, null]));

        const isInterleaveRec = (firstStringEnd: number, secondStringEnd: number, turn: 0 | 1): boolean => {
            const targetStringEnd = firstStringEnd + secondStringEnd + 1;

            if (turn === 0) {
                if (firstStringEnd === -1) {
                    return targetStringEnd === -1;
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
            } else {
                if (secondStringEnd === -1) {
                    return targetStringEnd === -1;
                }

                if (firstStringEnd === -1) {
                    let isMatching = true;

                    for (let i = 0; i <= secondStringEnd; i++) {
                        if (s2.charAt(i) !== s3.charAt(i)) {
                            isMatching = false;
                        }
                    }

                    return isMatching;
                }
            }

            if (memo[firstStringEnd][secondStringEnd][turn] !== null) {
                return memo[firstStringEnd][secondStringEnd][turn];
            }

            memo[firstStringEnd][secondStringEnd][turn] = false;

            if (turn === 0) {
                for (let substringLength = 1; substringLength <= firstStringEnd + 1; substringLength++) {
                    if (s1.charAt(firstStringEnd - substringLength + 1) !== s3.charAt(targetStringEnd - substringLength + 1)) {
                        break;
                    }

                    if (isInterleaveRec(firstStringEnd - substringLength, secondStringEnd, 1)) {
                        memo[firstStringEnd][secondStringEnd][turn] = true;
                        break;
                    }
                }
            } else {
                for (let substringLength = 1; substringLength <= secondStringEnd + 1; substringLength++) {
                    if (s2.charAt(secondStringEnd - substringLength + 1) !== s3.charAt(targetStringEnd - substringLength + 1)) {
                        break;
                    }

                    if (isInterleaveRec(firstStringEnd, secondStringEnd - substringLength, 0)) {
                        memo[firstStringEnd][secondStringEnd][turn] = true;
                        break;
                    }
                }
            }

           return memo[firstStringEnd][secondStringEnd][turn];
        }

        return isInterleaveRec(s1.length - 1, s2.length - 1, 0) || isInterleaveRec(s1.length - 1, s2.length - 1, 1);
    }
}
