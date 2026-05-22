import { useState } from "react";
import "./App.css";
import type { Film } from "./types";
import { MovieForm } from "./components/MovieForm/MovieForm";

const App = () => {
  const [movies, setMovies] = useState<Film[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const addMovie = () => {
    const newMovie = {
      id: crypto.randomUUID(),
      title: inputValue,
    };
    setMovies((prev) => [...prev, newMovie]);
    setInputValue("");
  };

  return (
    <>
      <MovieForm
        inputValue={inputValue}
        setInputValue={setInputValue}
        addMovie={addMovie}
      />
    </>
  );
};

export default App;
