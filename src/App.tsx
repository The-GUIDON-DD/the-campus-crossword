import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import Crossword from "@jaredreisinger/react-crossword";

function App() {
  const [count, setCount] = useState(0);
  const crosswordData = {
    across: {
      2: {
        clue: "The Ateneo is home to plenty of study hubs, be it old or new.",
        answer: "RIZALLIBRARY",
      },
      6: {
        clue: "Home to the Society of Jesus and many Atenean Jesuits.",
        answer: "GESU",
      },
      7: {
        clue: "The heart of the Physical Education Department, where a variety of activities such as basketball and belly dancing are held.",
        answer: "COVEREDCOURTS",
      },
      8: {
        clue: "Title given to a student who achieves a QPI of 3.35 or higher in a semester.",
        answer: "DEANSLISTER",
      },
      10: {
        clue: "Do you happen to be an Atenean going to MVP or Faura? Just follow the ___ brick road!",
        answer: "RED",
      },
      11: {
        clue: "A nickname for the extension of 2 ACROSS, known for night meetings, group study sessions, and 24/7 access during finals week.",
        answer: "MACCI",
      },
    },
    down: {
      1: {
        clue: "Conducted by the Registrar's Office, this process allows students to make adjustments to their enrolled classes.",
        answer: "LOADREV",
      },
      3: {
        clue: "The not-so summer break that lasts around six weeks, where some Ateneans take 1 to 3 courses or start internships.",
        answer: "INTERSESSION",
      },
      4: {
        clue: "The forbidden building known for its exclusive student access and its top-secret testing laboratory.",
        answer: "PIPAC",
      },
      5: {
        clue: "A Facebook group that acts like a guide for students during enlistment season.",
        answer: "PROFSTOPICK",
      },
      9: {
        clue: "The main electric mode of transportation on campus, which helps students get from Point A to Point B.",
        answer: "EJEEP",
      },
    },
  };

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <Crossword data={crosswordData} />
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
