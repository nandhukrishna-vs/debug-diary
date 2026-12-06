/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    let longest=0;
    let set = new Set(nums);
    for(let num of set){
    let currentNumber=num;
    let count=1;
    if (!set.has(currentNumber - 1)) {
        while(set.has(currentNumber+1)){
                count++;
                currentNumber=currentNumber+1;
        }
                if(count>longest){
                    longest=count;
                }
    }
    }
    return longest;
};