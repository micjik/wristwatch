import React from "react";
import { BiCart, BiSearch, BiUser } from "react-icons/bi";
import { MdCancel } from "react-icons/md";
import "./Navbar.css";

const Navbar = () => {
    window.addEventListener('scroll', ()=> {
         const navbar = document.querySelector('navbar');
    navbar.classList.toggle('active', window.scrollY > 100)
    })
   
  return (
    <div className="navbar">
      <div className="nav-logo">
        <h2>M$hop</h2>
      </div>
      <div className="search">
        <BiSearch className="search-icon" />
        <input className="input-search" placeholder="search product" />
        <MdCancel className="cancel-icon" />
      </div>
      <div className="nav-icons">
        <div className="cart-icon">
          <BiCart className="nav-icon" />
          <span className="amount">0</span>
        </div>
        <BiUser className="user-icon"/>
      </div>
    </div>
  );
};

export default Navbar;
