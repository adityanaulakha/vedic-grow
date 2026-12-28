export default function ShopByCategory() {
  return (
    <>
<section className="sec cat-sec" id="categories">
  <div className="wrap">
    <div className="sec-head">
      <div>
        <p className="label">02 — Categories</p>
        <h2>Shop by <em>category</em></h2>
      </div>
      <p>Plant categories filter Featured Picks above; soil, pots and tools go to the listed range; bulk goes straight to the enquiry desk.</p>
    </div>
    <div className="cat-grid">
      <a className="cat-tile reveal" href="#picks" data-cat-tile="specimen">
        <div className="cat-photo"><img decoding="async" src="assets/crop-topiary-tower-640.webp" srcSet="assets/crop-topiary-tower-340.webp 340w, assets/crop-topiary-tower-480.webp 480w, assets/crop-topiary-tower-640.webp 640w" sizes="(max-width:700px) 46vw, 420px" width="640" height="528" alt="Multi-tier cloud-pruned topiary tree" loading="lazy" style={{objectPosition: '50% 36%'}} /></div>
        <div className="cat-body"><div><h3>Statement Topiary</h3><p>Sculpted tiers for entrances &amp; courtyards</p></div><span className="cat-arrow">→</span></div>
      </a>
      <a className="cat-tile reveal" href="#picks" data-cat-tile="bonsai">
        <div className="cat-photo"><img decoding="async" src="assets/crop-cloud-bonsai-640.webp" srcSet="assets/crop-cloud-bonsai-340.webp 340w, assets/crop-cloud-bonsai-640.webp 640w" sizes="(max-width:700px) 46vw, 420px" width="640" height="528" alt="Cloud-pruned bonsai in a shallow bowl" loading="lazy" style={{objectPosition: '50% 35%'}} /></div>
        <div className="cat-body"><div><h3>Bonsai Corner</h3><p>Old roots, quiet canopy, shallow bowls</p></div><span className="cat-arrow">→</span></div>
      </a>
      <a className="cat-tile reveal" href="#picks" data-cat-tile="woven-hanging">
        <div className="cat-photo"><img decoding="async" src="assets/crop-hanging-jade-640.webp" srcSet="assets/crop-hanging-jade-340.webp 340w, assets/crop-hanging-jade-480.webp 480w, assets/crop-hanging-jade-640.webp 640w" sizes="(max-width:700px) 46vw, 420px" width="640" height="528" alt="Mounded plant in a hanging basket" loading="lazy" style={{objectPosition: '50% 42%'}} /></div>
        <div className="cat-body"><div><h3>Woven &amp; Hanging</h3><p>Woven stems below, hanging green above</p></div><span className="cat-arrow">→</span></div>
      </a>
      <a className="cat-tile reveal" href="#soil">
        <div className="cat-photo"><img decoding="async" src="assets/vermicompost-560.webp" srcSet="assets/vermicompost-560.webp 560w, assets/vermicompost-1000.webp 1000w" sizes="(max-width:700px) 46vw, 420px" width="1000" height="750" alt="Cupped hands holding dark vermicompost" loading="lazy" /></div>
        <div className="cat-body"><div><h3>Soil &amp; Care</h3><p>Vermicompost &amp; potting soil, as listed</p></div><span className="cat-arrow">→</span></div>
      </a>
      <a className="cat-tile reveal" href="#soil">
        <div className="cat-photo"><img decoding="async" src="assets/crop-bonsai-bowl-640.webp" srcSet="assets/crop-bonsai-bowl-340.webp 340w, assets/crop-bonsai-bowl-480.webp 480w, assets/crop-bonsai-bowl-640.webp 640w" sizes="(max-width:700px) 46vw, 420px" width="640" height="528" alt="Bonsai with exposed roots in a large white bowl" loading="lazy" style={{objectPosition: '50% 40%'}} /></div>
        <div className="cat-body"><div><h3>Pots &amp; Tools</h3><p>Pots &amp; hand tools in the listed range</p></div><span className="cat-arrow">→</span></div>
      </a>
      <a className="cat-tile reveal" href="#desk">
        <div className="cat-photo"><img decoding="async" src="assets/crop-woven-lattice-640.webp" srcSet="assets/crop-woven-lattice-340.webp 340w, assets/crop-woven-lattice-640.webp 640w" sizes="(max-width:700px) 46vw, 420px" width="640" height="528" alt="Specimen tree with a woven lattice trunk form" loading="lazy" style={{objectPosition: '50% 40%'}} /></div>
        <div className="cat-body"><div><h3>Bulk Enquiry</h3><p>Nurseries, dealers &amp; landscapers — build a manifest</p></div><span className="cat-arrow">→</span></div>
      </a>
    </div>
  </div>
</section>
    </>
  );
}
