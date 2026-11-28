class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    public checkInclusion(s1: string, s2: string): boolean {
        if (s2.length < s1.length) {
            return false;
        }
        
        const letterCountS1 = new Array(26).fill(0);
        for (let i = 0; i < s1.length; i++) {
            letterCountS1[s1.charCodeAt(i) - 'a'.charCodeAt(0)]++;
        }

        for (let i = 0; i < s2.length - s1.length + 1; i++) {
            const letterCountS2SubStr = new Array(26).fill(0);

            for (let j = i; j < i + s1.length; j++) {
                letterCountS2SubStr[s2.charCodeAt(j) - 'a'.charCodeAt(0)]++;
            }

            let match = true;
            for (let j = 0; j < 26; j++) {
                if (letterCountS1[j] !== letterCountS2SubStr[j]) {
                    match = false;
                    break;
                }
            }

            if (match) {
                return true;
            }
        }

        return false;
    }
}
