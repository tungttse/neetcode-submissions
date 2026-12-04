class Solution {
    isAlphanumberric(char) {
        return (
            (char >='a' && char <= 'z') ||
            (char >='A' && char <= 'Z') ||
            (char >='0' && char <= '9')
        )
    }
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let newStr = ''
        for(let ch of s) {
            if(this.isAlphanumberric(ch)) {
                newStr += ch.toLowerCase();
            }
        }

        let left = 0; 
        let right = newStr.length - 1;
        while(left <= right) {
            if(newStr[left] != newStr[right]) return false;
            left++;
            right--;
        }

        return true;
    }
}
