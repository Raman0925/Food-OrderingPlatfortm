import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/storecontext";
import { assets } from "../../assets/assets";

const FoodDisplay = ({ category }) => {
  const ctx = useContext(StoreContext) || { food_list: [], cartItems: {} };
  const {
    food_list,
    cartItems = {},
    addToCart = () => {},
    removeFromCart = () => {},
  } = ctx;

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>
      {/* Render a simple list for now */}
      <div className="food-list">
        {food_list
          .filter((f) => category === "All" || f.category === category)
          .map((f) => (
            <div key={f._id} className="food-item">
              <img className="img" src={f.image} alt={f.name} />
              <div className="food-item-content">
                <div className="food-item-name-rating">
                  <h3>{f.name}</h3>
                  <span className="food-item-rating">⭐ {f.rating}</span>
                </div>
                <div className="food-item-price">${f.price}</div>
                <div className="food-item-actions">
                  <img
                    className="food-item-image"
                    onClick={() => addToCart(f._id)}
                    src={assets.add_icon_white}
                    alt="Add to cart"
                  />
                  {cartItems[f._id] > 0 && (
                    <>
                      <img
                        className="food-item-image remove"
                        onClick={() => removeFromCart(f._id)}
                        src={assets.remove_icon_red}
                        alt="Remove from cart"
                      />
                      <p className="food-item-count">{cartItems[f._id] || 0}</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default FoodDisplay;
