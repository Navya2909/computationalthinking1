function isprimenumber(num){
    for(let i =2 ;i<num;i++){
      if(num % i===0){  
            return false;
            }
        }
        return true; 
}v
console.log(isprimenumber(2))


function isprimenumber(num){
    let count = 0;
    for(i=2;i<num;i++){
        if(num%i == 0){
                count++;
        }
    }
    return count == 0
}
console.log(isprimenumber(7))


function isprimenumber(num){
    let count = 0;
    for(i=1;i<=num;i++){
        if(num%i == 0){
                count++;
        }
    }
    return count == 2
}
console.log(isprimenumber(7))


function isprimenumber(num){
    let count = 0;
    for(i = 2;i <= num/2;i++){
        if(num%i == 0){
                count++;
        }
    }
    return count == 0
}
console.log(isprimenumber(7))