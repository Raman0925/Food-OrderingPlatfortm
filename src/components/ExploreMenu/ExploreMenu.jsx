import React from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";

const ExploreMenu = ({ category, setCategory }) => {
  const handleCategoryChange = (menuName) => {
    setCategory(prev => prev === menuName ? "All" : menuName);
  };

  const handleKeyPress = (event, menuName) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleCategoryChange(menuName);
    }
  };

  return (
    <section className="explore-menu" id="explore-menu">
      <h1>Explore our Menu</h1>
      <p className="explore-menu-text">
        Discover our diverse menu of delicious options, from savory starters
        to tempting desserts. Whether you crave a hearty meal or a light bite,
        we've crafted each dish to delight your taste buds.
      </p>
      <div className="explore-menu-list" role="tablist" aria-label="Food categories">
        {menu_list.map((item) => (
          <button
            key={item.menu_name}
            onClick={() => handleCategoryChange(item.menu_name)}
            onKeyDown={(e) => handleKeyPress(e, item.menu_name)}
            className={`explore-menu-list-item ${category === item.menu_name ? 'active' : ''}`}
            role="tab"
            aria-selected={category === item.menu_name}
            aria-controls="food-display"
            tabIndex={0}
          >
            <img
              className="menu-icon"
              src={item.menu_image}
              alt={`${item.menu_name} category`}
            />
            <p>{item.menu_name}</p>
          </button>
        ))}
      </div>
      <div className="explore-menu-divider" role="presentation" />
    </section>
  );
};

export default ExploreMenu;
