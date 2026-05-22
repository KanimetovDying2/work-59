import type { Film } from "../../types";

type MovieListProps = {
  movies: Film[];
  onDelete: (id: string) => void;
};

export const MovieList = ({ movies, onDelete }: MovieListProps) => {
  return (
    <div>
      {movies.map((movie) => (
        <div key={movie.id}>
          {movie.title} <button onClick={() => onDelete(movie.id)}>X</button>
        </div>
      ))}
    </div>
  );
};
