//  const arr = [14,2,7,89,26]
//  console.log(ascendSort(arr))


// function ascendSort(arr){
//     let len = arr.length;
//     for(let i =0;i < len;i++){
//         for(let j = 1;j < len - i;j++){
//             if(arr[j-1] > arr[j]){
//                 let temp = arr[j-1];
//                 arr[j-1] = arr[j];
//                 arr[j] = temp
//             }
//         }
//     }
//     return arr;
// }

 const arr = [14,2,7,89,26]
 console.log(ascendSort(arr))


function ascendSort(arr){
    let len = arr.length;
    for(let i =0;i < len;i++){
        for(let j = 1;j < len - i;j++){
            if(arr[j-1] < arr[j]){
                let temp = arr[j-1];
                arr[j-1] = arr[j];
                arr[j] = temp
            }
        }
    }
    return arr;
}
