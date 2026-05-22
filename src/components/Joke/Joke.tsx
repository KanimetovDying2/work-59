type JokeProps = {
  jokes: string[];
};

export const Joke = ({ jokes }: JokeProps) => {
  return (
    <div>
      {jokes.map((joke, i) => (
        <p key={i}>{joke}</p>
      ))}
    </div>
  );
};
