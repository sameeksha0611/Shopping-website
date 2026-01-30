import React, { useRef, useState, useContext } from 'react';
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
import nav_dropdown from '../Assets/nav_dropdown.png';

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const menuRef = useRef();
  const navigate = useNavigate();

  const dropdownToggle = (e) => {
    menuRef.current.classList.toggle('nav-menu-visible');
    e.target.classList.toggle('open');
  };

  const handleCartClick = () => {
    navigate('/cart'); // Navigate to the cart page
  };

  return (
    <div className='navbar'>
      <div className='nav-logo'>
        <img src={logo} alt='Fashion Nest Logo' />
        <p>FASHION NEST</p>
      </div>

      <img
        className='nav-dropdown'
        onClick={dropdownToggle}
        src={nav_dropdown}
        alt="Toggle navigation"
      />

      <ul ref={menuRef} className="nav-menu">
        {["shop", "mens", "womens", "kids"].map((item) => (
          <li key={item} onClick={() => setMenu(item)}>
            <Link to={`/${item}`} style={{ textDecoration: "none" }}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
            {menu === item && <hr />}
          </li>
        ))}
        <li onClick={() => setMenu("all")}>
          <Link to="/latest" style={{ textDecoration: "none" }}>
            All
          </Link>
          {menu === "all" && <hr />}
        </li>
      </ul>

      <div className='nav-login-cart'>
        <Link to='/'>
          <button>Logout</button>
        </Link>
        <div onClick={handleCartClick} style={{ cursor: 'pointer' }}>
          <img src={cart_icon} alt="Shopping Cart" />
          {/* <div className="nav-cart-count">{getTotalCartItems()}</div> */}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
