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
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head) {
        let map = new Map();
        let curr = head;
        
        while(curr) { 
            if(map.has(curr)) {
                return true;
            }
            map.set(curr, true);
            curr = curr.next;
        }
        return false;
    }
}
