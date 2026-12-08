const form = document.querySelector("form");

function onFormSubmit() {
  event.preventDefault();

  const data = new FormData(event.target);

  const dataObject = Object.fromEntries(data.entries());
  dataObject.toppings = data.getAll("toppings");

  console.log(dataObject);

  form.reset();
}

form.addEventListener("submit", onFormSubmit);
