import { Link } from "react-router-dom";
import { buttonClasses } from "./buttonClasses";

// A link that looks like a button. Use instead of putting a <button> inside a link.
const ButtonLink = ({ to, text, children, className = "", ...props }) => {
  // Callers that control visibility pass their own display classes.
  const display = /(^|\s|:)(hidden|block|flex)(\s|$)/.test(className) ? "" : "inline-block";

  return (
    <Link to={to} className={`${display} text-center ${buttonClasses} ${className}`} {...props}>
      {children ?? text}
    </Link>
  );
};

export default ButtonLink;
