const text = document.getElementById("text-container");

document.getElementById("colorchange").addEventListener("click", function () {
  const colorValue = document.getElementById("colorbox").value;
  text.style.color = colorValue;
});

document.getElementById("fontsize").addEventListener("input", function () {
  text.style.fontSize = this.value + "px";
});

document.getElementById("italic").addEventListener("click", function () {
  text.style.fontStyle =
    text.style.fontStyle === "italic" ? "normal" : "italic";
});

document.getElementById("underline").addEventListener("click", function () {
  text.style.textDecoration =
    text.style.textDecoration === "underline" ? "none" : "underline";
});

document.getElementById("bold").addEventListener("click", function () {
  text.style.fontWeight = text.style.fontWeight === "bold" ? "normal" : "bold";
});

document.getElementById("list").addEventListener("change", function () {
  text.style.fontFamily = this.value;
});

document.getElementById("getstyle").addEventListener("click", function () {
  const cssOutput =
    `color: ${text.style.color}; ` +
    `font-size: ${text.style.fontSize}; ` +
    `font-family: ${text.style.fontFamily}; ` +
    `font-weight: ${text.style.fontWeight}; ` +
    `font-style: ${text.style.fontStyle}; ` +
    `text-decoration: ${text.style.textDecoration};`;

  document.getElementById("css-props").textContent = cssOutput;
});
