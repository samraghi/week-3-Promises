function sum(a,b){
    return a+b;
}
 
function div(a,b){
    return a/b;
}

function multiply(a,b){
    return a*b;
}

function sub(a,b){
    return a - b;
}

function Operation(a,b,fn){
    return fn(a,b);
}

console.log (Operation(4,6,multiply));