/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
        let i = 0;
    let j = 1;
    while (i < nums.length - 1) {
        if (nums[i] !== nums[i + 1]) {
            nums[j++] = nums[i + 1];
        }
        i++;
    }
    return j;
};