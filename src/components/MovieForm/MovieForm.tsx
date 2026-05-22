type MovieFormProps = {
  inputValue: string;
  setInputValue: (value: string) => void;
  addMovie: () => void
};

export const MovieForm = ({ inputValue, setInputValue, addMovie }: MovieFormProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addMovie();
  };

  return (
    <form className="wrapper" onSubmit={handleSubmit}>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
};
