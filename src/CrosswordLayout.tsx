import { CrosswordProvider } from "@jaredreisinger/react-crossword";
import { Outlet, useNavigate, useParams } from "react-router";
import data from "./data/crosswords.json";
import { useRef, useEffect, useState } from "react";
import { getDay } from "./utils/utils";

export default function CrosswordLayout() {
  const navigate = useNavigate();
  const crosswordRef = useRef(null);
  const { gameIndex } = useParams();
  const game = data[gameIndex].crossword;
  const [timer, setTimer] = useState(0);

  if (getDay() < parseInt(gameIndex)) {
    navigate("/");
  }
  useEffect(() => {
    if (getDay() < parseInt(gameIndex)) {
      navigate("/");
    }
  }, []);
  return (
    <CrosswordProvider data={game} ref={crosswordRef} useStorage={false}>
      <Outlet context={{ timer, setTimer }} />
    </CrosswordProvider>
  );
}
