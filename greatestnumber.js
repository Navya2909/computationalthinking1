const arr = [3, 7, 2, 9, 4];
   let maxNum = arr[0];

 for (let i = 1; i < arr.length; i++) {
    if (arr[i] > maxNum) {
         maxNum = arr[i];
     }
 }

 console.log("Greatest number:", maxNum);