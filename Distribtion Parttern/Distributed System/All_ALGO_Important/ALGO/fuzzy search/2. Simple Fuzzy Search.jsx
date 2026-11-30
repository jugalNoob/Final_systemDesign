🚀 2. Simple Fuzzy Search
function fuzzySearch(query, words) {
  return words
    .map(word => ({
      word,
      dist: levenshtein(query, word),
    }))
    .filter(item => item.dist <= 2) // tolerance
    .sort((a, b) => a.dist - b.dist)
    .map(item => item.word);
}
🔥 Usage
const words = ["apple", "banana", "mango"];

console.log(fuzzySearch("aple", words));
// ["apple"]