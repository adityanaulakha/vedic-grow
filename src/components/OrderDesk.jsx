export default function OrderDesk() {
  return (
    <>
<section className="sec desk" id="desk">
  <div className="wrap">
    <div className="sec-head">
      <div>
        <p className="label">05 — Order Desk</p>
        <h2>Build your <em>enquiry</em></h2>
      </div>
      <p>Your bag lands here. Set quantities and delivery city, then copy the manifest and send it by email or phone. Nothing is sent from this page; plant prices are owner-to-confirm.</p>
    </div>

    <div className="desk-grid">
      <div className="manifest" aria-live="polite">
        <h3>Enquiry Manifest</h3>
        <p className="sub">VedicGrow · Eeshanvi India Enterprises · Adds Life</p>
        <div className="m-lines" id="mLines"></div>
        <div className="m-total"><span>Lines on manifest</span><span id="mCount">0 lines</span></div>
      </div>

      <form className="desk-form" id="deskForm">
        <div className="row2">
          <div>
            <label htmlFor="fName">Your name</label>
            <input id="fName" type="text" placeholder="e.g. Ramesh Gupta" autoComplete="name" />
          </div>
          <div>
            <label htmlFor="fType">You are a</label>
            <select id="fType">
              <option>Nursery / dealer</option>
              <option>Farmer / grower</option>
              <option>Home gardener</option>
              <option>Institution / landscaper</option>
              <option>Private-label buyer</option>
            </select>
          </div>
        </div>
        <label htmlFor="fCity">Delivery city</label>
        <input id="fCity" type="text" placeholder="e.g. Delhi" autoComplete="address-level2" />
        <label htmlFor="fNote">Anything specific? (species, sizes, timelines)</label>
        <textarea id="fNote" placeholder="e.g. Looking for 200 foliage plants in 6-inch pots for a March opening…"></textarea>
        <div className="desk-actions">
          <button className="btn btn-primary" type="submit">Copy enquiry manifest</button>
          <a className="btn btn-outline" href="tel:+919817950030">Call +91 98179 50030</a>
          <a className="btn btn-outline" href="mailto:info@vedicgrow.com">Email the desk</a>
        </div>
        <p className="desk-note" id="deskNote" role="status"></p>
      </form>
    </div>
  </div>
</section>
    </>
  );
}
