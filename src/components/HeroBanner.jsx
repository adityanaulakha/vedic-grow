export default function HeroBanner() {
  return (
    <>
<div className="header-spacer" aria-hidden="true"></div>


<header className="banner-hero" id="top">
  <div className="banner-slides" id="bannerSlides" tabIndex="0" role="region"
       aria-roledescription="carousel" aria-label="VedicGrow collections. Use left and right arrow keys to change banner.">
    <article className="banner-slide b1 on" data-banner="0" aria-roledescription="slide" aria-label="1 of 3: Bring nature home">
      <picture className="banner-art">
        <source media="(max-width:700px)" type="image/webp" srcSet="assets/banner-home-mobile-780.webp 780w" sizes="100vw" /><source type="image/webp" srcSet="assets/banner-home-desktop-1540.webp 1540w" sizes="100vw" />
        <img decoding="async" src="assets/banner-home-desktop-1540.webp" alt="Illustrative lifestyle photograph of terracotta potted houseplants in full on a wooden cabinet against a cream wall" width="3080" height="972" fetchPriority="high" />
      </picture>
      <div className="banner-copy">
        <p className="banner-eyebrow">VedicGrow · Based at Delhi</p>
        <h1 className="banner-title"><span className="line-mask"><span className="line-inner">Bring <em>nature</em></span></span><span className="line-mask"><span className="line-inner">home.</span></span></h1>
        <p className="banner-sub">Specimen plants and bonsai that turn everyday corners into living sculpture.</p>
        <div className="banner-cta-row">
          <a className="banner-cta" href="#looks" data-banner-look="0">Explore the looks <span aria-hidden="true">→</span></a>
          <span className="banner-price">Price on enquiry</span>
        </div>
        <p className="banner-note">Illustrative imagery · actual plants below</p>
      </div>
    </article>
    <article className="banner-slide b2" data-banner="1" aria-roledescription="slide" aria-label="2 of 3: Discover living sculpture" aria-hidden="true">
      <picture className="banner-art">
        <source media="(max-width:700px)" type="image/webp" data-srcset="assets/banner-sculpture-mobile-780.webp 780w" sizes="100vw" /><source type="image/webp" data-srcset="assets/banner-sculpture-desktop-1540.webp 1540w" sizes="100vw" />
        <img decoding="async" data-src="assets/banner-sculpture-desktop-1540.webp" alt="Illustrative lifestyle photograph of a sculptural bonsai tree in a shallow pot on a pedestal, shown in full against a stone wall" width="3080" height="972" loading="lazy" fetchPriority="low" />
      </picture>
      <div className="banner-copy">
        <p className="banner-eyebrow">Living Sculpture</p>
        <p className="banner-title"><span className="line-mask"><span className="line-inner">Discover</span></span><span className="line-mask"><span className="line-inner"><em>living sculpture.</em></span></span></p>
        <p className="banner-sub">Topiary, bonsai and woven forms — see the curated looks, photographed as they are.</p>
        <div className="banner-cta-row">
          <a className="banner-cta" href="#looks" data-banner-look="1">Shop the look <span aria-hidden="true">→</span></a>
          <span className="banner-price">Price on enquiry</span>
        </div>
        <p className="banner-note">Illustrative imagery · actual plants below</p>
      </div>
    </article>
    <article className="banner-slide b3" data-banner="2" aria-roledescription="slide" aria-label="3 of 3: Make room for greenery" aria-hidden="true">
      <picture className="banner-art">
        <source media="(max-width:700px)" type="image/webp" data-srcset="assets/banner-greenery-mobile-780.webp 780w" sizes="100vw" /><source type="image/webp" data-srcset="assets/banner-greenery-desktop-1540.webp 1540w" sizes="100vw" />
        <img decoding="async" data-src="assets/banner-greenery-desktop-1540.webp" alt="Illustrative lifestyle photograph of a row of potted plants in full along a sunlit courtyard wall" width="3080" height="972" loading="lazy" fetchPriority="low" />
      </picture>
      <div className="banner-copy">
        <p className="banner-eyebrow">Gardens · Courtyards</p>
        <p className="banner-title"><span className="line-mask"><span className="line-inner">Make room</span></span><span className="line-mask"><span className="line-inner">for <em>greenery.</em></span></span></p>
        <p className="banner-sub">Statement greens for entrances, terraces and quiet corners.</p>
        <div className="banner-cta-row">
          <a className="banner-cta" href="#looks" data-banner-look="2">Browse collections <span aria-hidden="true">→</span></a>
          <span className="banner-price">Price on enquiry</span>
        </div>
        <p className="banner-note">Illustrative imagery · actual plants below</p>
      </div>
    </article>
  </div>
  <button type="button" className="banner-arrow banner-prev" id="bannerPrev" aria-label="Previous banner">←</button>
  <button type="button" className="banner-arrow banner-next" id="bannerNext" aria-label="Next banner">→</button>
  <div className="banner-dots" id="bannerDots"></div>
</header>
    </>
  );
}
