const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const nameInput = document.getElementById("fullName").value.trim();
  const emailInput = document.getElementById("email").value.trim();
  const statusInput = document.getElementById("status").value;

  if (!nameInput || !emailInput || !statusInput) {
    return;
  }

  formMessage.style.display = "block";
  formMessage.textContent = "Registration recorded for " + nameInput + " (" + statusInput + ").";
  registrationForm.reset();
});
