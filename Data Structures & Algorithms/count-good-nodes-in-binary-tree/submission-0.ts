/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    public goodNodes(root: TreeNode | null): number {
        let goodNodesCount = 0;

        const dfs = (node: TreeNode | null, maxSeen: number): null => {
            if (node == null) {
                return;
            }

            if (node.val >= maxSeen) {
                goodNodesCount++;
            }

            const newMaxSeen = Math.max(maxSeen, node.val);
            dfs(node.left, newMaxSeen);
            dfs(node.right, newMaxSeen);
        }

        dfs(root, -Infinity);

        return goodNodesCount;
    }
}
