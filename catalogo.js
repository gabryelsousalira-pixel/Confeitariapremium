/* Catálogo "Nosso menu de bolos": lê os produtos ativos cadastrados no painel. */
(()=>{
const sec=document.getElementById("cardapio"),grid=document.getElementById("cg");
if(!sec||!grid)return;
const css=document.createElement("style");
css.textContent=`
.cat{padding-top:clamp(70px,9vw,130px);padding-bottom:clamp(70px,9vw,130px);background:linear-gradient(var(--cr),color-mix(in srgb,var(--be) 45%,var(--cr)))}
.cat-h{text-align:center;max-width:620px;margin:0 auto 52px}.cat-h h2{font-size:clamp(40px,6vw,82px);margin-bottom:14px}
#cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,310px),1fr));gap:clamp(20px,2.6vw,36px)}
.cc{display:flex;flex-direction:column;background:#FBF7F0;border:1px solid color-mix(in srgb,var(--ca) 35%,transparent);border-radius:18px;overflow:hidden;opacity:0;transform:translateY(30px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
.cc.in{opacity:1;transform:none}.cc:hover{box-shadow:0 26px 60px #21171326}
.cc-f{aspect-ratio:4/5;overflow:hidden;background:var(--be);display:grid;place-items:center}
.cc-f img.ck{width:100%;height:100%;max-width:none;object-fit:cover;transition:transform .9s cubic-bezier(.2,.8,.2,1)}.cc:hover img.ck{transform:scale(1.05)}
.cc-f svg{width:86%;height:auto}
.cc-b{display:flex;flex-direction:column;flex:1;gap:10px;padding:24px;overflow-wrap:anywhere}.cc h3{font-size:32px}
.cc p{font-size:14px;opacity:.82;white-space:pre-line}.cc-p{margin-top:auto;padding-top:8px;font:500 28px var(--serif);color:var(--ca)}
.cc .btn{display:block;text-align:center}
.cat-m{grid-column:1/-1;text-align:center}
@media(min-width:901px) and (max-width:1250px){.lk{gap:18px;letter-spacing:.12em}}`;
document.head.appendChild(css);

const io="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1}):null;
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
 grid.innerHTML=list.length?list.map((f,i)=>`<article class="cc" style="transition-delay:${(i%3)*90}ms"><div class="cc-f">${cake(f)}</div><div class="cc-b"><h3>${esc(f.n)}</h3><p>${esc(f.d)}</p><div class="cc-p">${f.p>0?brl(f.p):esc(T("cat.ask"))}</div>${orderLink(f.n)}</div></article>`).join(""):`<div class="cat-m"><p>${esc(T("cat.empty"))}</p></div>`;
 grid.querySelectorAll(".cc").forEach(c=>io&&!rm?io.observe(c):c.classList.add("in"));
 if(window.ScrollTrigger)ScrollTrigger.refresh();
}
render();
/* setTimeout: deixa o site aplicar textos e contatos do banco antes */
remoteP.then(r=>{if(!sbOn)return;fromRemote(r);setTimeout(render)});
addEventListener("message",e=>{if(e.origin===location.origin&&e.data&&e.data.type==="md-preview")render()});
})();
