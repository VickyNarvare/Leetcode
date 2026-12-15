/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {

    const length = nums.length

    const value = (i) => {
        return nums[i]
    }

    for (let i = 0; i < length; i++) {
        for (let j = i+1; j < length; j++) {
            if (value(i) + value(j) === target) {
                return [i, j]
            }
        }
    }

};