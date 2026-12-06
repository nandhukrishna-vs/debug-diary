/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersect = function(nums1, nums2) {
    let frequency = new Map();

    for (let num of nums1) {
        if(frequency.has(num)){
        frequency.set(num,frequency.get(num)+1)
        }else{
            frequency.set(num,1)
        }
    }
    let result = [];

for (let num of nums2) {
    if(frequency.has(num)){
        if(frequency.get(num)>0){
            result.push(num);
            frequency.set(num,frequency.get(num)-1);
        }
    }
}
return result;
};