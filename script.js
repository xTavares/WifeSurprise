// ======== MÚSICA AUTOMÁTICA ========
const music = document.getElementById("music");
document.body.addEventListener("click", () => music.play(), { once: true });

// ======== CONTADOR DIAS + HORAS + MINUTOS + SEGUNDOS ========
const startDate = new Date("2025-06-23T00:00:00");
setInterval(() => {
  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("counter").innerText =
    `Estamos Juntos há ${days} Dias, ${hours} Horas, ${minutes} Minutos e ${seconds} Segundos ❤️`;
}, 1000);

// ======== EFEITOS CAINDO ========
const effectsArray = ["❤️","💖","✨","🎉","🧸","🚀"];
setInterval(() => {
  const e = document.createElement("span");
  e.innerHTML = effectsArray[Math.floor(Math.random()*effectsArray.length)];
  e.style.left = Math.random()*100 + "vw";
  e.style.fontSize = (15+Math.random()*20)+"px";
  e.style.animationDuration = 2+Math.random()*3+"s";
  document.getElementById("effects").appendChild(e);
  setTimeout(()=>e.remove(),5000);
}, 200);

// ======== QUIZ ========
const questions = [
  {q:"Qual foi a Primeira Coisa que eu Reparei em ti?", 
   a:["Roupa/Skin","Nome","Risada","Nada Específico"], 
   c:0},

  {q:"Qual Apelido que eu mais uso Contigo?", 
   a:["Amorzinho","Mb","Minha Princesa","Mvd"], 
   c:0},

  {q:"Qual foi meu Momento Favorito Contigo?", 
   a:["Quando nos Conhecemos","Quando Rimos Juntos","Quando Jogamos Juntos","Todas as Opções"], 
   c:3},

  {q:"O que eu Sempre faço que te faz Rir?", 
   a:["Piadas Bobas","Falo Bosta","Quando Durmo do Nada","Tudo"], 
   any:true},

  {q:"Qual Personagem do Desenho Hello Kitty você mais Gosta?", 
   a:["Kuromi","Hello Kitty","My Melody","Todos"], 
   any:true},

  {q:"Qual Música que eu Escuto que Sempre me Lembra Você?", 
   a:["Swim","Friends","NUTS","Todas"], 
   c:3},

  {q:"O que me Chamou Atenção em você na Primeira vez que te vi?", 
   a:["Sua Skin","Seu Jeito","Como Joga","Tudo"], 
   c:0},

  {q:"Onde nos Conhecemos pela Primeira vez?", 
   a:["Roblox","TikTok","Discord","Instagram"], 
   c:0},

  {q:"Qual é minha Comida Favorita?", 
   a:["Chocolate","Francesinha","Lasanha","Pizza"], 
   c:1},

  {q:"O que eu Faria por Você?", 
   a:["Morrer por Você","Cuidar de Você pra Sempre","Matar por Você","Tudo Acima"], 
   c:3},

  {q:"Meu Momento Mais Fofo Contigo?", 
   a:["Conversar","Rir Juntos","Jogando","Quando Estamos só os Dois"], 
   c:3},

  {q:"Qual Apelido que eu te Chamo às Vezes?", 
   a:["Mvd","Mb","Amorzinho","Neném"], 
   any:true},

  {q:"Nossa Primeira Conversa foi Sobre o Quê?", 
   a:["Gostos Pessoais","Relacionamentos Passados","Skins","Tudo"], 
   c:3},

  {q:"Qual foi a Primeira vez que Trocamos Contatos Fora do Roblox?", 
   a:["Discord","Instagram","TikTok","Skype"], 
   c:0},

  {q:"O que eu mais Amo fazer Contigo?", 
   a:["Chamada","Brincar","Jogar","Tudo Possível"], 
   c:3},

  {q:"Quem se Apaixonou Primeiro?", 
   a:["Tavares","Você","Ambos","Ninguém"], 
   c:0},

  {q:"O que mais me Chama Atenção em você?", 
   a:["Sorriso","Olhos","Delicadeza","TUDO, VOCÊ É UMA DEUSA GREGA!!!"], 
   c:3},

  {q:"O que você sabe que me deixa Feliz?", 
   a:["Quando Sorri","Quando me Chama","Quando Estamos Juntos","Tudo"], 
   c:3},

  {q:"Qual Segredo só nós dois Sabemos?", 
   a:["Coisas Bobas","Memes Internos","Segredo Antigo","Safadezas Mútuas"], 
   c:3},

  {q:"Como me Sinto quando estou Contigo?", 
   a:["Feliz","Brincalhão","Apaixonado","TUDO, VOCÊ É MEU LAR!"], 
   c:3},

  {q:"Qual foi a Primeira Coisa que Pensei sobre você Naquele dia?", 
   a:["Que você era Fofa","Que você era Engraçada","Que Queria te Conhecer","Tudo"], 
   c:2},

  {q:"Se eu Pudesse te Descrever Naquele Dia, Seria…", 
   a:["Fofa","Brincalhona","Única","TUDO, VOCÊ É PERFEITA"], 
   c:3}
];

