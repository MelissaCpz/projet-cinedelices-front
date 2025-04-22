import "./button.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
}: ButtonProps) => {
  return (
    <button type="button" className="Button" onClick={onClick}>
      {children}
    </button>
  );
};
