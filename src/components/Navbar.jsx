import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={close}>Chenapoda</Link>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>

      <nav className={open ? "nav-links open" : "nav-links"}>
        <NavLink to="/" end onClick={close}>Home</NavLink>
        <NavLink to="/products" onClick={close}>Products</NavLink>
        <NavLink to="/about" onClick={close}>About</NavLink>
        <NavLink to="/stores" onClick={close}>Stores</NavLink>
        <NavLink to="/login" onClick={close}>Login</NavLink>
      </nav>
    </header>
  );
}