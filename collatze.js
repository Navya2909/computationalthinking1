function nextcollatzeTerms(num){
    if(num % 2 == 0)
        return number/2;
    
    else{
        return num * 3 +1;
    }
    
}
console.log(nextcollatzeTerms(7));
console.log(nextcollatzeTerms(3))

function collatzeSeries(num){
    let series = [];
    while(num!=1){
        series.nextcollatzeTerm(num);
        number =  nextcollatzeTerms(num);
    }
}