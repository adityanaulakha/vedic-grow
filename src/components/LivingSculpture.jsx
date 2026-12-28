export default function LivingSculpture() {
  return (
    <>
<section className="hero" id="looks" aria-label="Living Sculpture — shop the look">
  <div className="hero-in">
    <div className="look-stage-wrap">
      <div className="look-stage" id="lookStage" tabIndex="0" role="region"
           aria-roledescription="carousel" aria-label="Curated garden looks. Use left and right arrow keys to change look.">
        <div className="stage-shadow" aria-hidden="true"></div>
        
      </div>
      <div className="stage-controls">
        <button className="stage-arrow" type="button" id="lookPrev" aria-label="Previous look">←</button>
        <div className="look-dots" id="lookDots"></div>
        <button className="stage-arrow" type="button" id="lookNext" aria-label="Next look">→</button>
        <span className="look-counter" id="lookCounter">01 / 03</span>
      </div>
      <div className="stage-caption">
        <em id="stageCaption">Statement Topiary</em>
        <span>Living Sculpture · client photographs</span>
      </div>
    </div>

    <div className="look-panel">
      <div id="lookPanelInner" aria-live="polite">
        <p className="look-no" id="lookNo">Look 01 / 03 · Living Sculpture</p>
        <h2 className="look-title"><span className="title-mask"><span id="lookName"></span></span></h2>
        <p className="look-sub" id="lookDesc"></p>
      </div>
      <div className="look-items-head">
        <span>In this look</span>
        <small>Client photographs · descriptive names</small>
      </div>
      <div className="look-products" id="lookItems"></div>
      <div className="shop-look">
        <div className="sl-text">
          <b>Shop this look</b>
          <small>3 plants · price on enquiry</small>
        </div>
        <button className="btn btn-primary" type="button" id="addLook">Add all 3 to bag</button>
      </div>
      <p className="look-note" id="lookNote" role="status"></p>
    </div>
  </div>
</section>
    </>
  );
}
