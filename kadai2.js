function isPrime (n) {
    if(n<=1){return false;}
    for(let a = 2;a <= Math.sqrt(n);a++){
        if(n%a === 0){
            return false;
        }
    }
    return true;
}