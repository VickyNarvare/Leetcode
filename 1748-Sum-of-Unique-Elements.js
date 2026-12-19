/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfUnique = function (nums) {
    const map = new Map();
    let sum = 0;

    for (const num of nums) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    for (const [num, freq] of map) {
        if (freq === 1) {
            sum += num;
        }
    }

    return sum;
}