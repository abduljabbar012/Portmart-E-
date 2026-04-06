
/* Cursor */
const c=document.getElementById('cur'),r=document.getElementById('curR');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;c.style.left=mx+'px';c.style.top=my+'px';});
(function ar(){rx+=(mx-rx)*.11;ry+=(my-ry)*.11;r.style.left=rx+'px';r.style.top=ry+'px';requestAnimationFrame(ar);})();

/* Products */
const P=[
  {id:1,n:'iPhone 16 Pro',
  cat:'Electronics',
  p:999,o:1199,
  img:'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80',
  b:'Hot',
  r:4.9,
  rc:2341},
  {id:2,n:'Sony WH-1000XM5',cat:'Electronics',p:279,o:349,
  img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
  b:'New',r:4.8,rc:1872},
  {id:3,n:'Samsung 4K TV 55"',cat:'Electronics',p:549,o:799,
  img:'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&q=80',
  b:'Deal',r:4.7,rc:934},
 
  {id:5,n:'Nike Air Max 2025',cat:'Fashion',p:189,o:229,
  img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
  b:'Trending',r:4.6,rc:3210},
  {id:6,n:'Classic Leather Bag',cat:'Fashion',p:129,o:199,
  img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80',
  b:null,r:4.7,rc:445},
  {id:7,n:'Linen Summer Dress',cat:'Fashion',p:49,o:89,
  img:'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=80',
  b:'Sale',r:4.5,rc:821},
  {id:8,n:'Premium Sunglasses',cat:'Fashion',p:69,o:129,
  img:'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&q=80',
  b:'Hot',r:4.4,rc:1230},

  {id:10,n:'Smart Coffee Maker',cat:'Home',p:89,o:129,
  img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',b:'New',r:4.6,rc:334},

  {id:12,n:'Running Shoes Elite',cat:'Sports',p:149,o:199,
  img:'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&q=80',
  b:null,r:4.6,rc:892},
  {id:13,n:'Vitamin C Serum',cat:'Beauty',p:34,o:59,
  img:'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80',
  b:'Hot',r:4.8,rc:2105},

  {id:15,n:'Atomic Habits',cat:'Books',p:15,o:22,
  img:'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80',
  b:'Best',r:4.9,rc:5623},
  {id:16,n:'Wireless Keyboard',cat:'Electronics',p:79,o:119,
  img:'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80',
  b:'Sale',r:4.5,rc:743},
];

let cart=[],cat='All',q='';

const st=n=>'<svg viewBox="0 0 24 24" style="width:11px;height:11px;fill:#f59e0b;stroke:none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

function rp(){
  let L=P;
  if(cat!=='All') L=L.filter(x=>x.cat===cat);
  if(q) L=L.filter(x=>x.n.toLowerCase().includes(q.toLowerCase())||x.cat.toLowerCase().includes(q.toLowerCase()));
  const g=document.getElementById('pg');
  if(!L.length){g.innerHTML='<p style="color:rgba(255,255,255,.2);grid-column:1/-1;text-align:center;padding:48px;font-size:15px">No products found.</p>';return;}
  g.innerHTML=L.map(p=>`<div class="pc2">
    <div class="piw">
      ${p.b?`<div class="pb${p.b==='Sale'?' s':''}">${p.b}</div>`:''}
      <button class="pw" id="w${p.id}" onclick="tw(${p.id},event)"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
      <img src="${p.img}" alt="${p.n}" loading="lazy">
    </div>
    <div class="pinf">
      <div class="pct">${p.cat}</div>
      <div class="pnm">${p.n}</div>
      <div class="pst">${st().repeat(Math.floor(p.r))}${'<svg viewBox="0 0 24 24" style="width:11px;height:11px;fill:rgba(255,255,255,.1);stroke:none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'.repeat(5-Math.floor(p.r))}<span class="prc">${p.r} (${p.rc.toLocaleString()})</span></div>
      <div class="pft">
        <div><span class="pp">$${p.p}</span><span class="po">$${p.o}</span></div>
        <button class="atc" onclick="ac(${p.id})"><svg viewBox="0 0 24 24" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
      </div>
    </div>
  </div>`).join('');
}

function fp(c2,btn){
  cat=c2;
  document.querySelectorAll('.fb2').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  rp();
  document.getElementById('prods').scrollIntoView({behavior:'smooth'});
}
function hs(v){q=v;rp();}

function ac(id){
  const p=P.find(x=>x.id===id);
  const ex=cart.find(x=>x.id===id);
  if(ex) ex.qty++;
  else cart.push({...p,qty:1});
  uc(); sh(`${p.n} added to cart!`);
}
function rc(id){cart=cart.filter(x=>x.id!==id);uc();}

function uc(){
  const cnt=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cBadge').textContent=cnt;
  const tot=cart.reduce((s,i)=>s+i.p*i.qty,0);
  document.getElementById('ct').textContent='$'+tot.toFixed(2);
  const b=document.getElementById('cb2'),f=document.getElementById('cft');
  if(!cart.length){
    b.innerHTML='<div class="ce"><svg viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><p>Your cart is empty</p></div>';
    f.style.display='none';
  } else {
    f.style.display='block';
    b.innerHTML=cart.map(i=>`<div class="ci2">
      <div class="cii"><img src="${i.img}" alt="${i.n}" style="width:100%;height:100%;object-fit:cover"></div>
      <div style="flex:1"><div class="cin">${i.n}</div><div class="cip">$${i.p} × ${i.qty}</div></div>
      <button class="crm" onclick="rc(${i.id})"><svg viewBox="0 0 24 24" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>`).join('');
  }
}

function tc(){document.getElementById('cd').classList.toggle('op');document.getElementById('ovl').classList.toggle('op');}
function tw(id,e){e.stopPropagation();document.getElementById('w'+id).classList.toggle('ac');}

let tt;
function sh(m){
  const t=document.getElementById('tos');
  document.getElementById('tmsg').textContent=m;
  t.classList.add('sh');
  clearTimeout(tt);
  tt=setTimeout(()=>t.classList.remove('sh'),2800);
}

rp(); uc();
//  navabar
function toggleMenu(){
  document.getElementById("mobileMenu").classList.toggle("show");
}

/* auto close when click */
function closeMenu(){
  document.getElementById("mobileMenu").classList.remove("show");
}
function toggleMenu(){
  document.getElementById("mobileMenu").classList.toggle("show");
}

function closeMenu(){
  document.getElementById("mobileMenu").classList.remove("show");
}

/* click outside = close */
document.addEventListener("click",function(e){
  const menu=document.getElementById("mobileMenu");
  const btn=document.querySelector(".menu-btn");

  if(!menu.contains(e.target) && !btn.contains(e.target)){
    menu.classList.remove("show");
  }
});
