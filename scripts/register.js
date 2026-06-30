const form = document.querySelector("[data-register-form]");
const successMessage = document.querySelector("[data-form-success]");

const patterns = {
  fullName: /^[A-Za-z][A-Za-z '-]{1,49}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  password: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
};

function showError(name, message) {
  const field = form.elements[name];
  const error = form.querySelector(`[data-error-for="${name}"]`);
  field.classList.toggle("invalid", Boolean(message));
  field.setAttribute("aria-invalid", Boolean(message));
  error.textContent = message;
}

function isFormValid() {
  const name = form.elements.fullName.value.trim();
  const email = form.elements.email.value.trim();
  const password = form.elements.password.value;
  const confirmPassword = form.elements.confirmPassword.value;
  const terms = form.elements.terms.checked;

  showError("fullName", patterns.fullName.test(name) ? "" : "Enter a valid name using letters.");
  showError("email", patterns.email.test(email) ? "" : "Enter a valid email address.");
  showError("password", patterns.password.test(password) ? "" : "Use 8+ characters with a letter and a number.");
  showError("confirmPassword", confirmPassword === password && confirmPassword ? "" : "Passwords must match.");
  form.querySelector('[data-error-for="terms"]').textContent = terms ? "" : "You must accept the terms.";

  return patterns.fullName.test(name) && patterns.email.test(email) &&
    patterns.password.test(password) && confirmPassword === password && terms;
}

document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.passwordToggle);
    const shouldShow = input.type === "password";
    input.type = shouldShow ? "text" : "password";
    button.textContent = shouldShow ? "Hide" : "Show";
  });
});

form.addEventListener("input", (event) => {
  successMessage.textContent = "";
  const error = form.querySelector(`[data-error-for="${event.target.name}"]`);
  if (error) error.textContent = "";
  event.target.classList.remove("invalid");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";
  if (!isFormValid()) return;

  successMessage.textContent = "Welcome! Your demonstration account was created.";
  form.reset();
});


