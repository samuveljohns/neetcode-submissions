class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    
    longestConsecutive(nums) {
         
        let numSet = new Set(nums);

        let continousNumberLength = 0;
        for(let num of nums){
            if(!numSet.has(num-1)){
                let length = 1;
                while(numSet.has(num + length)){
                    length++;
                }
                continousNumberLength = Math.max(length ,continousNumberLength )

            }
        }
        return continousNumberLength;
        
    }
}
