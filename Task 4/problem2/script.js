function createDiv(width, height, text) {
  const container = document.getElementById("container");

  const newDiv = document.createElement("div");

  newDiv.style.width = width + "px";
  newDiv.style.height = height + "px";
  newDiv.textContent = text;

  newDiv.style.border = "1px solid black";
  newDiv.style.marginTop = "10px";

  container.appendChild(newDiv);
}


createDiv(200, 100, "Hello this is a box!");