let current = 0;

function shuffleArray(array){
  for(let i=array.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [array[i],array[j]]=[array[j],array[i]];
  }
  return array;
}

// ======== INICIAR QUIZ ========
function startQuiz(){
  document.getElementById("start").style.display="none";
  document.getElementById("quiz").style.display="block";
  load();
}

// ======== CARREGAR PERGUNTA ========
function load(){
  const q = questions[current];
  document.getElementById("question").innerText = q.q;
  const ans = document.getElementById("answers");
  ans.innerHTML = "";

  const shuffled = shuffleArray([...q.a]);

  shuffled.forEach((text)=>{
    const b = document.createElement("button");
    b.innerText = text;
    b.onclick = ()=>checkAnswer(text,q); // PASSA A PERGUNTA ATUAL
    ans.appendChild(b);
  });
}

// ======== CHECAR RESPOSTA ========
function checkAnswer(text,q){
  if(q.any || text === q.a[q.c]){
    current++;
    if(current < questions.length){
      load();
    } else {
      finishQuiz();
    }
  } else {
    alert("Errado 😅 Tenta de Novo!");
  }
}

// ======== MEGA TEXTO ========
const megaText = `
Isabelle,

Desde Que Você Entrou Na Minha Vida,
Tudo Ganhou Cores Que Eu Nunca Tinha Visto.
Cada Sorriso Teu,
Cada Olhar,
Cada Gesto Delicado,
Me Faz Sentir Que Encontrei Meu Lugar No Mundo.

Eu Amo Como Você Transforma Qualquer Momento Em Alegria,
Como Me Faz Rir Mesmo Nos Dias Mais Difíceis,
E Como Seu Carinho Me Faz Sentir Completo.

Estar Contigo É Descobrir Que O Amor Pode Ser Leve E Intenso Ao Mesmo Tempo.
É Acordar Todos Os Dias Com Gratidão Por Ter Você Ao Meu Lado,
É Querer Proteger Cada Instante, Cada Memória Que Construímos Juntos.

Você É Meu Porto Seguro, Minha Inspiração,
Minha Melhor Amiga, Minha Confidente, Meu Amor.
Eu Morro De Orgulho De Tudo Que Somos E Construímos,
E De Tudo Que Ainda Vamos Viver.

Não Existe Um “Perfeito” Sem Você,
Porque Cada Pedaço Da Minha Vida É Mais Bonito Contigo.
E É Contigo Que Eu Quero Sonhar, Rir, Abraçar, E Simplesmente Ser Eu Mesmo.

Isabelle, Você É Tudo Pra Mim,
E Eu Quero Passar Todos Os Dias Mostrando Que Te Amo Mais Do Que Palavras Podem Dizer.
`;

let idx = 0;

function finishQuiz(){
  document.getElementById("quiz").style.display="none";
  document.getElementById("final").style.display="block";
  typeMegaText();
}

function typeMegaText(){
  const el = document.getElementById("megaText");
  if(idx<megaText.length){
    el.innerHTML+=megaText.charAt(idx);
    idx++;
    setTimeout(typeMegaText,40);
  } else {
    setTimeout(showSuspense,3000);
  }
}

// ======== SUSPENSE + PEDIDO ========
function showSuspense(){
  document.getElementById("megaText").style.display="none";
  document.getElementById("suspense").style.display="block";
  setTimeout(showProposal,3500);
}

function showProposal(){
  document.getElementById("suspense").style.display="none";
  document.getElementById("proposal").style.display="block";
  setupNoButton();
}

// ======== BOTÃO NÃO FOGE ========
function setupNoButton(){
  const noBtn = document.getElementById("noBtn");
  noBtn.addEventListener("mouseover",move);
  noBtn.addEventListener("touchstart",move);
  function move(){
    noBtn.style.position="absolute";
    noBtn.style.left=Math.random()*70+"%";
    noBtn.style.top=Math.random()*70+"%";
  }
}

// ======== ACEITAR ========
function accept(){
  for(let i=0;i<200;i++){
    const c=document.createElement("span");
    c.innerHTML = effectsArray[Math.floor(Math.random()*effectsArray.length)];
    c.style.left = Math.random()*100+"vw";
    c.style.animationDuration = 2+Math.random()*3+"s";
    document.getElementById("effects").appendChild(c);
    setTimeout(()=>c.remove(),5000);
  }
  alert("💖 ELAAA DISSEEEEE SIIIIIIIMMMMM CARAALLHHOOOOOOOO 💖");
}
