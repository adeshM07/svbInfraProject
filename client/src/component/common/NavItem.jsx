import { NavLink } from "react-router-dom";

const NavItem = ({ to, children, className = "" }) => (
  <li className="flex">
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `transition cursor-pointer ${className} ${
          isActive ? "text-primary border-b-2 border-primary" : "hover:text-primary"
        }`
      }
    >
      {children}
    </NavLink>
  </li>
);

export default NavItem;
