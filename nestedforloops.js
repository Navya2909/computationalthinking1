// function nextedforloops(num){
//     let pattern = ''
//     for(i=0;i<=num;i++){
//         for(j=0;j<=num;j++){
//             pattern += i
//         }
//         pattern += '\n';
//      }    
//      return pattern   
// }
// console.log(nextedforloops(5))

// function hallosquare(num){
//     let pattern = " "
//     for(let row = 1;row<num;row++){
//         for( let col=1;col<num;col++){
//             if(let )
//             pattern += "*"
//         }
//         pattern += '\n';
//      }    
//      return pattern   
// }
// console.log(hallosquare(6))
// 


// function triangle(num){
//     let pattern = ""
//     for(let i = 1;i< num;i++){
//         for(let j = 1;j <= i ;j++){
//           pattern += "*"
//         }
//         pattern += "\n"
//     }
//     return pattern 
// }
// console.log(triangle(5))

// function triangle1(num){
//     let pattern = ""
//     for(let i=1 ;i<=num;i++){
//         for(let j=1;j<=num-i;j++){
//             pattern += "*"
//         }
//          pattern += "\n"
//     }
//     return pattern
// }
// console.log(triangle1(6))


 function triangle3(num){
     let result = '';
     for (let i = 1; i <= num; i++) {
         let pattern = '';
         for (let j = 1; j <= num-i; j++) {
            pattern += ' ';
         }
         for (let k = 1; k <= i; k++) {
             pattern += '*';
         }
         result += pattern + '\n';
     }
     return result;
 }
 console.log(triangle3(5));

// function triangle4
// for (let i = n; i >= 1; i--) {
//   let spaces = " ".repeat(n - i);
//   let stars = "*".repeat(2 * i - 1);
//   console.log(spaces + stars);
// }




