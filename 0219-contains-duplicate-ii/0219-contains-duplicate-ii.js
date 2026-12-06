/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function(nums, k) {
    let map=new Map();
    for(let i=0;i<nums.length;i++){
        let currentindex=i;
        if(map.has(nums[i])){
            let previousindex=map.get(nums[i]);
            if(Math.abs(currentindex-previousindex)<=k){
                return true;
            }
        }
        map.set(nums[i],i)

    }
    return false;
};