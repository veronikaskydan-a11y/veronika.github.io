// Завдання 2. Динамічна зміна тексту
const dynamicHeading = document.querySelector("#dynamic-heading");
const changeTextButton = document.querySelector("#change-text-button");

changeTextButton.addEventListener("click", () => {
  dynamicHeading.textContent = "Чудово! Текст успішно змінено за допомогою JavaScript.";
  dynamicHeading.style.color = "#5865c7";
  dynamicHeading.style.fontSize = "22px";
});

// Завдання 3. Привітання та перевірка введеного імені
const nameInput = document.querySelector("#name-input");
const greetButton = document.querySelector("#greet-button");
const clearButton = document.querySelector("#clear-button");
const greetingResult = document.querySelector("#greeting-result");

greetButton.addEventListener("click", () => {
  const name = nameInput.value.trim();

  if (name === "") {
    greetingResult.textContent = "Будь ласка, введи своє ім’я.";
    greetingResult.className = "result error";
    return;
  }

  greetingResult.textContent = `Привіт, ${name}!`;
  greetingResult.className = "result success";
});

clearButton.addEventListener("click", () => {
  nameInput.value = "";
  greetingResult.textContent = "";
  greetingResult.className = "result";
  nameInput.focus();
});