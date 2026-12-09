/* ==========================================================
   Homenagem · Turma 4301 · Novas Aventuras
   Textos do site — edite à vontade (texto puro, sem HTML).
   foto: nome do arquivo (sem extensão). O site procura, nesta ordem:
     fotos/pixar/<foto>.png → fotos/pixar/<foto>.jpg → fotos/estilizadas/<foto>.jpg
   ========================================================== */

const CARTA = {
  titulo: "Querida turma 4301,",
  paragrafos: [
    "Antes de apresentar cada um de vocês, preciso dizer uma coisa com todas as letras: eu gosto muito desta turma.",
    "Foram três anos juntos. Lá no 1º ano, muita gente nem sabia o que era um servidor; agora, no 3º, vocês sobem containers no Docker, escrevem PHP, conectam banco de dados, fazem CRUD e apresentam projetos na SNCT. Ver esse crescimento de perto foi um privilégio.",
    "Foi muito bom trabalhar com vocês. Cada aula teve um pouco de tudo: bug que não queria ir embora, código que funcionou no último minuto, risada vindo do fundão, dúvida guardada para o fim da aula… e muita, muita vontade de aprender.",
    "E tem uma coisa que eu preciso confessar: eu também aprendi muito com vocês. Aprendi a respeitar o tempo de cada um, a explicar de outro jeito quando o primeiro não dava certo, a enxergar a tecnologia com olhos novos (e até a entender alguns memes…).",
    "Vocês foram a minha grande aventura destes três anos. Agora, deixa eu apresentar os aventureiros que fizeram essa história."
  ],
  assinatura: "Prof. Robson Pires Borges"
};

const GRUPOS = [
  { n: 1, titulo: "Mulheres na Etnobotânica", sub: "Plataforma web de valorização dos saberes femininos sobre plantas medicinais" },
  { n: 2, titulo: "Mulheres da Ciência", sub: "Projeto apresentado na SNCT 2026" },
  { n: 3, titulo: "Mulheres que Inspiram", sub: "Quiz interativo sobre mulheres que marcaram a história e a ciência" },
  { n: 4, titulo: "Constelar", sub: "Jogo web para mapear e dar visibilidade a mulheres cientistas" },
  { n: 5, titulo: "Do controle ao conhecimento", sub: "Mulheres que transformaram a ciência e a tecnologia" },
  { n: 6, titulo: "Órbita", sub: "Descubra seu Universo Científico" }
];

