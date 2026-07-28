const btn = document.getElementById("resetGridBtn");
const container = document.getElementById("gridContainer");
const currentSize = document.getElementById("currentGridSize");

console.info(`INFO: script.js is connected successfully!`);

function outputSize(content) {
  currentSize.textContent = content;
}

function createGrid(n) {
  for (let i = 0; i < n ** 2; i++) {
    let cell = document.createElement("div");
    cell.classList.add("gridCell");
    cell.style.flexBasis = `${100 / n}%`;
    cell.addEventListener("mouseover", () => {
      cell.style.backgroundColor = generateRGB();
    });
    container.appendChild(cell);
  }
  console.info(`INFO: Created a grid of ${n ** 2} cells successfully!`);
  outputSize(`${n} * ${n}`);
  return 0;
}

function resetGrid() {
  container.innerHTML = "";
}

function handleInput() {
  while (true) {
    let input = Number(
      prompt(
        `Enter the number of squares per side\nThe value must be in range 0 ~ 100`,
        16,
      ),
    );
    if (isNaN(input)) {
      alert("Invalid Input! Please Enter a number.");
      continue;
    } else if (input < 0 || 100 < input) {
      alert("Out of Range! Please enter a value in range 0 ~ 100");
      continue;
    } else {
      return input;
    }
  }
}

function generateRGB() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

btn.addEventListener("click", () => {
  resetGrid();
  createGrid(handleInput());
});
createGrid(16);
