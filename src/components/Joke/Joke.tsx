import "./Joke.css";

type JokeItem = {
  id: string;
  text: string;
};

type JokeProps = {
  jokes: JokeItem[];
};

export const Joke = ({ jokes }: JokeProps) => {
  return (
    <div className="joke-wrapper">
      {jokes.map((joke) => (
        <p className="joke-item" key={joke.id}>
          {joke.text}
        </p>
      ))}
    </div>
  );
};
