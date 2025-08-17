const numbers = [12,3,41,25,78,18,37,21];
console.log(numbers.filter((val,index)=>(val % 2 ===0)));
console.log(numbers.reduce((sum,val)=>(sum+val),100));
console.log(numbers.reduceRight((sum,val)=>(sum+val)));

const names =["apple","banana","grapes"]
console.log(names.filter((val)=>(val.length>5)).reduceRight((prev,curr)=>(prev + curr),"fruits:"))
const number = [1,3,5,7,9]
console.log(number.reduceRight((prev,curr)=>(prev + curr),"numbers:"))
const num = [1,2,3,4,5,6,8,10]

console.log(num.filter((val,index)=>(val % 2 ==0)));
console.log(num.filter((val,index)=>(val % 2 == 0),(sum+val)))