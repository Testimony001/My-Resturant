import Home from "./home";
import Menu from "./menu";
import Contact from "./contact";
import "./styles.css";

function clearInfo() {
  const content = document.getElementById("content");
  content.innerHTML = "";
}

function runTabInfo() {
  document.getElementById("home").addEventListener("click", () => {
    clearInfo();
    Home();
  });
  document.getElementById("menu").addEventListener("click", () => {
    clearInfo();
    Menu();
  });
  document.getElementById("contact").addEventListener("click", () => {
    clearInfo();
    Contact();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  clearInfo();
  runTabInfo();
});
