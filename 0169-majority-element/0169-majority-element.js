/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let frequency=new Map();
    for(let i=0;i<nums.length;i++){
        if(frequency.has(nums[i])){
            frequency.set(nums[i],frequency.get(nums[i])+1);
        }else{
            frequency.set(nums[i],1);
        }
    }
    let half=nums.length/2;
    for(let [num,count] of frequency){
        if(count>half){
            return num;
        }
    }
};