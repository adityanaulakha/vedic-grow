import { useEffect, useMemo, useRef, useState } from 'react';

const PLANTS = [
  { id:'topiary-tower', cat:'specimen', catLabel:'Specimen', name:'Multi-Tier Topiary Tree', img:'assets/plant-topiary-tower.webp', alt:'Multi-tier cloud-pruned topiary tree with thick pale trunks' },
  { id:'cloud-bonsai', cat:'bonsai', catLabel:'Bonsai', name:'Cloud-Pruned Bonsai', img:'assets/plant-cloud-bonsai.webp', alt:'Cloud-pruned bonsai in a shallow bowl' },
  { id:'bonsai-bowl', cat:'bonsai', catLabel:'Bonsai', name:'Bonsai in Bowl', img:'assets/plant-bonsai-bowl.webp', alt:'Dense green bonsai with exposed roots in a large white bowl' },
  { id:'woven-lattice', cat:'woven', catLabel:'Woven form', name:'Woven Lattice Tree', img:'assets/plant-woven-lattice.webp', alt:'Specimen tree with a woven lattice trunk form' },
  { id:'spiral-woven', cat:'woven', catLabel:'Woven form', name:'Spiral Woven-Stem Plant', img:'assets/plant-spiral-woven.webp', alt:'Spiral woven-stem plant in a pot' },
  { id:'hanging-jade', cat:'hanging', catLabel:'Hanging', name:'Hanging Plant Basket', img:'assets/plant-hanging-jade.webp', alt:'Mounded plant in a hanging basket' },
];
const byId = Object.fromEntries(PLANTS.map(p=>[p.id,p]));
const LOOKS = [
  { name:'Statement Topiary', hero:'topiary-tower', items:['topiary-tower','cloud-bonsai','woven-lattice'] },
  { name:'Bonsai Corner', hero:'bonsai-bowl', items:['bonsai-bowl','cloud-bonsai','spiral-woven'] },
  { name:'Woven & Hanging', hero:'hanging-jade', items:['hanging-jade','woven-lattice','spiral-woven'] },
];
const HERO = [
  { img:'hero-topiary', look:0, eyebrow:'VedicGrow · Based at Delhi', title:<>Living <em>sculpture,</em><br/>for home.</>, line:'Specimen plants, photographed as they are.', alt:'Illustrative photograph of a sculptural topiary in a terracotta planter in a sunlit limestone interior' },
  { img:'hero-bonsai', look:1, eyebrow:'Bonsai Corner', title:<>Old roots.<br/><em>Quiet canopy.</em></>, line:'Bonsai for balconies, decks and lobbies.', alt:'Illustrative photograph of a cloud-pruned bonsai in a stone bowl on a walnut plinth' },
  { img:'hero-hanging', look:2, eyebrow:'Woven & Hanging', title:<>Green, at<br/><em>every level.</em></>, line:'Woven stems below. Hanging green above.', alt:'Illustrative photograph of a hanging basket and specimen plant in a sunlit room' },
];
const CATS = [
  { key:'all', label:'All plants', img:'assets/plant-topiary-tower.webp' },
  { key:'specimen', label:'Topiary', img:'assets/plant-topiary-tower.webp' },
  { key:'bonsai', label:'Bonsai', img:'assets/plant-bonsai-bowl.webp' },
  { key:'woven', label:'Woven', img:'assets/plant-spiral-woven.webp' },
  { key:'hanging', label:'Hanging', img:'assets/plant-hanging-jade.webp' },
  { key:'soil', label:'Soil & Care', img:'assets/vermicompost-560.webp' },
];
const SOIL = [
  { id:'vermicompost', name:'Vermicompost Fertilizer', sub:'1 kg · as listed', price:'₹149' },
  { id:'potting', name:'Garden Potting Soil', sub:'5 kg · as listed', price:'₹200' },
  { id:'earthworms', name:'Earthworms — Eisenia fetida', sub:'As listed', price:'₹140' },
  { id:'tools', name:'Hand Gardening Tool Set', sub:'As listed', price:'₹289' },
];
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in')); return;
    }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin:'0px 0px 8% 0px', threshold:.08 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

