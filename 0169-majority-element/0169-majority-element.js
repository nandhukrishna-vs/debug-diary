/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let candiate=nums[0];
    let count=1;
    for(let i=1;i<nums.length;i++){
        if(count===0){
            candiate=nums[i];
            count++
        }
        else if(candiate===nums[i]){
            count++;
        }else{
            count--;
        }
    }
    return candiate;
};