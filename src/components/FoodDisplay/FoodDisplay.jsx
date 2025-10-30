import React, { useContext, useState } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/storecontext";
import { assets } from "../../assets/assets";

const FoodDisplay = ({ category }) => {
  const ctx = useContext(StoreContext) || { food_list: [] };
  const { food_list } = ctx;
  const [itemCounts, setItemCounts] = useState({});

  const addItem = (id) => {
    setItemCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    })) 
    console.log("add item :" ,itemCounts)
  };

  const removeItem = (id) => {
    setItemCounts((prev) => {
      const count = prev[id] || 0;
      if (count <= 1) {
        const newCounts = { ...prev };
        delete newCounts[id];
        return newCounts;
      }
      return {
        ...prev,
        [id]: count - 1,
      };
    });
  };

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
                    onClick={() => addItem(f._id)}
                    src={assets.add_icon_white}
                    alt="Add to cart"
                  />
                  {itemCounts[f._id] > 0 && (
                    <>
                      <img
                        className="food-item-image remove"
                        onClick={() => removeItem(f._id)}
                        src={assets.remove_icon_red}
                        alt="Remove from cart"
                      />
                      <p className="food-item-count">
                        {itemCounts[f._id] || 0}
                      </p>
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
