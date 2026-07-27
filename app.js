// if all goes west, fix a cute lil js to append the images when button is clicked.
const cheatProof = document.querySelector(".optCheatProof");
const cheatButton = document.querySelector(".optButton");
const containerImg = document.querySelector(".optFigure");
const container = document.querySelector(".relevantCards");

// await further construction of this until I can get help with it.
// cheatButton.addEventListener("click", ()=>)
//     const clankImg = document.createElement("img");
//     clankImg.src = "/clankOpt2";
//     const drakonaImg = document.createElement("img");

cheatButton.addEventListener("click", () => {
  container.classList.toggle("card");
});
