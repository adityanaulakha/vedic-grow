export function initVedicGrow() {
  if (document.documentElement.dataset.vgInit) return;
  document.documentElement.dataset.vgInit = '1';

"use strict";
var systemReduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function reduced(){return systemReduced||document.documentElement.classList.contains("motion-manual-off");}
document.documentElement.classList.add("motion-init");
document.getElementById("yr").textContent=new Date().getFullYear();
function pad(n){return (n<10?"0":"")+n;}

/* ---------- data ---------- */
var plants=[
 {id:"topiary-tower",cat:"specimen",catLabel:"Specimen topiary",name:"Multi-Tier Topiary Tree",
  img:"assets/plant-topiary-tower.webp",crop:"assets/crop-topiary-tower-640.webp",cropMid:"assets/crop-topiary-tower-480.webp",cropSm:"assets/crop-topiary-tower-340.webp",pos:"50% 36%",thumbPos:"50% 30%",heroPos:"50% 50%",bannerPos:"50% 16%",bannerPosM:"50% 36%",
  alt:"Multi-tier cloud-pruned topiary tree with thick pale trunks",
  desc:"Four sculpted tiers on mature, gnarled trunks — a centrepiece for entrances, courtyards and farmhouse lawns."},
 {id:"cloud-bonsai",cat:"bonsai",catLabel:"Bonsai",name:"Cloud-Pruned Bonsai",
  img:"assets/plant-cloud-bonsai.webp",crop:"assets/crop-cloud-bonsai-640.webp",cropMid:"assets/crop-cloud-bonsai-640.webp",cropSm:"assets/crop-cloud-bonsai-340.webp",pos:"50% 30%",thumbPos:"50% 35%",
  alt:"Cloud-pruned bonsai in a shallow bowl surrounded by pink flowering pots",
  desc:"Layered cloud pads over a heavy exposed trunk, presented in a shallow bowl."},
 {id:"bonsai-bowl",cat:"bonsai",catLabel:"Bonsai",name:"Bonsai in Bowl",
  img:"assets/plant-bonsai-bowl.webp",crop:"assets/crop-bonsai-bowl-640.webp",cropMid:"assets/crop-bonsai-bowl-480.webp",cropSm:"assets/crop-bonsai-bowl-340.webp",pos:"50% 40%",thumbPos:"50% 38%",heroPos:"50% 38%",bannerPos:"50% 40%",bannerPosM:"50% 42%",
  alt:"Dense green bonsai with exposed roots in a large white bowl at night",
  desc:"Dense rounded canopy, dramatic exposed roots, wide bowl — made for balconies, decks and lobbies."},
 {id:"woven-lattice",cat:"woven",catLabel:"Woven form",name:"Woven Lattice Specimen Tree",
  img:"assets/plant-woven-lattice.webp",crop:"assets/crop-woven-lattice-640.webp",cropMid:"assets/crop-woven-lattice-640.webp",cropSm:"assets/crop-woven-lattice-340.webp",pos:"50% 38%",thumbPos:"50% 28%",
  alt:"Specimen tree with a large woven lattice oval trunk form",
  desc:"Stems woven into a lattice oval under a full green crown."},
 {id:"spiral-woven",cat:"woven",catLabel:"Woven form",name:"Spiral Woven-Stem Plant",
  img:"assets/plant-spiral-woven.webp",crop:"assets/crop-spiral-woven-640.webp",cropMid:"assets/crop-spiral-woven-480.webp",cropSm:"assets/crop-spiral-woven-340.webp",pos:"46% 36%",thumbPos:"50% 35%",
  alt:"Spiral woven-stem plant in a pot",
  desc:"Stems trained into a double spiral, topped with a leafy crown. A conversation piece for shaded corners."},
 {id:"hanging-jade",cat:"hanging",catLabel:"Hanging",name:"Hanging Plant Basket",
  img:"assets/plant-hanging-jade.webp",crop:"assets/crop-hanging-jade-640.webp",cropMid:"assets/crop-hanging-jade-480.webp",cropSm:"assets/crop-hanging-jade-340.webp",pos:"50% 38%",thumbPos:"50% 42%",heroPos:"50% 46%",bannerPos:"50% 36%",bannerPosM:"50% 44%",
  alt:"Mounded plant in a hanging basket in sunlight",
  desc:"A mounded plant in a hanging basket — instant green for pergolas, balconies and café corners."}
];
var plantById={}; plants.forEach(function(pl){plantById[pl.id]=pl;});

var looks=[
 {name:"Statement Topiary",hero:"topiary-tower",
  desc:"Sculpted tiers for entrances and courtyards — one tree does the talking, flanked by two companions.",
  items:["topiary-tower","cloud-bonsai","woven-lattice"]},
 {name:"Bonsai Corner",hero:"bonsai-bowl",
  desc:"Old roots, quiet canopy. A corner for balconies, decks and lobbies that want calm, not clutter.",
  items:["bonsai-bowl","cloud-bonsai","spiral-woven"]},
 {name:"Woven & Hanging",hero:"hanging-jade",
  desc:"Living sculpture at eye level and overhead — woven stems below, hanging green above.",
  items:["hanging-jade","woven-lattice","spiral-woven"]}
];

var soilLines=[
 {id:"vermicompost",name:"Vermicompost Fertilizer",sub:"1 kg packet · as listed on vedicgrow.com/shop",amt:"₹149"},
 {id:"earthworms",name:"Earthworms — Eisenia fetida",sub:"As listed on vedicgrow.com/shop",amt:"₹140"},
 {id:"vermiwash",name:"Vermiwash",sub:"Availability, price & stock owner-to-confirm",amt:"To confirm"},
 {id:"potting",name:"Garden Potting Soil",sub:"5 kg · as listed on vedicgrow.com/shop",amt:"₹200"},
 {id:"neem",name:"Neem Cake",sub:"Availability, price & stock owner-to-confirm",amt:"To confirm"},
 {id:"cocopeat",name:"Cocopeat",sub:"Availability, price & stock owner-to-confirm",amt:"To confirm"},
 {id:"pot",name:"Green Plastic Flower Pot",sub:"Check stock · yellow variant owner-to-confirm",amt:"₹250",out:true},
 {id:"hanging",name:"Hanging Plastic Flower Pots",sub:"Check stock before ordering",amt:"₹300",out:true},
 {id:"tools",name:"Plastic Hand Gardening Tool Set",sub:"As listed on vedicgrow.com",amt:"₹289"}
];

var faqs=[
 ["How do I buy a plant, and what does it cost?","Add plants to the bag, copy the manifest at the Order Desk, then call +91 98179 50030 or email info@vedicgrow.com. Nothing is sent from this page. Names are descriptive placeholders; species, sizes, pots, stock and prices are owner-to-confirm."],
 ["Are the soil & care prices final?","As listed on vedicgrow.com/shop at time of check — vermicompost ₹149 (1 kg), Eisenia fetida ₹140, Garden Potting Soil ₹200 (5 kg), tool set ₹289. The green pot (₹250) and hanging pots (₹300) were out of stock; vermiwash, cocopeat and neem cake are to confirm. Confirm price and stock before ordering."],
 ["What about delivery and returns?","See the official FAQ / policy at vedicgrow.com/faqs for current shop shipping, cancellation and return terms. Those terms are not stated to apply to large live-plant orders; large-order terms are owner-to-confirm."],
 ["What comes from China, or through partners?","To confirm. China sourcing, raw-material, outsourcing and import details are proposed placeholders here, not established operations, and are not published on vedicgrow.com."],
 ["Where are you, and when are you open?","Based at Delhi is owner-directed branding, separate from the published postal address: 260/30, Sainik Nagar, Bahadurgarh, Jhajjar-124507, Haryana, India. Phone +91 98179 50030, email info@vedicgrow.com. WhatsApp availability and hours are owner-to-confirm."]
];

/* ---------- bag / manifest ---------- */
var manifest={};
var containers=[document.getElementById("mLines"),document.getElementById("drawerLines")];
function manifestHTML(){
  var ids=Object.keys(manifest);
  if(!ids.length){
    return '<div class="m-empty"><span class="italic-note">Your bag is empty</span>'+
      'Add a plant from a look or the collections, or tap + on a soil line.</div>';
  }
  return ids.map(function(id){
    var it=manifest[id];
    return '<div class="m-line"><div><b>'+it.name+'</b><small>'+it.sub+'</small></div>'+
      '<div class="qty"><button type="button" data-dec="'+id+'" aria-label="Decrease quantity of '+it.name+'">−</button>'+
      '<output aria-label="Quantity">'+it.qty+'</output>'+
      '<button type="button" data-inc="'+id+'" aria-label="Increase quantity of '+it.name+'">+</button></div>'+
      '<button type="button" class="m-remove" data-remove="'+id+'">Remove</button></div>';
  }).join("");
}
function renderManifest(){
  var n=Object.keys(manifest).length, label=n+(n===1?" line":" lines");
  containers.forEach(function(c){c.innerHTML=manifestHTML();});
  document.getElementById("mCount").textContent=label;
  document.getElementById("drawerCount").textContent=label;
}
containers.forEach(function(c){
  c.addEventListener("click",function(e){
    var t=e.target;
    if(t.dataset.inc){manifest[t.dataset.inc].qty++;}
    else if(t.dataset.dec){var id=t.dataset.dec;manifest[id].qty--;
      if(manifest[id].qty<1)delete manifest[id];}
    else if(t.dataset.remove){delete manifest[t.dataset.remove];}
    else return;
    renderManifest();syncButtons();
  });
});
function pulseBag(){
  var pill=document.getElementById("bagPill");
  pill.classList.remove("pulse");void pill.offsetWidth;pill.classList.add("pulse");
}
function bagTotal(){
  return Object.keys(manifest).reduce(function(n,id){return n+manifest[id].qty;},0);
}
function syncButtons(){
  document.querySelectorAll("[data-add]").forEach(function(b){
    if(b.disabled)return;
    var on=!!manifest[b.dataset.add];
    b.classList.toggle("added",on);
    if(b.classList.contains("bag-btn")) b.textContent=on?"In bag ✓":"Add to bag";
    if(b.classList.contains("look-add")) b.textContent=on?"In bag ✓":"Add to bag";
    if(b.classList.contains("mini-add")) b.textContent=on?"✓":"+";
  });
  document.getElementById("bagCount").textContent=bagTotal();
  var addLook=document.getElementById("addLook");
  var allIn=looks[curLook].items.every(function(id){return !!manifest[id];});
  addLook.textContent=allIn?"Look in bag ✓":"Add all 3 to bag";
}
function addToManifest(id,name,sub,noteEl){
  if(manifest[id])manifest[id].qty++;
  else manifest[id]={name:name,sub:sub,qty:1};
  renderManifest();syncButtons();pulseBag();
  var msg=name+" added — "+bagTotal()+" in your bag. Tap the bag to review.";
  if(noteEl)noteEl.textContent=msg;
  document.getElementById("deskNote").textContent=msg;
}

/* ---------- drawer ---------- */
var drawer=document.getElementById("bagDrawer"), lastFocus=null;
function setDrawer(open){
  document.body.classList.toggle("drawer-open",open);
  drawer.setAttribute("aria-hidden",open?"false":"true");
  if(open){lastFocus=document.activeElement;
    document.getElementById("drawerClose").focus();}
  else if(lastFocus){lastFocus.focus();}
}
document.getElementById("bagPill").addEventListener("click",function(){setDrawer(true);});
document.getElementById("drawerClose").addEventListener("click",function(){setDrawer(false);});
document.getElementById("drawerScrim").addEventListener("click",function(){setDrawer(false);});
document.getElementById("drawerDesk").addEventListener("click",function(){setDrawer(false);});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&document.body.classList.contains("drawer-open"))setDrawer(false);
});

