const arr = [5, 10, 15, 20, 25, 30];
let sumOdd = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
        sumOdd += arr[i];
    }
}

console.log("Sum of odd elements:", sumOdd); 