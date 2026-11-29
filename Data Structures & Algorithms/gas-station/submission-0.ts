class Solution {
    /**
     * @param {number[]} gas
     * @param {number[]} cost
     * @return {number}
     */
    public canCompleteCircuit(gas: number[], cost: number[]): number {
        let currentStartingStationIndex = 0;
        let currentGas = gas[0];
        let stationCount = 0;
        let stationIndex = 0;

        while (true) {
            stationCount++;

            if (currentGas < cost[stationIndex]) {
                stationIndex = (stationIndex + 1) % gas.length;
                currentStartingStationIndex = stationIndex;
                currentGas = gas[stationIndex];

                if (stationCount > gas.length) {
                    return -1;
                }

                continue;
            }

            currentGas -= cost[stationIndex];
            stationIndex = (stationIndex + 1) % gas.length;
            currentGas += gas[stationIndex];

            if (stationIndex === currentStartingStationIndex) {
                return currentStartingStationIndex;
            }
        }
    }
}
