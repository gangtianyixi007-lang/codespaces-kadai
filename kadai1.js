function fizzbuzz (n) {
    const ret = [];
    for(let i = 1;i<=n;i++){
        const fizzflag = (i%3===0)?true:false;
        const buzzflag = (i%5===0)?true:false;
        
        if(fizzflag && buzzflag){   ret.push("FizzBuzz");}
        else if(fizzflag){          ret.push("Fizz");}
        else if(buzzflag){          ret.push("Buzz");}
        else{                       ret.push(i);}
    }
    return ret;
}