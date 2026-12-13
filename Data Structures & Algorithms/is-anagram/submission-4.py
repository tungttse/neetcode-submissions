class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        
        sorted_s = sorted(s)
        sorted_t = sorted(t)

        return sorted_s == sorted_t
        # if sorted_s != sorted_t:
        #     return False
        # return True

        # for i in range(len(sorted_s)):
        #     if sorted_s[i] != sorted_t[i]:
        #         return False
        # return True


        freq = {}

        for c in s:
            freq[c] = freq.get(c, 0) + 1
        
        for c in t:
            if c not in freq:
                return False
            else:
                freq[c] -= 1
                if freq[c] < 0:
                    return False
            
        for i in freq.values():
            if i != 0:
                return False
        
        return True


        
        
        


