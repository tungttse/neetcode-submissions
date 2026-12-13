class Solution:

    def encode(self, strs: List[str]) -> str:
        # ["Hello","World"]

        # list = [5, 5]
        # "5#Hello5#World"
        result = ""
        for st in strs:
            result += str(len(st)) + '#' + st
        return result

    def decode(self, s: str) -> List[str]:
        # "5#Hello5#World"

        left = 0
        result = []
        while left < len(s):
            curr = left
            while s[curr] != '#':
                curr +=1
            # curr = 1
            currLen = int(s[left:curr]) #5
            left = curr + 1 # left = 2 : H
            result.append(s[left: left + currLen])
            left += currLen

        return result
            





        