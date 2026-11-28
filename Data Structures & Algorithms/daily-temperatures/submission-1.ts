class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    public dailyTemperatures(temperatures: number[]): number[] {
        const stack: [number, number][] = [[0, temperatures[0]]];
        const result: number[] = new Array(temperatures.length).fill(0);

        for (let  i = 0; i < temperatures.length; i++) {
            if (stack.length === 0 || stack.at(-1)[1] >= temperatures[i]) {
                stack.push([i, temperatures[i]]);
                continue;
            }

            while (stack.length > 0 && stack.at(-1)[1] < temperatures[i]) {
                const index = stack.pop()[0];
                result[index] = i - index;
            }

            stack.push([i, temperatures[i]]);
        }

        return result;
    }
}
