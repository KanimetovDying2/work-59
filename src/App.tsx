import { useEffect, useState } from "react";
import "./App.css";
import type { Film } from "./types";
import { MovieForm } from "./components/MovieForm/MovieForm";
import { MovieList } from "./components/MovieList/MovieList";
import { Joke } from "./components/Joke/Joke";
import { Button } from "./components/Button/Button";

const App = () => {
  const saved = localStorage.getItem("movies");
  const initialMovies = saved ? JSON.parse(saved) : [];
  const URL = "https://api.chucknorris.io/jokes/random";

  const [movies, setMovies] = useState<Film[]>(initialMovies);
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [jokes, setJokes] = useState<string[]>([]);

  const fetchJokes = async () => {
    const requests = [];
    for (let i = 0; i < 5; i++) {
      requests.push(fetch(URL));
    }
    const responses = await Promise.all(requests);
    const data = await Promise.all(responses.map((res) => res.json()));

    const jokesData = data.map((item) => item.value);

    setJokes(jokesData);
  };

  useEffect(() => {
    fetchJokes();
  }, []);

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

      <Button text="Get a net Joke!" onClick={fetchJokes} />
      <Joke jokes={jokes} />
    </>
  );
};

export default App;
