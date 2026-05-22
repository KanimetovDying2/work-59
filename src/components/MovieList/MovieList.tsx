import type { Film } from "../../types";

type MovieListProps = {
  movies: Film[];
  onDelete: (id: string) => void;
  startEdit: (movie: Film) => void;
};

export const MovieList = ({ movies, onDelete, startEdit }: MovieListProps) => {
  return (
    <div>
      {movies.map((movie) => (
        <div key={movie.id}>
          <span onClick={() => startEdit(movie)}>
            {movie.title}
          </span>
          <button onClick={() => onDelete(movie.id)}>X</button>
        </div>
      ))}
    </div>
  );
};
