/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
       let map = new Map();
    let ans = [];
    for (let i = 0; i < numbers.length; i++) {
        if (map.has(target - numbers[i])) {
            ans.push(map.get(target - numbers[i])+1)
            ans.push(i+1);
        } else {
            map.set(numbers[i], i)
        }
    }
    return ans;
};