// let sum = addTwonumbers(5,8);
// console.log(sum);



// function addTwonumbers(n1,n2){
//     return n1 + n2;
// }
// function addTwonumbers1(n1,n2){
//     console.log(n1+n1);
// }




function fizzbuzz(num){
    if((num %3==0)&&(num%5==0)){
    return "fizzbuzz";
    }else if(num%3==0){
        return "fizz";
    }else if(num%5==0){
        return "buzz";
     } else{
        return "invalid"
     }
}
    
console.log(fizzbuzz(5))


