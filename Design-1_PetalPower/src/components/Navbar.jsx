import React from "react";
import "./component.scss";
import { logo } from "../assets/assets";

const Navbar = () => {
  return (
    <nav>
      <div className="navpart">
        <div className="logo">
          <img src={logo} alt="" />
        </div>
        <h3>Home</h3>
        <h3>Contact</h3>
        <h3>Blog</h3>
      </div>
      <div className="navpart">
        <div className="search">
          <i className="ri-search-line"></i>
        </div>
        <h3>Shop</h3>
        <h3>Log in</h3>
      </div>
    </nav>
  );
};

export default Navbar;
