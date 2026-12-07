type LRUNode = {
    value: number;
    key: number;
    next: LRUNode;
    prev: LRUNode;
}

class LRUCache {
    private readonly _map: Map<number, LRUNode> = new Map<number, LRUNode>();
    private _head: LRUNode;
    private _tail: LRUNode;

    /**
     * @param {number} capacity
     */
    public constructor(private readonly _capacity: number) {}

    /**
     * @param {number} key
     * @return {number}
     */
    public get(key: number): number {
        this.use(key);
        return this._map.get(key)?.value ?? -1;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    public put(key: number, value: number): void {
        if (this._map.size === 0) {
            const newLRUNode: LRUNode = {value, key, next: this._head, prev: null};
            this._head = newLRUNode;
            this._tail = newLRUNode;
            this._map.set(key, newLRUNode);
            return;
        }

        const existingLRUNode = this._map.get(key);

        if (existingLRUNode == null) {
            const newLRUNode: LRUNode = {value, key, next: this._head, prev: null};
            this._head.prev = newLRUNode;
            this._head = newLRUNode;
            this._map.set(key, newLRUNode);

            if (this._map.size > this._capacity) {
                this._map.delete(this._tail.key);
                this._tail = this._tail.prev;
                this._tail.next = null;
            } else if (this._map.size === 1) {
                this._tail.prev = newLRUNode;
            }

            return;
        }

        existingLRUNode.value = value;
        this.use(key);
    }

    private use(key: number): void {
        const existingLRUNode = this._map.get(key);

        if (existingLRUNode == null || this._map.size === 1 || this._head === existingLRUNode) {
            return;
        }

        if (this._tail === existingLRUNode) {
            existingLRUNode.prev.next = null;
            this._tail = existingLRUNode.prev;
            existingLRUNode.prev = null;
            this._head.prev = existingLRUNode;
            existingLRUNode.next = this._head;
            this._head = existingLRUNode;
            return;
        }

        existingLRUNode.prev.next = existingLRUNode.next;
        existingLRUNode.next.prev = existingLRUNode.prev;
        existingLRUNode.prev = null;
        existingLRUNode.next = this._head;
        this._head.prev = existingLRUNode;
        this._head = existingLRUNode;
        return;
    }
}
