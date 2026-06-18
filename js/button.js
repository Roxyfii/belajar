// window.addEventListener("mousemove", (e) => {
//   const data = document.getElementById("data")
//  if(e.clientY > 300) {
//    data.innerHTML = "<h1> HALO </h1>"

//  } else {
//   data.innerHTML = "SCROLLMU BUKAN 300"
//  }

//  console.log(e.clientY)
//  console.log("ini dari addevent mouse")
// });

function equal() {
  const input1 = document.getElementById("input1").value;
  const input2 = document.getElementById("input2").value;

  const value = (document.getElementById("value").innerText =
    Number(input1) + Number(input2));
}

function kurang() {
  const input1 = document.getElementById("input1").value;
  const input2 = document.getElementById("input2").value;

  const value = (document.getElementById("value").innerText =
    Number(input1) - Number(input2));
}

function kali() {
  const input1 = document.getElementById("input1").value;
  const input2 = document.getElementById("input2").value;

  const value = (document.getElementById("value").innerText =
    Number(input1) * Number(input2));
}

const nav = ["home", "skills", "projects", "products"];

const navbar = document.getElementById("navbar-new");

navbar.innerHTML = `
    ${nav
      .map(
        (item) => `
    <button class="datas" data-section="${item}">
        ${item}
      </button>
    `,
      )
      .join("")}
`;

let currentSection;

function setCurrentSection(section) {
  currentSection = section;

  document.querySelectorAll("[data-section]").forEach((btn) => {
    btn.style.backgroundColor =
      btn.dataset.section === currentSection ? "green" : "black";
  });
}

function handleScroll() {
  const sections = ["home", "skills", "projects", "products"];
  const scrollPosition = window.scrollY + 100;

  sections.forEach((section) => {
    const element = document.getElementById(section);

    if (!element) return;

    const offsetTop = element.offsetTop;
    const height = element.offsetHeight;

    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
      setCurrentSection(section);
    }
  });
}

window.addEventListener("scroll", handleScroll);

document.querySelectorAll("[data-section]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.section).scrollIntoView({
      behavior: "smooth",
    });

    setCurrentSection(button.dataset.section);
  });
});
// for(i=0 ; i < 10; i++){
//   console.log("ini akan terulang 10 kali")



for (let i = 0; i < 10; i++) {
 console.log("Count is: " + i);
}
if ( 7 / 3  === 1) {
  console.log("genap")
} else {
  console.log("ganjil")
}
// for (let i = 0; i < 3; i++) {
//   console.log("Count is: " + i);
// }

