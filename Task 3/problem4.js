function countVC(str) {
  str = str.toLowerCase();
  let vowels = "aeiou";
  let vCount = 0, cCount = 0;

  for (let ch of str) {
    if (/[a-z]/.test(ch)) {
      if (vowels.includes(ch)) vCount++;
      else cCount++;
    }
  }
  return { vowels: vCount, consonants: cCount };
}

console.log(countVC("This is a sample JavaScript sentence."));
