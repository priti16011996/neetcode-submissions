class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();
        for(let i=0; i<nums.length; i++)
        {
            if(map.has(nums[i]))
            {
                map.set(nums[i],(map.get(nums[i]) || 0)+1);
            }
            else
            {
                map.set(nums[i],1);
            }
        }
        // Step 2: Sort by frequency
        let sortedMap = [...map.entries()]
            .sort((a,b) => b[1] - a[1]);

        // Step 3: Return top K elements
        return sortedMap.slice(0, k).map(item => item[0]);
        }
    }
    
