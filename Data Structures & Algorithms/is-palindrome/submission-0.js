class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
                const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");

        for(let i=0;i<Math.floor(cleaned.length/2);i++){
            let indexFromLast = cleaned.length-1-i;
            if(cleaned[i] !== cleaned[indexFromLast] ){
                return false
            }
            
        }
        return true
    }
}
