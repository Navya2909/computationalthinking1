// based on recursive
function addnumber(num){
    if(num==1)return 1;
    return num + addnumber(num-1);

}
console.log(addnumber(5))

function factorial(num){
    if(num == 0||num===1)return 1;
    return num * factorial(num-1);

}
console.log(factorial(5))


function sumofnumbers(num){
   if(num == 0)return 0;
   return num%10+sumofnumbers(Math.floor(num/10))
}
console.log(sumofnumbers(14))

