import { useState } from "react";
import "./App.css";
import type { Film } from "./types";
import { MovieForm } from "./components/MovieForm/MovieForm";
import { MovieList } from "./components/MovieList/MovieList";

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

  const deleteMovie = (id: string) => {
    setMovies((prev) => prev.filter((movie) => movie.id !== id));
  };

  return (
    <>
      <MovieForm
        inputValue={inputValue}
        setInputValue={setInputValue}
        addMovie={addMovie}
      />
      <MovieList movies={movies} onDelete={deleteMovie} />
    </>
  );
};

export default App;
