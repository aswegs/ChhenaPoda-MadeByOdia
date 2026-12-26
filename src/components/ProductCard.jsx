import { WHATSAPP_NUMBER } from "../data/products";

export default function ProductCard({ product }) {
  const msg = encodeURIComponent(`Hello, I want to order ${product.name} (${product.weight}).`);
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="muted">{product.weight} • {product.desc}</p>
      <div className="row">
        <strong>₹{product.price}</strong>
        <a className="btn small" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`} target="_blank" rel="noreferrer">
          Order
        </a>
      </div>
    </div>
  );
}


// const msg = encodeURIComponent(`Hello, I want to order ${product.name}.`);