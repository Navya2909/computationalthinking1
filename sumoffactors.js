


function sumoffactors(num){
    let sum = 0;
    for(let i = 1;i<=num;i++){
    
        if(num % i == 0){
            sum += i
        }
         }     return sum;
    
}
console.log(sumoffactors(6))


 function aliquotsum(num){
    let sum = 0
    for(i=1;i<num;i++){
        if(num % i==0)
            sum += i
    }
    return sum
 }
console.log(aliquotsum(6))


function isperfectnumber(num){
   let  sum = aliquotsum(num)
    if(sum == num){
        return "perfectnumber";
    }else if (sum > num){
        return "abundantnumber";
    }else {
        return "deficientnumber";
    }
    
}
console.log(isperfectnumber(8))