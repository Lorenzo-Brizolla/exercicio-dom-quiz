const inputs = document.querySelectorAll("input");

inputs.forEach((input) => {
  input.addEventListener("input", () => {
    if (input.value == input.getAttribute("data-resposta")) {
      input.style.borderColor = "green";
    } else {
      input.style.borderColor = "red";
    }
  });
});
