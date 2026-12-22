/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function(x) {
    if(x==0 || x==1) return x;
    let i ;
    for(i=1;i*i<=x;i++){

        if(i*i == x) return i;
     
        
    }
    return i-1 ;
};