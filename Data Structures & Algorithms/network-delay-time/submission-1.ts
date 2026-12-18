class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    public networkDelayTime(times: number[][], n: number, k: number): number {
        const neighborMap: Map<number, NetworkNeighbor[]> = new Map<number, NetworkNeighbor[]>();

        for (let time of times) {
            const [source, destination, distance] = time;
            neighborMap.set(source, [{label: destination, distance}, ...(neighborMap.get(source) ?? [])]);
        }

        const minHeap: MinHeap<NetworkNode> = new MinHeap<NetworkNode>();
        const networkNodeMap: Map<number, NetworkNode> = new Map<number, NetworkNode>();

        const networkNode = new NetworkNode(0, k);
        minHeap.addItem(networkNode);
        networkNodeMap.set(networkNode.label, networkNode);

        for (let i = 1; i <= n; i++) {
            if (i === k) {
                continue;
            }

            const networkNode = new NetworkNode(Infinity, i);
            networkNodeMap.set(networkNode.label, networkNode);
            minHeap.addItem(networkNode);
        }

        const visited: Set<number> = new Set<number>();
        let minTimeToFullBroadcast = 0;

        while (minHeap.getSize() > 0) {
            const currentNode = minHeap.removeMin();
            visited.add(currentNode.label);

            minTimeToFullBroadcast = Math.max(minTimeToFullBroadcast, currentNode.distanceFromSource);

            for (let neighbor of neighborMap.get(currentNode.label) ?? []) {
                if (visited.has(neighbor.label)) {
                    continue;
                }

                const neighborNetworkNode = networkNodeMap.get(neighbor.label);
                const oldDistanceFromSource = neighborNetworkNode.distanceFromSource;
                const newDistanceFromSource = currentNode.distanceFromSource + neighbor.distance;

                neighborNetworkNode.distanceFromSource = Math.min(oldDistanceFromSource, newDistanceFromSource);
                minHeap.removeItemById(neighborNetworkNode.label);
                minHeap.addItem(neighborNetworkNode);
            }
        }

        if (minTimeToFullBroadcast === Infinity) {
            return -1;
        }

        return minTimeToFullBroadcast;
    }
}

type NetworkNeighbor = {
    label: number;
    distance: number;
}

class NetworkNode implements Comparable, Identifiable {
    public constructor(public distanceFromSource: number, public label: number) {}

    public compare(node: NetworkNode): number {
        return this.distanceFromSource - node.distanceFromSource;
    }

    public getId(): number {
        return this.label;
    }
}

interface Comparable {
    compare(node: Comparable): number;
}

interface Identifiable {
    getId(): number;
}

type MinHeapItem = Comparable & Identifiable;

class MinHeap<T extends MinHeapItem> {
    private readonly _items: T[] = [];
    private readonly _indexMap: Map<number, number> = new Map<number, number>();

    public getItems(): T[] {
        return structuredClone(this._items);
    }

    public getSize(): number {
        return this._items.length;
    }

    public addItem(node: T): void {
        let currentIndex = this._items.push(node) - 1;
        this._indexMap.set(node.getId(), currentIndex);

        if (currentIndex === 0) {
            return;
        }

        this.moveUp(currentIndex);
    }

    public removeItemById(id: number): T {
        return this.removeIndex(this._indexMap.get(id));
    }

    public removeIndex(index: number): T {
        if (index >= this.getSize()) {
            return null;
        }

        if (index === this.getSize() - 1) {
            const item = this._items.pop();
            this._indexMap.delete(item.getId());
            return item;
        }

        const item = this._items[index];
        this._indexMap.delete(item.getId());
        this._items[index] = this._items.pop();
        this._indexMap.set(this._items[index].getId(), index);

        if (index !== 0 && this._items[index].compare(this._items[this.getParentIndex(index)]) < 0) {
            this.moveUp(index);
        } else {
            this.moveDown(index);
        }

        return item;
    }

    public peakMin(): T {
        if (this.getSize() === 0) {
            return null;
        }

        return this._items[0];
    }

    public removeMin(): T {
        return this.removeIndex(0);
    }

    private getParentIndex(index: number): number {
        return Math.floor((index - 1) / 2);
    }

    private getLeftChildIndex(index: number): number {
        return index * 2 + 1;
    }

    private getRightChildIndex(index: number): number {
        return index * 2 + 2;
    }

    private swap(index1: number, index2: number) {
        const temp = this._items[index1];
        this._items[index1] = this._items[index2];
        this._items[index2] = temp;

        this._indexMap.set(this._items[index1].getId(), index1);
        this._indexMap.set(this._items[index2].getId(), index2);
    }

    private moveUp(index: number) {
        let currentIndex = index;

        while (true) {
            if (currentIndex === 0) {
                break;
            }

            const parentIndex = this.getParentIndex(currentIndex);
            const currentItem = this._items[currentIndex];
            const parentItem = this._items[parentIndex];

            if (currentItem.compare(parentItem) > 0) {
                break;
            }

            this.swap(currentIndex, parentIndex);
            currentIndex = parentIndex;
        }
    }

    private moveDown(index: number) {
        let currentIndex = index;

        while (true) {
            const leftChildIndex = this.getLeftChildIndex(currentIndex);
            const rightChildIndex = this.getRightChildIndex(currentIndex);

            const currentItem = this._items[currentIndex];
            const leftChileItem = this._items[leftChildIndex];
            const rightChildItem = this._items[rightChildIndex];

            if ((leftChileItem == null || currentItem.compare(leftChileItem) <= 0) && (rightChildItem == null ||currentItem.compare(rightChildItem) <= 0)) {
                break;
            }

            const minIndex = rightChildItem == null ? leftChildIndex : (leftChileItem.compare(rightChildItem) > 0 ? rightChildIndex : leftChildIndex);
            this.swap(minIndex, currentIndex);
            currentIndex = minIndex;
        }
    }
}