function secondgreatest(val){
    let secondmax= -Infinity;
    let max = -Infinity;
    for(let val of arr){
        if(val>max){
            secondmax = max;
            max = val;
        }else if (val < max && val > secondmax){
            secondmax = val;
        }

    }
    return secondmax == -Infinity? -1 :secondmax
}
console.log(secondmaxofanarray[2,7,9,12])