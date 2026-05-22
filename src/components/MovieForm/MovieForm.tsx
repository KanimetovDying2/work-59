type MovieFormProps = {
  inputValue: string;
  setInputValue: (value: string) => void;
  addMovie: () => void;
  editingId: string | null;
};

export const MovieForm = ({ inputValue, setInputValue, addMovie, editingId }: MovieFormProps) => {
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
      <button type="submit">{editingId ? "Edit" : "Add"}</button>
    </form>
  );
};
