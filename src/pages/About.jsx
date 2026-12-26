import PageBanner from "../components/PageBanner";
import pic from "../assets/aboutpic.png";

export default function About() {
  return (
    <>
      <PageBanner image={pic} title="Our Story" subtitle="Made by Odia, with love" />
      <section className="section">
        <p className="center">
          Chhena Poda is the pride of Odisha. We are a brand made by Odia people,
          using fresh chhena, jaggery and traditional baking, so every bite feels like home.
        </p>
      </section>
    </>
  );
}