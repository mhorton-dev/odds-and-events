const main = document.getElementById("app");
const arrBank = [];
const arrOdds = [];
const arrEvens = [];

/**Add given number to arrBank */
const addToBank = (numbers) => {
  arrBank.push(number);
};

/*sort the first number from the bank to the odd/even output*/
function sort() {
  if (arrBank.length > 0) {
    const number = arrBank.shift();
    if (number % 2 === 0) {
      arrEvens.push(number);
    } else {
      arrOdds.push(number);
    }
  }
}

/*Sort the first number in the bank*/
function sortFirst() {
  sort();
  render();
}

/*Sort all the numbers in the bank*/
function sortAll() {
  for (num of arrBank) {
    sort();
  }
  render();
}
/*
Create input form
*/

function CreateForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Add a number to the bank
      <input name = "number" type="number" />
    </label>
    <button type="submit" data-action="add" id = "add-button">Add</button>
    <button type="submit" data-action="sortOne id = "sortOne-button">Sort One</button>
    <button type="submit" data-action="sortAll-button" id="sortAll-button>Sort All</button>
  `;
  return $form;
}

//render
const render = () => {
  const $app = document.getElementById("app");
  console.log($app);
  $app.innerHTML = `
  <h1>Odds and Evens</h1>
  <InputForm id ="input"></InputForm>
  <OutputBank id = "outputBank"></OutputBank>;
  <OutputOdds id = "outputOdds"></OutputOdds>
  <OutputEvens id = "outputEvens"></OutputEvens>`;

  $app.querySelector("InputForm#input").replaceWith(CreateForm());

  //Add event listener to add button
  const buttonAdd = document.getElementById("add-button");
  buttonAdd.addEventListener("click", (event) => {
    event.preventDefault();
    const action = event.action;

    switch (action) {
      case "add":
        const data = new FormData($form);
        const number = data.get("number");
        addToBank(+number);

        if (!number || number === 0) return;
        break;
      case "sortOne":
        sortFirst();
        break;
      case "sortAll":
        sortAll();
        break;
    }
  });
  const outputBank = document.getElementById("outputBank");
  if (arrBank.length !== 0) return;
  outputBank.replaceWith(InputBank("Bank", arrBank));
  if (arrOdds.length !== 0) return;
  const outputOdds = document.getElementById("outputOdds");
  outputOdds.replaceWith(sortFirst());
  if (arrEvents.length !== 0) return;
  const outputEvens = document.getElementById("outputEvens");
  outputEvens.replaceWith(sortAll());
  $app
    .querySelector("OutputEvens#outputEvens")
    .replaceWith(OutputEvens("Evens", arrEvens));
};

function AddToBank(num) {
  const $section = document.createElement("span");
  $section.textContent = num;
}

/******************************
 * @component
 * @param {string} label
 * @param {number[]} numbers
 ******************************/

const InputBank = (label, numbers) => {
  const $bank = document.createElement("section");

  $bank.classList.add("bank");
  $bank.innerHTML = `
    <h2>${label}</h2>
    <output></output>`;
  if (numbers.length > 0) {
    const $numbers = numbers.map(num);
    $bank.querySelector("output").replaceChildren(...$numbers);
    return $bank;
  }
};

render();
