type NodeTraversal = {
    start: number;
    finish: number;
    value: number;
}

class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    public findOrder(numCourses: number, prerequisites: number[][]): number[] {
        const neighborMap = new Map<number, number[]>(new Array(numCourses).fill(0).map((_, index) => [index, []]));
        for (let prerequisite of prerequisites) {
            neighborMap.get(prerequisite[1]).push(prerequisite[0]);
        }

        const visited: Set<number> = new Set<number>();
        const nodeTraversalMap: Map<number, NodeTraversal> = new Map<number, NodeTraversal>();
        const nodeTraversals: NodeTraversal[] = [];
        let time = 0;

        const dfsRec = (node: number) => {
            visited.add(node);
            time++;

            const nodeTraversal: NodeTraversal = {
                start: time,
                finish: -1,
                value: node,
            }

            for (let neighbor of neighborMap.get(node)) {
                if (!visited.has(neighbor)) {
                    dfsRec(neighbor);
                }
            }

            time++;
            nodeTraversal.finish = time;
            nodeTraversalMap.set(node, nodeTraversal);
            nodeTraversals.push(nodeTraversal);
        }

        for (let i = 0; i < numCourses; i++) {
            if (!visited.has(i)) {
                dfsRec(i);
            }
        }

        for (let prerequisite of prerequisites) {
            const originNode = prerequisite[1];
            const destinationNode = prerequisite[0];

            if (
                nodeTraversalMap.get(destinationNode).start < nodeTraversalMap.get(originNode).start &&
                nodeTraversalMap.get(destinationNode).finish > nodeTraversalMap.get(originNode).finish
            ) {
                return [];
            }
        }

        nodeTraversals.reverse();

        return nodeTraversals.map(nodeTraversal => nodeTraversal.value);
    }
}
