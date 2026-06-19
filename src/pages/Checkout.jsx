import { useNavigate } from "react-router-dom";
import "../App.css";

function Checkout() {

  const navigate = useNavigate();

  function placeOrder() {

    navigate("/payment");

  }

  return (

    <div className="container">

      <h1 className="heading">
        Checkout Page
      </h1>

      <div className="card">

        <label>Name</label>

        <br /><br />

        <input type="text" />

        <br /><br />

        <label>Phone Number</label>

        <br /><br />

        <input type="text" />

        <br /><br />

        <label>Address</label>

        <br /><br />

        <textarea></textarea>

        <br /><br />

        <button
          className="button"
          onClick={placeOrder}
        >
          Proceed To Payment
        </button>

      </div>

    </div>

  );
}

export default Checkout;