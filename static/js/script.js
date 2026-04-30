var closeReg = document.querySelector("#closeReg");
var register = document.querySelector(".register");
var openReg = document.querySelector("#openReg");
var boxLog = document.querySelector(".login");
var sidebar = document.querySelector(".sidebar");
var btnOpenSidebar = document.querySelector("#btnOpenSidebar");
var btnCloseSidebar = document.querySelector("#btnCloseSidebar");

openReg.onclick = () => {
  register.style.animation = "openBox 1s ease forwards alternate";
  register.style.display = "block";
  boxLog.style.animation = "closeBox 1s ease forwards alternate";
};
closeReg.onclick = () => {
  register.style.animation = "closeBox 1s ease forwards alternate";
  // register.style.display = "none";
  boxLog.style.animation = "openBox 1s ease forwards alternate";
};
btnCloseSidebar.onclick = () => {
  sidebar.style.display = "none";
};
