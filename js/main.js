import { loginUser, registerUser } from "./api.js";

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("loginMsg");
  msg.textContent = "Loading...";

  const data = {
    username: document.getElementById("loginUsername").value,
    password: document.getElementById("loginPassword").value
  };

  const res = await loginUser(data);

  if (res.success) {
    window.location.href = "dashboard.html";
  } else {
    msg.textContent = res.message || "Login failed";
  }
});

document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("registerMsg");
  msg.textContent = "Loading...";

  const data = {
    email: document.getElementById("regEmail").value,
    username: document.getElementById("regUsername").value,
    password: document.getElementById("regPassword").value,
    role: "ADMIN"
  };

  const res = await registerUser(data);

  if (res.success) {
    msg.textContent = "Registered successfully!";
  } else {
    msg.textContent = res.message || "Registration failed";
  }
});
