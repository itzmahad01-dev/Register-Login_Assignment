function showLogin() {
  document.getElementById("registerBox").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
}

function showRegister() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("registerBox").style.display = "block";
}

function register() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value.trim();

  if (!name || !email || !pass) {
    alert("Please fill all fields!");
    return;
  }

  localStorage.setItem("name", name);
  localStorage.setItem("email", email);
  localStorage.setItem("password", pass);

  alert("Registered successfully!");
  showLogin();
}

function login() {
  const loginEmail = document.getElementById("loginEmail").value.trim();
  const storedEmail = localStorage.getItem("email");

  if (!loginEmail) {
    alert("Please enter your email!");
    return;
  }

  if (loginEmail === storedEmail) {
    const name = localStorage.getItem("name");
    const pass = localStorage.getItem("password");

    document.getElementById("loginBox").style.display = "none";
    document.getElementById("userInfoBox").style.display = "block";
    document.getElementById("userInfo").innerHTML = `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${storedEmail}</p>
      <p><strong>Password:</strong> ${pass}</p>
    `;
  } else {
    alert("Email not found! Please register first.");
  }
}

function logout() {
  localStorage.clear();
  alert("Logged out successfully!");
  document.getElementById("userInfoBox").style.display = "none";
  showRegister();
}