const ALUNOS = [
  // ---------- Grupo 1 ----------
  { g: 1, nome: "Aline Aires Quaresma", foto: "01-aline-aires-quaresma", emoji: "🍃", insignia: "Calmaria em Alto Voo",
    frase: "Aline, seu jeito calmo é um superpoder: enquanto o mundo corre, você chega lá com tranquilidade e tudo bem-feito. Que o seu compromisso continue abrindo portas e que a vida te devolva a mesma paz que você transmite. Sucesso!" },
  { g: 1, nome: "Arthur Gabriel Silva Rôxo", foto: "02-arthur-gabriel-silva-roxo", emoji: "😂", insignia: "Gargalhada Oficial do IFPI",
    frase: "Arthur, dono da gargalhada mais famosa do IFPI e de uma resposta para toda pergunta! Seu jeito conversador e articulado vai abrir qualquer porta. Que a vida te dê muitos motivos para continuar rindo alto — e que todo mundo ao seu redor ria junto." },
  { g: 1, nome: "Carlos Daniel Pereira Lemos", foto: "03-carlos-daniel-pereira-lemos", emoji: "🥊", insignia: "Lutador Nato",
    frase: "Carlos Daniel, lutador dentro e fora do tatame: você mostrou força, disciplina e coragem todos os dias. Que cada conquista venha com gosto de vitória (e de pizza!). Em Libras ou em qualquer língua, a mensagem é uma só: SUCESSO, campeão!" },
  { g: 1, nome: "Clara Lima Coêlho", foto: "04-clara-lima-coelho", emoji: "💅", insignia: "Monitora com Estilo",
    frase: "Clara, com seu estilo de Beverly Hills, seu sorriso sarcástico e uma vontade enorme de ajudar, você foi uma verdadeira monitora nas aulas de programação. Que o seu brilho e a sua generosidade abram caminhos por onde você passar. Sucesso com muito estilo!" },
  { g: 1, nome: "Laryssa Pereira de Sousa Rocha", foto: "05-laryssa-pereira-de-sousa-rocha", emoji: "⭐", insignia: "Primeira Fila",
    frase: "Laryssa, atenta, prestativa e sempre na primeira fila — o sonho de todo professor! Sua dedicação foi exemplo para a turma inteira. Que a vida também te coloque sempre na primeira fila: das oportunidades, das conquistas e das alegrias." },

  // ---------- Grupo 2 ----------
  { g: 2, nome: "Ana Heloisa Alves de França", foto: "06-ana-heloisa-alves-de-franca", emoji: "🧭", insignia: "Capitã da Expedição",
    frase: "Ana Heloisa, líder da turma, de olhar firme e coração de artista: você mostrou que liderar é cuidar, organizar e inspirar. Que seus caminhos sejam tão criativos quanto a sua arte e tão firmes quanto a sua palavra. O mundo precisa de líderes como você!" },
  { g: 2, nome: "Gabriel Duarte Gomes", foto: "07-gabriel-duarte-gomes", emoji: "🎭", insignia: "Estrela dos Palcos",
    frase: "Gabriel, o galã da turma e estrela dos palcos, sempre pronto para assumir o papel de vice-líder. Que a vida te ofereça os melhores roteiros e todos os aplausos que você merece. A cortina se abre agora para o seu próximo grande ato!" },
  { g: 2, nome: "Isabela Lohany Cavalcante Gomes", foto: "08-isabela-lohany-cavalcante-gomes", emoji: "🌸", insignia: "Doçura Comprometida",
    frase: "Isabela, pequena no tamanho e enorme no coração: seu jeito meigo de ver as coisas deixou a nossa sala mais leve. Com o compromisso que você coloca em tudo o que faz, não existe sonho grande demais. Que suas aventuras sejam doces e cheias de conquistas!" },
  { g: 2, nome: "Jorgy Augusto Borges da Costa", foto: "09-jorgy-augusto-borges-da-costa", emoji: "💰", insignia: "Investidor do Conhecimento",
    frase: "Jorgy, alegre e curioso, você descobriu cedo que conhecimento é o melhor investimento que existe — e que rende, sim! Continue perguntando, aprendendo e multiplicando. Que o seu futuro tenha muito sucesso, muita alegria e uma conta bancária bem feliz!" },
  { g: 2, nome: "Maria Alice Ribeiro de Santana", foto: "10-maria-alice-ribeiro-de-santana", emoji: "🔍", insignia: "Busca pela Excelência",
    frase: "Maria Alice, discreta e comprometida, sempre perguntando “como posso fazer melhor?”. Essa pergunta é o segredo de quem chega longe. Que você nunca perca essa vontade de melhorar e que cada trabalho da sua vida tenha o seu capricho!" },

  // ---------- Grupo 3 ----------
  { g: 3, nome: "Geovanna Freitas Martins", foto: "11-geovanna-freitas-martins", emoji: "🚲", insignia: "Dupla Nota 10",
    frase: "Geovanna, metade da dupla mais simpática do IFPI! Foram tantas pedaladas até o campus que vocês já devem ter dado a volta ao mundo. Que cada pedalada daqui para a frente te leve a lugares incríveis — com nota 10 e muita simpatia, como sempre." },
  { g: 3, nome: "Joanne Freitas Martins", foto: "12-joanne-freitas-martins", emoji: "🚲", insignia: "Dupla Nota 10",
    frase: "Joanne, a outra metade da dupla nota 10, com a mesma simpatia contagiante! Suas pedaladas diárias rumo ao IFPI mostram que quem tem constância chega longe. Que a estrada à sua frente seja leve, bonita e cheia de conquistas!" },
  { g: 3, nome: "Juliano Amorim Mota", foto: "13-juliano-amorim-mota", emoji: "📈", insignia: "Crescimento Exponencial",
    frase: "Juliano, você entrou pequenininho no 1º ano e sai do 3º lá em cima — e não foi só no tamanho! Seu sorriso, sua prontidão em ajudar e suas piadas fizeram a turma crescer junto. Que você continue crescendo assim: rápido, alegre e sempre de bem com a vida!" },
  { g: 3, nome: "Lara Sofia da Silva Sousa", foto: "14-lara-sofia-da-silva-sousa", emoji: "📣", insignia: "A Voz da Turma",
    frase: "Lara Sofia, a voz da turma: sensível, inteligente e sempre pronta para conversar e resolver. A área de tecnologia vai ganhar uma profissional incrível! Que seus códigos rodem de primeira e que todos os seus sonhos sejam executados com sucesso." },
  { g: 3, nome: "Tháilla Geovanna Macêdo dos Santos", foto: "15-thailla-geovanna-macedo-dos-santos", emoji: "💻", insignia: "Tecnologia a Favor",
    frase: "Tháilla, a nerd do fundo da sala, com um sorriso lindo e seus aparelhos tecnológicos sempre a serviço dos estudos. Você mostrou que tecnologia e dedicação formam uma dupla imbatível. Que o seu futuro seja tão brilhante quanto o seu sorriso!" },

  // ---------- Grupo 4 ----------
  { g: 4, nome: "Cibelle da Silva Lima", foto: "16-cibelle-da-silva-lima", emoji: "🎯", insignia: "Discreta e Certeira",
    frase: "Cibelle, com seu olhar atento e o sorriso sempre no rosto, você provou que não é preciso fazer barulho para fazer a diferença. Seu compromisso fala por você. Que o futuro te receba com o mesmo sorriso que você sempre trouxe para a sala!" },
  { g: 4, nome: "Fábio Galvão dos Santos Paixão", foto: "17-fabio-galvao-dos-santos-paixao", emoji: "🐞", insignia: "Caçador de Bugs",
    frase: "Fábio, o mestre do modo dark: de capuz, em silêncio, resolvendo bugs que ninguém mais conseguia. Seu talento é gigante e sua generosidade em ajudar a turma, maior ainda. Que o mundo descubra o grande desenvolvedor que você já é — git push rumo ao sucesso!" },
  { g: 4, nome: "Kesia Ramos de Passos Gomes", foto: "18-kesia-ramos-de-passos-gomes", emoji: "😊", insignia: "Curiosidade Feliz",
    frase: "Kesia, sempre com um sorriso no rosto e uma curiosidade que não cabe em si! Quem gosta do que faz, como você, transforma trabalho em alegria. Que a sua vida seja cheia de descobertas felizes e de pessoas que reconheçam o seu brilho." },
  { g: 4, nome: "Maria Antônia Soares Sousa Camêlo", foto: "19-maria-antonia-soares-sousa-camelo", emoji: "🎨", insignia: "As Cores da Turma",
    frase: "Maria Antônia, na sua, sorrindo no meio das Marias, com os cabelos coloridos que iluminavam a sala. Que a sua vida seja tão colorida quanto o seu estilo e que cada nova cor represente uma conquista. O mundo fica mais bonito com a sua autenticidade!" },
  { g: 4, nome: "Maria Vitória da Costa Sousa", foto: "20-maria-vitoria-da-costa-sousa", emoji: "🛡️", insignia: "Guerreira dos Bugs",
    frase: "Maria Vitória, guerreira de verdade: nenhum bug e nenhuma mensagem de erro foram capazes de te parar. Você vai até o fim — e o seu nome já diz como essa história termina: com VITÓRIA! Que essa garra te leve a todas as conquistas que você merece." },

  // ---------- Grupo 5 ----------
  { g: 5, nome: "Felipe Rodrigues de Araujo", foto: "21-felipe-rodrigues-de-araujo", emoji: "📐", insignia: "Guardião dos Detalhes",
    frase: "Felipe, o guardião dos detalhes: dúvida guardada para o fim da aula e trabalho sem uma única dobra na folha! Seu capricho e seu perfeccionismo são raros e valiosos. Que a vida te entregue tudo do jeito que você gosta: bem-feito, organizado e impecável." },
  { g: 5, nome: "Gustavo Messias Ribeiro", foto: "22-gustavo-messias-ribeiro", emoji: "🧗", insignia: "Persistência Silenciosa",
    frase: "Gustavo, do seu cantinho, discreto, você mostrou algo que vale mais do que gostar de programar: nunca desistir de tentar. Essa persistência vai servir em qualquer caminho que você escolher. Que você encontre aquilo que faz seus olhos brilharem — e voe alto nisso!" },
  { g: 5, nome: "Hyago Jose de Sousa Francelino", foto: "23-hyago-jose-de-sousa-francelino", emoji: "🎩", insignia: "Elegância e Gentileza",
    frase: "Hyago, gentil, elegante e sempre na sua: você mostrou que altura não mede a grandeza de ninguém. Sua educação e seu jeito tranquilo deixam marca por onde passam. Que a vida seja sempre tão gentil com você quanto você é com os outros!" },
  { g: 5, nome: "Juan Carlos Silva de Carvalho Sena", foto: "24-juan-carlos-silva-de-carvalho-sena", emoji: "⚡", insignia: "Energia no 380",
    frase: "Juan Carlos, sempre ligado no 380 — e se alguém falar “6-7”, já era! Sua energia é contagiante e faz qualquer ambiente ganhar vida. Que você canalize toda essa voltagem para conquistar os seus sonhos. Sucesso nota 6-7… quer dizer, nota 10!" },
  { g: 5, nome: "Juan Gabriel Loiola Pitombeira", foto: "25-juan-gabriel-loiola-pitombeira", emoji: "📱", insignia: "Conectado ao Futuro",
    frase: "Juan Gabriel, discreto e observador, sempre de olho no celular (e em tudo à sua volta também!). Quem observa muito aprende muito. Que você transforme essa conexão com a tecnologia em grandes oportunidades — e que o sinal do seu futuro esteja sempre cheio!" },

  // ---------- Grupo 6 ----------
  { g: 6, nome: "Ana Sofia Dias Pitombeira Nunes", foto: "26-ana-sofia-dias-pitombeira-nunes", emoji: "😄", insignia: "Sorriso do Fundão",
    frase: "Ana Sofia, lá do fundão da sala, sempre sorrindo e com o cabelo impecável (nem o vento de mil balões desarruma!). Agora não tem mais como se esconder: o mundo vai querer ver tudo o que você é capaz de fazer. Brilhe na primeira fila da sua própria história!" },
  { g: 6, nome: "Cassia Muniz da Silva Sousa", foto: "27-cassia-muniz-da-silva-sousa", emoji: "🔭", insignia: "Observadora Atenta",
    frase: "Cássia, quieta e observadora, você enxerga o que muita gente deixa passar — e sempre cumpriu o que prometeu. Essa combinação de olhar atento e responsabilidade vai te levar longe. Que as suas próximas aventuras sejam do tamanho dos seus sonhos!" },
  { g: 6, nome: "Jasmim de Oliveira Luz", foto: "28-jasmim-de-oliveira-luz", emoji: "🌈", insignia: "Solução com Alegria",
    frase: "Jasmim, com suas tranças lindas e sua alegria contagiante, você sempre deu um jeito para tudo. Encontrar soluções sorrindo é um tesouro para a vida inteira. Que o seu futuro seja colorido e cheio de Luz — como você!" },
  { g: 6, nome: "Kauan Cristo Pereira", foto: "29-kauan-cristo-pereira", emoji: "🤖", insignia: "Inventor de Mundos",
    frase: "Kauan, nosso inventor: dos projetos de robótica para o mundo da tecnologia! Sua curiosidade transforma ideias em coisas que funcionam de verdade. Que você construa um futuro tão incrível quanto as suas invenções — o mundo está esperando para ver o que você vai criar." },
  { g: 6, nome: "Laisa Pinto Leão", foto: "30-laisa-pinto-leao", emoji: "🔥", insignia: "Personalidade Própria",
    frase: "Laisa, com fama de “rebelde” e personalidade de sobra, você mostrou que é inteligente, determinada e capaz de liderar as soluções do seu grupo. Nunca deixe ninguém apagar esse seu jeito único. Que o mundo aprenda a admirar a força que nós vimos em você!" }
];

