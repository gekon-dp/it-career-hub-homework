import { Link, NavLink } from "react-router-dom";

const menu = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Contacts", path: "/contacts" },
];

function Nav() {
  return (
    <nav>
      {menu.map(({ id, name, path }) => {
        return (
          <NavLink
            key={id}
            style={({ isActive }) => {
              return {
                color: isActive ? "red" : "blue",
              };
            }}
            to={path}>
            {name}
          </NavLink>
        );
      })}
    </nav>
  );
}
export default Nav;
