const merge = (a,b) => {

    let res = [];
    let curr = 0;
    let i=0, j=0; 
    while(i<a.length && j<b.length){
        if(a[i] < b[j]){
            res[curr] = a[i];
            i++;
        } else {
            res[curr] = b[j];
            j++;
        }
        curr++;
    }

    if(i === a.length){
        while(j < b.length){
            res[curr] = b[j];
            curr++;
            j++;
        }
        return res;
    }

    if(j === b.length){
        while(i < a.length){
            res[curr] = a[i];
            curr++;
            i++;
        }
        return res;
    }

}

const mergeSort = (a) => {
    if(a.length === 1) return a;
    let mid = Math.floor(a.length/2);
    let left  = mergeSort(a.slice(0,mid));
    let right = mergeSort(a.slice(mid))

    return merge(left, right);
}

console.log(mergeSort([3,5,7,1,2,4,0]))