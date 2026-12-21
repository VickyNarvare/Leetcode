/**
 * @param {number[]} nums
 * @return {number}
 */
var findGCD = function (nums) {
    let minNumber = nums[0];
    let maxNumber = nums[0];
    let GCD = 0;
    for (let i = 1; i < nums.length; i++) {
        if(minNumber > nums[i]) minNumber = nums[i] 
        if(maxNumber < nums[i]) maxNumber = nums[i];
    }
    for (let j = 1; j <= maxNumber; j++) {
        if (minNumber % j === 0 && maxNumber % j === 0) { GCD = j }
    }
    console.log(minNumber,maxNumber)
    return GCD
}