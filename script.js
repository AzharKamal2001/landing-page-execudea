
const hamburger = document.getElementById("menu-icon");
  const navLinks = document.querySelector(".nav-links");
  const icon = hamburger.querySelector("i");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    // Toggle hamburger icon
    if (navLinks.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });

  window.onscroll = function() {
  if (window.scrollY > 300 || window.pageYOffset > 300) {
    document.querySelector('.header').classList.add('scrolled');
  } else {
    document.querySelector('.header').classList.remove('scrolled');
  }
}

//   