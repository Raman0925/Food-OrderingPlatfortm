import React, { useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/storecontext";
const Cart = () => {
  const {
    cartItems = {},
    food_list = [],
    removeFromCart = () => {},
  } = useContext(StoreContext);
  console.log(cartItems);
  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Image</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <hr />

        {food_list.map((item) => {
          const quantity = cartItems[item._id]; // assuming _id is the key
          if (quantity > 0) {
            return (
              <div className="cart-items-item" key={item._id}>
                <img src={item.image} alt={item.name} />
                <p>{item.name}</p>
                <p>₹{item.price}</p>
                <p>{quantity}</p>
                <p>₹{item.price * quantity}</p>
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="remove-btn"
                >
                  ❌
                </button>
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default Cart;
