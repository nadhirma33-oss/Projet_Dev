let loginForm = document.querySelector("#form-login");
let registerForm = document.querySelector("#form-register");
let loginMessage = document.querySelector("#msg-login");
let registerMessage = document.querySelector("#msg-register");

function loadUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function showMessage(element, text, color) {
  element.textContent = text;
  element.style.color = color;
}

function addLink(element) {
  let link = document.createElement("a");
  link.href = "cars.html";
  link.textContent = " Find a car";
  link.style.fontWeight = "bold";
  element.appendChild(link);
}

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.querySelector("#reg-name").value.trim();
  let email = document.querySelector("#reg-email").value.trim();
  let password = document.querySelector("#reg-password").value;
  let confirmation = document.querySelector("#reg-confirm").value;

  if (password.length < 8) {
    showMessage(registerMessage, "The password needs at least 8 characters.", "red");
    return;
  }
  if (password !== confirmation) {
    showMessage(registerMessage, "The two passwords are different.", "red");
    return;
  }

  let users = loadUsers();
  let sameEmail = users.filter((user) => user.email === email);
  if (sameEmail.length > 0) {
    showMessage(registerMessage, "This email already has an account.", "red");
    return;
  }

  users.push({ name: name, email: email, password: password });
  localStorage.setItem("users", JSON.stringify(users));
  sessionStorage.setItem("user", name);

  showMessage(registerMessage, "Account created. Welcome, " + name + "!", "green");
  addLink(registerMessage);
  registerForm.reset();
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let email = document.querySelector("#login-email").value.trim();
  let password = document.querySelector("#login-password").value;

  let found = loadUsers().filter((user) => user.email === email && user.password === password);

  if (found.length === 0) {
    showMessage(loginMessage, "Wrong email or password.", "red");
    return;
  }

  sessionStorage.setItem("user", found[0].name);
  showMessage(loginMessage, "Welcome back, " + found[0].name + "!", "green");
  addLink(loginMessage);
  loginForm.reset();
});
