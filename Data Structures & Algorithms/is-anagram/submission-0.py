class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False

        freq = {}

        for c in s:
            freq[c] = freq.get(c, 0) + 1
        
        for c in t:
            if c in freq:
                freq[c] -= 1
        
        for i in freq.values():
            if i != 0:
                return False
        
        return True


        
        
        


