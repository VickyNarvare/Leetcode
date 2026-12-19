/**
 * @param {number[]} nums
 * @return {number}
 */
var maxFrequencyElements = function (nums) {
    let map = new Map()
    let maxFreq = 1;
    let freq = 0;
    for (let i = 0; i < nums.length; i++) {
        if (map.has(nums[i])) {
            map.set(nums[i], map.get(nums[i]) + 1)
        } else {
             map.set(nums[i], 1);

        }
    }
    for(let value of map.values()){
         if (value > maxFreq) {
            maxFreq = value;
            freq = value;
        } else if (value === maxFreq) {
            freq += value;
        }
    }
   return freq;
};