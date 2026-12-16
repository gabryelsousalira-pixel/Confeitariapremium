/* MAISON DOUCE — valores padrão (usados pelo site e pelo painel /admin).
   O site funciona só com estes padrões; o que for salvo no Supabase sobrescreve. */
(function(){
/* Grupos de textos editáveis: [chave, rótulo no painel, texto padrão]
   Dica de formatação: *texto* vira itálico dourado; quebra de linha vira <br>. */
const G=[
{g:"Marca e menu",f:[
["nav.logo","Nome da marca (topo)","MAISON DOUCE"],
["nav.sub","Subtítulo da marca","THE CAKE EXPERIENCE"],
["nav.home","Menu · Home","Home"],
["nav.bolos","Menu · Bolos","Bolos"],
["nav.exp","Menu · Experiência","Experiência 360°"],
["nav.sobre","Menu · Sobre","Sobre"],
["nav.aval","Menu · Avaliações","Avaliações"],
["nav.contato","Menu · Contato","Contato"]]},
{g:"Página inicial (hero)",f:[
["hero.pre","Linha acima do título","D O N ' T \u00a0 J U S T"],
["hero.l1","Título · linha 1","Have a slice."],
["hero.l2","Título · linha 2","Have a *moment.*"],
["hero.desc","Descrição","Mais do que bolos, criamos momentos comestíveis, feitos com amor, para seus dias mais especiais."],
["hero.cta","Texto do botão","Explorar bolos"],
["hero.cta2","Link secundário","Ver cardápio"],
["hero.seal","Selo circular (texto)","Feito à mão ✦ Pequenos lotes ✦ Sob encomenda ✦"],
["hero.hand","Frase manuscrita","pure indulgence\nin every bite"],
["hero.scroll","Texto de rolagem","SCROLL PARA EXPLORAR"]]},
{g:"Escolha seu mood",f:[
["mood.small","Texto pequeno","ESCOLHA SEU"],
["mood.title","Título","Mood"],
["mood.sub","Subtítulo","Porque todo sentimento merece um bolo."],
["mood.1.l","Mood 1 · nome","Eu quero chocolate"],
["mood.1.m","Mood 1 · mensagem","Para quem não precisa de motivo."],
["mood.2.l","Mood 2 · nome","Estou apaixonado"],
["mood.2.m","Mood 2 · mensagem","Red Velvet e Morango contam o que você sente."],
["mood.3.l","Mood 3 · nome","Estou comemorando"],
["mood.3.m","Mood 3 · mensagem","Leveza e frutas para brindar."],
["mood.4.l","Mood 4 · nome","Quero algo especial"],
["mood.4.m","Mood 4 · mensagem","Sabores raros para momentos únicos."],
["mood.suggest","Rótulo das sugestões","Sugestões:"]]},
{g:"Menu de bolos (catálogo)",f:[
["nav.menu","Menu · Cardápio","Menu"],
["cat.eb","Etiqueta","Cardápio"],
["cat.title","Título","Nosso menu *de bolos*"],
["cat.desc","Descrição","Escolha o seu sabor e faça o pedido direto pelo WhatsApp."],
["cat.btn","Texto do botão","Pedir pelo WhatsApp"],
["cat.msg","Mensagem do pedido ({bolo} = nome do bolo)","Olá! Gostaria de encomendar o {bolo} da Maison Douce. Poderia me passar mais informações?"],
["cat.ask","Preço zerado","Sob consulta"],
["cat.load","Carregando","Carregando o cardápio…"],
["cat.empty","Sem produtos ativos","Novos sabores em breve."],
["cat.error","Falha ao carregar","Não foi possível carregar o cardápio. Atualize a página."]]},
{g:"Bolo em destaque",f:[
["feat.eb","Etiqueta","Bolo em destaque"],
["feat.i1","Diferencial 1","Ingredientes premium, selecionados um a um"],
["feat.i2","Diferencial 2","Assado diariamente, em pequenos lotes"],
["feat.i3","Diferencial 3","Personalizável para cada ocasião"],
["feat.add","Botão de adicionar","Adicionar ao carrinho →"],
["feat.added","Botão após adicionar","Adicionado ✓"],
["feat.from","Texto após o preço","a partir de"]]},
{g:"Experiência 360°",f:[
["exp.eb","Etiqueta","MAISON DOUCE EXPERIENCE"],
["exp.title","Título","Um bolo para\n*admirar de todos os ângulos.*"],
["exp.desc","Descrição","Arraste a imagem para descobrir cada detalhe da nossa criação."],
["exp.hint","Dica de interação","↔ ARRASTE PARA GIRAR"]]},
{g:"O bolo ganha vida (etapas)",f:[
["build.eb","Etiqueta","The cake comes alive"],
["build.title","Título","Assista ao bolo *ganhar vida.*"],
["build.desc","Descrição","Toque em cada etapa para ver o bolo ser construído."],
["build.1.t","Etapa 1 · título","Massa"],
["build.1.d","Etapa 1 · descrição","Tudo começa com um bolo simples."],
["build.2.t","Etapa 2 · título","Creme"],
["build.2.d","Etapa 2 · descrição","Uma camada de indulgência."],
["build.3.t","Etapa 3 · título","Ganache"],
["build.3.d","Etapa 3 · descrição","Lisa, rica, irresistível."],
["build.4.t","Etapa 4 · título","Decoração"],
["build.4.d","Etapa 4 · descrição","Porque não é só bolo, é um sentimento."]]},
{g:"The cake DNA",f:[
["dna.eb","Etiqueta","Por dentro do bolo"],
["dna.title","Título","The cake *DNA*"],
["dna.desc","Descrição","Camadas de amor, em cada mordida."],
["dna.hand","Frase manuscrita","toque em cada camada"],
["dna.1.t","Camada 1 · nome","Chocolate belga"],
["dna.1.d","Camada 1 · descrição","Rico e aveludado"],
["dna.2.t","Camada 2 · nome","Creme artesanal"],
["dna.2.d","Camada 2 · descrição","Leve e aéreo"],
["dna.3.t","Camada 3 · nome","Massa de cacau"],
["dna.3.d","Camada 3 · descrição","Úmida e macia"],
["dna.4.t","Camada 4 · nome","Crocante de chocolate"],
["dna.4.d","Camada 4 · descrição","Para a crocância perfeita"]]},
{g:"Galeria e avaliações",f:[
["gal.eb","Galeria · etiqueta","Galeria"],
["gal.title","Galeria · título","Ateliê *em detalhes*"],
["rev.eb","Avaliações · etiqueta","Avaliações"],
["rev.title","Avaliações · título","Sweet words\nfrom our customers"],
["rev.demo","Rótulo dos depoimentos de exemplo","depoimento demonstrativo"]]},
{g:"Chamada final e rodapé",f:[
["end.hand1","Frase manuscrita (topo)","it's more than cake."],
["end.title","Título","Make something worth remembering."],
["end.btn","Texto do botão","Crie seu momento"],
["end.hand2","Frase manuscrita (base)","life is sweeter with cake"],
["foot.brand","Nome no rodapé","MAISON DOUCE"],
["foot.copy","Direitos autorais","© 2026 Maison Douce. Marca e conteúdo demonstrativos."],
["foot.ig","Link do Instagram","Instagram"],
["foot.wa","Link do WhatsApp","WhatsApp"],
["foot.map","Link do mapa","Ver no mapa"],
["foot.route","Link de rota","Como chegar"]]},
{g:"Carrinho e WhatsApp",f:[
["cart.title","Título do carrinho","Seu carrinho"],
["cart.empty","Carrinho vazio","Carrinho vazio"],
["cart.total","Rótulo do total","Total:"],
["cart.checkout","Botão de finalizar","Finalizar no WhatsApp"],
["cart.msg","Mensagem do pedido","Olá! Quero encomendar:"],
["wa.default","Mensagem padrão do WhatsApp","Olá! Quero criar um momento com a Maison Douce."]]},
{g:"Título e descrição do site (Google)",f:[
["seo.title","Título da aba / Google","MAISON DOUCE — Confeitaria artesanal"],
["seo.desc","Descrição para o Google","MAISON DOUCE — escolha seu bolo e faça algo que valha a pena lembrar."]]}
];
const texts={};G.forEach(g=>g.f.forEach(f=>texts[f[0]]=f[2]));

/* Fontes: [nome, trecho da URL do Google Fonts] */
const FONTS={
heading:[["Cormorant Garamond","Cormorant+Garamond:ital,wght@0,400;0,500;1,400"],["Playfair Display","Playfair+Display:ital,wght@0,400;0,500;1,400"],["Lora","Lora:ital,wght@0,400;0,500;1,400"],["Bodoni Moda","Bodoni+Moda:ital,wght@0,400;0,500;1,400"],["Fraunces","Fraunces:ital,wght@0,400;0,500;1,400"],["DM Serif Display","DM+Serif+Display:ital@0;1"],["Cinzel","Cinzel:wght@400;500"]],
body:[["Inter","Inter:wght@300;400;500"],["DM Sans","DM+Sans:wght@300;400;500"],["Poppins","Poppins:wght@300;400;500"],["Montserrat","Montserrat:wght@300;400;500"],["Work Sans","Work+Sans:wght@300;400;500"],["Nunito Sans","Nunito+Sans:wght@300;400;500"]],
hand:[["Caveat","Caveat:wght@400"],["Dancing Script","Dancing+Script:wght@400"],["Great Vibes","Great+Vibes"],["Pacifico","Pacifico"]]
};

/* Galeria editorial: proporção padrão e limites [min,max] de cada foto.
   O site usa a proporção real da foto dentro desses limites (evita cortar o produto);
   o painel usa o mesmo mapa para pré-visualizar o enquadramento. */
window.MD_GALLERY=[
{ar:1.3,min:1.1,max:1.6},{ar:.8,min:.7,max:.95},{ar:.8,min:.7,max:.95},
{ar:1,min:.9,max:1.15},{ar:.85,min:.72,max:1},{ar:1.75,min:1.4,max:2.1}];
window.MD_SCHEMA=G;
window.MD_FONTS=FONTS;
window.MD_DEFAULTS={
theme:{primary:"#B7835B",secondary:"#DCCDBB",btn:"#211713",btnText:"#F5F0E8",text:"#38251F",bg:"#F5F0E8",bgDark:"#211713",fontHeading:"Cormorant Garamond",fontBody:"Inter",fontHand:"Caveat",btnStyle:"pill"},
texts,
contact:{whats:"5511999999999",whatsLink:"",instagram:"https://instagram.com/maisondouce.demo",email:"",phone:"",hours:"Ter–Dom · 9h às 19h",socials:[]},
location:{name:"Maison Douce",address:"Rua Demonstrativa, 123 (endereço fictício)",district:"",city:"São Paulo",state:"SP",zip:"",mapsLink:"",routeLink:""},
flavors:[
{n:"Chocolate Trufado",k:"Chocolate",s:"rich, smooth, irresistible",d:"Camadas de massa úmida de cacau, ganache aveludada e uma pitada de cacau, finalizado com raspas de chocolate feitas à mão.",p:299,sp:"#4a2a1e",cr:"#f1e3cf",gn:"#2b1810",dc:"#6b3a26",tp:"#B7835B",photo:""},
{n:"Baunilha de Tahiti",k:"Baunilha",s:"light, airy, timeless",d:"Massa leve de baunilha, chantilly artesanal e cobertura de creme amanteigado com flores comestíveis.",p:269,sp:"#eed9b3",cr:"#fffaf0",gn:"#f7efe2",dc:"#e3c99a",tp:"#B7835B",photo:""},
{n:"Morango & Creme",k:"Morango",s:"fresh, sweet, delicate",d:"Massa branca, recheio de creme e morangos frescos, com ganache de chocolate rosé e fruta por cima.",p:289,sp:"#f2c1c1",cr:"#fff3ef",gn:"#e46a7d",dc:"#c92f4a",tp:"#7a1f2e",photo:""},
{n:"Red Velvet",k:"Red Velvet",s:"bold, velvety, romantic",d:"Massa aveludada vermelha, cream cheese frosting e acabamento clássico, feito para dizer o que as palavras não dizem.",p:309,sp:"#8e1f2c",cr:"#fff6ec",gn:"#fff6ec",dc:"#b3263a",tp:"#6b1620",photo:""},
{n:"Pistache Siciliano",k:"Pistache",s:"rare, elegant, special",d:"Massa de pistache, creme de nozes e ganache verde, com pistaches triturados e um toque cítrico.",p:329,sp:"#b9cf8f",cr:"#fbf6e4",gn:"#8fb06a",dc:"#5f8a45",tp:"#e9d27a",photo:""}],
moods:[["♡",[0]],["♥",[3,2]],["✦",[1,2]],["❀",[4,3]]],
reviews:[["Camila R.","Experiência incrível, o bolo chegou impecável."],["Rafael T.","Sabor e acabamento de confeitaria francesa."],["Beatriz M.","Fez da nossa comemoração algo inesquecível."],["Lucas A.","O melhor chocolate que já provei."],["Joana P.","Delicado, bonito e muito saboroso."]]
};
})();
