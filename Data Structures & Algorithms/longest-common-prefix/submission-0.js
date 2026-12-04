class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let res = "";
        let firstStr = strs[0];
     

        for(let i = 0 ; i < firstStr.length; i++) {
            // for(let st in strs) {
            for(let j = 0 ; j < strs.length; j++) {
                let st = strs[j];
                if(i === st.length || st[i] != firstStr[i]) {
                    return res;
                }
            }

            res +=firstStr[i];
            
        } 
        return res;
    }
}
