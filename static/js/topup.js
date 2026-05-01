const btnOpenSidebar = document.getElementById("btnOpenSidebar");
const btnCloseSidebar = document.getElementById("btnCloseSidebar");
const sidebar = document.getElementsByClassName("sidebar")[0];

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
