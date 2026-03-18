function checkDisarium(num) {
  let str = num.toString();
  let sum = 0;

  for (let i = 0; i < str.length; i++) {
    sum += Math.pow(Number(str[i]), i + 1);
  }

  return sum === num ? "Disarium" : "Not Disarium";
}

console.log(checkDisarium(175)); 