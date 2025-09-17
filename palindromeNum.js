var isPalindrome = function(x) {

    if(x<0) return false;

    let rev = 0;
    let n=x;

    while(n>0){
        let rem = n%10;
        rev = rev*10 + rem
        n = Math.floor(n/10);
    }

    return rev===x;
    
};

var reverse = function(x) {

    let rev = 0;
    let n = Math.abs(x);

    while(n > 0){
        let rem = n%10;
        rev = rev*10 + rem;
        n = Math.floor(n/10);
    }

    if(x < 0){
        rev *= -1;
    }

    return rev;
    
};