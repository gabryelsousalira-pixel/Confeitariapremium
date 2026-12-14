/* The Cake DNA interativo: troca apenas o desenho e a lista da seção #sobre */
(()=>{
const svg=document.getElementById("sl"),ly=document.getElementById("ly");
if(!svg||!ly)return;
/* sobe = encaixe vertical em px da imagem original; area = região clicável (px) */
const L=[
 {src:"dna-chocolate.png",nome:"Chocolate belga",desc:"Cobertura intensa e sedosa de chocolate belga.",sobe:0,
  area:"130,395 215,340 290,305 480,328 650,350 732,395 732,510 670,550 435,505 190,550 130,510"},
 {src:"dna-creme.png",nome:"Creme artesanal",desc:"Creme leve, preparado à mão, com baunilha.",sobe:6,
  area:"134,515 190,550 435,505 670,550 731,512 730,615 668,665 435,608 200,665 135,618"},
 {src:"dna-massa.png",nome:"Massa de cacau",desc:"Massa úmida e aerada, rica em cacau.",sobe:15,
  area:"135,622 200,665 435,610 665,665 728,620 728,725 660,778 435,718 210,778 137,725"},
 {src:"dna-crocante.png",nome:"Crocante de chocolate",desc:"Base crocante que fecha cada mordida com textura.",sobe:42,
  area:"137,752 200,800 437,740 668,800 726,750 726,810 670,868 437,805 210,866 137,808"}];
const pct=a=>a.split(" ").map(p=>{const[x,y]=p.split(",");return`${(x/8.64).toFixed(2)}% ${(y/11.52).toFixed(2)}%`}).join(",");

const css=document.createElement("style");
css.textContent=`
#dnaStack{position:relative;width:100%;aspect-ratio:864/560}
.dl{position:absolute;left:0;top:0;width:100%;aspect-ratio:864/1152;margin-top:-32.99%;pointer-events:none;transition:transform .7s cubic-bezier(.2,.8,.2,1),filter .45s ease}
.dl img{display:block;width:100%;height:auto;-webkit-user-drag:none;user-select:none}
.dl button{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:transparent;cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#dnaStack.sel .dl{filter:brightness(.62) saturate(.8)}
#dnaStack.sel .dl.on{filter:brightness(1.08) drop-shadow(0 12px 16px #21171366)}
#ly{display:none!important}
#dnaTxt small{max-height:0;overflow:hidden;opacity:0;transition:max-height .5s ease,opacity .4s ease}
#dnaTxt .on small{max-height:8em;opacity:.8}
#dnaTxt button:focus-visible{outline:1px solid var(--ca);outline-offset:2px;opacity:1}`;
document.head.appendChild(css);

const stack=document.createElement("div");stack.id="dnaStack";
const txt=document.createElement("div");txt.id="dnaTxt";txt.className="ly";txt.setAttribute("aria-live","polite");
let sel=-1;
const layers=L.map((c,i)=>{
 const d=document.createElement("div");d.className="dl";d.style.zIndex=L.length-i;
 d.innerHTML=`<img src="${c.src}" width="864" height="1152" alt="Camada: ${c.nome}" draggable="false"><button type="button" tabindex="-1" aria-hidden="true" style="clip-path:polygon(${pct(c.area)})"></button>`;
 d.lastChild.onclick=()=>pick(i);
 stack.appendChild(d);return d;
});
const items=L.map((c,i)=>{
 const b=document.createElement("button");b.type="button";
 b.innerHTML=`<b>0${i+1}</b><span><span></span><small></small></span>`;
 b.onclick=()=>pick(i);txt.appendChild(b);return b;
});
function paint(){
 layers.forEach((d,i)=>{
  const on=i===sel;d.classList.toggle("on",on);
  d.style.transform=`translate(${on?12:0}%,${(-L[i].sobe/11.52).toFixed(3)}%)`;
  items[i].classList.toggle("on",on);items[i].setAttribute("aria-pressed",on);
 });
 stack.classList.toggle("sel",sel>=0);
}
function pick(i){sel=sel===i?-1:i;paint()}
/* usa os textos do painel (que o site escreve em #ly); os daqui são reserva */
function texts(){
 const src=ly.querySelectorAll("button");
 L.forEach((c,i)=>{
  const sm=src[i]&&src[i].querySelector("small");
  const nome=sm&&sm.previousSibling?sm.previousSibling.textContent.trim():"";
  items[i].querySelector("span span").textContent=nome||c.nome;
  items[i].querySelector("small").textContent=(sm&&sm.textContent.trim())||c.desc;
 });
}
new MutationObserver(texts).observe(ly,{childList:true});
svg.replaceWith(stack);ly.after(txt);texts();paint();
})();
