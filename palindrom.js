function palindrom(num){
    let org = num;
    let rev = 0;
    while(num>0){
        let digit = num % 10
        rev = rev * 10 + digit;
        num = Math.floor(num/10);
    }
    return org == rev;
}
console.log(palindrom(121))



// digit count of a number
function digitcount(num){
    let count=0
    while(num>0) {
        num=Math.floor (num / 10)
            count++
}   
return count
}
console.log(digitcount(17349))

// sum of digit of number
function sumofdigit(num) {
    let sum=0
    while(num>0){
         sum += num %10
         
}
return sum
} 
console.log(sumofdigit(17349))