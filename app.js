const form = document.querySelector("#demo-form");
const message = document.querySelector("#form-message");
const year = document.querySelector("#year");

if (year) year.textContent = new Date().getFullYear();

if (form && message) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.textContent = "Thanks! This demo form is working locally.";
    form.reset();
  });
}
