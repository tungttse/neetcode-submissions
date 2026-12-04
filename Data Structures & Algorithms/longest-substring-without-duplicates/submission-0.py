class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        l = 0
        m = 0
        ms = set()
        for i in range(len(s)):
            while s[i] in ms:
                ms.remove(s[l])
                l += 1
                

            ms.add(s[i])
            m = max(m, i-l+1)
        return m

