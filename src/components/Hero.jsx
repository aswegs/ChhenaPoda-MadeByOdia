// import { Link } from "react-router-dom";
// import homepic from "../assets/homepic.png";
// import "./Hero.css";

// export default function Hero() {
//   return (
//     <section className="hero">
//       <img src={homepic} alt="Chhena Poda - Made by Odia" className="hero-img" />
//       <Link to="/products" className="hero-shop" aria-label="Shop Now" />
//     </section>
//   );
import { Link } from "react-router-dom";
import homepic from "../assets/homepic.png";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <Link to="/products" aria-label="Shop Now" style={{ display: "block", cursor: "pointer" }}>
        <img src={homepic} alt="Chhena Poda - Shop Now" className="hero-img" />
      </Link>
    </section>
  );
}