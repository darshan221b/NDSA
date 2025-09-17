const bubble = (a) => {
    let n = a.length;
    for(let i=0; i<n-1; i++){
        for(let j=0; j<n-1-i; j++){
            if(a[j] > a[j+1]){
                let temp = a[j];
                a[j] = a[j+1];
                a[j+1] = temp;
            }
        }
    }
    return a;
}

console.log(bubble([3,5,2,1,7,4]))