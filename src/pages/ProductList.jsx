import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1 className="heading">Office Stationery Products</h1>

      <br />

      <input
        type="text"
        placeholder="Search Product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <br /><br />

      <Link to="/cart">
        <button className="button">
          Go To Cart
        </button>
      </Link>

      <div className="product-container">

        {filteredProducts.map((product) => (
          <div className="card" key={product.id}>

            <h2>{product.name}</h2>

            <br />

            <h3>₹{product.price}</h3>

            <br />

            <button
              className="button"
              onClick={() => addToCart(product)}
            >
              Add To Cart
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ProductList;