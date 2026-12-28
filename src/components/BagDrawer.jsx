export default function BagDrawer() {
  return (
    <>
<div className="drawer-scrim" id="drawerScrim"></div>
<aside className="drawer" id="bagDrawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" aria-hidden="true">
  <div className="drawer-head">
    <div>
      <h3 id="drawerTitle">Your Bag</h3>
      <small>Enquiry · prices &amp; stock to confirm</small>
    </div>
    <button className="drawer-close" type="button" id="drawerClose" aria-label="Close bag">✕</button>
  </div>
  <div className="drawer-body">
    <div className="m-lines" id="drawerLines"></div>
    <div className="m-total"><span>Lines on manifest</span><span id="drawerCount">0 lines</span></div>
  </div>
  <div className="drawer-foot">
    <a className="btn btn-primary" href="#desk" id="drawerDesk">Review &amp; copy manifest</a>
    <a className="btn btn-outline" href="tel:+919817950030">Call +91 98179 50030</a>
    <p id="drawerNote">Enquiry only — nothing is sent here. Copy the manifest at the Order Desk, then call or email info@vedicgrow.com. Plant prices owner-to-confirm.</p>
  </div>
</aside>
    </>
  );
}
