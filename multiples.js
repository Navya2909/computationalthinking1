function countMultiples(start, end, divisor) {
  const first = Math.ceil(start / divisor);
  const last = Math.floor(end / divisor);
  return last - first + 1;
}


const count = countMultiples(1, 100, 5); 
console.log(count)