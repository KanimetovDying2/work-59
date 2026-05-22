import "./MovieList.css";
import type { Film } from "../../types";

type MovieListProps = {
  movies: Film[];
  onDelete: (id: string) => void;
  startEdit: (movie: Film) => void;
};

export const MovieList = ({ movies, onDelete, startEdit }: MovieListProps) => {
  return (
    <div className="list">
      {movies.map((movie) => (
        <div key={movie.id} className="item" onClick={() => startEdit(movie)}>
          <span>{movie.title}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(movie.id);
            }}
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
};
