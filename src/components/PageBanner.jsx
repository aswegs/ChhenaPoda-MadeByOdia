// import "./PageBanner.css";

// export default function PageBanner({ image, title, subtitle }) {
//   return (
//     <section className="banner" style={{ backgroundImage: `url(${image})` }}>
//       <div className="banner-overlay">
//         <h1>{title}</h1>
//         <p>{subtitle}</p>
//       </div>
//     </section>
//   );
// }


export default function PageBanner({ image, title }) {
  return <img src={image} alt={title} style={{ display: "block", width: "100%" }} />;
}