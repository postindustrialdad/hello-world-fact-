const facts = [
  { category: "ANIMAL KINGDOM", text: "Octopuses have three hearts, and two of them stop beating when they swim." },
  { category: "OUTER SPACE", text: "A day on Venus is longer than its year. It takes Venus longer to rotate once than to orbit the Sun." },
  { category: "NATURE", text: "A group of flamingos is called a flamboyance." },
  { category: "THE HUMAN BODY", text: "Your bones are constantly renewing themselves. Much of your skeleton is replaced over roughly a decade." },
  { category: "OCEANS", text: "More than half of the oxygen produced on Earth comes from ocean-dwelling organisms, especially tiny plankton." },
  { category: "ANCIENT WORLD", text: "Cleopatra lived closer in time to the first Moon landing than to the construction of the Great Pyramid of Giza." },
  { category: "ANIMAL KINGDOM", text: "Wombats produce cube-shaped droppings. The shape helps stop them rolling away when used to mark territory." },
  { category: "PLANTS", text: "Bamboo is among the fastest-growing plants on Earth. Some species can grow close to a metre in a single day." },
  { category: "LANGUAGE", text: "The dot over a lowercase i or j is called a tittle." },
  { category: "EARTH", text: "Lightning is hotter than the surface of the Sun for a brief moment." },
  { category: "ANIMAL KINGDOM", text: "Sea otters sometimes hold paws while resting so they do not drift apart." },
  { category: "FOOD", text: "Peanuts are legumes, not true nuts. They grow underground, unlike most tree nuts." },
  { category: "OUTER SPACE", text: "Saturn is so low in density that, in a vast enough body of water, it would float." },
  { category: "NATURE", text: "A sunflower is made up of hundreds or sometimes thousands of tiny flowers arranged in a larger flower head." },
  { category: "ANIMAL KINGDOM", text: "Butterflies taste with sensors on their feet." },
  { category: "HISTORY", text: "Oxford University was already teaching students before the Aztec Empire was founded." },
  { category: "THE HUMAN BODY", text: "The cornea is one of the few parts of the human body with no blood vessels." },
  { category: "OCEANS", text: "The blue whale is the largest animal known to have ever lived." },
  { category: "ANIMAL KINGDOM", text: "Crows can recognize human faces and remember people who have treated them badly." },
  { category: "SCIENCE", text: "Water can boil and freeze at the same time at a special condition called its triple point." },
  { category: "PLANTS", text: "The smell of freshly cut grass is partly a chemical signal released by the plant when it is damaged." },
  { category: "EARTH", text: "Antarctica is the world's largest desert because it receives very little precipitation." },
  { category: "ANIMAL KINGDOM", text: "A shrimp's heart is located in its head region." },
  { category: "SCIENCE", text: "The fingerprints of koalas are so similar to human fingerprints that they can be difficult to tell apart." },
  { category: "OUTER SPACE", text: "Neutron stars are so dense that a teaspoon of their material would have an enormous mass — around a billion tonnes." },
  { category: "HISTORY", text: "The first known computer programmer was Ada Lovelace, who wrote an algorithm for Charles Babbage's proposed machine." },
  { category: "NATURE", text: "Some trees communicate stress signals to nearby trees through underground networks of fungi." },
  { category: "ANIMAL KINGDOM", text: "A narwhal's tusk is actually an elongated tooth that can grow several metres long." },
  { category: "SCIENCE", text: "Sound travels about four times faster in water than it does in air." },
  { category: "EARTH", text: "The Earth's inner core is roughly as hot as the surface of the Sun." }
];

const dateElement = document.querySelector("#fact-date");
const numberElement = document.querySelector("#fact-number");
const textElement = document.querySelector("#fact-text");
const categoryElement = document.querySelector("#fact-category");
const button = document.querySelector("#another-fact");

function dayNumber(date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  return Math.floor((Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - start) / 86400000);
}

function showFact(index) {
  const fact = facts[index];
  numberElement.textContent = `NO. ${String(index + 1).padStart(3, "0")}`;
  textElement.textContent = fact.text;
  categoryElement.textContent = fact.category;
}

const today = new Date();
const todayIndex = dayNumber(today) % facts.length;
dateElement.textContent = today.toLocaleDateString(undefined, {
  weekday: "short", month: "long", day: "numeric", year: "numeric"
});
showFact(todayIndex);

button.addEventListener("click", () => {
  const current = Number(numberElement.textContent.replace(/\D/g, "")) - 1;
  const next = (current + 1 + Math.floor(Math.random() * (facts.length - 1))) % facts.length;
  showFact(next);
});
