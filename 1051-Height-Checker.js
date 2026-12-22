/**
 * @param {number[]} heights
 * @return {number}
 */
var heightChecker = function (heights) {
    let expected = [...heights];
    let count = 0;
   
for (let i = 0; i < expected.length; i++) {
    for (let j = 0; j < expected.length - i - 1; j++) {
        if (expected[j] > expected[j + 1]) {
            let temp = expected[j];
            expected[j] = expected[j + 1];
            expected[j + 1] = temp;
        }
    }
}

    for (let i = 0; i <= expected.length; i++) {
        if (heights[i] !== expected[i]) {
           count++
        }
    }
    return count;
};