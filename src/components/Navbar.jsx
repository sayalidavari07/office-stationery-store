import { Link } from "react-router-dom";
import "../App.css";

function Navbar({ cart }) {

  return (

    <div className="navbar">

      <h2>Office Stationery Store</h2>

      <div className="nav-links">

        <Link to="/">
          <button className="button">
            Home
          </button>
        </Link>

        <Link to="/products">
          <button className="button">
            Products
          </button>
        </Link>

        <Link to="/cart">
          <button className="button">
            Cart ({cart.length})
          </button>
        </Link>

        <Link to="/logout">
          <button className="button">
            Logout
          </button>
        </Link>

      </div>

    </div>

  );

}

export default Navbar;