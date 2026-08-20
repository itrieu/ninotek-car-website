import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const isLoggedIn = !!localStorage.getItem("ninotek_token");

  return (
    <div className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <img src="/logo.png" alt="NinoTek" />
          <span className="brand-name">NINO<span>TEK</span> CAR</span>
        </Link>
        <div className="nav-links">
          <Link to="/">Tìm xe</Link>
          <a href="#how">Cách hoạt động</a>
          <a href="#footer">Liên hệ</a>
        </div>
        <Link to={isLoggedIn ? "/account" : "/login"}>
          <button className="nav-cta">{isLoggedIn ? "Tài khoản" : "Đăng nhập"}</button>
        </Link>
      </div>
    </div>
  );
}
