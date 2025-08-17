// function lefttriangle(num){
//     let pattern = ""
//     for(let i=1;i<=num;i++){
//         for(let j=1;j<=i;j++){
//             pattern +="*"
//         }
//         pattern += "\n"
//     }
//        return pattern
// }
// console.log(lefttriangle(5))



// function pattern(num){
// let pattern=""
// for(let i=1;i<=num;i++){
//     for(let j=i;j<=num;j++){
//         pattern +="*"
//     }
//     pattern += "\n"
// }
// return pattern
// }
// console.log(pattern(5))

// function pattern5(num) {
//     let pattern = "";
//     for (let i = 1; i <= num; i++) {
        
//         for (let j = 1; j < i; j++) {
//             pattern += " ";
//         }
        
//         for (let k = i; k <= num; k++) {
//             pattern += "*";
//         }
// //         pattern += "\n";
// //     }
// //     return pattern;
// // }
// // console.log(pattern5(5))



// function pattern2(num){
//     let pattern = ""
//          for(let i=1;i<=num;i++){
      
//         for(let k=1;k<=num-i;k++){
//             pattern += " "
//         }
//         for(let j=1;j<=i;j++){
//             pattern += "*"
//         }
//         pattern += "\n"
//     }
//     return pattern       
// }
// console.log(pattern2(5))




// function pattern1(num){
//     let pattern = ""
//          for(let i=1;i<=num;i++){
      
//         for(let k=1;k<=num-i;k++){
//             pattern += " "
//         }
//         for(let j=1;j<=i;j++){
//             pattern += "* "
            
//         }
//         pattern += "\n"
//     }
//     return pattern       
// }
// console.log(pattern1(5))


function pattern9(num){
    let str = "";
    for(let row=1;row<=num;row++){
        for(let col=1;col<=num;col++){
            if(col==1||row==1||col==num||row == Math.ceil(num/2)){
                str += "*";
            }else{
                str +=" ";
            }
        }
        str += "\n"
    }
    return str;
}
console.log(pattern9(5))


function patters7(num){
    let pattern = ""
    for(let row = 1;row <= num;row++){
        for(let col=1;col<= row;col++){
            if(row == 1||col ==1||row==col)   
             pattern += "*"
            }
             
    }
}


const person = {
    firstname : "navya",
    lastname  : "battula",
    city      : "hyderabad",
    age       :20,
    adderss : {
        plot_no :15,
        aptname :hjk
    }
}



