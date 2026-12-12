class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
         t = t.split('').sort().join('');
         s = s.split('').sort().join('');

        if(s === t)
        {
            return true;
        }
        else
        {
             return false;
        }
       
    }
}
