type sortNode = {
    index: number;
    value: number;
}

class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    public carFleet(target: number, position: number[], speed: number[]): number {
        const positionSortNodes: sortNode[] = position.map((pos, index) => ({index, value: pos}));
        positionSortNodes.sort((a, b) => a.value - b.value);

        const sortedPositions = positionSortNodes.map((positionSortNode) => positionSortNode.value);
        const sortedSpeeds = [];

        for (let positionSortNode of positionSortNodes) {
            sortedSpeeds.push(speed[positionSortNode.index]);
        }

        let fleetCount = 1;
        let currentFleetTimeToTarget = (target - sortedPositions.pop()) / sortedSpeeds.pop();

        while (sortedPositions.length > 0) {
            const currentCarTimeToTarget = (target - sortedPositions.pop()) / sortedSpeeds.pop();

            if (currentCarTimeToTarget > currentFleetTimeToTarget) {
                fleetCount++;
                currentFleetTimeToTarget = currentCarTimeToTarget;
            }
        }

        return fleetCount;
    }
}
