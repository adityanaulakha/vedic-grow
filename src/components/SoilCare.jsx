export default function SoilCare() {
  return (
    <>
<section className="sec soil-sec" id="soil">
  <div className="wrap">
    <div className="sec-head">
      <div>
        <p className="label">04 — Soil &amp; Care</p>
        <h2>Soil &amp; care, <em>as listed</em></h2>
      </div>
      <p>Listed prices from the original catalog at <a href="https://vedicgrow.com/shop/" target="_blank" rel="noopener">vedicgrow.com/shop ↗</a> — confirm price and stock before ordering. Tap + to add a line to your enquiry; out-of-stock lines are marked.</p>
    </div>
    <figure className="soil-banner">
      <img decoding="async" src="assets/vermicompost-1000.webp" srcSet="assets/vermicompost-560.webp 560w, assets/vermicompost-1000.webp 1000w" sizes="(max-width:700px) 92vw, 1200px" width="1000" height="750" alt="Cupped hands holding dark vermicompost full of live red earthworms" loading="lazy" />
      <figcaption>Vermicompost · listed on vedicgrow.com/shop</figcaption>
    </figure>
    <div className="soil-items" id="priceTable"></div>
  </div>
</section>
    </>
  );
}
