class CountSquares {
    private readonly _pointMap: Map<string, number>;
    private readonly _rowPointMap: Map<number, number[][]>;

    public constructor() {
        this._pointMap = new Map<string, number>();
        this._rowPointMap = new Map<number, number[][]>
    }

    /**
     * @param {number[]} point
     * @return {void}
     */
    public add(point: number[]): void {
        const serializedPoint = point.join('-');
        this._pointMap.set(serializedPoint, (this._pointMap.get(serializedPoint) ?? 0) + 1);

        if (this._rowPointMap.has(point[1])) {
            this._rowPointMap.get(point[1]).push(point);
            return;
        }

        this._rowPointMap.set(point[1], [point]);
    }

    /**
     * @param {number[]} point
     * @return {number}
     */
    public count(point: number[]): number {
        const correspondingRowPoints = this._rowPointMap.get(point[1]) ?? [];
        let counter = 0;

        for (let correspondingRowPoint of correspondingRowPoints) {
            const horizontalDistance = Math.abs(correspondingRowPoint[0] - point[0]);

            if (horizontalDistance === 0) {
                continue;
            }
            
            const serializedAboveTargetPoint = `${point[0]}-${point[1] + horizontalDistance}`;
            const serializedAboveCorrespondingRowPoint = `${correspondingRowPoint[0]}-${correspondingRowPoint[1] + horizontalDistance}`;
            const serializedBelowTargetPoint = `${point[0]}-${point[1] - horizontalDistance}`;
            const serializedBelowCorrespondingRowPoint = `${correspondingRowPoint[0]}-${correspondingRowPoint[1] - horizontalDistance}`;

            counter += (this._pointMap.get(serializedAboveTargetPoint) ?? 0) * (this._pointMap.get(serializedAboveCorrespondingRowPoint) ?? 0);
            counter += (this._pointMap.get(serializedBelowTargetPoint) ?? 0) * (this._pointMap.get(serializedBelowCorrespondingRowPoint) ?? 0);
        }

        return counter;
    }
}
