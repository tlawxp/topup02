const btnOpenSidebar = document.getElementById("btnOpenSidebar");
const btnCloseSidebar = document.getElementById("btnCloseSidebar");
const sidebar = document.getElementsByClassName("sidebar")[0];
let navbar = document.getElementsByClassName("navbar")[0];
let header = document.getElementsByClassName("header")[0];

// console.log(navbar);

btnCloseSidebar.addEventListener("click", () => {
  sidebar.style.animation = "closeSidebar .3s ease forwards";
});

btnOpenSidebar.addEventListener("click", () => {
  sidebar.style.animation = "openSidebar .3s ease forwards";
  sidebar.style.display = "block";
});

let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 2000); // Atur waktu gambar 2 detik
}

// window.addEventListener("scroll", () => {
//   let valueY = window.scrollY;
//   if (valueY < 100) {
//     navbar.style.position = "fixed";
//     header.style.position = "fixed";
//   } else if (valueY > 3) {
//     navbar.style.display = "block";
//     header.style.display = "block";
//   }
// });
