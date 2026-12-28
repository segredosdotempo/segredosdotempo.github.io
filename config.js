/* TUDO O QUE VOCÊ PODE MUDAR NO SITE ESTÁ AQUI.
   Troque só o texto entre aspas e salve. */
const CONFIG = {
  // ---- PIX ----
  chavePix: "5918f667-c275-462a-b0b3-29af0a3989c1",                 // sua chave. Celular: +5511999999999. CPF: só números.
  nomePix: "Breno Lima Guimarães", // nome que vai dentro do código Pix
  nomeBanco: "Breno Lima Guimarães",                // seu nome como aparece no banco (o site mostra para dar confiança)
  cidadePix: "Brasil",          // sua cidade

  // ---- CANAIS ----
  instagram: "segredos.do.tempoo",
  tiktok: "https://www.tiktok.com/@segredosdotempo.01",
  youtube: "https://www.youtube.com/channel/UCxzjlkqy-F1NpU5gBkcgXqg",

  // ---- RECOMPENSAS (cada valor inclui tudo dos valores menores) ----
  valores: [
    { valor: 5,  nome: "Visitante", ganha: "Seu nome num agradecimento especial nos créditos do próximo episódio" },
    { valor: 13, nome: "Morador",   ganha: "Um apartamento com seu nome no interfone do 13º andar e 4 papéis de parede da série" },
    { valor: 30, nome: "Vizinho",   ganha: "Assistir ao próximo episódio 24 horas antes, nos Melhores Amigos do Instagram, e poder sugerir ideias na caixa de perguntas. Se a sua for aprovada, o crédito da ideia é seu" },
    { valor: 50, nome: "Inquilino", ganha: "Seu nome dentro da história: numa porta, numa carta ou num pedido de entrega" },
    { valor: 100, nome: "Participação especial", ganha: "Você vira personagem: um boneco inspirado em você aparece numa cena", aviso: "Só 2 vagas por episódio",
      mensagem: "Quero a participação especial! Como eu sou (cabelo, roupa, estilo): " },
  ],

  interfoneDesde: 13,           // a partir de quanto a pessoa ganha apartamento

  // ---- INTERFONE: quem já apoiou, na ordem ----
  // Exemplo: moradores: ["Ana", "João P."],
  moradores: [],
  apartamentos: 24,             // total no painel (2 já são de personagens)
  premioLotado: "Quando o andar lotar, sai um episódio extra.",
};
