import { NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-blue-600 text-white">
      {/* Logo */}
      <div className="text-2xl font-bold tracking-wide">JobSearch</div>

      {/* Nav Links */}
      <div className="flex space-x-8 text-blue-100 font-medium">
        <NavLink
          to="/home"
          end
          className={({ isActive }) =>
            `transition pb-1 ${
              isActive
                ? "text-white border-b-2 border-white"
                : "hover:text-white"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/jobs"
          className={({ isActive }) =>
            `transition pb-1 ${
              isActive
                ? "text-white border-b-2 border-white"
                : "hover:text-white"
            }`
          }
        >
          All Jobs
        </NavLink>

        {/* External link should NOT use NavLink */}
        <a
          href="https://www.linkedin.com/in/karansingh1911/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition pb-1"
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Nav;
