//  fibinocciseries
 function fibinocciseries(n){
    const fib = [0,1]
  for(let i = 2;i < n;i++){
    fib[i]=fib[i-1]+fib[i-2];
  }
  return fib.slice(0,n);
}
console.log(fibinocciseries(10));


// find the nth fibonacci
function nthfibonacci(n){
    if(n <=1){
        return n;
    }
    let prev = 0;
    let current = 1;
    for(let i= 2;i<=n;i++){
        const next = prev+current;
        prev = current;
        current = next;
    }
    return current;
}
console.log(nthfibonacci(4))

// nthfibonacci using recursion

 function fibonacci(n){
     if(n === 0)return 0
    if(n === 1)return 1
     return fibonacci(n-1) + fibonacci(n-2)
 }
 console.log(fibonacci(7))


// fibonacci with recursion
 function fibonacci(n){
    if(n === 0)return 0
    if(n === 1)return 1
    return fibonacci(n-1) + fibonacci(n-2)
}
function fibonacciseries(n){
    let result = []
    for(i = 0;i < n;i ++){
        result.push(fibonacci(i))
    }
    return result
}
console.log(fibonacciseries(10))


// odd palindrome

 function printOddPalindromes(start, end) {
    if (start > end) return;

    if (start % 2 !== 0 && isPalindrome(start)) {
        console.log(start);
    }

    printOddPalindromes(start + 1, end);
}

let range_Start = 10;
let range_End = 200;

printOddPalindromes(range_Start, range_End);

// palindrom

function isPalindrome(num) {
    let a = num;
    let b = 0;
    for (let temp = num; temp > 0; temp = Math.floor(temp / 10)) {
        let digit = temp % 10;
        b = b * 10 + digit;
    }
    return a === b;
}


// next palindrome
function nextPalindrome(num) {
    let next = num + 1;
    while (true) {
        if (isPalindrome(next)) {
            return next;
        }
        next++;
    }
}
let number = 121;
let result = nextPalindrome(number);
console.log("Next palindrome after " + number + " is " + result);


