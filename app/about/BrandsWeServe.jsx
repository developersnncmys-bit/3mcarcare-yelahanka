import "./BrandsWeServe.css";

const brandLogos = [
  "/images/jeep.png",
  "/images/brand-image/Audi-Logo_2016.svg",
  "/images/brand-image/mercedes-benz.svg",
  "/images/brand-image/tata.svg",
  "/images/brand-image/skoda.png",
  "/images/brand-image/mahindra-suv.png",
  "/images/bmw.png",
  "/images/honda.png",
  "/images/jaguar.png",
  "/images/nisaan.png",
  "/images/fird.png",
];

export default function BrandsWeServe() {
  return (
    <section className="bws-section">
      <div className="bws-head">
        <p className="bws-eyebrow">BRANDS WE SERVE</p>
        <h2 className="bws-title">We Work on Every Major Car Brand</h2>
        <p className="bws-lede">
          From hatchbacks to luxury SUVs - our 3M-certified services cover
          every vehicle make and model.
        </p>
      </div>

      <div className="bws-marquee-wrapper">
        <div className="bws-marquee-track">
          {[...brandLogos, ...brandLogos].map((src, i) => (
            <div key={i} className="bws-item">
              <img src={src} alt="" className="bws-logo" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
