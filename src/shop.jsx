import { useEffect, useMemo, useRef, useState } from 'react';

const PLANTS = [
  { id:'topiary-tower', type:'plant', cat:'specimen', catLabel:'Specimen', name:'Multi-Tier Topiary Tree', img:'/assets/plant-topiary-tower.webp', alt:'Multi-tier cloud-pruned topiary tree with thick pale trunks', price:null, rail:'/assets/crop-topiary-tower-640.webp', altImg:'/assets/crop-topiary-tower-480.webp' },
  { id:'cloud-bonsai', type:'plant', cat:'bonsai', catLabel:'Bonsai', name:'Cloud-Pruned Bonsai', img:'/assets/plant-cloud-bonsai.webp', alt:'Cloud-pruned bonsai in a shallow bowl', price:null, rail:'/assets/crop-cloud-bonsai-640.webp', altImg:'/assets/crop-cloud-bonsai-340.webp' },
  { id:'bonsai-bowl', type:'plant', cat:'bonsai', catLabel:'Bonsai', name:'Bonsai in Bowl', img:'/assets/plant-bonsai-bowl.webp', alt:'Dense green bonsai with exposed roots in a large white bowl', price:null, rail:'/assets/crop-bonsai-bowl-640.webp', altImg:'/assets/crop-bonsai-bowl-480.webp' },
  { id:'woven-lattice', type:'plant', cat:'woven', catLabel:'Woven form', name:'Woven Lattice Tree', img:'/assets/plant-woven-lattice.webp', alt:'Specimen tree with a woven lattice trunk form', price:null, rail:'/assets/crop-woven-lattice-640.webp', altImg:'/assets/crop-woven-lattice-340.webp' },
  { id:'spiral-woven', type:'plant', cat:'woven', catLabel:'Woven form', name:'Spiral Woven-Stem Plant', img:'/assets/plant-spiral-woven.webp', alt:'Spiral woven-stem plant in a pot', price:null, rail:'/assets/crop-spiral-woven-640.webp', altImg:'/assets/crop-spiral-woven-480.webp' },
  { id:'hanging-jade', type:'plant', cat:'hanging', catLabel:'Hanging', name:'Hanging Plant Basket', img:'/assets/plant-hanging-jade.webp', alt:'Mounded plant in a hanging basket', price:null, rail:'/assets/crop-hanging-jade-640.webp', altImg:'/assets/crop-hanging-jade-480.webp' },
  { id:'sculpted-cloud-form', type:'plant', cat:'specimen', catLabel:'Specimen', name:'Sculpted Cloud Form', img:'/assets/plant-sculpted-cloud-form.webp', alt:'Illustrative photograph of a sculpted cloud-form topiary in a terracotta pot', price:null, rail:'/assets/crop-sculpted-cloud-form-640.webp', altImg:'/assets/crop-sculpted-cloud-form-480.webp', imageNote:'Illustrative image · prototype plant, species & stock owner-to-confirm' },
  { id:'pom-pom-topiary', type:'plant', cat:'specimen', catLabel:'Specimen', name:'Pom-Pom Topiary Form', img:'/assets/plant-pom-pom-topiary.webp', alt:'Illustrative photograph of a multi-ball pom-pom topiary in a tall planter', price:null, rail:'/assets/crop-pom-pom-topiary-640.webp', altImg:'/assets/crop-pom-pom-topiary-480.webp', imageNote:'Illustrative image · prototype plant, species & stock owner-to-confirm' },
  { id:'rooted-bonsai-tray', type:'plant', cat:'bonsai', catLabel:'Bonsai', name:'Rooted Bonsai Tray', img:'/assets/plant-rooted-bonsai-tray.webp', alt:'Illustrative photograph of a dense bonsai with exposed roots in a rectangular tray', price:null, rail:'/assets/crop-rooted-bonsai-tray-640.webp', altImg:'/assets/crop-rooted-bonsai-tray-480.webp', imageNote:'Illustrative image · prototype plant, species & stock owner-to-confirm' },
  { id:'windswept-bonsai', type:'plant', cat:'bonsai', catLabel:'Bonsai', name:'Windswept Bonsai Form', img:'/assets/plant-windswept-bonsai.webp', alt:'Illustrative photograph of a windswept bonsai form in an oval stone bowl', price:null, rail:'/assets/crop-windswept-bonsai-640.webp', altImg:'/assets/crop-windswept-bonsai-480.webp', imageNote:'Illustrative image · prototype plant, species & stock owner-to-confirm' },
  { id:'spiral-stem-specimen', type:'plant', cat:'woven', catLabel:'Woven form', name:'Spiral Stem Specimen', img:'/assets/plant-spiral-stem-specimen.webp', alt:'Illustrative photograph of a spiral trained-stem specimen in a stone planter', price:null, rail:'/assets/crop-spiral-stem-specimen-640.webp', altImg:'/assets/crop-spiral-stem-specimen-480.webp', imageNote:'Illustrative image · prototype plant, species & stock owner-to-confirm' },
  { id:'braided-trunk-specimen', type:'plant', cat:'woven', catLabel:'Woven form', name:'Braided Trunk Specimen', img:'/assets/plant-braided-trunk-specimen.webp', alt:'Illustrative photograph of a braided-trunk specimen plant in a ceramic pot', price:null, rail:'/assets/crop-braided-trunk-specimen-640.webp', altImg:'/assets/crop-braided-trunk-specimen-480.webp', imageNote:'Illustrative image · prototype plant, species & stock owner-to-confirm' },
  { id:'cascade-hanging-basket', type:'plant', cat:'hanging', catLabel:'Hanging', name:'Cascade Hanging Basket', img:'/assets/plant-cascade-hanging-basket.webp', alt:'Illustrative photograph of a cascading trailing plant in a woven hanging basket', price:null, rail:'/assets/crop-cascade-hanging-basket-640.webp', altImg:'/assets/crop-cascade-hanging-basket-480.webp', imageNote:'Illustrative image · prototype plant, species & stock owner-to-confirm' },
  { id:'hanging-fern-basket', type:'plant', cat:'hanging', catLabel:'Hanging', name:'Hanging Fern Basket', img:'/assets/plant-hanging-fern-basket.webp', alt:'Illustrative photograph of a hanging fern basket by a window', price:null, rail:'/assets/crop-hanging-fern-basket-640.webp', altImg:'/assets/crop-hanging-fern-basket-480.webp', imageNote:'Illustrative image · prototype plant, species & stock owner-to-confirm' },
];
const SOIL = [
  { id:'vermicompost', type:'soil', cat:'soil', catLabel:'Soil & Care', name:'Vermicompost Fertilizer', sub:'1 kg · as listed', price:'₹149', img:'/assets/vermicompost-1000.webp', rail:'/assets/vermicompost-560.webp', altImg:'/assets/vermicompost-560.webp', alt:'Cupped hands holding dark vermicompost' },
  { id:'potting', type:'soil', cat:'soil', catLabel:'Soil & Care', name:'Garden Potting Soil', sub:'5 kg · as listed', price:'₹200', img:'/assets/soil-potting.webp', rail:'/assets/soil-potting-detail.webp', altImg:'/assets/soil-potting-detail.webp', alt:'Illustrative photograph of an unbranded sack of potting soil beside a potted seedling', imageNote:'Illustrative image · product photo to confirm' },
  { id:'earthworms', type:'soil', cat:'soil', catLabel:'Soil & Care', name:'Earthworms — Eisenia fetida', sub:'As listed', price:'₹140', img:'/assets/vermicompost-560.webp', rail:'/assets/vermicompost-1000.webp', altImg:'/assets/vermicompost-1000.webp', alt:'Dark vermicompost texture', imageNote:'Illustrative image · product photo to confirm' },
  { id:'tools', type:'soil', cat:'soil', catLabel:'Soil & Care', name:'Hand Gardening Tool Set', sub:'As listed', price:'₹289', img:'/assets/soil-tools.webp', rail:'/assets/soil-tools-detail.webp', altImg:'/assets/soil-tools-detail.webp', alt:'Illustrative photograph of an unbranded wooden-handled hand gardening tool set on limestone', imageNote:'Illustrative image · product photo to confirm' },
];
const PRODUCTS = [...PLANTS, ...SOIL];
const byId = Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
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
  { key:'all', label:'All plants', img:'/assets/cat-topiary.webp', thumb:'/assets/crop-cloud-bonsai-340.webp', coll:'/assets/nursery-editorial.webp', blurb:'Every photographed specimen' },
  { key:'specimen', label:'Topiary', img:'/assets/cat-topiary.webp', thumb:'/assets/crop-topiary-tower-340.webp', coll:'/assets/hero-topiary-mobile.webp', blurb:'Statement forms, pruned in tiers' },
  { key:'bonsai', label:'Bonsai', img:'/assets/cat-bonsai.webp', thumb:'/assets/crop-bonsai-bowl-340.webp', coll:'/assets/hero-bonsai-mobile.webp', blurb:'Old roots, quiet canopy' },
  { key:'woven', label:'Woven', img:'/assets/cat-woven.webp', thumb:'/assets/crop-woven-lattice-340.webp', coll:'/assets/banner-sculpture-mobile-780.webp', blurb:'Lattice and spiral stem forms' },
  { key:'hanging', label:'Hanging', img:'/assets/cat-hanging.webp', thumb:'/assets/crop-hanging-jade-340.webp', coll:'/assets/hero-hanging-mobile.webp', blurb:'Green at eye level and above' },
  { key:'soil', label:'Soil & Care', img:'/assets/cat-soil.webp', thumb:'/assets/vermicompost-560.webp', coll:'/assets/soil-potting.webp', blurb:'Listed range from vedicgrow.com' },
];
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const priceLabel = p => p.price || 'Enquire for price';

