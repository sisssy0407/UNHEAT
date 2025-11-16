const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent actual form submission

  // Kunin ang username at password kahit ano
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // I-save ang username sa localStorage para magamit sa Home.html
  localStorage.setItem("loggedUser", username);

  // Redirect sa Home.html
  window.location.href = "index.html";
});
