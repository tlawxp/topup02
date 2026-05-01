const openReg = document.getElementById("openReg");
const register = document.getElementsByClassName("register")[0];
const login = document.getElementsByClassName("login")[0];
const closeReg = document.getElementById("closeReg");

openReg.addEventListener("click", () => {
  register.style.animation = "openBox 1s ease forwards";
  register.style.display = "block";
  login.style.animation = "closeBox 1s ease forwards";
});

closeReg.addEventListener("click", () => {
  login.style.animation = "openBox 1s ease forwards";
  register.style.animation = "closeBox 1s ease forwards";
});
