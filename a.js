// function primeinrange(start,end){
//     const primes = [];
//     for(let i= start;i <= end;i++){
//         if (isPrime(i)){
//      primes.push(i);
//         }
//     }
//     return primes;
// }
// console.log(primeinrange(2,20))




class person{
    constructor(firstName,lastname,age){
        this.firstName = firstName
        this.lastname = lastname;
        this.age = age
    }
    fullName = ()=>{
        return `${this.firstName}${this.lastname}`
    }
}

const user1 = new person(`navya`,`battula`,20);
console.log(user1.fullName());

class student extends person{
    constructor(firstName,lastname,age,studentId){
        super(firstName,lastname,age);
        this.student = studentId;
        this.college = this.college;

    }
}
const s1 = new student("navya")
console.log(s1)