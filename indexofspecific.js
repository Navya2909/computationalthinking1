 const arr1 = [10, 20, 30, 40, 50];
  const target = 40;

  const index = arr1.indexOf(target);

 if (index !== -1) {
     console.log(`Element ${target} found at index ${index}`);
 } else {
     console.log(`Element ${target} not found`);
}