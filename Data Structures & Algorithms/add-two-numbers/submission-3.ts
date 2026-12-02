/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    public addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode {
        let current1: ListNode = l1;
        let current2: ListNode = l2;
        let carry = 0;
        let sum = 0;

        const calculateSumAndCarry = (value1: number, value2: number, carryIn: number): [number , number] => {
            const temp = (value1 + value2 + carryIn);
            const sum = temp % 10;
            const carry = Math.floor(temp / 10);
            return [sum, carry];
        }

        [sum, carry] = calculateSumAndCarry(current1.val, current2.val, carry);

        const result = new ListNode(sum);
        let prev: ListNode = result;

        current1 = current1.next;
        current2 = current2.next;

        const createNewResultNode = (value: number): void => {
            const newNode = new ListNode(value);
            prev.next = newNode;
            prev = newNode;
        }

        while (current1 != null && current2 != null) {
            [sum, carry] = calculateSumAndCarry(current1.val, current2.val, carry);
            createNewResultNode(sum);

            current1 = current1.next;
            current2 = current2.next
        }

        if (current1 != null) {
            [sum, carry] = calculateSumAndCarry(current1.val, 0, carry);
            createNewResultNode(sum);

            current1 = current1.next;
            
            while (current1 != null) {
                [sum, carry] = calculateSumAndCarry(current1.val, 0, carry);
                createNewResultNode(sum);

                current1 = current1.next;
            }
        }

        if (current2 != null) {
            [sum, carry] = calculateSumAndCarry(current2.val, 0, carry);
            createNewResultNode(sum);

            current2 = current2.next;
            
            while (current2 != null) {
                [sum, carry] = calculateSumAndCarry(current2.val, 0, carry);
                createNewResultNode(sum);

                current2 = current2.next;
            }
        }

        if (carry != 0) {
            createNewResultNode(1);
        }

        return result;
    }
}