/* ---------- hero carousel ---------- */
var stage=document.getElementById("lookStage"),
    dotsBox=document.getElementById("lookDots"),
    lookItems=document.getElementById("lookItems"),
    lookNote=document.getElementById("lookNote"),
    curLook=0, subjects=[];

looks.forEach(function(lk,i){
  var pl=plantById[lk.hero];
  var b=document.createElement("button");
  b.type="button"; b.className="subject"; b.dataset.index=pad(i+1);
  b.setAttribute("aria-label","Show look "+(i+1)+": "+lk.name);
  b.innerHTML='<span class="matte"><img src="'+pl.cropMid+'" srcset="'+pl.cropSm+' 340w, '+pl.cropMid+' 480w, '+pl.crop+' 640w" sizes="(max-width:700px) 38vw, 300px" width="640" height="940" alt="'+pl.alt+'"'+
    (i===0?' fetchpriority="high"':' fetchpriority="low"')+
    ' decoding="async" style="object-position:'+(pl.heroPos||pl.pos)+'" draggable="false"></span>';
  b.addEventListener("click",function(){ if(i!==curLook)goLook(i,i>curLook?1:-1); });
  stage.appendChild(b); subjects.push(b);

  var d=document.createElement("button");
  d.type="button"; d.className="look-dot";
  d.setAttribute("aria-label","Go to look "+(i+1)+": "+lk.name);
  d.innerHTML="<i></i>";
  d.addEventListener("click",function(){goLook(i,i>curLook?1:-1);});
  dotsBox.appendChild(d);
});

