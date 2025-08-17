// arthematic oerands = values,variables
//   operators(+,-,*,/,%)
// let num1 = 20, num2 = 30
// console.log(`${num1}+${num2}=${num1+num2}`)
// console.log(`${num1}-${num2}=${num1-num2}`)
// console.log(`${num1}*${num2}=${num1*num2}`)
// console.log(`${num1}/${num2}=${num1/num2}`)
// console.log(`${num1}%${num2}=${num1%num2}`)

// // assignment operators
// student = 30
// student += 1
// console.log(student)
// student -= 1
// console.log(student)
// student **= 2
// console.log(student)
// student *= 2   
// console.log(student)
// student %= 3
// console.log(student)
// student /= 2
// console.log(student)


// increment and decrement

student = 30
student++
console.log(student)
student--
console.log(student)

/* operator precedence
1.parenthesis()
2.exponential
3.multiplication and division and modulo
4.addition and substraction
*/
let num = 1+2*3/6**7
console.log(num)

// how to accept userinput
let username;
username = window.prompt("what is your name")
console.log(username)