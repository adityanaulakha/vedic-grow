export default function Footer() {
  return (
    <>
<footer id="contact">
  <div className="wrap">
    <div className="foot-top">
      <div>
        <a className="foot-plate" href="#top" aria-label="VedicGrow — back to top">
          <picture><source type="image/webp" srcSet="assets/logo-original-320.webp" /><img decoding="async" src="assets/logo-original-320.webp" width="320" height="204" alt="VedicGrow — Adds Life (original logo)" /></picture>
        </a>
        <p className="foot-tag">Living sculpture, based at Delhi.</p>
      </div>
      <div className="foot-contact">
        Based at Delhi, India (owner-directed)<br />
        Published postal address: 260/30, Sainik Nagar, Bahadurgarh,<br />
        Jhajjar-124507, Haryana, India<br />
        <a href="tel:+919817950030">+91 98179 50030</a> ·
        <a href="mailto:info@vedicgrow.com">info@vedicgrow.com</a><br />
        Official —
        <a href="https://vedicgrow.com/about-us/" target="_blank" rel="noopener">About ↗</a> ·
        <a href="https://vedicgrow.com/shop/" target="_blank" rel="noopener">Shop ↗</a> ·
        <a href="https://vedicgrow.com/faqs/" target="_blank" rel="noopener">FAQ ↗</a> ·
        <a href="https://vedicgrow.com/contact-us/" target="_blank" rel="noopener">Contact ↗</a>
      </div>
      <div className="foot-links">
        <a href="#looks">Looks</a>
        <a href="#picks">Featured Picks</a>
        <a href="#categories">Categories</a>
        <a href="#about">Our Story</a>
        <a href="#soil">Soil &amp; Care</a>
        <a href="#desk">Order Desk</a>
        <a href="#faq">FAQ</a>
      </div>
    </div>
    <p className="foot-small">© <span id="yr"></span> VedicGrow · Eeshanvi India Enterprises (est. 2022 as stated) · GST 06PKNPS5419H1ZD · “Adds Life”. Company, contact, price and policy details are as stated on vedicgrow.com; ISO 9001:2015 is company-stated with no independent certificate verification. Plant photographs are client-provided; names are descriptive placeholders and species, sizes, stock and prices are owner-to-confirm. Confirm listed price and stock before ordering.</p>
    <button type="button" className="motion-toggle" id="motionToggle" aria-pressed="false">Reduce motion</button>
  </div>
</footer>
    </>
  );
}
