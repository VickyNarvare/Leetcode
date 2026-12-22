/**
 * @param {number[]} nums
 * @return {number}
 */
var findGCD = function(nums) {
    let min = Math.min(...nums);
    let max = Math.max(...nums);
    return GCD(min,max)
};
function GCD(a , b){
    if(b==0) return a;
    return GCD(b,a%b);
}