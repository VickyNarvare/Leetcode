/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var searchRange = function (nums, target) {
    let first = 0;
    let last = nums.length - 1;
    let findIdx = function (first, last, target, isStarting) {
        let ans = -1;
        while (first <= last) {
            let mid = Math.floor((last + first) / 2);
            if (nums[mid] === target) {
                ans = mid;
                if (isStarting) last = mid - 1
                else first = mid + 1
            } else if (nums[mid] < target) first = mid + 1
            else last = mid - 1;
        }
        return ans;
    }
    let ansArr = new Array(2);
    ansArr[0] = findIdx(first, last, target, true);
    ansArr[1] = findIdx(first, last, target, false);
    return ansArr;
};