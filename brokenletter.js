function countValidWords(str, brokenLetter) {
  let words = str.split(" ");
  let count = 0;

  for (let word of words) {
    if (!word.includes(brokenLetter)) {
      count++;
    }
  }

  return count;
}

console.log(countValidWords("hello world", "d")); 