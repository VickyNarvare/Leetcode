/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function (x) {
    // using binary search
    let left = 1, right = x, ans = 0;
    while (left <= right) {
        mid = Math.floor((left + right) / 2)
        if (mid <= Math.floor(x / mid)) {
            ans = mid;
            left = mid + 1;
        }
        else { right = mid - 1 };
    }
    return ans
};