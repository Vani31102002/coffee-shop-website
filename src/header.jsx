import React from "react";

function Header({ setPage }) {
  return (
    <div className="header">

      <div className="logo">
        <img src="https://tse2.mm.bing.net/th/id/OIP.VIrgsoIBjloZOIW1h7PoDAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Coffee Logo" />
       Taj Coffee Shop
      </div>

      <div className="nav">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("about")}>About</button>
        <button onClick={() => setPage("menu")}>Menu</button>
        <button onClick={() => setPage("contact")}>Contact</button>
      </div>

    </div>
  );
}

export default Header;