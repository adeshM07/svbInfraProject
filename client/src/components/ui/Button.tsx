import type { ButtonHTMLAttributes, ReactNode } from "react";
import { buttonClasses } from "./buttonClasses";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { text?: ReactNode };

const Button = ({ text, children, className = "", type = "button", ...props }: ButtonProps) => (
  <button type={type} className={`${buttonClasses} ${className}`} {...props}>
    {children ?? text}
  </button>
);

export default Button;
