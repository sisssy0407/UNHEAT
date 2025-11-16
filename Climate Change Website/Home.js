function toggleMenu() {
  const nav = document.getElementById("navMenu");
  nav.classList.toggle("show");
}

 // Kunin ang username mula sa localStorage
    const username = localStorage.getItem("loggedUser");
    document.getElementById("usernameDisplay").textContent = username;