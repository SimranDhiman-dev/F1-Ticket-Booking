import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">
       𝔾𝕣𝕒𝕟𝕕ℙ𝕣𝕚𝕩 ℙ𝕒𝕤𝕤
      </h2>

      <div className="nav-links">

        <Link to="/"> Home</Link>

        <Link to="/races">Races</Link>
        <Link to="/achievement">Achievement</Link>

      </div>

    </nav>
  );
}

export default Navbar;