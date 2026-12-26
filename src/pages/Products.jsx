import PageBanner from "../components/PageBanner";
import Tilt3D from "../components/Tilt3D";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import pic from "../assets/productspic.png";

export default function Products() {
  return (
    <>
      <PageBanner image={pic} title="Our Products" subtitle="Fresh Chhena Poda, baked daily" />
      <section className="section">
        <div className="grid">
          {products.map((p) => (
            <Tilt3D key={p.id}>
              <ProductCard product={p} />
            </Tilt3D>
          ))}
        </div>
      </section>
    </>
  );
}