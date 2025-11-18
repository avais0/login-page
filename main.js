function togglePassword(id) {
  let input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// Show Login Form
function showLogin() {
  document.getElementById("registerForm").classList.remove("active");
  document.getElementById("loginForm").classList.add("active");
}

// Show Register Form
function showRegister() {
  document.getElementById("loginForm").classList.remove("active");
  document.getElementById("registerForm").classList.add("active");
}

//  (Save in LocalStorage)
function registerUser() {
  let email = document.getElementById("regEmail").value;
  let pass = document.getElementById("regPass").value;
  let confirm = document.getElementById("regConfirm").value;

  if (pass !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("password", pass);

  alert("Account Created Successfully!");
  showLogin();
}

// LOGIN USER
function loginUser() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPass").value;

  let savedEmail = localStorage.getItem("email");
  let savedPass = localStorage.getItem("password");

  if (email === savedEmail && pass === savedPass) {
    window.location.href = "login.html"; 
  } else {
    alert("Invalid credentials!");
  }
}