const ALBUM = [
  { foto: "fotos/turma/07-pratica-redes.jpg", legenda: "Mão na massa: redes!" },
  { foto: "fotos/turma/08-laboratorio.jpg", legenda: "Laboratório 1, nossa base" },
  { foto: "fotos/turma/01-turma.jpg", legenda: "A turma reunida" },
  { foto: "fotos/turma/02-snct.jpg", legenda: "SNCT 2026: projetos no ar!" },
  { foto: "fotos/turma/03-snct.jpg", legenda: "Missão cumprida na SNCT" },
  { foto: "fotos/turma/04-selfie.jpg", legenda: "Cabe todo mundo na selfie?" },
  { foto: "fotos/turma/05-professor.jpg", legenda: "Momentos que ficam" },
  { foto: "fotos/turma/06-professor.jpg", legenda: "Parceria até o fim" }
];

const FINAL = {
  titulo: "A aventura está lá fora!",
  paragrafos: [
    "Turma 4301, lembram da casinha que saiu voando presa a milhares de balões? Pois é: cada um de vocês foi um balão colorido que ajudou a levantar esta turma. Sozinho, um balão não levanta uma casa. Juntos, vocês levantaram três anos de história.",
    "Agora chegou a hora de cada balão seguir o seu próprio vento. Levem com vocês tudo o que aprenderam aqui — não só o PHP, o banco de dados e os bugs resolvidos, mas a amizade, a persistência e a coragem de tentar de novo quando o código não roda.",
    "Desejo que a vida de vocês seja uma grande aventura: com sonhos enormes, voos altos e pousos seguros. Que cada um encontre a sua “Cachoeira do Paraíso” — o lugar, a profissão e as pessoas que fazem o coração bater mais forte. E que, lá na frente, vocês olhem para trás e sintam orgulho do caminho, como eu sinto hoje de cada um de vocês.",
    "Obrigado por esses três anos. Vocês foram, de verdade, a minha melhor aventura. Agora é com vocês: soltem as amarras e voem!"
  ],
  assinatura: "Com carinho e muito orgulho,\nProf. Me. Robson Pires Borges\nIFPI · Campus Floriano · dezembro de 2026"
};
