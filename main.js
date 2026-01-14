document.addEventListener("DOMContentLoaded", () => {

  
  const themeBtn = document.getElementById("theme-toggle");

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    themeBtn.textContent =
      document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
  });

  
  const filterInput = document.getElementById("filterInput");
  const posts = document.querySelectorAll(".post-card");

  filterInput.addEventListener("keyup", () => {
    const term = filterInput.value.toLowerCase();

    posts.forEach(post => {
      const title = post.querySelector(".post-title")
        .textContent.toLowerCase();

      post.style.display = title.includes(term)
        ? "block"
        : "none";
    });
  });

});
