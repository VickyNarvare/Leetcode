/**
 * @param {string} jewels
 * @param {string} stones
 * @return {number}
 */
var numJewelsInStones = function(jewels, stones) {
    let set1 = new Set();
    let count = 0;
    for(let i = 0; i<jewels.length;i++){
        set1.add(jewels[i]);
    }
    for(let i = 0; i<stones.length;i++){
        if(set1.has(stones[i])) count++;
    }
return count;
};