import { useEffect, useState } from "react";
import "./App.css";
import type { Film } from "./types";
import { MovieForm } from "./components/MovieForm/MovieForm";
import { MovieList } from "./components/MovieList/MovieList";

const App = () => {
  const saved = localStorage.getItem("movies");
  const initialMovies = saved ? JSON.parse(saved) : [];

  const [movies, setMovies] = useState<Film[]>(initialMovies);
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  const addMovie = () => {
    if (editingId) {
      setMovies((prev) =>
        prev.map((movie) =>
          movie.id === editingId ? { ...movie, title: inputValue } : movie,
        ),
      );

      setEditingId(null);
      setInputValue("");
    } else {
      const newMovie = {
        id: crypto.randomUUID(),
        title: inputValue,
      };

      setMovies((prev) => [...prev, newMovie]);
      setInputValue("");
    }
  };

  const deleteMovie = (id: string) => {
    setMovies((prev) => prev.filter((movie) => movie.id !== id));
  };

  const startEdit = (movie: Film) => {
    setEditingId(movie.id);
    setInputValue(movie.title);
  };

  return (
    <>
      <MovieForm
        inputValue={inputValue}
        setInputValue={setInputValue}
        addMovie={addMovie}
        editingId={editingId}
      />
      <MovieList movies={movies} onDelete={deleteMovie} startEdit={startEdit} />
    </>
  );
};

export default App;
