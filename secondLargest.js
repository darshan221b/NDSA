const arr = [3,6,9,15,20,70,50]

function secondLargest() {
    if(arr.length < 2) return null; // In case of empty array
    let largest  = -Infinity;
    let secondbig = -Infinity;
    for(let i =0; i< arr.length; i++){
        if(arr[i] > largest){
            secondbig = largest;
            largest = arr[i];
        }
        else if(arr[i] > secondbig && arr[i] != largest){ //this is in case of duplicates
            secondbig = arr[i];
        }
    }
    return secondbig;
}

console.log(secondLargest());