function parseRoute() {
  const path = window.location.pathname.replace(/\/+$/,'') || '/';
  const params = new URLSearchParams(window.location.search);
  return { path, params };
}
function useReveal(dep) {
  useEffect(() => {
    // Content is visible by default. JS only arms (.pre) elements that are
    // safely below the fold, so a stalled observer can never blank a section.
    const els = [...document.querySelectorAll('.reveal:not(.in)')];
    if (!els.length) return undefined;
    const show = el => { el.classList.remove('pre'); el.classList.add('in'); };
    if (reducedMotion() || !('IntersectionObserver' in window)) { els.forEach(show); return undefined; }
    let io;
    try {
      io = new IntersectionObserver(es=>es.forEach(e=>{
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
      }), { rootMargin:'0px 0px 15% 0px', threshold:0 });
    } catch { els.forEach(show); return undefined; }
    const vh = window.innerHeight || document.documentElement.clientHeight;
    els.forEach(el=>{
      const r = el.getBoundingClientRect();
      // In view, above view (reload at scrolled position / fast scroll past),
      // or a tall element already spanning the viewport: show immediately.
      if (r.top < vh * 0.92) show(el);
      else { el.classList.add('pre'); io.observe(el); }
    });
    // Failsafes independent of IntersectionObserver (Safari stalls):
    // reveal anything that has reached the viewport on scroll/resize,
    // and sweep once shortly after mount and periodically thereafter.
    const sweep = () => {
      const h = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll('.reveal.pre').forEach(el=>{
        if (el.getBoundingClientRect().top < h * 1.15) { show(el); io.unobserve(el); }
      });
    };
    const t1 = setTimeout(sweep, 1200);
    const iv = setInterval(sweep, 1500);
    window.addEventListener('scroll', sweep, { passive:true });
    window.addEventListener('resize', sweep);
    return ()=>{ io.disconnect(); clearTimeout(t1); clearInterval(iv);
      window.removeEventListener('scroll', sweep);
      window.removeEventListener('resize', sweep); };
  },[dep]);
}

