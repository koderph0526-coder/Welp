// Array to store the information to be printed on the cards
const ancNames = ["Clank", "Drakona", "Infernis"];

// Array to store the different ancestry images
const ancImg = ["clankOpt1.png", "Drakona_Card.png", "Infernis.png"];

// Ancestry ithalic text from description
const ancItaDesc = [
  "Clanks are sentient mechanical beings built from a variety of materials, including metal, wood, and stone.",
  "Drakona resemble wingless dragons in humanoid form and possess a powerful elemental breath.",
  "Dwarves are most easily recognized as short humanoids with square frames, dense musculature, and thick hair.",
];

const ancGift = [
  // Second description text
  { id: g1 },
];

const ancSkill = [
  // Last part of description text here
  { id: s1 },
  { name: help },
];

// collecting variable that fetches specific values
const clankC = {
  name: ancNames[0],
  image: ancImg[0],
  description: ancItaDesc[0],
};

const drakonaC = {
  name: ancNames[1],
  image: ancImg[1],
  description: ancItaDesc[1],
};

const dwarfC = {
  name: ancNames[2],
  image: "dwarf.png", // Erstatt med ekte bildefil senere
  description: ancItaDesc[2],
};

// Alt method; make each of the cards separately and just print them when asked for.
// const clankCard = [
// {id: 1, name: "Clank"},
// "Clanks are sentient mechanical beings built from a variety of materials, including metal, wood, and stone.",
// Figure out how to get an img into the array, so that the whole variable will hold all the information needed to create a simple function to append it to html via function and add css.
// {img.src: "/clankOpt1.png"}

// ];

export { clankC };
