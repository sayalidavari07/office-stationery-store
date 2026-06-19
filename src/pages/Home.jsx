import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="home-page">

      <h1>Welcome to Office Stationery Store</h1>

      <div className="home-btns">

        <Link to="/products">
          <button className="home-btn">
            Products
          </button>
        </Link>

        <Link to="/cart">
          <button className="home-btn">
            Cart
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Home;