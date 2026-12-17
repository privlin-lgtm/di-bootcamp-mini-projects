import { createElement } from "react";
import { faBuilding, faEarthAmericas, faLandmark } from "@fortawesome/free-solid-svg-icons";
import Header from "./components/Header.jsx";
import Card from "./components/Card.jsx";
import Contact from "./components/Contact.jsx";

const description =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

const cards = [
  { title: "About the Company", icon: faBuilding },
  { title: "Our Values", icon: faEarthAmericas, shaded: true },
  { title: "Our Mission", icon: faLandmark },
];

function App() {
  return createElement(
    "div",
    null,
    createElement(Header),
    createElement(
      "main",
      null,
      ...cards.map((card) =>
        createElement(Card, {
          key: card.title,
          ...card,
          text: description,
        }),
      ),
      createElement(Contact),
    ),
  );
}

export default App;