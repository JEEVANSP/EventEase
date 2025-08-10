  const toggleLink = document.getElementById("toggle-link");
  const formTitle = document.getElementById("form-title");
  const extraFields = document.getElementById("extra-fields");
  const btn = document.querySelector(".btn");

  toggleLink.addEventListener("click", (e) => {
    e.preventDefault();
    if (formTitle.textContent === "Login") {
      formTitle.textContent = "Register";
      extraFields.style.display = "block";
      btn.textContent = "Register";
      toggleLink.textContent = "Login here";
    } else {
      formTitle.textContent = "Login";
      extraFields.style.display = "none";
      btn.textContent = "Login";
      toggleLink.textContent = "Register here";
    }
  });