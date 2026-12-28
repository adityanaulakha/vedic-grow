export default function Navbar() {
  return (
    <>
<div className="topbar" id="topbar">
  <div className="nav-in">
    <a className="brand" href="#top" aria-label="VedicGrow — home">
      <picture><source type="image/webp" srcSet="assets/logo-original-320.webp" /><img decoding="async" src="assets/logo-original-320.webp" width="320" height="204" alt="VedicGrow — Adds Life (original logo)" /></picture>
    </a>
    <nav aria-label="Sections">
      <a href="#categories">Categories</a>
      <a href="#picks">Collections</a>
      <a href="#about">Our Story</a>
      <a href="#soil">Soil &amp; Care</a>
    </nav>
    <div className="nav-actions">
      <button className="bag-link" type="button" id="bagPill" aria-label="Open your enquiry bag" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M5.5 8h13l-1.1 12.5H6.6L5.5 8Z"/><path d="M8.8 10.5V6.8a3.2 3.2 0 0 1 6.4 0v3.7"/></svg>
        <span className="bag-n" id="bagCount">0</span>
      </button>
      <button className="menu-btn" id="menuBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">☰</button>
    </div>
  </div>
  <div className="mobile-menu" id="mobileMenu">
    <a className="mlink" href="#looks">Looks</a>
    <a className="mlink" href="#picks">Featured Picks</a>
    <a className="mlink" href="#categories">Categories</a>
    <a className="mlink" href="#picks">Collections</a>
    <a className="mlink" href="#about">Our Story</a>
    <a className="mlink" href="#soil">Soil &amp; Care</a>
    <a className="mlink" href="#desk">Order Desk</a>
    <a className="mlink" href="#faq">FAQ</a>
    <div className="mobile-actions">
      <a className="btn btn-outline" href="tel:+919817950030">Call +91 98179 50030</a>
      <a className="btn btn-primary" href="#desk">Build enquiry</a>
    </div>
  </div>
</div>
    </>
  );
}
