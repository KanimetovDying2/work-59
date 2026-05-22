import "./Button.css";

type ButtonProps = {
  onClick: () => void;
  text: string;
};

export const Button = ({ text, onClick }: ButtonProps) => {
  return (
    <button className="button" onClick={onClick}>
      {text}
    </button>
  );
};
