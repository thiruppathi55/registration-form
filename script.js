// Registration form validation
const form = document.getElementById("regForm");

function showError(inputId, errorId, message) {
  document.getElementById(errorId).textContent = message;
  document.getElementById(inputId).classList.toggle("invalid", Boolean(message));
  return !message;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  let ok = true;
  ok = showError("name", "eName", name.length >= 3 ? "" : "Name should be at least 3 characters.") && ok;
  ok = showError("email", "eEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address.") && ok;
  ok = showError("password", "ePassword", password.length >= 6 ? "" : "Password should be at least 6 characters.") && ok;
  ok = showError("confirm", "eConfirm", confirm === password && confirm ? "" : "Passwords do not match.") && ok;

  document.getElementById("success").textContent = ok
    ? "Registration successful! Welcome, " + name + "."
    : "";
  if (ok) form.reset();
});

// Clear the error as soon as the user starts fixing a field
["name", "email", "password", "confirm"].forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    document.getElementById(id).classList.remove("invalid");
  });
});
