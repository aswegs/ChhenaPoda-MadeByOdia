import PageBanner from "../components/PageBanner";
import Tilt3D from "../components/Tilt3D";
import pic from "../assets/storespic.png";
import { stores } from "../data/products";

export default function Stores() {
  return (
    <>
      <PageBanner image={pic} title="Visit Our Shops" subtitle="Come and taste it fresh" />
      <section className="section">
        <div className="grid">
          {stores.map((s) => (
            <Tilt3D key={s.city}>
              <div className="card">
                <h3>{s.city}</h3>
                <p className="muted">{s.address}</p>
                <p>🕘 {s.time}</p>
              </div>
            </Tilt3D>
          ))}
        </div>
      </section>
    </>
  );
}