/* persistent product slots: content crossfades, elements never remount */
var slots=[];
for(var si=0;si<3;si++){
  var slot=document.createElement("div");slot.className="look-product";
  slot.innerHTML='<div class="thumb"><img alt=""><img alt=""></div>'+
    '<p class="p-meta"></p><h3></h3>'+
    '<p class="p-price">Price on enquiry</p>'+
    '<button type="button" class="look-add" data-add="">Add to bag</button>';
  (function(slot){
    slot.querySelector("[data-add]").addEventListener("click",function(){
      var pl=plantById[slot.dataset.plantId];if(!pl)return;
      addToManifest(pl.id,pl.name,pl.catLabel+" \u00b7 descriptive placeholder \u00b7 price on enquiry",lookNote);
    });
  })(slot);
  lookItems.appendChild(slot);
  slots.push({el:slot,imgs:slot.querySelectorAll(".thumb img"),live:0,
    title:slot.querySelector("h3"),meta:slot.querySelector(".p-meta"),
    price:slot.querySelector(".p-price"),thumb:slot.querySelector(".thumb"),
    btn:slot.querySelector("[data-add]")});
}
/* photograph crossfades at once (760ms, staggered by --slot-delay);
   copy swaps at the midpoint under its own fade, so nothing pops */
function setSlotImage(slot,pl,initial){
  var cur=slot.imgs[slot.live];
  if(cur.getAttribute("src")===pl.cropSm){cur.classList.add("show");return;}
  if(initial||reduced()){
    cur.src=pl.cropSm;cur.alt=pl.alt;cur.style.objectPosition=pl.thumbPos;
    cur.classList.add("show");slot.imgs[1-slot.live].classList.remove("show");return;
  }
  var nxt=slot.imgs[1-slot.live];
  nxt.src=pl.cropSm;nxt.alt=pl.alt;nxt.style.objectPosition=pl.thumbPos;
  nxt.classList.add("show");cur.classList.remove("show");
  slot.live=1-slot.live;
}
function setSlotText(slot,pl){
  slot.el.dataset.plantId=pl.id;
  slot.title.textContent=pl.name;
  slot.meta.textContent=pl.catLabel+" \u00b7 descriptive placeholder";
  slot.btn.dataset.add=pl.id;
  slot.btn.setAttribute("aria-label","Add "+pl.name+" to bag");
  syncButtons();
}
var lookToken=0;
/* copy swaps instantly with the frame travel — no WAAPI fades on eight
   elements competing with the carousel transition */
