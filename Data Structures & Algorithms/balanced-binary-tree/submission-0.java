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
    public boolean isBalanced(TreeNode root) {
        if(root == null) return true;
        
        int hLeft = heightTree(root.left);
        int hright = heightTree(root.right);
        if(Math.abs(hLeft - hright) > 1) {
            return false;
        }

        return isBalanced(root.left) && isBalanced(root.right);

    }

    public int heightTree(TreeNode root) {
        if(root == null) return 0;
        return 1 + Math.max(heightTree(root.left), heightTree(root.right));
    }
}
