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
     * @return {number[]}
     */
    rightSideView(root) {
        let rs = [];
        let q = new Queue();
        q.push(root);
        while(!q.isEmpty()) {
            let rightNode = null;
            const qLen = q.size();
            for(let i = 0; i < qLen; i++) {
                let node = q.pop();
                if(node) {
                    rightNode = node;
                    q.push(node.left);
                    q.push(node.right);
                }
            }

            if(rightNode) {
                rs.push(rightNode.val);
            }
        }
        return rs;
    }
}
