const generateElement = () => Math.floor(Math.random() * 100) + 1;

const generateArray = () => {
  const arr = [];
  for (let i = 0; i < 5; i++) {
    arr.push(generateElement());
  }
  return arr;
};

const generateContainer = () => document.createElement("div");

const fillArrContainer = (element, array) => {
  element.innerHTML = "";
  for (const num of array) {
    element.innerHTML += `<span>${num}</span>`;
  }
};

const isOrdered = (a, b) => a <= b;

const swapElements = (array, index) => {
  if (!isOrdered(array[index], array[index + 1])) {
    const temp = array[index];
    array[index] = array[index + 1];
    array[index + 1] = temp;
    return true;
  }
  return false;
};
const highlightCurrentEls = (element, index) => {
  const children = element.children;
  if (children[index]) {
    children[index].style.border = "2px dashed red";
  }
  if (children[index + 1]) {
    children[index + 1].style.border = "2px dashed red";
  }
};

const generateBtn = document.getElementById("generate-btn");
const sortBtn = document.getElementById("sort-btn");
const startingArray = document.getElementById("starting-array");
const arrayContainer = document.getElementById("array-container");

let genArray = [];

generateBtn.addEventListener("click", () => {
  while (arrayContainer.children.length > 1) {
    arrayContainer.removeChild(arrayContainer.lastElementChild);
  }

  genArray = generateArray();
  fillArrContainer(startingArray, genArray);
});

const markSorted = (element) => {
  element.style.border = "2px solid green";
};

sortBtn.addEventListener("click", () => {
  if (genArray.length === 0) {
    genArray = generateArray();
    fillArrContainer(startingArray, genArray);
  }

  while (arrayContainer.children.length > 1) {
    arrayContainer.removeChild(arrayContainer.lastElementChild);
  }

  const arr = [...genArray];
  const n = arr.length;

  highlightCurrentEls(startingArray, 0);

  const markSorted = (element) => {
    element.style.border = "2px solid green";
  };

  while (true) {
    let passSwapped = false;

    for (let j = 0; j < n - 1; j++) {
      const didSwap = swapElements(arr, j);
      if (didSwap) passSwapped = true;

      const isLastInPass = (j === n - 2);

      if (!isLastInPass) {
        const step = generateContainer();
        fillArrContainer(step, arr);
        highlightCurrentEls(step, j + 1);
        arrayContainer.appendChild(step);
      } else {
        if (!passSwapped) {
          const finalStep = generateContainer();
          fillArrContainer(finalStep, arr);
          markSorted(finalStep);
          arrayContainer.appendChild(finalStep);
          return;
        } else {
          const step = generateContainer();
          fillArrContainer(step, arr);
          highlightCurrentEls(step, 0);
          arrayContainer.appendChild(step);
        }
      }
    }
  }
});

