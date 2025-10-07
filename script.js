// Navbar Scrolled
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 0) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// To-Top Button
const toTop = document.getElementById("to-top");
window.addEventListener("scroll", function () {
  if (window.scrollY > 200) {
    toTop.classList.add("show");
  } else {
    toTop.classList.remove("show");
  }
});
toTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});





const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-menu');
const navItems = document.querySelector('.nav-items');
const navbar = document.querySelector('.navbar');

menuBtn.addEventListener('click', () => {
  navItems.classList.add('active');
  navbar.classList.add('menu-open');
});

closeBtn.addEventListener('click', () => {
  navItems.classList.remove('active');
  navbar.classList.remove('menu-open');
});

const navLinks = document.querySelectorAll(".nav-links");
// navLinks.addEventListener("click", ()=>{
//   navbar.classList.remove("menu-open");
// });
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navItems.classList.remove('active');
    navbar.classList.remove('menu-open');
  });
});