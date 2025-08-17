 function greatest(a,b,c,d){
     if(a > b && a > c && a > d){
         return a
     }else if(b > c && b > d){
         return b
    }else if(c > d){
         return c
    }else{
         return d
     }
 }
console.log(greatest(5,90,55,22))