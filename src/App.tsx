import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import data from "./data/crosswords.json"
import './App.css'

import { CrosswordGrid, CrosswordProvider, ThemeProvider } from '@jaredreisinger/react-crossword'

function App() {
<<<<<<< HEAD
  const crosswordRef = useRef(null);
=======
  const [count, setCount] = useState(0);
  const clue = ''
  const crosswordData = {
    across: {
      2: {
        clue: "The Ateneo is home to plenty of study hubs, be it old or new.",
        answer: "RIZALLIBRARY",
      },
      6: {
        clue: "Home to the Society of Jesus and many Atenean Jesuits.",
        answer: "GESU"
      },
      7: {
        clue: "The heart of the Physical Education Department, where a variety of activities such as basketball and belly dancing are held.",
        answer: "COVEREDCOURTS"
      },
      8: {
        clue: "Title given to a student who achieves a QPI of 3.35 or higher in a semester.",
        answer: "DEANSLISTER"
      },
      10: {
        clue: "Do you happen to be an Atenean going to MVP or Faura? Just follow the ___ brick road!",
        answer: "RED"
      },
      11: {
        clue: "A nickname for the extension of 2 ACROSS, known for night meetings, group study sessions, and 24/7 access during finals week.",
        answer: "MACCI"
      }
    },
    down: {
      1: {
        clue: "Conducted by the Registrar's Office, this process allows students to make adjustments to their enrolled classes.",
        answer: "LOADREV"
      },
      3: {
        clue: "The not-so summer break that lasts around six weeks, where some Ateneans take 1 to 3 courses or start internships.",
        answer: "INTERSESSION"
      },
      4: {
        clue: "The forbidden building known for its exclusive student access and its top-secret testing laboratory.",
        answer: "PIPAC"
      },
      5: {
        clue: "A Facebook group that acts like a guide for students during enlistment season.",
        answer: "PROFSTOPICK"
      },
      9: {
        clue: "The main electric mode of transportation on campus, which helps students get from Point A to Point B.",
        answer: "EJEEP"
      }
    }
  }
  const game3 = {
  across: {
    1: { clue: 'Not a limb, not the torso, but the arm that supports students through responsible governance.', 
          answer: 'SANGGU', row: 6, col: 13 },
    4: { clue: 'A highly anticipated annual event held in October that showcases boundless love, school pride, and local talent.', 
          answer: 'ONEBIGPRIDE', row: 11, col: 2 },
    5: { clue: 'A premier project by Ateneo BOx, with the main event being a concert-for-a-cause aimed at animal welfare awareness in the Philippines.', 
          answer: 'LOVEBOX', row: 2, col: 11 },
    11: { clue: 'The SocSci building’s nest of funky bean bags for sleepy Ateneans.', 
          answer: 'BLUESNOOZE', row: 7, col: 0 },
  },
  down: {
    2: { clue: 'An archetype born and bred in blue, one who carries the Magis tradition since prep until college!', 
          answer: 'HOMEGROWN', row: 1, col: 7 },
    3: { clue: 'The common WiFi used by students and guests on campus that is  known for its monthly password switch-ups!', 
          answer: 'GUESTONE', row: 6, col: 16 },
    6: { clue: 'A busy yet not-so-well-known area situated between Red Brick Road and Zen Garden! This is either bustling with art and sticker pop-up stalls or a clean walkway to serve as a handy shortcut to class!', 
          answer: 'LSPROMENADE', row: 2, col: 11 },
    7: { clue: 'A digital academic hub used by all Ateneans, which houses everything about you as a student. Known for being a buzzword during early enlistment and its unpredictable crashes.', 
          answer: 'AISIS', row: 10, col: 6 },
    8: { clue: 'A beloved campus figure who has remained in the hearts of many through her warm words and countless paper copies.', 
          answer: 'ATEALMA', row: 0, col: 14 },
    9: { clue: 'The famous sports association that hosts tournaments and builds school rivalries or athletic politics.', 
          answer: 'UAAP', row: 6, col: 18 },
    10: { clue: 'A popular path situated comfortably between Faura Hall and Horacio De Orata that is filled with benches, trees, and a handful of lovers.', 
          answer: 'LOVERSLANE', row: 2, col: 4 },
    12: { clue: 'The beloved furry friends of the campus. Beware of them as they can steal your heart and food!', 
          answer: 'CATENEAN', row: 2, col: 9 },
  },
    };
>>>>>>> 8dda099419e44baf58fbfc137d46805c4fc26b50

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
<<<<<<< HEAD
      <button onClick={() => { crosswordRef.current.fillAllAnswers() }}>Fill Crossword</button>
      <ThemeProvider theme={{
        allowNonSquare: true
      }}>
        <CrosswordProvider data={data[0].crossword} ref={crosswordRef}>
          <CrosswordGrid />
        </CrosswordProvider>
      </ThemeProvider>
=======
      <h1>Vite + React</h1>
      <Crossword data={game3} />
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
>>>>>>> 8dda099419e44baf58fbfc137d46805c4fc26b50
    </>
  );
}

export default App;
