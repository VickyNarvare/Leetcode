/**
 * @param {string} sentence
 * @return {boolean}
 */
var checkIfPangram = function (sentence) {
    let SentanceHashSet = new Set();
    for (let i = 0; i < sentence.length; i++) {
        SentanceHashSet.add(sentence[i]);
    }
    return (SentanceHashSet.size == 26) ? true : false;
};