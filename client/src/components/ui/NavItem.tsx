import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

// A link is active when both its path and its #section match, so Gallery and Portfolio differ.
type NavItemProps = { to: string; children: ReactNode; className?: string };

const NavItem = ({ to, children, className = "" }: NavItemProps) => {
  const { pathname, hash } = useLocation();
  const [path, section] = to.split("#");
  const isActive = pathname === path && hash === (section ? `#${section}` : "");

  return (
    <li className="flex">
      <Link
        to={to}
        aria-current={isActive ? "page" : undefined}
        className={`transition cursor-pointer ${className} ${
          isActive ? "text-primary border-b-2 border-primary" : "hover:text-primary"
        }`}
      >
        {children}
      </Link>
    </li>
  );
};

export default NavItem;
