/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function (s) {
    let hashSet = new Set();
    for (let num = 0; num < s.length; num++) {
        let n = Number(s[num])
        if (!isNaN(n)) hashSet.add(Number(s[num]));
    }
    let firstLargest = -1;
    let secondLargest = -1;
    for (let num of hashSet) {
        if (num > firstLargest) {
            secondLargest = firstLargest;
            firstLargest = num;
        } else if (num > secondLargest && num < firstLargest) {
            secondLargest = num
        }
    }
    return secondLargest;
};