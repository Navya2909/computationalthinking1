// function armstrongsum(num){
//     let sum = 0
//     while(num > 0){
//       let digit =num % 10
//          sum += Math.floor (digit**2)
//     }
//        return sum;
// }
// console.log(armstrongsum(11))

function isArmstrong(num) {
    let sum = 0;
    let temp = num;
     let digits = num.toString().length;
    while (temp > 0) {
        let digit = temp % 10;
        sum += Math.pow(digit, digits);
        temp = Math.floor(temp / 10);
    }

    return sum ;
}
console.log(isArmstrong(13))