export default function App() {
  const [hero, setHero] = useState(0);
  const [look, setLook] = useState(0);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState({});
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);
  const heroRef = useRef(null), lookRef = useRef(null);
  const pause = useRef({ hero:false, look:false });
  const overlayRef = useRef(false);
  overlayRef.current = bagOpen || searchOpen || menuOpen;
  const heroSwipe = useRef(null), lookSwipe = useRef(null);
  useReveal(filter + query);

  const bagCount = Object.values(bag).reduce((n,i)=>n+i.qty,0);
  const add = (item) => {
    setBag(b => ({ ...b, [item.id]: { ...item, qty:(b[item.id]?.qty||0)+1 } }));
    setNote(`${item.name} added to bag`);
  };
  const addPlant = p => add({ id:p.id, name:p.name, sub:`${p.catLabel} · Enquire for price` });
  const addLook = () => {
    setBag(b => { const n={...b}; LOOKS[look].items.forEach(id=>{ if(!n[id]){const p=byId[id]; n[id]={id,name:p.name,sub:`${p.catLabel} · Enquire for price`,qty:1};} }); return n; });
    setNote(`${LOOKS[look].name} added to bag`);
  };
  const goLook = (i) => setLook((i+LOOKS.length)%LOOKS.length);
  const shopCat = (key) => {
    const behavior = reducedMotion() ? 'auto' : 'smooth';
    if (key==='soil') { document.getElementById('soil')?.scrollIntoView({behavior}); return; }
    setFilter(key); setQuery('');
    document.getElementById('shop')?.scrollIntoView({behavior});
  };

  useEffect(() => {
    let visible=true, timer;
    const tick=()=>{ timer=setTimeout(()=>{ if(visible&&!pause.current.hero&&!overlayRef.current&&!document.hidden&&!reducedMotion()) setHero(h=>(h+1)%HERO.length); tick(); },6500); };
    const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;},{threshold:.3});
    if(heroRef.current) io.observe(heroRef.current);
    tick(); return ()=>{clearTimeout(timer);io.disconnect();};
  }, []);
  useEffect(() => {
    let visible=false, timer;
    const tick=()=>{ timer=setTimeout(()=>{ if(visible&&!pause.current.look&&!overlayRef.current&&!document.hidden&&!reducedMotion()) setLook(l=>(l+1)%LOOKS.length); tick(); },8000); };
    const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;},{threshold:.25});
    if(lookRef.current) io.observe(lookRef.current);
    tick(); return ()=>{clearTimeout(timer);io.disconnect();};
  }, []);
  useEffect(() => {
    const onKey=e=>{ if(e.key==='Escape'){setBagOpen(false);setSearchOpen(false);setMenuOpen(false);} };
    document.addEventListener('keydown',onKey);
    document.body.style.overflow = bagOpen||searchOpen ? 'hidden' : '';
    return ()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow='';};
  }, [bagOpen,searchOpen]);
  useEffect(()=>{ if(!note) return; const t=setTimeout(()=>setNote(''),3200); return ()=>clearTimeout(t); },[note]);

  const shown = useMemo(()=>PLANTS.filter(p =>
    (filter==='all'||p.cat===filter) &&
    (p.name+' '+p.catLabel).toLowerCase().includes(query.trim().toLowerCase())),[filter,query]);
  const searchResults = useMemo(()=> query.trim()
    ? PLANTS.filter(p=>(p.name+' '+p.catLabel).toLowerCase().includes(query.trim().toLowerCase())) : PLANTS, [query]);

  const copyManifest = async () => {
    const lines = Object.values(bag).map(i=>`• ${i.name} (${i.sub}) × ${i.qty}`);
    const text = `Hello VedicGrow team,\n\nEnquiry:\n${lines.length?lines.join('\n'):'• Please share current plant availability and prices'}\n\nPlease confirm availability, sizes and prices.\nThank you!`;
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(()=>setCopied(false),2500); }
    catch { setNote('Copy failed — call or email instead'); }
  };
  const swipe = (ref, fn) => ({
    onPointerDown:e=>{ref.current=e.clientX;},
    onPointerUp:e=>{ if(ref.current==null) return; const dx=e.clientX-ref.current; ref.current=null; if(Math.abs(dx)>48) fn(dx<0?1:-1); },
  });
  const cur = LOOKS[look];

  return (
  <div className="site">
    <a className="skip" href="#shop">Skip to shop</a>
    <header className="nav">
      <div className="nav-in">
        <a className="brand" href="#top" aria-label="VedicGrow home">
          <img src="assets/logo-original-320.webp" width="320" height="204" alt="VedicGrow — Adds Life" />
        </a>
        <nav className="nav-links" aria-label="Shop">
          <a href="#shop">Shop</a><a href="#looks">Plants</a>
          <a href="#categories">Categories</a><a href="#soil">Soil &amp; Care</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Search plants" onClick={()=>setSearchOpen(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
          </button>
          <button className="icon-btn bag-btn" aria-label={`Open bag, ${bagCount} items`} onClick={()=>setBagOpen(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5.5 8h13l-1.1 12.5H6.6L5.5 8Z"/><path d="M8.8 10.5V6.8a3.2 3.2 0 0 1 6.4 0v3.7"/></svg>
            {bagCount>0 && <span className="bag-n">{bagCount}</span>}
          </button>
          <button className="icon-btn menu-btn" aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(o=>!o)}>{menuOpen?'✕':'☰'}</button>
        </div>
      </div>
      {menuOpen && <nav className="mobile-menu" aria-label="Menu">
        {[['#shop','Shop'],['#looks','Plants'],['#categories','Categories'],['#soil','Soil & Care'],['#about','About']].map(([h,l])=>(
          <a key={h} href={h} onClick={()=>setMenuOpen(false)}>{l}</a>))}
      </nav>}
    </header>

    <main id="top">
      <section className="hero" ref={heroRef} aria-roledescription="carousel" aria-label="Featured collections"
        onMouseEnter={()=>pause.current.hero=true} onMouseLeave={()=>pause.current.hero=false}
        onFocus={()=>pause.current.hero=true} onBlur={()=>pause.current.hero=false}
        {...swipe(heroSwipe,d=>setHero(h=>(h+d+HERO.length)%HERO.length))}>
        {HERO.map((s,i)=>(
          <article key={s.img} className={`hero-slide${i===hero?' on':''}`} aria-hidden={i!==hero}>
            <picture>
              <source media="(max-width:700px)" srcSet={`assets/${s.img}-mobile.webp`} />
              <img src={`assets/${s.img}-desktop.webp`} alt={s.alt} width="1800" height="771"
                   fetchPriority={i===0?'high':'low'} loading={i===0?'eager':'lazy'} decoding="async" draggable="false" />
            </picture>
            <div className="hero-copy">
              <p className="eyebrow">{s.eyebrow}</p>
              {i===0 ? <h1>{s.title}</h1> : <p className="hero-title">{s.title}</p>}
              <p className="hero-line">{s.line}</p>
              <a className="cta" href="#shop" tabIndex={i===hero?0:-1}
                 onClick={()=>goLook(s.look)}>Shop plants <span aria-hidden="true">→</span></a>
            </div>
          </article>))}
        <p className="hero-note">Illustrative imagery · actual plants below</p>
        <div className="hero-controls">
          <button aria-label="Previous slide" onClick={()=>setHero(h=>(h-1+HERO.length)%HERO.length)}>←</button>
          <div className="dots">{HERO.map((s,i)=>(
            <button key={s.img} className={i===hero?'on':''} aria-label={`Slide ${i+1}`} aria-current={i===hero} onClick={()=>setHero(i)}><i/></button>))}
          </div>
          <button aria-label="Next slide" onClick={()=>setHero(h=>(h+1)%HERO.length)}>→</button>
        </div>
      </section>

      <nav className="cat-strip" id="categories" aria-label="Shop by category">
        {CATS.map(c=>(
          <button key={c.key} className="cat-chip" onClick={()=>shopCat(c.key)}>
            <span className="cat-thumb"><img src={c.img} alt="" loading="lazy" decoding="async" /></span>
            <span>{c.label}</span>
          </button>))}
      </nav>

      <section className="looks" id="looks" ref={lookRef}
        onMouseEnter={()=>pause.current.look=true} onMouseLeave={()=>pause.current.look=false}
        onFocus={()=>pause.current.look=true} onBlur={()=>pause.current.look=false}>
        <div className="wrap">
          <div className="look-grid">
            <div className="stage reveal" role="region" aria-roledescription="carousel" aria-label="Curated looks"
                 tabIndex="0" onKeyDown={e=>{if(e.key==='ArrowLeft')goLook(look-1);if(e.key==='ArrowRight')goLook(look+1);}}
                 {...swipe(lookSwipe,d=>goLook(look+d))}>
              {LOOKS.map((l,i)=>{
                const p=byId[l.hero];
                return <div key={l.name} className={`subject${i===look?' active':''}`} aria-hidden={i!==look}>
                  <img src={p.img} alt={i===look?p.alt:''} loading={i===0?'eager':'lazy'} decoding="async" draggable="false" />
                </div>;
              })}
              <p className="stage-tag">{byId[cur.hero].name}</p>
              <div className="stage-bar">
                <button aria-label="Previous look" onClick={()=>goLook(look-1)}>←</button>
                <button aria-label="Next look" onClick={()=>goLook(look+1)}>→</button>
              </div>
            </div>
            <div className="look-panel reveal">
              <p className="label light">Shop the look</p>
              <div className="look-title-row">
                <h2 key={cur.name} className="look-name">{cur.name}</h2>
                <p className="look-count">0{look+1}<span>/03</span></p>
              </div>
              <div className="thumb-strip" role="tablist" aria-label="Choose a look">
                {LOOKS.map((l,i)=>(
                  <button key={l.name} role="tab" aria-selected={i===look} aria-label={l.name}
                    className={`thumb${i===look?' on':''}`} onClick={()=>goLook(i)}>
                    <img src={byId[l.hero].img} alt="" loading="lazy" decoding="async" />
                    <span>{l.name}</span>
                  </button>))}
              </div>
              <div className="look-tiles" key={cur.name+'-tiles'}>
                {cur.items.map((id,i)=>{ const p=byId[id]; return (
                  <article className="tile" key={id} style={{'--d':`${i*70}ms`}}>
                    <div className="tile-photo"><img src={p.img} alt={p.alt} loading="lazy" decoding="async" /></div>
                    <div className="tile-copy">
                      <p className="tile-cat">{p.catLabel}</p>
                      <h4>{p.name}</h4>
                      <p className="price">Enquire for price</p>
                    </div>
                    <button className="add-btn small" onClick={()=>addPlant(p)} aria-label={`Add ${p.name} to bag`}>
                      {bag[p.id]?'In bag ✓':'Add'}
                    </button>
                  </article>);})}
              </div>
              <button className="cta wide terra" onClick={addLook}>Add all 3 to bag</button>
              <p className="micro light">Client photographs · price on enquiry</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shop" id="shop">
        <div className="wrap">
          <div className="sec-head reveal">
            <div><p className="label">Shop plants</p><h2>Featured <em>picks</em></h2></div>
            <label className="search-box">
              <span className="sr">Search plants</span>
              <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search plants…" type="search" />
            </label>
          </div>
          <div className="filters reveal" role="tablist" aria-label="Filter plants">
            {CATS.filter(c=>c.key!=='soil').map(c=>(
              <button key={c.key} role="tab" aria-selected={filter===c.key}
                className={filter===c.key?'on':''} onClick={()=>setFilter(c.key)}>{c.label}</button>))}
          </div>
          <div className="grid">
            {shown.map((p,i)=>(
              <article className="card reveal" key={p.id} style={{'--d':`${(i%4)*60}ms`}}>
                <div className="card-photo"><img src={p.img} alt={p.alt} loading="lazy" decoding="async" /></div>
                <p className="tile-cat">{p.catLabel}</p>
                <h3>{p.name}</h3>
                <p className="price">Enquire for price</p>
                <button className="add-btn" onClick={()=>addPlant(p)} aria-label={`Add ${p.name} to bag`}>
                  {bag[p.id]?'In bag ✓':'Add to bag'}
                </button>
              </article>))}
            {!shown.length && <p className="empty">No plants match. <button onClick={()=>{setQuery('');setFilter('all');}}>Show all</button></p>}
          </div>
        </div>
      </section>

      <section className="soil" id="soil">
        <div className="wrap soil-grid">
          <figure className="soil-photo reveal">
            <img src="assets/vermicompost-1000.webp" alt="Cupped hands holding dark vermicompost" loading="lazy" decoding="async" />
          </figure>
          <div className="reveal">
            <p className="label">Soil &amp; Care</p>
            <h2>Listed on <em>vedicgrow.com</em></h2>
            <ul className="soil-list">
              {SOIL.map(s=>(
                <li key={s.id}>
                  <div><b>{s.name}</b><small>{s.sub}</small></div>
                  <span className="soil-price">{s.price}</span>
                  <button className="mini-add" aria-label={`Add ${s.name} to bag`} onClick={()=>add({id:s.id,name:s.name,sub:`${s.sub} · ${s.price}`})}>
                    {bag[s.id]?'✓':'+'}
                  </button>
                </li>))}
            </ul>
            <p className="micro">Confirm price &amp; stock before ordering · <a href="https://vedicgrow.com/shop/" target="_blank" rel="noopener">Official shop ↗</a></p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="wrap about-in reveal">
          <img className="about-logo" src="assets/logo-original-320.webp" width="320" height="204" alt="VedicGrow — Adds Life" loading="lazy" />
          <div>
            <h2>Living sculpture, <em>based at Delhi.</em></h2>
            <p>VedicGrow by Eeshanvi India Enterprises, est. 2022 · ISO 9001:2015 as stated on vedicgrow.com.</p>
            <p className="micro">Plant species, sizes, stock &amp; prices owner-to-confirm.</p>
          </div>
          <div className="about-actions">
            <a className="cta" href="#shop">Shop plants</a>
            <a className="ghost" href="tel:+919817950030">Call +91 98179 50030</a>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <div className="wrap foot-in">
        <div>
          <p className="foot-brand">VedicGrow</p>
          <p>Based at Delhi · Postal: 260/30, Sainik Nagar, Bahadurgarh, Jhajjar-124507, Haryana</p>
          <p><a href="tel:+919817950030">+91 98179 50030</a> · <a href="mailto:info@vedicgrow.com">info@vedicgrow.com</a></p>
        </div>
        <nav aria-label="Footer">
          <a href="#shop">Shop</a><a href="#looks">Plants</a><a href="#categories">Categories</a>
          <a href="#soil">Soil &amp; Care</a><a href="#about">About</a>
          <a href="https://vedicgrow.com/shop/" target="_blank" rel="noopener">Official shop ↗</a>
        </nav>
      </div>
      <p className="wrap foot-small">© {new Date().getFullYear()} VedicGrow · Eeshanvi India Enterprises · Enquiry only — nothing is sent from this page.</p>
    </footer>

    {searchOpen && <div className="overlay" role="dialog" aria-modal="true" aria-label="Search plants" onClick={()=>setSearchOpen(false)}>
      <div className="search-panel" onClick={e=>e.stopPropagation()}>
        <div className="search-row">
          <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search plants…" type="search" aria-label="Search plants" />
          <button className="icon-btn" aria-label="Close search" onClick={()=>setSearchOpen(false)}>✕</button>
        </div>
        <div className="search-results">
          {searchResults.map(p=>(
            <div className="search-item" key={p.id}>
              <img src={p.img} alt="" />
              <div><b>{p.name}</b><small>{p.catLabel} · Enquire for price</small></div>
              <button className="add-btn small" onClick={()=>addPlant(p)}>Add</button>
            </div>))}
          {!searchResults.length && <p className="empty">No matches.</p>}
        </div>
      </div>
    </div>}

    {bagOpen && <div className="scrim" onClick={()=>setBagOpen(false)} />}
    <aside className={`drawer${bagOpen?' open':''}`} role="dialog" aria-modal="true" aria-label="Your bag" aria-hidden={!bagOpen} inert={!bagOpen}>
      <div className="drawer-head">
        <div><h3>Your bag</h3><small>Enquiry · prices &amp; stock to confirm</small></div>
        <button className="icon-btn" aria-label="Close bag" onClick={()=>setBagOpen(false)}>✕</button>
      </div>
      <div className="drawer-body">
        {!Object.keys(bag).length && <p className="empty">Your bag is empty.<br/><a href="#shop" onClick={()=>setBagOpen(false)}>Shop plants →</a></p>}
        {Object.values(bag).map(i=>(
          <div className="bag-line" key={i.id}>
            <div><b>{i.name}</b><small>{i.sub}</small></div>
            <div className="qty">
              <button aria-label={`Decrease ${i.name}`} onClick={()=>setBag(b=>{const q=b[i.id].qty-1;const n={...b};if(q<1)delete n[i.id];else n[i.id]={...b[i.id],qty:q};return n;})}>−</button>
              <output>{i.qty}</output>
              <button aria-label={`Increase ${i.name}`} onClick={()=>add(i)}>+</button>
            </div>
          </div>))}
      </div>
      <div className="drawer-foot">
        <button className="cta wide" onClick={copyManifest}>{copied?'Copied ✓':'Copy enquiry'}</button>
        <div className="drawer-links">
          <a href="tel:+919817950030">Call</a><a href="mailto:info@vedicgrow.com">Email</a>
        </div>
        <p className="micro">Nothing is sent here. Copy, then call or email.</p>
      </div>
    </aside>
    {note && <div className="toast" role="status">{note}<button aria-label="Dismiss" onClick={()=>setNote('')}>✕</button></div>}
  </div>);
}
