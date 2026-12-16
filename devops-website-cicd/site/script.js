const hint = document.getElementById("copyHint");
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      hint.textContent = "Copied: " + value;
    } catch {
      hint.textContent = "Copy is unavailable in this browser. Select the command manually: " + value;
    }
  });
});