function swapFade(el,delay,dur,swap){ if(swap)swap(); }
function goLook(i,dir,initial,auto){
  var prevLook=curLook;
  curLook=(i+looks.length)%looks.length;
  var lk=looks[curLook], n=looks.length;
  lookToken++;
  var animate=!initial&&!reduced()&&curLook!==prevLook;
  var step=dir<0?-1:1;
  subjects.forEach(function(s2,j){
    var rel=(j-curLook+n)%n;
    var pos=rel===0?"pos-active":(rel===1?"pos-next":"pos-prev");
    s2.classList.remove("pos-prev","pos-active","pos-next","look-anim",
      "anim-enter-next","anim-enter-prev","anim-exit-prev","anim-exit-next",
      "anim-recycle-next","anim-recycle-prev");
    if(animate){
      var cls;
      if(j===curLook)cls=step>0?"anim-enter-next":"anim-enter-prev";
      else if(j===prevLook)cls=step>0?"anim-exit-prev":"anim-exit-next";
      else cls=step>0?"anim-recycle-next":"anim-recycle-prev";
      s2.classList.add("look-anim",cls);
      (function(el,token){
        setTimeout(function(){
          if(token===lookToken)
            el.classList.remove("look-anim","anim-enter-next","anim-enter-prev",
              "anim-exit-prev","anim-exit-next","anim-recycle-next","anim-recycle-prev");
        },500);
      })(s2,lookToken);
    }
    s2.classList.add(pos);
    s2.setAttribute("aria-hidden",rel===0?"false":"true");
    s2.tabIndex=-1;
  });
  dotsBox.querySelectorAll(".look-dot").forEach(function(d,j){
    d.classList.toggle("on",j===curLook);
    if(j===curLook)d.setAttribute("aria-current","true");
    else d.removeAttribute("aria-current");
  });
  var counter=document.getElementById("lookCounter");
  var lookNo=document.getElementById("lookNo"),
      lookName=document.getElementById("lookName"),
      lookDesc=document.getElementById("lookDesc"),
      cap=document.getElementById("stageCaption");
  function setPanelText(){
    counter.textContent=pad(curLook+1)+" / "+pad(n);
    lookNo.textContent="Look "+pad(curLook+1)+" / "+pad(n)+" \u00b7 Living Sculpture";
    lookName.textContent=lk.name;
    lookDesc.textContent=lk.desc;
    if(cap)cap.textContent=lk.name;
  }
  lk.items.forEach(function(id,k){
    var slot=slots[k], pl=plantById[id];
    var same=slot.el.dataset.plantId===id;
    setSlotImage(slot,pl,initial);
    if(initial||reduced()||same){setSlotText(slot,pl);return;}
    var delay=k*80;
    swapFade(slot.meta,delay,560,null);
    swapFade(slot.title,delay+30,560,function(){setSlotText(slot,pl);});
  });
  if(animate){
    swapFade(lookName,20,620,function(){
      lookName.textContent=lk.name;
      lookNo.textContent="Look "+pad(curLook+1)+" / "+pad(n)+" \u00b7 Living Sculpture";
      counter.textContent=pad(curLook+1)+" / "+pad(n);
      if(cap)cap.textContent=lk.name;
    });
    swapFade(lookDesc,80,580,function(){lookDesc.textContent=lk.desc;});
  }else{
    setPanelText();
  }
  lookNote.textContent="";
  if(animate){
    var lp=document.getElementById("lookPanelInner");
    lp.classList.remove("swap-in");void lp.offsetWidth;lp.classList.add("swap-in");
    var li=document.getElementById("lookItems");
    li.classList.remove("swap-in");void li.offsetWidth;li.classList.add("swap-in");
  }
  /* auto-advance stays silent for screen readers; manual changes announce */
  document.getElementById("lookPanelInner")
    .setAttribute("aria-live",auto?"off":"polite");
  syncButtons();
  scheduleLook();
  if(!initial)decodeNextLook();
}
document.getElementById("lookPrev").addEventListener("click",function(){goLook(curLook-1,-1);});
document.getElementById("lookNext").addEventListener("click",function(){goLook(curLook+1,1);});
stage.addEventListener("keydown",function(e){
  if(e.key==="ArrowLeft"){e.preventDefault();goLook(curLook-1,-1);}
  else if(e.key==="ArrowRight"){e.preventDefault();goLook(curLook+1,1);}
});
var swipeX=null,swipeAt=0;
stage.addEventListener("pointerdown",function(e){swipeX=e.clientX;});
stage.addEventListener("pointerup",function(e){
  if(swipeX===null)return;
  var dx=e.clientX-swipeX; swipeX=null;
  if(Math.abs(dx)>42){swipeAt=Date.now();goLook(curLook+(dx<0?1:-1),dx<0?1:-1);}
});
stage.addEventListener("click",function(e){
  if(Date.now()-swipeAt<350){e.preventDefault();e.stopPropagation();}
},true);
stage.addEventListener("pointercancel",function(){swipeX=null;});

