/* Catálogo "Nosso menu de bolos": lê os produtos ativos cadastrados no painel. */
(()=>{
const sec=document.getElementById("cardapio"),grid=document.getElementById("cg");
if(!sec||!grid)return;
const css=document.createElement("style");
css.textContent=`
.cat{padding-top:clamp(70px,9vw,130px);padding-bottom:clamp(70px,9vw,130px);background:linear-gradient(var(--cr),color-mix(in srgb,var(--be) 45%,var(--cr)))}
.cat-h{text-align:center;max-width:680px;margin:0 auto clamp(40px,6vw,72px)}.cat-h h2{font-size:clamp(42px,6.2vw,88px);margin-bottom:16px}.cat-h p{font-size:15px;opacity:.78}
#cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr));gap:clamp(22px,3vw,44px)}
.cc{position:relative;display:flex;flex-direction:column;padding:14px;background:#FBF7F0;border:1px solid color-mix(in srgb,var(--ca) 30%,transparent);border-radius:6px;overflow:hidden;opacity:0;transform:translateY(34px);transition:opacity .9s var(--ease),transform .9s var(--ease),box-shadow .6s var(--ease),border-color .5s}
.cc.in{opacity:1;transform:none}
.cc.in:hover{transform:translateY(-8px);border-color:color-mix(in srgb,var(--ca) 70%,transparent);box-shadow:0 40px 70px -24px #2117133f,0 14px 26px -14px #21171326}
.cc-f{position:relative;aspect-ratio:5/6;overflow:hidden;border-radius:3px;background:var(--be);display:grid;place-items:center}
.cc-f img.ck{width:100%;height:100%;max-width:none;object-fit:cover;object-position:50% 42%;opacity:0;transform:scale(1.001);transition:opacity .9s ease,transform 1.4s var(--ease)}.cc-f img.ck.ok{opacity:1}
.cc:hover .cc-f img.ck{transform:scale(1.06)}
.cc-f svg{width:86%;height:auto;transition:transform 1.4s var(--ease)}.cc:hover .cc-f svg{transform:scale(1.05)}
.cc-b{position:relative;display:flex;flex-direction:column;flex:1;gap:12px;padding:26px 12px 12px;overflow-wrap:anywhere}
.cc-t{display:flex;align-items:baseline;gap:12px}.cc h3{font-size:clamp(28px,2.4vw,34px);line-height:1.02;min-width:0}
.cc-l{flex:1;min-width:14px;align-self:end;margin-bottom:.45em;border-bottom:1px dotted color-mix(in srgb,var(--ch) 40%,transparent)}
.cc-p{font:500 clamp(24px,2vw,28px) var(--serif);color:var(--ca);white-space:nowrap}
.cc p{font-size:14px;line-height:1.75;opacity:.78;white-space:pre-line;max-width:46ch}
.cc .btn{width:100%;margin-top:auto;background:transparent;color:var(--ch);border-color:color-mix(in srgb,var(--ch) 45%,transparent)}.cc .btn:before{background:var(--btn)}.cc .btn:hover{color:var(--btnt);border-color:var(--btn)}.cc p+.btn,.cc .cc-t~.btn{margin-top:14px}
.cc-b>p{flex:1}
.cat-m{grid-column:1/-1;text-align:center}
@media(max-width:600px){.cc{padding:10px}.cc-f{aspect-ratio:1/1.05}.cc-b{padding:22px 8px 8px}}
@media(min-width:901px) and (max-width:1250px){.lk{gap:18px;letter-spacing:.12em}}`;
document.head.appendChild(css);

const io=typeof REVEAL!=="undefined"?REVEAL:("IntersectionObserver"in window?{add:(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.1});return e=>o.observe(e)})()}:null);
let list=null,state=sbOn?"load":"ok";
if(!sbOn)list=D.flavors;

/* Regra: produtos padrão só quando o banco respondeu e ainda não há nada cadastrado. */
function fromRemote(r){
 if(!r||!r.pr){state="error";return}
 state="ok";
 const seeded=r.st.some(x=>x.key==="meta"&&x.value&&x.value.seeded);
 list=seeded||r.pr.length?r.pr.map(p=>({...D.flavors[0],...(p.colors||{}),n:p.name,d:p.description||"",p:Number(p.price)||0,photo:safeUrl(p.photo_url)})):D.flavors;
}
function message(name){
 const n=/^bolo\b/i.test(name)?name:"Bolo "+name;
 return T("cat.msg").split("{bolo}").join(n);
}
function orderLink(name){
 const href=waNum()?wa(message(name)):safeUrl(CT.whatsLink);
 return href?`<a class="btn" target="_blank" rel="noopener" href="${esc(href)}">${esc(T("cat.btn"))}</a>`:"";
}
function render(){
 if(state!=="ok"){grid.innerHTML=`<div class="cat-m" role="status"><p>${esc(T(state==="load"?"cat.load":"cat.error"))}</p></div>`;return}
 grid.innerHTML=list.length?list.map(f=>`<article class="cc" data-spot><div class="cc-f${f.photo?" ld":""}">${cake(f,true)}</div><div class="cc-b"><div class="cc-t"><h3>${esc(f.n)}</h3><i class="cc-l" aria-hidden="true"></i><span class="cc-p">${f.p>0?brl(f.p):esc(T("cat.ask"))}</span></div><p>${esc(f.d)}</p>${orderLink(f.n)}</div></article>`).join(""):`<div class="cat-m"><p>${esc(T("cat.empty"))}</p></div>`;
 if(typeof imgReady==="function")imgReady(grid);
 grid.querySelectorAll(".cc").forEach(c=>io&&!rm?io.add(c):c.classList.add("in"));
 if(typeof refreshMag==="function")refreshMag();
 if(window.ScrollTrigger)ScrollTrigger.refresh();
}
render();
/* setTimeout: deixa o site aplicar textos e contatos do banco antes */
remoteP.then(r=>{if(!sbOn)return;fromRemote(r);setTimeout(render)});
addEventListener("message",e=>{if(e.origin===location.origin&&e.data&&e.data.type==="md-preview")render()});
})();
