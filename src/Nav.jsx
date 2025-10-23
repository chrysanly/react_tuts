import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/context">Context</Link>
        </li>
        <li>
          <Link to="/custom-hook">Custom Hook</Link>
        </li>
        <li>
          <Link to="/custom-hook-local-storage">Custom Hook Local Storage</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
