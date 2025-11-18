const panels = document.querySelectorAll(".panel");

panels.forEach((panel) => {
  panel.addEventListener("click", () => {
    removeActiveClasses();
    panel.classList.add("active");
  });
});

const removeActiveClasses = () => {
  panels.forEach((panel) => {
    panel.classList.remove("active");
  });
};
const text = "Travel Experience in Focus";
const h1 = document.getElementById("main-h1title");
let i = 0;

function typeWriter() {
  if (i < text.length) {
    h1.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 100); // speed
  }
}

window.onload = typeWriter;

