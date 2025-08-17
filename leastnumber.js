const arr = [3, 7, 2, 9, 4];
 let minNum = arr[0];
 for (let i = 1; i < arr.length; i++) {
     if (arr[i] < minNum) {
         minNum = arr[i];
}
 }

 console.log("Least number:", minNum);