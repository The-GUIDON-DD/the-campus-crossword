import { CrosswordProvider } from "@jaredreisinger/react-crossword";
import { Outlet, useNavigate, useParams } from "react-router";
import data from "./data/crosswords.json";
import { useRef, useEffect } from "react";
import { getDay } from "./utils/utils";
import Layout from "./Layout";

export default function CrosswordLayout() {
  const navigate = useNavigate();
  const crosswordRef = useRef(null);
  const { gameIndex } = useParams();
  const game = data[gameIndex].crossword;
  if (getDay() < parseInt(gameIndex)) {
    navigate("/");
  }
  useEffect(() => {
    if (getDay() < parseInt(gameIndex)) {
      navigate("/");
    }
  }, []);
  return (
    <CrosswordProvider data={game} ref={crosswordRef}>
      <Layout />
    </CrosswordProvider>
  );
}