document.getElementById("addLook").addEventListener("click",function(){
  var added=0;
  looks[curLook].items.forEach(function(id){
    if(!manifest[id]){
      var pl=plantById[id];
      manifest[id]={name:pl.name,sub:pl.catLabel+" · descriptive placeholder · price on enquiry",qty:1};
      added++;
    }
  });
  renderManifest();syncButtons();pulseBag();
  var msg=added
    ? "“"+looks[curLook].name+"” added — "+bagTotal()+" in your bag. Tap the bag to review."
    : "All 3 plants from “"+looks[curLook].name+"” are already in your bag.";
  lookNote.textContent=msg;
  document.getElementById("deskNote").textContent=msg;
});
/* ---------- lookbook auto-advance ----------
   Relaxed 6.5s interval, no visible pause button: it pauses while
   the pointer or keyboard focus is inside the section, while the
   section is off-screen, while the tab is hidden, while the bag
   drawer is open, and under reduced motion. Any manual change
   restarts the full interval. */
var LOOK_INTERVAL=8000, lookTimer=null, lookScrolling=false, bannerBusy=false,
    lookHover=false, lookFocus=false, lookVisible=true;
function lookAutoBlocked(){
  return reduced()||lookHover||lookFocus||!lookVisible||document.hidden||
    lookScrolling||bannerBusy||
    document.body.classList.contains("drawer-open")||
    document.getElementById("topbar").classList.contains("menu-open");
}
function scheduleLook(){
  if(lookTimer){clearTimeout(lookTimer);lookTimer=null;}
  if(lookAutoBlocked())return;
  lookTimer=setTimeout(function(){
    lookTimer=null;
    if(lookAutoBlocked()){scheduleLook();return;}
    goLook(curLook+1,1,false,true);
  },lookScrolling||bannerBusy?900:LOOK_INTERVAL);
}
var looksSection=document.getElementById("looks");
looksSection.addEventListener("mouseenter",function(){
  lookHover=true;scheduleLook();
});
looksSection.addEventListener("mouseleave",function(){
  lookHover=false;scheduleLook();
});
looksSection.addEventListener("focusin",function(){
  lookFocus=true;scheduleLook();
});
looksSection.addEventListener("focusout",function(e){
  if(!looksSection.contains(e.relatedTarget)){
    lookFocus=false;scheduleLook();
  }
});
looksSection.addEventListener("pointerdown",function(){
  lookHover=true;scheduleLook();
});
window.addEventListener("pointerup",function(){
  if(lookHover&&!looksSection.matches(":hover")){
    lookHover=false;scheduleLook();
  }
});
document.addEventListener("visibilitychange",scheduleLook);
if("IntersectionObserver" in window){
  new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      var was=lookVisible;
      lookVisible=en.isIntersecting;
      if(lookVisible!==was)scheduleLook();
    });
  },{threshold:.18}).observe(looksSection);
}
goLook(0,1,true);
setTimeout(decodeNextLook,3000);
setTimeout(function(){document.documentElement.classList.remove("hero-enter");},2200);
/* decode only the next look's frames, during idle time, so image
   decode never competes with scroll or the running transition */
var decodedSrc={};
function decodeIdle(src){
  if(decodedSrc[src])return;decodedSrc[src]=1;
  var run=function(){var im=new Image();im.decoding="async";im.src=src;
    if(im.decode)im.decode().catch(function(){});};
  /* wait out the running transition, then decode in idle time */
  setTimeout(function(){
    if(window.requestIdleCallback)requestIdleCallback(run,{timeout:2500});
    else run();
  },550);
}
function decodeNextLook(){
  var lk=looks[(curLook+1)%looks.length];
  decodeIdle(plantById[lk.hero].crop);
  lk.items.forEach(function(id){decodeIdle(plantById[id].cropSm);});
}

/* ---------- promo banner carousel (manual only) ---------- */
var bannerHero=document.querySelector(".banner-hero"),
    bannerSlidesBox=document.getElementById("bannerSlides"),
    bannerSlides=[].slice.call(bannerSlidesBox.querySelectorAll(".banner-slide")),
    bannerDotsBox=document.getElementById("bannerDots"),
    curBanner=0;
