import React from "react";

function Menu() {
  return (
    <div className="menu-page">

      <h1>☕ Our Menu</h1>

      <div className="menu-container">

        <div className="menu-box">
          <h2>Coffee Menu</h2>
          <ol>
            <li>Espresso - ₹80</li>
            <li>Cappuccino - ₹120</li>
            <li>Latte - ₹130</li>
            <li>Cold Coffee - ₹150</li>
          </ol>
        </div>

        <div className="menu-box">
          <h2>Biscuit Menu</h2>
          <ol>
            <li>Chocolate Biscuit - ₹20</li>
            <li>Butter Biscuit - ₹15</li>
            <li>Oreo Biscuit - ₹30</li>
            <li>Milk Biscuit - ₹25</li>
          </ol>
        </div>

      </div>

    </div>
  );
}

export default Menu;