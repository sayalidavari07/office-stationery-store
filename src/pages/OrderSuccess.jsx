import { Link } from "react-router-dom";
import "../App.css";

function OrderSuccess() {

  return (

    <div className="payment-container">

      <div className="payment-card">

        <h1>Order Successful</h1>

        <br />

        <h2>Thank You For Shopping!</h2>

        <br />

        <h2> Happy Shopping 😊</h2>

        <br />

        <h3>Your Order Has Been Placed Successfully</h3>

        <br />

        <h3>Payment Status : Successful</h3>

        <br />

        <Link to="/products">

          <button className="button">

            Continue Shopping

          </button>

        </Link>

      </div>

    </div>

  );

}

export default OrderSuccess;