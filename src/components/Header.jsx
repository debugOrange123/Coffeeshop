import React from "react";
import { Link } from "react-router-dom";


const Header = () => {
  return (
    <header className="top-header">
      <div className="header-links">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </header>
  );
};

export default Header;
