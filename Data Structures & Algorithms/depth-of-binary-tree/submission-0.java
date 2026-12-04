/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    public int maxDepth(TreeNode root) {
        int maxDepthValue = 0;

        if(root == null) return maxDepthValue;

        int depthLeft = maxDepthValue;
        int depthRight = maxDepthValue;
        depthLeft = 1 + maxDepth(root.left);

        depthRight = 1 + maxDepth(root.right);

        return Math.max(depthLeft, depthRight);
    }
}