export default function App(){
  const [route,setRoute]=useState(parseRoute);
  const [hero,setHero]=useState(0);
  const [look,setLook]=useState(0);
  const [filter,setFilter]=useState(()=>parseRoute().params.get('cat')||'all');
  const [query,setQuery]=useState(()=>parseRoute().params.get('q')||'');
  const [searchOpen,setSearchOpen]=useState(false);
  const [menuOpen,setMenuOpen]=useState(false);
  const [bagOpen,setBagOpen]=useState(false);
  const [bag,setBag]=useState(()=>{ try{return JSON.parse(localStorage.getItem('vg-bag')||'{}');}catch{return{};} });
  const [note,setNote]=useState('');
  const [copied,setCopied]=useState(false);
  const heroRef=useRef(null), lookRef=useRef(null);
  const pause=useRef({hero:false,look:false});
  const overlayRef=useRef(false); overlayRef.current=bagOpen||searchOpen||menuOpen;
  const heroSwipe=useRef(null), lookSwipe=useRef(null);
  useReveal(route.path+filter+query+look);

  const navigate=(to,replace=false)=>{
    if(to!==window.location.pathname+window.location.search) window.history[replace?'replaceState':'pushState']({},'',to);
    setRoute(parseRoute()); setMenuOpen(false); setSearchOpen(false);
    window.scrollTo({top:0,behavior:'auto'});
  };
  useEffect(()=>{
    const onPop=()=>{setRoute(parseRoute());};
    window.addEventListener('popstate',onPop); return ()=>window.removeEventListener('popstate',onPop);
  },[]);
  useEffect(()=>{ localStorage.setItem('vg-bag',JSON.stringify(bag)); },[bag]);
  useEffect(()=>{
    const cat=route.params.get('cat'); if(cat) setFilter(cat);
    const q=route.params.get('q'); if(q!==null) setQuery(q);
    document.title = route.path==='/' ? 'VedicGrow — Shop Plants · Living Sculpture, Based at Delhi'
      : route.path.startsWith('/product/') ? `${byId[route.path.split('/')[2]]?.name||'Product'} · VedicGrow`
      : `${route.path.slice(1).replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase())} · VedicGrow`;
  },[route]);

  const bagCount=Object.values(bag).reduce((n,i)=>n+i.qty,0);
  const add=(item,qty=1)=>{ setBag(b=>({...b,[item.id]:{...item,qty:(b[item.id]?.qty||0)+qty}})); setNote(`${item.name} added to bag`); };
  const addProduct=(p,qty=1)=>add({id:p.id,name:p.name,sub:`${p.catLabel} · ${priceLabel(p)}${p.sub?' · '+p.sub:''}`},qty);
  const addLook=()=>{ setBag(b=>{const n={...b};LOOKS[look].items.forEach(id=>{if(!n[id]){const p=byId[id];n[id]={id,name:p.name,sub:`${p.catLabel} · Enquire for price`,qty:1};}});return n;}); setNote(`${LOOKS[look].name} added to bag`); };
  const goLook=i=>setLook((i+LOOKS.length)%LOOKS.length);
  const shopCat=key=>navigate(key==='soil'?'/soil-care':`/shop?cat=${key}`);

  useEffect(()=>{ let visible=true,timer; const tick=()=>{timer=setTimeout(()=>{if(visible&&!pause.current.hero&&!overlayRef.current&&!document.hidden&&!reducedMotion())setHero(h=>(h+1)%HERO.length);tick();},6500);};
    const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;},{threshold:.3}); if(heroRef.current)io.observe(heroRef.current); tick();
    return ()=>{clearTimeout(timer);io.disconnect();}; },[route.path]);
  useEffect(()=>{ let visible=false,timer; const tick=()=>{timer=setTimeout(()=>{if(visible&&!pause.current.look&&!overlayRef.current&&!document.hidden&&!reducedMotion())setLook(l=>(l+1)%LOOKS.length);tick();},8000);};
    const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;},{threshold:.25}); if(lookRef.current)io.observe(lookRef.current); tick();
    return ()=>{clearTimeout(timer);io.disconnect();}; },[route.path]);
  useEffect(()=>{ const onKey=e=>{if(e.key==='Escape'){setBagOpen(false);setSearchOpen(false);setMenuOpen(false);}};
    document.addEventListener('keydown',onKey); document.body.style.overflow=bagOpen||searchOpen?'hidden':'';
    return ()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow='';}; },[bagOpen,searchOpen]);
  useEffect(()=>{ if(!note)return; const t=setTimeout(()=>setNote(''),3200); return ()=>clearTimeout(t); },[note]);

  const shown=useMemo(()=>PRODUCTS.filter(p=>(filter==='all'||p.cat===filter)&&(p.name+' '+p.catLabel).toLowerCase().includes(query.trim().toLowerCase())),[filter,query]);
  const searchResults=useMemo(()=>query.trim()?PRODUCTS.filter(p=>(p.name+' '+p.catLabel).toLowerCase().includes(query.trim().toLowerCase())):PRODUCTS,[query]);
  const copyManifest=async()=>{ const lines=Object.values(bag).map(i=>`• ${i.name} (${i.sub}) × ${i.qty}`);
    const text=`Hello VedicGrow team,\n\nEnquiry:\n${lines.length?lines.join('\n'):'• Please share current plant availability and prices'}\n\nPlease confirm availability, sizes and prices.\nThank you!`;
    try{await navigator.clipboard.writeText(text);setCopied(true);setTimeout(()=>setCopied(false),2500);}catch{setNote('Copy failed — call or email instead');} };
  const swipe=(ref,fn)=>({onPointerDown:e=>{ref.current=e.clientX;},onPointerUp:e=>{if(ref.current==null)return;const dx=e.clientX-ref.current;ref.current=null;if(Math.abs(dx)>48)fn(dx<0?1:-1);}});
  const cur=LOOKS[look];
  const Link=({to,children,className,onClick,...rest})=>(
    <a href={to} className={className} {...rest} onClick={e=>{e.preventDefault();onClick?.();navigate(to);}}>{children}</a>);

  const Card=({p,i=0,badge,img})=>(
    <article className="card reveal" style={{'--d':`${(i%4)*60}ms`}}>
      <Link to={`/product/${p.id}`} className="card-photo" aria-label={`View ${p.name}`}>
        <img src={img||p.img} alt={p.alt} loading="lazy" decoding="async" />
        {badge&&<span className="card-badge">{badge}</span>}
      </Link>
      <p className="tile-cat">{p.catLabel}</p>
      <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
      <p className="price">{priceLabel(p)}{p.sub?` · ${p.sub}`:''}</p>
      <button className="add-btn" onClick={()=>addProduct(p)} aria-label={`Add ${p.name} to bag`}>{bag[p.id]?'In bag ✓':'Add to bag'}</button>
    </article>);


  const Rail=({label,children})=>{
    const ref=useRef(null);
    const [st,setSt]=useState({overflow:false,left:true,right:false});
    const update=()=>{const el=ref.current;if(!el)return;const max=el.scrollWidth-el.clientWidth;
      setSt({overflow:max>4,left:el.scrollLeft<=4,right:el.scrollLeft>=max-4});};
    useEffect(()=>{update();const el=ref.current;if(!el)return;
      const ro=('ResizeObserver' in window)?new ResizeObserver(update):null; ro?.observe(el);
      window.addEventListener('resize',update);
      const t=setTimeout(update,350);
      return ()=>{ro?.disconnect();window.removeEventListener('resize',update);clearTimeout(t);};},[]);
    const scroll=dir=>{const el=ref.current;if(!el)return;
      const card=el.querySelector('.card');
      const step=card?card.getBoundingClientRect().width+18:el.clientWidth*.8;
      el.scrollBy({left:dir*Math.max(step,Math.min(el.clientWidth*.85,step*2)),behavior:reducedMotion()?'auto':'smooth'});};
    return (
    <div className="rail-wrap">
      {st.overflow&&<div className="rail-controls">
        <button type="button" aria-label={`Scroll ${label} left`} disabled={st.left} onClick={()=>scroll(-1)}>←</button>
        <button type="button" aria-label={`Scroll ${label} right`} disabled={st.right} onClick={()=>scroll(1)}>→</button>
      </div>}
      <div className="rail" ref={ref} onScroll={update} role="region" aria-label={label} tabIndex="0">{children}</div>
    </div>);};

  const Lookbook=()=>(
    <section className="looks" id="looks" ref={lookRef}
      onMouseEnter={()=>pause.current.look=true} onMouseLeave={()=>pause.current.look=false}
      onFocus={()=>pause.current.look=true} onBlur={()=>pause.current.look=false}>
      <div className="wrap"><div className="look-grid">
        <div className="stage reveal" role="region" aria-roledescription="carousel" aria-label="Curated looks" tabIndex="0"
          onKeyDown={e=>{if(e.key==='ArrowLeft')goLook(look-1);if(e.key==='ArrowRight')goLook(look+1);}}
          {...swipe(lookSwipe,d=>goLook(look+d))}>
          {LOOKS.map((l,i)=>{const p=byId[l.hero];return(
            <div key={l.name} className={`subject${i===look?' active':''}`} aria-hidden={i!==look}>
              <img src={p.img} alt={i===look?p.alt:''} loading={i===0?'eager':'lazy'} decoding="async" draggable="false" />
            </div>);})}
          <Link to={`/product/${cur.hero}`} className="stage-tag">{byId[cur.hero].name} →</Link>
          <div className="stage-bar">
            <button aria-label="Previous look" onClick={()=>goLook(look-1)}>←</button>
            <button aria-label="Next look" onClick={()=>goLook(look+1)}>→</button>
          </div>
        </div>
        <div className="look-panel reveal">
          <p className="label light">Shop the look · Plants</p>
          <div className="look-title-row"><h2 key={cur.name} className="look-name">{cur.name}</h2>
            <p className="look-count">0{look+1}<span>/03</span></p></div>
          <div className="thumb-strip" role="tablist" aria-label="Choose a look">
            {LOOKS.map((l,i)=>(
              <button key={l.name} role="tab" aria-selected={i===look} aria-label={l.name}
                className={`thumb${i===look?' on':''}`} onClick={()=>goLook(i)}>
                <span className="thumb-frame"><img src={byId[l.hero].altImg} alt="" loading="lazy" decoding="async" /></span>
                <span>{l.name}</span>
              </button>))}
          </div>
          <div className="look-tiles" key={cur.name+'-tiles'}>
            {cur.items.map((id,i)=>{const p=byId[id];return(
              <article className="tile" key={id} style={{'--d':`${i*70}ms`}}>
                <Link to={`/product/${p.id}`} className="tile-photo" aria-label={`View ${p.name}`}><img src={p.rail} alt={p.alt} loading="lazy" decoding="async" /></Link>
                <div className="tile-copy"><p className="tile-cat">{p.catLabel}</p>
                  <h4><Link to={`/product/${p.id}`}>{p.name}</Link></h4><p className="price">Enquire for price</p></div>
                <button className="add-btn small" onClick={()=>addProduct(p)} aria-label={`Add ${p.name} to bag`}>{bag[p.id]?'In bag ✓':'Add'}</button>
              </article>);})}
          </div>
          <button className="cta wide terra" onClick={addLook}>Add all 3 to bag</button>
          <p className="micro light">Client photographs · full silhouette · price on enquiry</p>
        </div>
      </div></div>
    </section>);

  const CategorySection=()=>(
    <section className="categories" id="categories"><div className="wrap">
      <div className="sec-head reveal"><div><p className="label">Shop by category</p><h2>Start with a <em>form</em></h2></div>
        <Link to="/collections" className="ghost">All collections →</Link></div>
      <div className="cat-grid">
        {CATS.slice(1).map((c,i)=>(
          <button key={c.key} className={`cat-card reveal${i===0?' featured':''}`} style={{'--d':`${i*70}ms`}}
            onClick={()=>shopCat(c.key)} aria-label={`Shop ${c.label}`}>
            <img src={c.img} alt="" width="960" height="1200" loading="lazy" decoding="async" />
            <span className="cat-shade" aria-hidden="true" />
            <span className="cat-card-copy">
              <span className="cat-card-text"><b>{c.label}</b>{i===0&&<small>{c.blurb}</small>}</span>
              <span className="cat-arrow" aria-hidden="true">→</span>
            </span>
          </button>))}
      </div>
      <p className="micro cat-note">Category imagery is illustrative · actual photographed plants are in the shop</p>
    </div></section>);

  const Module=({label,title,note,items,badge,className='',variant='rail'})=>(
    <section className={`module ${className}`}><div className="wrap">
      <div className="sec-head reveal"><div><p className="label">{label}</p><h2>{title}</h2><p className="micro">{note}</p></div>
        <Link to="/shop" className="ghost">Shop all →</Link></div>
      <Rail label={label}>{items.map((p,i)=><Card key={p.id} p={p} i={i} badge={badge} img={variant==='main'?p.img:variant==='best'?`/assets/best-${p.id}.webp`:variant==='feat'?`/assets/feat-${p.id}.webp`:p.rail} />)}</Rail>
    </div></section>);

  const AboutBlock=()=>(
    <section className="about" id="about"><div className="wrap about-grid">
      <figure className="about-photo story-photo reveal">
        <img src="/assets/nursery-editorial.webp" alt="Illustrative photograph of sculptural topiary and bonsai in a sunlit nursery" loading="lazy" decoding="async" />
        <figcaption>Illustrative nursery imagery</figcaption>
      </figure>
      <div className="about-copy reveal">
        <img className="about-logo" src="/assets/logo-original-320.webp" width="320" height="204" alt="VedicGrow — Adds Life" loading="lazy" />
        <p className="label light">Our story</p>
        <h2>Living sculpture, <em>based at Delhi.</em></h2>
        <p>VedicGrow by Eeshanvi India Enterprises, est. 2022 — specimen plants alongside a listed soil &amp; care range on vedicgrow.com. ISO 9001:2015 as stated there.</p>
        <p>Every plant photograph in the shop is the client's own. Species, sizes, stock and plant prices are owner-to-confirm, so enquiry comes before ordering.</p>
        <div className="about-actions"><Link to="/about" className="cta">About VedicGrow</Link>
          <a className="ghost" href="tel:+919817950030">Call +91 98179 50030</a></div>
      </div>
    </div></section>);

  const Home=()=>(
    <main id="top">
      <section className="hero" ref={heroRef} aria-roledescription="carousel" aria-label="Featured collections"
        onMouseEnter={()=>pause.current.hero=true} onMouseLeave={()=>pause.current.hero=false}
        onFocus={()=>pause.current.hero=true} onBlur={()=>pause.current.hero=false}
        {...swipe(heroSwipe,d=>setHero(h=>(h+d+HERO.length)%HERO.length))}>
        {HERO.map((s,i)=>(
          <article key={s.img} className={`hero-slide${i===hero?' on':''}`} aria-hidden={i!==hero}>
            <picture><source media="(max-width:700px)" srcSet={`/assets/${s.img}-mobile.webp`} />
              <img src={`/assets/${s.img}-desktop.webp`} alt={s.alt} width="1800" height="771"
                fetchPriority={i===0?'high':'low'} loading={i===0?'eager':'lazy'} decoding="async" draggable="false" /></picture>
            <div className="hero-copy"><p className="eyebrow">{s.eyebrow}</p>
              {i===0?<h1>{s.title}</h1>:<p className="hero-title">{s.title}</p>}
              <p className="hero-line">{s.line}</p>
              <Link to="/shop" className="cta" tabIndex={i===hero?0:-1} onClick={()=>goLook(s.look)}>Shop plants <span aria-hidden="true">→</span></Link>
            </div>
          </article>))}
        <p className="hero-note">Illustrative imagery · actual plants below</p>
        <div className="hero-controls">
          <button aria-label="Previous slide" onClick={()=>setHero(h=>(h-1+HERO.length)%HERO.length)}>←</button>
          <div className="dots">{HERO.map((s,i)=>(
            <button key={s.img} className={i===hero?'on':''} aria-label={`Slide ${i+1}`} aria-current={i===hero} onClick={()=>setHero(i)}><i/></button>))}</div>
          <button aria-label="Next slide" onClick={()=>setHero(h=>(h+1)%HERO.length)}>→</button>
        </div>
      </section>
      <nav className="cat-strip" aria-label="Shop by category">
        {CATS.map(c=>(
          <button key={c.key} className="cat-chip" onClick={()=>shopCat(c.key)}>
            <span className="cat-thumb"><img src={c.thumb} alt="" loading="lazy" decoding="async" /></span><span>{c.label}</span>
          </button>))}
      </nav>
      <CategorySection/>
      <Lookbook/>
      <Module label="Bestsellers · prototype curation" title={<>Most <em>wanted</em></>}
        note="Curated placeholder selection — bestseller status owner-to-confirm."
        items={[byId['topiary-tower'],byId['sculpted-cloud-form'],byId['bonsai-bowl'],byId['windswept-bonsai'],byId['spiral-woven'],byId['pom-pom-topiary'],byId['vermicompost']]} badge="Curated" variant="best" />
      <section className="module arrivals"><div className="wrap">
        <div className="sec-head reveal"><div><p className="label">New arrivals · prototype</p><h2>Fresh to the <em>shop</em></h2>
          <p className="micro">Arrival dates owner-to-confirm — no launch dates claimed.</p></div>
          <Link to="/shop" className="ghost">Shop all →</Link></div>
        <Rail label="New arrivals">{[byId['cascade-hanging-basket'],byId['rooted-bonsai-tray'],byId['braided-trunk-specimen'],byId['hanging-fern-basket'],byId['spiral-stem-specimen'],byId['potting'],byId['tools']]
          .map((p,i)=><Card key={p.id} p={p} i={i} badge="Prototype" img={p.type==='plant'?p.img:p.altImg} />)}</Rail>
      </div></section>
      <Module label="Shop plants" title={<>Featured <em>picks</em></>}
        note="14 plants · client + illustrative prototype photographs labelled on each product · enquire for prices."
        items={PLANTS} className="featured" variant="feat" />
      <section className="soil-teaser"><div className="wrap soil-teaser-in reveal">
        <div><p className="label">Soil &amp; Care</p><h2>Feed the <em>sculpture</em></h2>
          <p className="micro">Listed prices from vedicgrow.com — confirm before ordering.</p></div>
        <div className="soil-teaser-list">{SOIL.map(s=>(
          <Link key={s.id} to={`/product/${s.id}`}><span>{s.name}</span><b>{s.price}</b></Link>))}</div>
        <Link to="/soil-care" className="cta">Shop Soil &amp; Care</Link>
      </div></section>
      <AboutBlock/>
    </main>);

  const ShopPage=()=>(
    <main className="page"><div className="wrap">
      <p className="crumbs"><Link to="/">Home</Link> / Shop</p>
      <div className="sec-head reveal"><div><p className="label">Shop</p><h1 className="page-title">All <em>plants</em> &amp; care</h1>
        <p className="micro">{shown.length} item{shown.length===1?'':'s'} · plant prices on enquiry · soil prices as listed</p></div>
        <label className="search-box"><span className="sr">Search products</span>
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search plants…" type="search" /></label></div>
      <div className="filters reveal" role="tablist" aria-label="Filter products">
        {CATS.map(c=>(
          <button key={c.key} role="tab" aria-selected={filter===c.key} className={filter===c.key?'on':''}
            onClick={()=>{setFilter(c.key);navigate(`/shop?cat=${c.key}`,true);}}>{c.label}</button>))}
      </div>
      <div className="grid">
        {shown.map((p,i)=><Card key={p.id} p={p} i={i} badge={p.type==='plant'&&p.imageNote?'Prototype':undefined} />)}
        {!shown.length&&<p className="empty">No products match. <button onClick={()=>{setQuery('');setFilter('all');}}>Show all</button></p>}
      </div>
    </div></main>);

  const CollectionsPage=()=>(
    <main className="page"><div className="wrap">
      <p className="crumbs"><Link to="/">Home</Link> / Collections</p>
      <div className="sec-head reveal"><div><p className="label">Plants · Collections</p>
        <h1 className="page-title">Shop by <em>form</em></h1></div></div>
      <div className="collection-grid">
        {CATS.slice(1).map((c,i)=>(
          <button key={c.key} className={`collection-card reveal${i===0?' featured':''}`} style={{'--d':`${i*70}ms`}}
            onClick={()=>shopCat(c.key)} aria-label={`Shop ${c.label}`}>
            <img src={c.coll} alt="" width="960" height="1200" loading="lazy" decoding="async" />
            <span className="cat-shade" aria-hidden="true" />
            <span className="cat-card-copy">
              <span className="cat-card-text"><b>{c.label}</b>
                <small>{c.blurb} · {PRODUCTS.filter(p=>p.cat===c.key).length} item(s)</small></span>
              <span className="cat-arrow" aria-hidden="true">→</span>
            </span>
          </button>))}
      </div>
      <p className="micro cat-note">Category imagery is illustrative · actual photographed plants are in the shop</p>
      <Lookbook/>
    </div></main>);

  const SoilPage=()=>(
    <main className="page"><div className="wrap">
      <p className="crumbs"><Link to="/">Home</Link> / Soil &amp; Care</p>
      <div className="soil-hero reveal">
        <figure className="soil-hero-fig"><img src="/assets/soil-hero.webp" alt="Illustrative photograph of hands adding potting mix to a terracotta pot" width="960" height="1200" decoding="async" />
          <figcaption>Illustrative imagery</figcaption></figure>
        <div><p className="label">Soil &amp; Care</p><h1 className="page-title">Listed on <em>vedicgrow.com</em></h1>
          <p>Prices below are as listed on the official shop when checked. Confirm price and stock before ordering.</p>
          <a className="ghost" href="https://vedicgrow.com/shop/" target="_blank" rel="noopener">Official shop ↗</a></div>
      </div>
      <div className="grid">{SOIL.map((p,i)=><Card key={p.id} p={p} i={i} />)}</div>
      <p className="micro">Potting soil, earthworm and tool-set photographs are clean illustrative compositions, clearly labelled on each product, until owner-supplied photos are confirmed.</p>
    </div></main>);

  const AboutPage=()=>(
    <main className="page"><div className="wrap">
      <p className="crumbs"><Link to="/">Home</Link> / About</p>
      <div className="about-page-grid">
        <figure className="about-photo story-photo reveal">
          <img src="/assets/plant-bonsai-bowl.webp" alt="Dense green bonsai with exposed roots in a large white bowl, client photograph shown full-silhouette" />
          <figcaption>Client photograph · Bonsai in Bowl</figcaption></figure>
        <div className="reveal"><p className="label">About VedicGrow</p>
          <h1 className="page-title">Living sculpture, <em>based at Delhi.</em></h1>
          <p>VedicGrow is by Eeshanvi India Enterprises, est. 2022. The brand pairs specimen plants — topiary, bonsai, woven and hanging forms — with a soil &amp; care range listed on vedicgrow.com.</p>
          <p>ISO 9001:2015 is as stated on vedicgrow.com. Plant species, sizes, stock and prices are owner-to-confirm; that is why plants are enquiry-first here.</p>
          <div className="about-actions"><Link to="/shop" className="cta">Shop plants</Link>
            <Link to="/contact" className="ghost">Contact us</Link></div>
        </div>
      </div>

      <section className="about-section"><div className="sec-head reveal"><div>
        <p className="label">What VedicGrow offers</p><h2>Plants first, <em>care alongside</em></h2></div></div>
        <div className="offer-grid">
          {CATS.slice(1,4).map((c,i)=>(
            <article key={c.key} className="offer-card reveal" style={{'--d':`${i*70}ms`}}>
              <span className="offer-photo"><img src={['/assets/crop-topiary-tower-480.webp','/assets/crop-cloud-bonsai-640.webp','/assets/crop-spiral-woven-480.webp'][i]} alt="" loading="lazy" decoding="async" /></span>
              <h3>{c.label}</h3><p>{c.blurb}. Client photographs, full silhouette; price on enquiry.</p>
              <button className="ghost" onClick={()=>shopCat(c.key)}>Shop {c.label}</button>
            </article>))}
          <article className="offer-card reveal" style={{'--d':'210ms'}}>
            <span className="offer-photo"><img src="/assets/soil-tools-detail.webp" alt="Illustrative photograph of an unbranded hand gardening tool set" loading="lazy" decoding="async" /></span>
            <h3>Soil &amp; Care</h3><p>Listed range on vedicgrow.com — vermicompost ₹149, potting soil ₹200, earthworms ₹140, tool set ₹289, as listed.</p>
            <Link to="/soil-care" className="ghost">Shop Soil &amp; Care</Link>
          </article>
        </div>
      </section>

      <section className="about-editorial">
        <div className="about-editorial-copy reveal">
          <p className="label">How enquiry works</p>
          <h2>Photographed as they are. <em>Confirmed before ordering.</em></h2>
          <p>Every plant image in this shop is the client's own photograph, shown without cropping the silhouette away. Add plants to your bag, copy the enquiry, then call or email — availability, sizes and prices are confirmed by VedicGrow before anything is ordered.</p>
          <ul className="fact-list">
            <li><b>Brand</b><span>VedicGrow · Eeshanvi India Enterprises · est. 2022</span></li>
            <li><b>Stated on site</b><span>ISO 9001:2015 (as stated on vedicgrow.com)</span></li>
            <li><b>Plant details</b><span>Species, sizes, stock, prices — owner-to-confirm</span></li>
          </ul>
        </div>
        <figure className="about-photo story-photo reveal">
          <img src="/assets/plant-woven-lattice.webp" alt="Specimen tree with a woven lattice trunk form, client photograph shown full-silhouette" loading="lazy" decoding="async" />
          <figcaption>Client photograph · Woven Lattice Tree</figcaption>
        </figure>
      </section>

      <section className="about-cta reveal">
        <div><p className="label light">Enquiry-first</p>
          <h2>See a plant you like? <em>Ask us about it.</em></h2>
          <p>Availability, sizes and prices are confirmed by VedicGrow before ordering.</p></div>
        <div className="about-actions">
          <Link to="/shop" className="cta terra">Shop plants</Link>
          <Link to="/contact" className="ghost on-dark">Contact us</Link>
        </div>
      </section>
    </div></main>);

  const ContactPage=()=>{
    const [form,setForm]=useState({name:'',email:'',phone:'',type:'Plant enquiry',message:''});
    const [errors,setErrors]=useState({});
    const [ready,setReady]=useState(false);
    const set=(k,v)=>{setForm(f=>({...f,[k]:v}));setErrors(e=>({...e,[k]:''}));setReady(false);};
    const validate=()=>{
      const e={};
      if(form.name.trim().length<2) e.name='Please enter your name.';
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email='Enter a valid email address.';
      if(form.phone.trim() && !/^[+()\-\s\d]{7,16}$/.test(form.phone.trim())) e.phone='Enter a valid phone number, or leave it blank.';
      if(form.message.trim().length<10) e.message='Tell us a little more (at least 10 characters).';
      setErrors(e); return !Object.keys(e).length;
    };
    const enquiryText=()=>`Hello VedicGrow team,\n\n${form.type}\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}${form.phone.trim()?`\nPhone: ${form.phone.trim()}`:''}\n\n${form.message.trim()}\n\nPlease confirm availability, sizes and prices. Thank you!`;
    const copyEnquiry=async()=>{ if(!validate())return;
      try{await navigator.clipboard.writeText(enquiryText());setReady(true);setNote('Enquiry copied — paste it into email or a message');}
      catch{setNote('Copy failed — use the email draft instead');} };
    const mailDraft=()=>{ if(!validate())return;
      window.location.href=`mailto:info@vedicgrow.com?subject=${encodeURIComponent('VedicGrow enquiry — '+form.type)}&body=${encodeURIComponent(enquiryText())}`; };
    const field=(id,label,node,error,optional)=>(
      <div className="form-field">
        <label htmlFor={id}>{label}{optional&&<span className="optional"> (optional)</span>}</label>
        {node}
        {error&&<p className="form-error" id={`${id}-error`} role="alert">{error}</p>}
      </div>);
    return (
    <main className="page"><div className="wrap">
      <p className="crumbs"><Link to="/">Home</Link> / Contact</p>
      <div className="contact-grid">
        <div className="reveal">
          <p className="label">Contact us</p>
          <h1 className="page-title">Enquire, <em>then order.</em></h1>
          <p className="contact-lede">Plants are enquiry-first: tell us which forms you like and VedicGrow confirms availability, sizes and prices before anything is ordered.</p>
          <ul className="fact-list contact-facts">
            <li><b>Phone</b><span><a href="tel:+919817950030">+91 98179 50030</a></span></li>
            <li><b>Email</b><span><a href="mailto:info@vedicgrow.com">info@vedicgrow.com</a></span></li>
            <li><b>Based at</b><span>Delhi</span></li>
            <li><b>Postal</b><span>260/30, Sainik Nagar, Bahadurgarh, Jhajjar-124507, Haryana</span></li>
            <li><b>Hours / WhatsApp</b><span>Owner-to-confirm</span></li>
            <li><b>Official site</b><span><a href="https://vedicgrow.com/" target="_blank" rel="noopener">vedicgrow.com ↗</a></span></li>
          </ul>
          <figure className="contact-photo">
            <img src="/assets/contact-desk.webp" alt="Illustrative photograph of a bonsai and open notebook on a sunlit nursery desk" loading="lazy" decoding="async" />
            <figcaption>Illustrative imagery</figcaption>
          </figure>
        </div>
        <form className="contact-form reveal" noValidate onSubmit={e=>e.preventDefault()} aria-label="Enquiry form (prototype)">
          <p className="label">Send an enquiry</p>
          <h2>Write to <em>VedicGrow</em></h2>
          <p className="prototype-note"><strong>Prototype form — nothing is sent from this page.</strong> Fill it in, then copy your enquiry or open it as an email draft in your own mail app. No data leaves your device until you choose one of those.</p>
          {field('cf-name','Name',
            <input id="cf-name" name="name" autoComplete="name" value={form.name}
              aria-invalid={!!errors.name} aria-describedby={errors.name?'cf-name-error':undefined}
              onChange={e=>set('name',e.target.value)} placeholder="Your name" />,errors.name)}
          {field('cf-email','Email',
            <input id="cf-email" name="email" type="email" autoComplete="email" value={form.email}
              aria-invalid={!!errors.email} aria-describedby={errors.email?'cf-email-error':undefined}
              onChange={e=>set('email',e.target.value)} placeholder="you@example.com" />,errors.email)}
          {field('cf-phone','Phone',
            <input id="cf-phone" name="phone" type="tel" autoComplete="tel" value={form.phone}
              aria-invalid={!!errors.phone} aria-describedby={errors.phone?'cf-phone-error':undefined}
              onChange={e=>set('phone',e.target.value)} placeholder="+91 …" />,errors.phone,true)}
          {field('cf-type','Enquiry type',
            <select id="cf-type" name="type" value={form.type} onChange={e=>set('type',e.target.value)}>
              <option>Plant enquiry</option><option>Soil &amp; Care order</option>
              <option>Bulk / B2B enquiry</option><option>Something else</option>
            </select>,null)}
          {field('cf-message','Message',
            <textarea id="cf-message" name="message" rows="5" value={form.message}
              aria-invalid={!!errors.message} aria-describedby={errors.message?'cf-message-error':undefined}
              onChange={e=>set('message',e.target.value)}
              placeholder="Which plants or products are you interested in?" />,errors.message)}
          <div className="form-actions">
            <button type="button" className="cta terra" onClick={copyEnquiry}>Copy enquiry</button>
            <button type="button" className="ghost" onClick={mailDraft}>Open email draft</button>
          </div>
          {ready&&<p className="form-ok" role="status">Copied ✓ — paste it into an email to info@vedicgrow.com, or call +91 98179 50030.</p>}
          <p className="micro">Prefer to talk? <a href="tel:+919817950030">Call +91 98179 50030</a> · <a href="mailto:info@vedicgrow.com">info@vedicgrow.com</a></p>
        </form>
      </div>
    </div></main>);};

  const ProductPage=({id})=>{
    const p=byId[id]; const [qty,setQty]=useState(1);
    if(!p) return <main className="page"><div className="wrap"><h1 className="page-title">Product not found</h1>
      <p className="micro">It may have moved.</p><Link to="/shop" className="cta">Shop all</Link></div></main>;
    const related=PRODUCTS.filter(x=>x.id!==p.id&&(x.cat===p.cat||x.type===p.type)).slice(0,4);
    return <main className="page"><div className="wrap">
      <p className="crumbs"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {p.name}</p>
      <div className="detail-grid">
        <figure className="detail-photo reveal"><img src={p.img} alt={p.alt} />
          {p.imageNote&&<figcaption>{p.imageNote}</figcaption>}</figure>
        <div className="detail-copy reveal">
          <p className="label">{p.catLabel}</p><h1 className="page-title">{p.name}</h1>
          <p className="detail-price">{priceLabel(p)}{p.sub?` · ${p.sub}`:''}</p>
          <p>{p.type==='plant'
            ? (p.imageNote ? 'Illustrative prototype photograph — not confirmed stock. Species, size, pot, stock and price are owner-to-confirm — add to bag and enquire.' : 'Client photograph, shown full-silhouette. Species, size, pot, stock and price are owner-to-confirm — add to bag and enquire.')
            : 'As listed on vedicgrow.com when checked. Confirm price and stock before ordering.'}</p>
          <div className="detail-actions">
            <div className="qty big"><button aria-label="Decrease quantity" onClick={()=>setQty(q=>Math.max(1,q-1))}>−</button>
              <output>{qty}</output><button aria-label="Increase quantity" onClick={()=>setQty(q=>q+1)}>+</button></div>
            <button className="cta terra" onClick={()=>addProduct(p,qty)}>Add to bag</button>
            <button className="ghost" onClick={()=>{addProduct(p,qty);setBagOpen(true);}}>Enquire now</button>
          </div>
          <ul className="fact-list">
            <li><b>Availability</b><span>Owner-to-confirm</span></li>
            <li><b>{p.type==='plant'?'Species / size':'Pack'}</b><span>{p.sub||'Owner-to-confirm'}</span></li>
            <li><b>Delivery</b><span>Confirm with VedicGrow before ordering</span></li>
          </ul>
        </div>
      </div>
      <div className="sec-head"><div><p className="label">You may also like</p><h2>More <em>{p.catLabel.toLowerCase()}</em></h2></div></div>
      <Rail label="Related products">{related.map((r,i)=><Card key={r.id} p={r} i={i} img={r.rail} />)}</Rail>
    </div></main>;
  };

  const navItems=[['/','Home'],['/shop','Shop'],['/collections','Plants'],['/soil-care','Soil & Care'],['/about','About'],['/contact','Contact']];
  const isActive=to=>to==='/'?route.path==='/':route.path.startsWith(to);

  return (
  <div className="site">
    <a className="skip" href="#main">Skip to content</a>
    <header className="nav"><div className="nav-in">
      <Link to="/" className="brand" aria-label="VedicGrow home">
        <img src="/assets/logo-original-320.webp" width="320" height="204" alt="VedicGrow — Adds Life" /></Link>
      <nav className="nav-links" aria-label="Shop">
        {navItems.map(([to,l])=><Link key={to} to={to} className={isActive(to)?'active':''} aria-current={isActive(to)?'page':undefined}>{l}</Link>)}
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Search products" onClick={()=>setSearchOpen(true)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg></button>
        <button className="icon-btn bag-btn" aria-label={`Open bag, ${bagCount} items`} onClick={()=>setBagOpen(true)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5.5 8h13l-1.1 12.5H6.6L5.5 8Z"/><path d="M8.8 10.5V6.8a3.2 3.2 0 0 1 6.4 0v3.7"/></svg>
          {bagCount>0&&<span className="bag-n">{bagCount}</span>}</button>
        <button className="icon-btn menu-btn" aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(o=>!o)}>{menuOpen?'✕':'☰'}</button>
      </div>
    </div>
    {menuOpen&&<nav className="mobile-menu" aria-label="Menu">
      {navItems.map(([to,l])=><Link key={to} to={to}>{l}</Link>)}</nav>}
    </header>

    <div id="main" key={route.path} className="page-enter">
      {route.path==='/'&&<Home/>}
      {route.path==='/shop'&&<ShopPage/>}
      {route.path==='/collections'&&<CollectionsPage/>}
      {route.path==='/soil-care'&&<SoilPage/>}
      {route.path==='/about'&&<AboutPage/>}
      {route.path==='/contact'&&<ContactPage/>}
      {route.path.startsWith('/product/')&&<ProductPage id={route.path.split('/')[2]} />}
      {!['/','/shop','/collections','/soil-care','/about','/contact'].includes(route.path)&&!route.path.startsWith('/product/')&&(
        <main className="page"><div className="wrap"><h1 className="page-title">Page not found</h1>
          <Link to="/" className="cta">Go home</Link></div></main>)}
    </div>

    <footer><div className="wrap foot-grid">
      <div><p className="foot-brand">VedicGrow</p>
        <p>Based at Delhi · Postal: 260/30, Sainik Nagar, Bahadurgarh, Jhajjar-124507, Haryana</p>
        <p><a href="tel:+919817950030">+91 98179 50030</a> · <a href="mailto:info@vedicgrow.com">info@vedicgrow.com</a></p></div>
      <nav aria-label="Shop"><b>Shop</b>
        <Link to="/shop">All plants</Link><Link to="/collections">Collections</Link>
        <Link to="/soil-care">Soil &amp; Care</Link>
        <a href="https://vedicgrow.com/shop/" target="_blank" rel="noopener">Official shop ↗</a></nav>
      <nav aria-label="Categories"><b>Categories</b>
        {CATS.slice(1,5).map(c=><button key={c.key} className="foot-link" onClick={()=>shopCat(c.key)}>{c.label}</button>)}</nav>
      <nav aria-label="Help"><b>Enquiry</b>
        <button className="foot-link" onClick={()=>setBagOpen(true)}>Your bag ({bagCount})</button>
        <Link to="/about">About</Link><Link to="/contact">Contact</Link><a href="tel:+919817950030">Call us</a>
        <a href="mailto:info@vedicgrow.com">Email us</a></nav>
    </div>
    <p className="wrap foot-small">© {new Date().getFullYear()} VedicGrow · Eeshanvi India Enterprises · Prototype enquiry store — nothing is sent or charged here. Plant prices, stock and sizes owner-to-confirm.</p>
    </footer>

    {searchOpen&&<div className="overlay" role="dialog" aria-modal="true" aria-label="Search products" onClick={()=>setSearchOpen(false)}>
      <div className="search-panel" onClick={e=>e.stopPropagation()}>
        <div className="search-row">
          <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search plants & care…" type="search" aria-label="Search products" />
          <button className="icon-btn" aria-label="Close search" onClick={()=>setSearchOpen(false)}>✕</button></div>
        <div className="search-results">
          {searchResults.map(p=>(
            <div className="search-item" key={p.id}>
              <Link to={`/product/${p.id}`} className="search-thumb"><img src={p.img} alt="" /></Link>
              <div><b><Link to={`/product/${p.id}`}>{p.name}</Link></b><small>{p.catLabel} · {priceLabel(p)}</small></div>
              <button className="add-btn small" onClick={()=>addProduct(p)}>Add</button>
            </div>))}
          {!searchResults.length&&<p className="empty">No matches.</p>}
        </div>
        <button className="cta wide" onClick={()=>navigate(`/shop?q=${encodeURIComponent(query)}`)}>See all results</button>
      </div></div>}

    {bagOpen&&<div className="scrim" onClick={()=>setBagOpen(false)} />}
    <aside className={`drawer${bagOpen?' open':''}`} role="dialog" aria-modal="true" aria-label="Your bag" aria-hidden={!bagOpen} inert={!bagOpen}>
      <div className="drawer-head"><div><h3>Your bag</h3><small>Enquiry · prices &amp; stock to confirm</small></div>
        <button className="icon-btn" aria-label="Close bag" onClick={()=>setBagOpen(false)}>✕</button></div>
      <div className="drawer-body">
        {!Object.keys(bag).length&&<p className="empty">Your bag is empty.<br/><Link to="/shop" onClick={()=>setBagOpen(false)}>Shop plants →</Link></p>}
        {Object.values(bag).map(i=>(
          <div className="bag-line" key={i.id}>
            {byId[i.id]&&<Link to={`/product/${i.id}`} className="bag-thumb" onClick={()=>setBagOpen(false)}><img src={byId[i.id].img} alt="" /></Link>}
            <div><b>{i.name}</b><small>{i.sub}</small></div>
            <div className="qty">
              <button aria-label={`Decrease ${i.name}`} onClick={()=>setBag(b=>{const q=b[i.id].qty-1;const n={...b};if(q<1)delete n[i.id];else n[i.id]={...b[i.id],qty:q};return n;})}>−</button>
              <output>{i.qty}</output>
              <button aria-label={`Increase ${i.name}`} onClick={()=>add(i)}>+</button>
            </div></div>))}
      </div>
      <div className="drawer-foot">
        <button className="cta wide" onClick={copyManifest}>{copied?'Copied ✓':'Copy enquiry'}</button>
        <div className="drawer-links"><a href="tel:+919817950030">Call</a><a href="mailto:info@vedicgrow.com">Email</a></div>
        <p className="micro">Nothing is sent here. Copy, then call or email.</p>
      </div>
    </aside>
    {note&&<div className="toast" role="status">{note}<button aria-label="Dismiss" onClick={()=>setNote('')}>✕</button></div>}
  </div>);
}