bannerSlides.forEach(function(slide,i){
  var d=document.createElement("button");
  d.type="button"; d.className="banner-dot"+(i===0?" on":"");
  d.setAttribute("aria-label","Go to banner "+(i+1));
  if(i===0)d.setAttribute("aria-current","true");
  d.innerHTML="<i></i>";
  d.addEventListener("click",function(){goBanner(i);});
  bannerDotsBox.appendChild(d);
});
function loadBannerSlide(slide){
  slide.querySelectorAll("source[data-srcset]").forEach(function(src){
    src.srcset=src.dataset.srcset;src.removeAttribute("data-srcset");});
  var img=slide.querySelector("img[data-src]");
  if(img){img.src=img.dataset.src;img.removeAttribute("data-src");}
}
function goBanner(i){
  curBanner=(i+bannerSlides.length)%bannerSlides.length;
  loadBannerSlide(bannerSlides[curBanner]);
  bannerBusy=true;setTimeout(function(){bannerBusy=false;scheduleLook();},450);
  bannerSlides.forEach(function(slide,j){
    var on=j===curBanner;
    slide.classList.toggle("on",on);
    slide.setAttribute("aria-hidden",on?"false":"true");
    slide.querySelectorAll("a").forEach(function(a){a.tabIndex=on?0:-1;});
  });
  bannerDotsBox.querySelectorAll(".banner-dot").forEach(function(d,j){
    d.classList.toggle("on",j===curBanner);
    if(j===curBanner)d.setAttribute("aria-current","true");
    else d.removeAttribute("aria-current");
  });
}
document.getElementById("bannerPrev").addEventListener("click",function(){
  goBanner(curBanner-1);
});
document.getElementById("bannerNext").addEventListener("click",function(){
  goBanner(curBanner+1);
});
bannerSlidesBox.addEventListener("keydown",function(e){
  if(e.key==="ArrowLeft"){e.preventDefault();goBanner(curBanner-1);}
  else if(e.key==="ArrowRight"){e.preventDefault();goBanner(curBanner+1);}
});
var bannerSwipeX=null, bannerSwipeAt=0;
bannerHero.addEventListener("pointerdown",function(e){
  bannerSwipeX=e.clientX;
});
window.addEventListener("pointerup",function(e){
  if(bannerSwipeX===null)return;
  var dx=e.clientX-bannerSwipeX;bannerSwipeX=null;
  if(Math.abs(dx)>48&&bannerHero.contains(e.target)){
    bannerSwipeAt=Date.now();
    goBanner(curBanner+(dx<0?1:-1));
  }
});
window.addEventListener("pointercancel",function(){bannerSwipeX=null;});
bannerHero.addEventListener("click",function(e){
  if(Date.now()-bannerSwipeAt<350){e.preventDefault();e.stopPropagation();}
},true);
/* banner CTA: set the trio below to the matching look (anchor scrolls) */
document.querySelectorAll("[data-banner-look]").forEach(function(a){
  a.addEventListener("click",function(){
    var i=parseInt(a.dataset.bannerLook,10);
    goLook(i,i>curLook?1:-1);
  });
});
goBanner(0);
setTimeout(function(){
  var preload=function(){loadBannerSlide(bannerSlides[1]);};
  if(window.requestIdleCallback)requestIdleCallback(preload,{timeout:3000});
  else preload();
},2000);


/* ---------- featured picks + category filter ---------- */
var picksGrid=document.getElementById("picksGrid");
plants.forEach(function(pl){
  var el=document.createElement("article");
  el.className="pick-card reveal"; el.dataset.cat=pl.cat;
  el.innerHTML=
   '<div class="pick-photo"><img src="'+pl.cropMid+'" srcset="'+pl.cropSm+' 340w, '+pl.cropMid+' 480w, '+pl.crop+' 640w" sizes="(max-width:700px) 46vw, 430px" width="640" height="800" decoding="async" alt="'+pl.alt+'" '+
   'style="object-position:'+pl.thumbPos+'" loading="lazy"></div>'+
   '<div class="pick-body"><span class="plant-cat">'+pl.catLabel+'</span>'+
   '<h3>'+pl.name+'</h3><p class="pick-desc">'+pl.desc+'</p>'+
   '<div class="pick-price">Price on enquiry'+
   '<small>Species, size &amp; price to confirm</small></div>'+
   '<button type="button" class="bag-btn pick-add" data-add="'+pl.id+'" '+
   'aria-label="Add '+pl.name+' to bag">Add to bag</button></div>';
  el.querySelector("[data-add]").addEventListener("click",function(){
    addToManifest(pl.id,pl.name,pl.catLabel+" \u00b7 descriptive placeholder \u00b7 price on enquiry",null);
  });
  picksGrid.appendChild(el);
});
var filterLabels={all:"All plants",specimen:"Specimen",bonsai:"Bonsai",
  woven:"Woven forms",hanging:"Hanging","woven-hanging":"Woven & hanging"};
function applyFilter(f){
    document.querySelectorAll(".filters button").forEach(function(x){
      var on=x.dataset.filter===f;
      x.classList.toggle("on",on);
      if(on)x.setAttribute("aria-selected","true");
      else x.removeAttribute("aria-selected");
    });
    var cards=[].slice.call(picksGrid.querySelectorAll(".pick-card"));
    var shownCount=0;
    cards.forEach(function(c){
      var show=(f==="all"||c.dataset.cat===f||
        (f==="woven-hanging"&&(c.dataset.cat==="woven"||c.dataset.cat==="hanging")));
      c.style.display=show?"":"none";
      if(show){c.classList.add("in","settled");shownCount++;}
    });
    var st=document.getElementById("filterStatus");
    if(st)st.textContent=(filterLabels[f]||f)+" \u00b7 showing "+shownCount+" of "+cards.length+" plants \u00b7 price on enquiry";
}
document.querySelectorAll(".filters button").forEach(function(b){
  b.addEventListener("click",function(){applyFilter(b.dataset.filter);});
});
/* category tiles filter Featured Picks (anchor scrolls to it) */
document.querySelectorAll("[data-cat-tile]").forEach(function(tile){
  tile.addEventListener("click",function(){applyFilter(tile.dataset.catTile);});
});
/* space chips switch the hero look and return to it */
document.querySelectorAll("[data-space-look]").forEach(function(card){
  card.addEventListener("click",function(){
    var i=parseInt(card.dataset.spaceLook,10);
    goLook(i,i>curLook?1:-1);
  });
});

