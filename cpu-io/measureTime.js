function sum(){
    let sum = 0;
    for (let i=0; i<100000; i++){
        sum += i;
    }
return sum;
}

const start = performance.now();
sum();
const end = performance.now();

let executionTime = start - end;
console.log(executionTime);
