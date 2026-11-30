const AUTH_USERS_KEY = "outrMcaDemoUsers";
const AUTH_SESSION_KEY = "outrMcaDemoSession";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function showMessage(message, type = "error") {
  const box = document.getElementById("auth-message");
  if (!box) return;
  box.textContent = message;
  box.className = `auth-message show ${type}`;
}

async function hashPassword(password) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Secure password hashing is unavailable. Open this project using VS Code Live Server or HTTPS.");
  }
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function currentRole() {
  const queryRole = new URLSearchParams(window.location.search).get("role");
  return queryRole === "professor" ? "professor" : "student";
}

function setRole(role) {
  const roleInput = document.getElementById("account-role");
  if (roleInput) roleInput.value = role;
  document.querySelectorAll("[data-role-choice]").forEach((item) => {
    item.classList.toggle("active", item.dataset.roleChoice === role);
  });
  const idLabel = document.getElementById("identity-label");
  const idInput = document.getElementById("identity-number");
  if (idLabel && idInput) {
    idLabel.textContent = role === "professor" ? "Faculty ID" : "Student Roll Number";
    idInput.placeholder = role === "professor" ? "Enter your faculty ID" : "Enter your roll number";
  }
}

async function handleRegister(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.fullName.value.trim();
  const email = form.elements.email.value.trim().toLowerCase();
  const identity = form.elements.identity.value.trim();
  const role = form.elements.role.value;
  const password = form.elements.password.value;
  const confirmPassword = form.elements.confirmPassword.value;

  if (password.length < 8) return showMessage("Password must contain at least 8 characters.");
  if (password !== confirmPassword) return showMessage("Passwords do not match.");

  const users = getUsers();
  if (users.some((user) => user.email === email && user.role === role)) {
    return showMessage("An account with this email and role already exists. Please log in.");
  }

  try {
    const passwordHash = await hashPassword(password);
    users.push({ name, email, identity, role, passwordHash, createdAt: new Date().toISOString() });
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
    showMessage("Registration successful. You can now log in with your account.", "success");
    form.reset();
    window.setTimeout(() => {
      window.location.href = role === "professor" ? "professor-login.html" : "student-login.html";
    }, 900);
  } catch (error) {
    showMessage(error.message || "Unable to create the account in this browser.");
  }
}

async function handleLogin(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  const role = form.elements.role.value;

  try {
    const passwordHash = await hashPassword(password);
    const user = getUsers().find((item) => item.email === email && item.role === role && item.passwordHash === passwordHash);
    if (!user) return showMessage("Invalid email, password or account type. Please check your details.");
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ name: user.name, email: user.email, identity: user.identity, role: user.role }));
    window.location.href = "dashboard.html";
  } catch (error) {
    showMessage(error.message || "Unable to log in.");
  }
}

function initAuthPage() {
  const registerForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");
  if (registerForm) {
    setRole(currentRole());
    document.querySelectorAll("[data-role-choice]").forEach((item) => {
      item.addEventListener("click", () => setRole(item.dataset.roleChoice));
    });
    registerForm.addEventListener("submit", handleRegister);
  }
  if (loginForm) loginForm.addEventListener("submit", handleLogin);
}

function initDashboard() {
  const session = JSON.parse(localStorage.getItem(AUTH_SESSION_KEY) || "null");
  if (!session) {
    window.location.href = "student-login.html";
    return;
  }
  document.getElementById("welcome-name").textContent = session.name;
  document.getElementById("account-type").textContent = session.role === "professor" ? "Professor" : "MCA Student";
  document.getElementById("account-email").textContent = session.email;
  document.getElementById("account-id").textContent = session.identity;
  document.getElementById("logout-button").addEventListener("click", () => {
    localStorage.removeItem(AUTH_SESSION_KEY);
    window.location.href = "index.html";
  });
}

if (document.getElementById("dashboard-page")) initDashboard();
else initAuthPage();
