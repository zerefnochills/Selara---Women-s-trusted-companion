import { Link, NavLink } from "react-router-dom";

const baseLink =
  "px-3 py-1 rounded-full text-xs sm:text-sm font-medium transition hover:bg-white/80";

function Navbar() {
  return (
    <header className="bg-white/90 backdrop-blur sticky top-0 z-20 border-b border-purple-100">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-sireenPurple text-white flex items-center justify-center font-bold">
            S
          </div>
          <div>
            <div className="font-semibold text-sireenPurple text-lg">
              Sireen
            </div>
            <div className="text-[10px] text-gray-500">
              Turning silent discomfort into visible data
            </div>
          </div>
        </Link>

        <nav className="flex gap-2">
          <NavLink to="/safety" className={baseLink}>
            Safety
          </NavLink>
          <NavLink to="/health" className={baseLink}>
            Health
          </NavLink>
          <NavLink to="/schemes" className={baseLink}>
            Schemes
          </NavLink>
          <NavLink to="/stories" className={baseLink}>
            Stories
          </NavLink>
          <NavLink to="/about" className={baseLink}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
