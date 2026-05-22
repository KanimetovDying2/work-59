type ButtonProps = {
  onClick: () => void;
  text: string;
};

export const Button = ({ text, onClick }: ButtonProps) => {
  return <button onClick={onClick}>{text}</button>;
};
