type ValueAtTimestamp = {
    timestamp: number;
    value: string;
}

class TimeMap {
    private readonly _keyStore = new Map<string, ValueAtTimestamp[]>();

    public constructor() {}

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    public set(key: string, value: string, timestamp: number): void {
        if (this._keyStore.has(key)) {
            this._keyStore.get(key).push({timestamp, value});
            return;
        }

        this._keyStore.set(key, [{timestamp, value}]);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    public get(key: string, timestamp: number): string {
        const valueAtTimestamps = this._keyStore.get(key);

        if (valueAtTimestamps == null) {
            return "";
        }

        const timestampBinarySearch = (start: number, end: number): string => {
            if (start > end) {
                if (end === -1) {
                    return "";
                }

                return valueAtTimestamps[end].value;
            }

            const mid = Math.floor((start + end) / 2);

            if (timestamp < valueAtTimestamps[mid].timestamp) {
                return timestampBinarySearch(start, mid - 1);
            }

            return timestampBinarySearch(mid + 1, end);
        }

        return timestampBinarySearch(0, valueAtTimestamps.length - 1);
    }
}
