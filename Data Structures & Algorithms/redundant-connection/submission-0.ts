class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    public findRedundantConnection(edges: number[][]): number[] {
        const edgeIndexMap: Map<string, number> = new Map<string, number>();
        const neighborMap: Map<number, number[]> = new Map<number, number[]>();

        edges.forEach((edge, index) => {
            edgeIndexMap.set(`${edge[0]}-${edge[1]}`, index);
            edgeIndexMap.set(`${edge[1]}-${edge[0]}`, index);

            if (neighborMap.has(edge[0])) {
                neighborMap.get(edge[0]).push(edge[1]);
            } else {
                neighborMap.set(edge[0], [edge[1]])
            }

            if (neighborMap.has(edge[1])) {
                neighborMap.get(edge[1]).push(edge[0]);
            } else {
                neighborMap.set(edge[1], [edge[0]])
            }
        });

        const visited: Set<number> = new Set<number>();

        const findRedundantEdgeRec = (node: number, prev: number): [number, number] => {
            visited.add(node);

            for (let neighbor of neighborMap.get(node)) {
                if (visited.has(neighbor)) {
                    if (prev !== neighbor) {
                        return [node, neighbor];
                    }

                    continue;
                }

                const redundantEdge = findRedundantEdgeRec(neighbor, node);

                if (redundantEdge != null) {
                    return redundantEdge;
                }
            }

            return null;
        }

        const redundantEdge = findRedundantEdgeRec(1, null);
        const cycle: number[] = [];
        visited.clear();

        const findCycleRec = (node: number, start: number, end: number): boolean => {
            cycle.push(node);
            visited.add(node);

            if (node === end) {
                return true;
            }

            for (let neighbor of neighborMap.get(node)) {
                if ((node === start && neighbor === end) || (node === end && neighbor === start)) {
                    continue;
                }

                if (visited.has(neighbor)) {
                    continue;
                }

                if (findCycleRec(neighbor, start, end)) {
                    return true;
                }
            }

            cycle.pop();

            return false;
        }

        findCycleRec(redundantEdge[0], redundantEdge[0], redundantEdge[1]);

        const cycleEdges: [number, number][] = cycle.map((node, index) => [node, cycle[(index + 1) % cycle.length]]);
        const cycleEdgesSortedByInputIndex = cycleEdges.sort((edge1, edge2) => edgeIndexMap.get(edge2.join('-')) - edgeIndexMap.get(edge1.join('-')));
        const lastRedundantEdge = edges[edgeIndexMap.get(cycleEdgesSortedByInputIndex[0].join('-'))];

        return lastRedundantEdge;
    }
}
