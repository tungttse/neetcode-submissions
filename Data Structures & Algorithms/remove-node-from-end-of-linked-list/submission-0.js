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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let l = 0;
        let tmp = head;
        while(tmp) {
            l++;
            tmp = tmp.next;
        }

        let removeIndex = l-n;
        if(removeIndex == 0) {
            return head.next;
        }

        let i = 0;
        let tmp1 = head;
        let prev = null;

        while(tmp1) {
            if(i === removeIndex) {
                // remove here
                prev.next = tmp1.next;
                return head;
            }
           
            prev = tmp1;
            tmp1 = tmp1.next;
             i++;
        }

        return head;


    }
}
