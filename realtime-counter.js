
const textarea = document.getElementById("text-input");
const charCounter = document.getElementById("char-count");
const maxChar = 50;

textarea.addEventListener("input", () => {
  let text = textarea.value;

  if (text.length > maxChar) {
    text = text.slice(0, maxChar);
    textarea.value = text;
    
  }

  const currentLength = text.length;
  charCounter.textContent = `Character Count: ${currentLength}/50`;

  if (currentLength === maxChar) {
    charCounter.style.color = "red";
  } else {
    charCounter.style.color = "black";
  }
  

})
