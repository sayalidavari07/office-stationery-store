import { Link } from "react-router-dom";
import "../App.css";

function CartDetails({
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
}) {

  let totalAmount = 0;

  cart.forEach((item) => {
    totalAmount += item.price * item.quantity;
  });

  return (

    <div className="container">

      <h1 className="heading">Cart Details</h1>

      <br />

      <h2>Total Items = {cart.length}</h2>

      <br />

      <h2>Total Amount = ₹{totalAmount}</h2>

      <br />

      <div className="product-container">

        {
          cart.map((item, index) => (

            <div className="card" key={index}>

              <h2>{item.name}</h2>

              <br />

              <h3>₹{item.price}</h3>

              <br />

              <h3>Quantity : {item.quantity}</h3>

              <br />

              <button
                className="button"
                onClick={() => decreaseQuantity(item.id)}
              >
                -
              </button>

              &nbsp;&nbsp;

              <button
                className="button"
                onClick={() => increaseQuantity(item.id)}
              >
                +
              </button>

              <br /><br />

              <h3>
                Total = ₹{item.price * item.quantity}
              </h3>

              <br />

              <button
                className="button"
                onClick={() => removeFromCart(index)}
              >
                Remove
              </button>

            </div>

          ))
        }

      </div>

      <br />

      <Link to="/checkout">

        <button className="button">

          Proceed To Checkout

        </button>

      </Link>

    </div>

  );
}

export default CartDetails;