const arr = [5, 2, 0, 3, 6, 7];

const sum = (n) => {
    if(n === -1) return 0;
    if(arr[n] % 2 === 1){
        return arr[n] + sum(n-1);
    } 
    return sum(n-1);
}

const fact = (n) => {
    if(n === 1) return 1;
    return n * fact(n-1);
}

console.log(fact(5));