/* ---------- soil & care grid (original catalog links) ---------- */
var pt=document.getElementById("priceTable");
soilLines.forEach(function(s){
  var row=document.createElement("div");
  row.className="soil-item reveal";
  row.innerHTML='<b>'+s.name+'</b><small>'+s.sub+'</small>'+
    '<div class="soil-row"><div class="amt">'+(s.amt.indexOf("₹")===0?s.amt:'<span>'+s.amt+'</span>')+
    (s.out?' · <span>Out of stock</span>':'')+'</div>'+
    (s.out
      ? '<button type="button" class="mini-add" data-add="'+s.id+'" disabled aria-label="Unavailable: '+s.name+' is out of stock — check stock">—</button>'
      : '<button type="button" class="mini-add" data-add="'+s.id+'" aria-label="Add '+s.name+' to enquiry">+</button>')+
    '</div>'+
    '<a class="catalog-link" href="https://vedicgrow.com/shop/" target="_blank" rel="noopener">View in original catalog ↗</a>';
  row.querySelector("[data-add]").addEventListener("click",function(){
    addToManifest(s.id,s.name,s.sub+" · "+s.amt,null);
  });
  pt.appendChild(row);
});

/* ---------- faq ---------- */
var faqList=document.getElementById("faqList");
faqs.forEach(function(f,i){
  var item=document.createElement("div");item.className="faq-item reveal";
  item.innerHTML='<button type="button" class="faq-q" aria-expanded="false">'+
    '<span class="q-no">Q'+(i+1)+'</span><span class="q-txt">'+f[0]+'</span><span class="plus">+</span></button>'+
    '<div class="faq-a"><p>'+f[1]+'</p></div>';
  var btn=item.querySelector(".faq-q");
  btn.addEventListener("click",function(){
    var open=item.classList.contains("open");
    faqList.querySelectorAll(".faq-item.open").forEach(function(o){
      o.classList.remove("open");o.querySelector(".faq-q").setAttribute("aria-expanded","false");
    });
    if(!open){item.classList.add("open");btn.setAttribute("aria-expanded","true");}
  });
  faqList.appendChild(item);
});

/* ---------- enquiry send ---------- */
function manifestText(){
  var ids=Object.keys(manifest);
  var name=document.getElementById("fName").value.trim(),
      type=document.getElementById("fType").value,
      city=document.getElementById("fCity").value.trim(),
      note=document.getElementById("fNote").value.trim();
  var lines=ids.length?ids.map(function(id){
      var it=manifest[id];return "• "+it.name+" ("+it.sub+") × "+it.qty;
    }).join("\n"):"• (No lines added yet — please share current plant availability and prices)";
  return "Hello VedicGrow team,\n\nEnquiry manifest"+(name?" from "+name:"")+" ("+type+"):\n"+lines+
    (city?"\n\nDelivery city: "+city:"")+(note?"\nNote: "+note:"")+
    "\n\nPlease confirm availability, sizes and prices.\nThank you!";
}
document.getElementById("deskForm").addEventListener("submit",function(e){
  e.preventDefault();
  var note=document.getElementById("deskNote"),txt=manifestText();
  function done(){note.textContent="Manifest copied — email it to info@vedicgrow.com or call +91 98179 50030. Nothing was sent from this page.";}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(done,function(){note.textContent=txt;});
  }else{
    var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);
    ta.select();try{document.execCommand("copy");done();}catch(err){note.textContent=txt;}
    document.body.removeChild(ta);
  }
});
renderManifest(); syncButtons();

/* ---------- scroll reveal + scroll-linked motion ---------- */
var revealEls=[];
function tagReveal(sel,stagger){
  document.querySelectorAll(sel).forEach(function(el,i){
    if(!el.classList.contains("reveal"))el.classList.add("reveal");
    if(stagger&&!el.style.getPropertyValue("--rd"))
      el.style.setProperty("--rd",Math.min(i%stagger,2)*40+"ms");
    if(revealEls.indexOf(el)<0)revealEls.push(el);
  });
}
tagReveal(".look-stage-wrap",1);tagReveal(".look-panel",1);
document.querySelectorAll(".look-panel").forEach(function(el){el.style.setProperty("--rd","90ms");});
tagReveal(".sec-head>div",1);tagReveal(".sec-head>p",1);
document.querySelectorAll(".sec-head>p").forEach(function(el){el.style.setProperty("--rd","80ms");});
tagReveal(".space-chips",1);tagReveal(".filters",1);tagReveal(".shop-note",1);
tagReveal(".pick-card",3);tagReveal(".cat-tile",3);
tagReveal(".about-panel",1);tagReveal(".about-confirm",1);
tagReveal(".soil-banner",1);tagReveal(".soil-item",3);
tagReveal(".manifest",1);tagReveal(".desk-form",1);
document.querySelectorAll(".desk-form").forEach(function(el){el.style.setProperty("--rd","120ms");});
tagReveal(".faq-item",3);
tagReveal(".foot-top>div",3);tagReveal(".foot-small",1);
function markRevealed(el){
  if(el.classList.contains("in"))return;
  el.classList.add("in");
  var rd=parseInt(el.style.getPropertyValue("--rd"),10)||0;
  setTimeout(function(){el.classList.add("settled");},400+rd);
}
function revealAll(){
  revealEls.forEach(function(el){el.classList.add("in","settled");});
}
/* viewport check backing up IntersectionObserver: anything actually
   on screen is revealed even if IO is throttled (preview iframes) */
