import { buttonClasses } from "./buttonClasses";

const Button = ({ text, children, className = "", type = "button", ...props }) => (
  <button type={type} className={`${buttonClasses} ${className}`} {...props}>
    {children ?? text}
  </button>
);

export default Button;
