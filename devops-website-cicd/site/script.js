const button = document.getElementById("changeButton");
const status = document.getElementById("status");
button.addEventListener("click", () => {
  status.textContent = "JavaScript test passed!";
});
