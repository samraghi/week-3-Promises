function chunk(array, size){
    const result = [];
    for(let i = 0; i < array.length; i += size){
        result.push(array.slice(i,i+size)); //array.slice(startIndex, endIndex)
    }
return result;
}

const arr = [1,2,3,4,5,6,7,8,9];
console.log(chunk(arr,3));