type CarState = {
    position: number;
    speed: number;
}

class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    public carFleet(target: number, position: number[], speed: number[]): number {
        const carStates: CarState[] = position.map((pos, index) => ({position: pos, speed: speed[index]}));
        carStates.sort((a, b) => a.position - b.position);

        let fleetCount = 1;
        let currentCarState = carStates.pop();
        let currentFleetTimeToTarget = (target - currentCarState.position) / currentCarState.speed;

        while (carStates.length > 0) {
            currentCarState = carStates.pop();
            const currentCarTimeToTarget = (target - currentCarState.position) / currentCarState.speed;

            if (currentCarTimeToTarget > currentFleetTimeToTarget) {
                fleetCount++;
                currentFleetTimeToTarget = currentCarTimeToTarget;
            }
        }

        return fleetCount;
    }
}
