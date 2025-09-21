document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("⚠️ Please enter both email and password!");
    return;
  }

  // Demo login
  if (email === "admin@healthchain.com" && password === "123456") {
    alert("✅ Login successful!");
    window.location.href = "dashboard.html"; // Redirect after login
  } else {
    alert("❌ Invalid email or password!");
  }
});
