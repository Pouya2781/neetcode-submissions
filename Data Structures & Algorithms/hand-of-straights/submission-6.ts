type NumberGroup = {
    num: number;
    count: number;
}

class ListNode {
    public constructor(public value: NumberGroup, public next: ListNode = null, public prev: ListNode = null) {}
}

class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    public isNStraightHand(hand: number[], groupSize: number): boolean {
        if (hand.length % groupSize !== 0) {
            return false;
        }

        const numMap = new Map<number, number>();

        for (let num of hand) {
            numMap.set(num , (numMap.get(num) ?? 0) + 1);
        }

        const numberGroups = [...numMap.entries()].map(([key, value]) => ({num: key, count: value}));

        numberGroups.sort((a, b) => a.num - b.num);

        let head = new ListNode(numberGroups[0]);
        let prev = head;

        for (let i = 1; i < numberGroups.length; i++) {
            const listNode = new ListNode(numberGroups[i]);
            listNode.prev = prev;
            prev.next = listNode;
            prev = listNode;
        }

        let currentGroupSize: number = 0;
        let currentGroupBatchSize: number = 0;
        let prevChosenValue: number = null;
        let current = head;

        const removeCurrent = (): void => {
            if (current === head) {
                head = head.next;
            } else {
                if (current.next == null) {
                    current.prev.next = null;
                } else {
                    current.prev.next = current.next;
                    current.next.prev = current.prev;
                }
            }
        }

        const checkGroupEnd = (): boolean => {
            if (currentGroupSize === groupSize) {
                if (head == null) {
                    return true;
                }

                currentGroupSize = 0;
                currentGroupBatchSize = 0;
                prevChosenValue = null;
                current = head;
            }
        }

        const traverseToNextNode = () => {
            prevChosenValue = current.value.num;
            current = current.next;
            currentGroupSize++;
        }

        while (current != null) {
            if (prevChosenValue == null) {
                removeCurrent();
                currentGroupBatchSize = current.value.count;
                traverseToNextNode();

                if (checkGroupEnd()) {
                    return true;
                }

                continue;
            }

            if (current.value.num - prevChosenValue === 1 && current.value.count >= currentGroupBatchSize) {
                if (current.value.count === currentGroupBatchSize) {
                    removeCurrent();
                } else {
                    current.value.count -= currentGroupBatchSize;
                }

                traverseToNextNode();

                if (checkGroupEnd()) {
                    return true;
                }

                continue;
            }

            return false;
        }

        return false;
    }
}
