function moveZeros(arr) {
  let nonZero = arr.filter(num => num !== 0);
  let zeros = arr.filter(num => num === 0);
  return [...nonZero, ...zeros];
}


console.log(moveZeros([10, 0, 5, 20, 0, 12, 0]));
