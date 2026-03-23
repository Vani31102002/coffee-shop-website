import React, { useState } from "react";
import "./style.css";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import About from "./About";
import Menu from "./menu";
import Contact from "./Contact";

function App() {

  const [page, setPage] = useState("home");

  return (
    <div className="container">

      <Header setPage={setPage} />

      <div className="main">
        {page === "home" && <Home />}
        {page === "about" && <About />}
        {page === "menu" && <Menu />}
        {page === "contact" && <Contact />}
      </div>

      <Footer />

    </div>
  );
}

export default App;