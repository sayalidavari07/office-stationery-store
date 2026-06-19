import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import CartDetails from "./pages/CartDetails";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import OrderSuccess from "./pages/OrderSuccess";
import Login from "./pages/Login";
import Logout from "./pages/Logout";

import Navbar from "./components/Navbar";

function App() {

  const [cart, setCart] = useState([]);

  function addToCart(product) {

    const itemFound = cart.find(
      (item) => item.id === product.id
    );

    if (itemFound) {

      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      setCart(updatedCart);

    }

    else {

      setCart([
        ...cart,
        {
          ...product,
          quantity: 1
        }
      ]);

    }

  }

  function increaseQuantity(id) {

    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCart(updatedCart);

  }

  function decreaseQuantity(id) {

    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);

  }

  function removeFromCart(index) {

    const newCart = [...cart];

    newCart.splice(index, 1);

    setCart(newCart);

  }

  return (

    <BrowserRouter>

      <Navbar cart={cart} />

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/logout"
          element={<Logout />}
        />

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/products"
          element={
            <ProductList
              addToCart={addToCart}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <CartDetails
              cart={cart}
              removeFromCart={removeFromCart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
            />
          }
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/payment"
          element={<Payment />}
        />

        <Route
          path="/success"
          element={<OrderSuccess />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;