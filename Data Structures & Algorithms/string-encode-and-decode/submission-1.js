class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let result="";
        for(let str of strs){
            result +=str.length+"#"+str;
        }
        console.log(result);
        return result;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let result = [];
        let i=0;
        while(i<str.length)
        {
            let j=i;
            while(str[j]!="#")
            {
                j++;
            }
            let strLeng = Number(str.substring(i,j));
            let extractStr = str.substring(j+1,strLeng+j+1);
            result.push(extractStr);
            i=j+1+strLeng;
        }
        return result;
    }
}
