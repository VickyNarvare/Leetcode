/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray = function (nums) {
    let first = 0, last = nums.length-1;
    let mergeSort = (nums, first, last) => {
        if (first >= last) return
       let mid = Math.floor((last + first ) / 2);
        mergeSort(nums, first, mid)
        mergeSort(nums, mid + 1, last)
        merge(nums, first, mid, last)
    }
    let merge = (nums, first, mid, last) => {
        let SortedNums = new Array(last - first + 1);
        let i = first; let j = mid + 1; let k = 0;
        while (i <= mid && j <= last) {
            if (nums[i] < nums[j]) SortedNums[k++] = nums[i++];
            else SortedNums[k++] = nums[j++];
        }
        while (i <= mid)  SortedNums[k++] = nums[i++]
        while (j <= last)  SortedNums[k++] = nums[j++]
        i = first, k = 0;
        while (k < SortedNums.length) nums[i++] = SortedNums[k++]
    }
    mergeSort(nums, first, last);
    return nums;
};