function checkReveals(){
  var vh=window.innerHeight||document.documentElement.clientHeight;
  revealEls.forEach(function(el){
    if(el.classList.contains("in"))return;
    var r=el.getBoundingClientRect();
    if(r.height>0&&r.top<vh*1.1&&r.bottom>0)markRevealed(el);
  });
}
if(reduced()||!("IntersectionObserver" in window)){
  revealAll();
}else{
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){markRevealed(en.target);io.unobserve(en.target);}
    });
  },{threshold:0,rootMargin:"0px 0px 25% 0px"});
  revealEls.forEach(function(el){io.observe(el);});
  /* one viewport pass after load / anchor jump only — never on scroll */
  requestAnimationFrame(checkReveals);
  window.addEventListener("hashchange",function(){
    setTimeout(checkReveals,450);
  });
}
/* active nav link */
if("IntersectionObserver" in window){
  var navMap={categories:0,picks:1,about:2,soil:3};
  var navLinks=document.querySelectorAll("nav a");
  var secIO=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting&&navMap[en.target.id]!==undefined){
        navLinks.forEach(function(a,j){a.classList.toggle("active",j===navMap[en.target.id]);});
      }
    });
  },{rootMargin:"-38% 0px -52% 0px"});
  ["categories","picks","about","soil"].forEach(function(id){
    var el=document.getElementById(id);if(el)secIO.observe(el);
  });
}
/* header compact + soil banner parallax, one rAF loop */
var ticking=false, headerScrolled=null, topbarEl=document.getElementById("topbar");
function onScrollFrame(){
  ticking=false;
  var s=window.scrollY>28;
  if(s!==headerScrolled){headerScrolled=s;topbarEl.classList.toggle("scrolled",s);}
}
var scrollEndTimer=null;
function queueScroll(){
  if(!lookScrolling){lookScrolling=true;scheduleLook();}
  if(scrollEndTimer)clearTimeout(scrollEndTimer);
  scrollEndTimer=setTimeout(function(){
    lookScrolling=false;scheduleLook();
  },300);
  if(!ticking){ticking=true;requestAnimationFrame(onScrollFrame);}
}
window.addEventListener("scroll",queueScroll,{passive:true});
onScrollFrame();
/* manual reduced-motion toggle (in-memory only) */
var motionToggle=document.getElementById("motionToggle");
if(systemReduced){
  motionToggle.textContent="Motion reduced by your system setting";
  motionToggle.setAttribute("aria-pressed","true");motionToggle.disabled=true;
}else{
  motionToggle.addEventListener("click",function(){
    var off=document.documentElement.classList.toggle("motion-manual-off");
    motionToggle.textContent=off?"Enable motion":"Reduce motion";
    motionToggle.setAttribute("aria-pressed",off?"true":"false");
    if(off)revealAll();
    scheduleLook();
    onScrollFrame();
  });
}

/* ---------- mobile menu ---------- */
var topbar=document.getElementById("topbar"), menuBtn=document.getElementById("menuBtn");
var headerInset=0;
function syncHeaderInset(){
  /* menu-open overlays the page by design; every other state (fresh load,
     scrolled, returning via the logo) reserves the bar's actual height */
  if(topbar.classList.contains("menu-open"))return;
  var h=Math.ceil(topbar.getBoundingClientRect().height);
  if(h>0&&h!==headerInset){
    headerInset=h;
    document.documentElement.style.setProperty("--header-h",h+"px");
  }
}
syncHeaderInset();
if("ResizeObserver" in window)new ResizeObserver(syncHeaderInset).observe(topbar);
window.addEventListener("resize",syncHeaderInset);
window.addEventListener("orientationchange",syncHeaderInset);
window.addEventListener("load",syncHeaderInset);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(syncHeaderInset);
function setMenu(open){
  topbar.classList.toggle("menu-open",open);
  menuBtn.setAttribute("aria-expanded",open?"true":"false");
  menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");
  menuBtn.textContent=open?"✕":"☰";
}
menuBtn.addEventListener("click",function(){setMenu(!topbar.classList.contains("menu-open"));});
document.querySelectorAll("#mobileMenu a").forEach(function(a){
  a.addEventListener("click",function(){setMenu(false);});
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&topbar.classList.contains("menu-open")){setMenu(false);menuBtn.focus();}
});
window.addEventListener("resize",function(){
  if(window.innerWidth>900&&topbar.classList.contains("menu-open"))setMenu(false);
});

}
