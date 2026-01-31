const textBox = document.getElementById("textBox");
const countSpan = document.getElementById("wordCount");
const limit = 150;

textBox.addEventListener("input", () => {
  // spaces remove karke sirf characters count
  let text = textBox.value.replace(/\s/g, "");

  let charCount = text.length;

  if (charCount > limit) {
    // limit ke baad typing stop
    textBox.value = textBox.value.slice(0, limit);
    charCount = limit;
  }

  countSpan.innerText = charCount;
});
