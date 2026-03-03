function sum(a,b){
    return a + b;
}

function sub(a,b){
    return a-b;
}
;
function Arithmatic(a,b,fn){
    return fn(a,b)
}

console.log(Arithmatic(3,2,sum));

