function ginortS(str) {
  let lower = [];
  let upper = [];
  let odd = [];
  let even = [];

  for (let ch of str) {
    if (ch >= 'a' && ch <= 'z') {
      lower.push(ch);
    } 
    else if (ch >= 'A' && ch <= 'Z') {
      upper.push(ch);
    } 
    else if (Number(ch) % 2 === 1) {
      odd.push(ch);
    } 
    else {
      even.push(ch);
    }
  }

  
  lower.sort();
  upper.sort();
  odd.sort();
  even.sort();

  return lower.join("") + upper.join("") + odd.join("") + even.join("");
}

console.log(ginortS("HelloWorld1234"));
