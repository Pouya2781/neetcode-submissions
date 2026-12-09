type TaskCount = {
    task: number,
    count: number;
}

class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    public leastInterval(tasks: string[], n: number): number {
        let taskCounts: TaskCount[] = new Array(26).fill(0).map((_, index) => ({task: index, count: 0}));
        for (let task of tasks) {
            const taskIndex = task.charCodeAt(0) - 'A'.charCodeAt(0);
            taskCounts[taskIndex].count++;
        }

        const taskHeap = new MaxHeap();
        const taskCooldowns = new Map<number, TaskCount[]>();
        let cycleIndex = 0;

        taskCounts.filter(taskCount => taskCount.count !== 0).forEach((taskCount) => {
            taskHeap.addItem(taskCount);
        });

        while (true) {
            const cooldownedTasks = taskCooldowns.get(cycleIndex) ?? [];
            taskCooldowns.delete(cycleIndex);

            for (let task of cooldownedTasks) {
                taskHeap.addItem(task);
            }

            if (taskCooldowns.size === 0 && taskHeap.getSize() === 0) {
                return cycleIndex;
            }

            if (taskHeap.getSize() > 0) {
                const task = taskHeap.removeMax();
                task.count--;

                if (task.count > 0) {
                    const cooldown = cycleIndex + n + 1;
                    if (taskCooldowns.has(cooldown)) {
                        taskCooldowns.get(cooldown).push(task);
                    } else {
                        taskCooldowns.set(cooldown, [task]);
                    }
                }
            }

            cycleIndex++;
        }
    }
}


class MaxHeap {
    public _items: TaskCount[] = [];

    public getItems(): TaskCount[] {
        return structuredClone(this._items);
    }

    public peekMax(): TaskCount {
        if (this._items.length === 0) {
            return null;
        }

        return this._items[0];
    }

    public getSize(): number {
        return this._items.length;
    }

    public addItem(item: TaskCount): void {
        let itemIndex = this._items.push(item) - 1;
        let parentIndex = this.getParentIndex(itemIndex);

        while (itemIndex !== 0 && this.isBigger(this._items[itemIndex], this._items[parentIndex])) {
            this.swap(itemIndex, parentIndex);
            itemIndex = parentIndex;
            parentIndex = this.getParentIndex(itemIndex);
        }
    }

    public removeMax(): TaskCount {
        if (this._items.length === 0) {
            return null;
        }

        if (this._items.length === 1) {
            return this._items.pop();
        }

        const removedItem = this._items[0];
        this._items[0] = this._items.pop();

        let itemIndex = 0;
        let leftChildIndex = this.getLeftChildIndex(itemIndex);
        let rightChildIndex = this.getRightChildIndex(itemIndex);

        const updateItemIndex = (index: number): void => {
            itemIndex = index;
            leftChildIndex = this.getLeftChildIndex(itemIndex);
            rightChildIndex = this.getRightChildIndex(itemIndex);
        }

        const swapCurrentItem = (index: number): void => {
            this.swap(itemIndex, index);
            updateItemIndex(index);
        }

        while (this.hasLeftChild(itemIndex)) {
            if (this.hasRightChild(itemIndex))  {
                if (this.isBigger(this._items[rightChildIndex] ,this._items[leftChildIndex])) {
                    if (this.isBigger(this._items[rightChildIndex] ,this._items[itemIndex])) {
                        swapCurrentItem(rightChildIndex);
                        continue;
                    }

                    break;
                }
                
                if (this.isBigger(this._items[leftChildIndex] ,this._items[itemIndex])) {
                    swapCurrentItem(leftChildIndex);
                    continue;
                }

                break;
            }

            if (this.isBigger(this._items[leftChildIndex] ,this._items[itemIndex])) {
                swapCurrentItem(leftChildIndex);
                continue;
            }

            break;
        }

        return removedItem;
    }

    public getParentIndex(index: number): number {
        return Math.floor((index - 1) / 2);
    }

    public getLeftChildIndex(index: number): number {
        return ((index + 1) * 2) - 1;
    }

    public getRightChildIndex(index: number): number {
        return (index + 1) * 2;
    }

    public hasLeftChild(index: number): boolean {
        return this.getLeftChildIndex(index) < this._items.length;
    }

    public hasRightChild(index: number): boolean {
        return this.getRightChildIndex(index) < this._items.length;
    }

    public swap(index1: number, index2: number): void {
        const temp = this._items[index1];
        this._items[index1] = this._items[index2];
        this._items[index2] = temp;
    }

    public isBigger(item1: TaskCount, item2: TaskCount): boolean {
        return item1.count > item2.count;
    }
}
