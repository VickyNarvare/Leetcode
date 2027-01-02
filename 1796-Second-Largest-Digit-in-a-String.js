/**
 * @param {string} s
 * @return {number}
 */

var secondHighest = function (s) {
    let firstLargest = -1;
    let secondLargest = -1;

    for (let i = 0; i < s.length; i++) {
        let num = Number(s[i]);

        if (num >= 0 && num <= 9 && Number.isInteger(num)) {
            if (num > firstLargest) {
                secondLargest = firstLargest;
                firstLargest = num;
            } else if (num > secondLargest && num < firstLargest) {
                secondLargest = num;
            }
        }
    }

    return secondLargest;
};
