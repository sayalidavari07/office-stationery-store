import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Payment() {

  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("");

  const itemsTotal = 90;
  const deliveryCharge = 40;

  function payNow() {

    if (paymentMethod === "") {

      alert("Please Select Payment Method");

    }

    else {

      alert("Payment Successful");

      setTimeout(() => {

        navigate("/success");

      }, 500);

    }

  }

  return (

    <div className="payment-container">

      <div className="payment-card">

        <h1> Payment Page</h1>

        <br />

        <h2>Select Payment Method</h2>

        <br />

        <input
          type="radio"
          name="payment"
          value="Cash On Delivery"
          onChange={(e) => setPaymentMethod(e.target.value)}
        />
        Cash On Delivery

        <br /><br />

        <input
          type="radio"
          name="payment"
          value="UPI"
          onChange={(e) => setPaymentMethod(e.target.value)}
        />
        UPI

        <br /><br />

        <input
          type="radio"
          name="payment"
          value="Debit Card"
          onChange={(e) => setPaymentMethod(e.target.value)}
        />
        Debit Card

        <br /><br />

        <input
          type="radio"
          name="payment"
          value="Net Banking"
          onChange={(e) => setPaymentMethod(e.target.value)}
        />
        Net Banking

        <br /><br />

        <hr />

        <br />

        <h3>Items Total : ₹90</h3>

        <h3>Delivery Charge : ₹40</h3>

        <br />

        <h2>
          Grand Total : ₹{itemsTotal + deliveryCharge}
        </h2>

        <br />

        <button
          className="button"
           type="button"
          onClick={() => navigate("/success")}
>
              Pay Now
</button>
      </div>

    </div>

  );

}

export default Payment;