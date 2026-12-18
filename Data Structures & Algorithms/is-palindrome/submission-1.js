class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let n = s.length;
        let start = 0;
        let end = n-1;
        while(start<end)
        {
            if(!/[a-zA-Z0-9]/.test(s[start]))
            {
                start++;
                continue;
            }
            if(!/[a-zA-Z0-9]/.test(s[end]))
            {
                end--;
                continue;
            }
            if(s[start].toLowerCase() != s[end].toLowerCase())
            {
                return false;
            }
            start++;
            end--;
        }
        return true;
    }
    
}
