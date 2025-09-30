import { useContext, useState } from "react";
import { ShopContext } from "../ShopContext/ShopContext";
import { BiCart, BiSearch, BiUser } from "react-icons/bi";
import { MdCancel } from "react-icons/md";
import "./Navbar.css";

const Navbar = () => {
  const [search, setSearch] = useState("")
  const { searchProducts, setHeroVisible} = useContext(ShopContext)
    window.addEventListener('scroll', ()=> {
         const navbar = document.querySelector(".navbar");
    navbar.classList.toggle('active', window.scrollY > 100)
    })
    const handleSearch = (e)=> {
      setSearch(e.target.value)
      searchProducts(e.target.value)
    }

    const handleClick = () => {
      setHeroVisible(false)
    }

    const handlecancelClick = () => {
      setHeroVisible(true)
    }
   
  return (
    <div className="navbar">
      <div className="nav-logo">
        <h2>M$hop</h2>
      </div>
      <div className="search">
        <BiSearch className="search-icon" />
        <input className="input-search"
         placeholder="search product"
         type="text"
         value={search}
         onChange={handleSearch}
         onClick={handleClick} />
        <MdCancel 
        className="cancel-icon" 
        onClick={handlecancelClick}/>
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
