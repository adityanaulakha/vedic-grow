export default function FeaturedPicks() {
  return (
    <>
<section className="sec picks-sec" id="picks">
  <span className="anchor-alias" id="shop" aria-hidden="true"></span>
  <span className="anchor-alias" id="spaces" aria-hidden="true"></span>
  <div className="wrap">
    <div className="sec-head">
      <div>
        <p className="label">01 — Featured Picks</p>
        <h2>Start with <em>these six</em></h2>
      </div>
      <p>The client photographs, up front. Add any of them to your enquiry bag — names are descriptive placeholders and every plant is price on enquiry until the owner confirms species, size, stock and rate. <span className="ph">To confirm</span></p>
    </div>
    <div className="space-chips" aria-label="Shop by space">
      <span>Shop by space</span>
      <a href="#looks" data-space-look="0">Entrances &amp; courtyards</a>
      <a href="#looks" data-space-look="1">Balconies &amp; lobbies</a>
      <a href="#looks" data-space-look="2">Pergolas &amp; cafés</a>
    </div>
    <div className="filters" role="tablist" aria-label="Filter plants">
      <button type="button" className="on" data-filter="all">All plants</button>
      <button type="button" data-filter="specimen">Specimen</button>
      <button type="button" data-filter="bonsai">Bonsai</button>
      <button type="button" data-filter="woven">Woven forms</button>
      <button type="button" data-filter="hanging">Hanging</button>
    </div>
    <p className="filter-status" id="filterStatus" role="status"></p>
    <div className="picks-grid" id="picksGrid"></div>
    <div className="shop-note">
      <span>Looking for a size, species or quantity not shown? Ask — exact species, sizes, pots, stock and prices are owner-to-confirm.</span>
      <span className="italic-note">Rates owner-to-confirm</span>
    </div>
  </div>
</section>
    </>
  );
}
