/**
 * Fonte única de dados da landing page OdontoPrime (projeto fictício de portfólio).
 *
 * Essas listas são renderizadas no servidor (SSR) por `renderSections()` . O `public/odontoprime/js/script.js` apenas adiciona interações.
 */

export const SITE_URL = "https://clinica-landing-page.muryllodouglash-soares.workers.dev";
export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?w=800&h=900&fit=crop&auto=format";
export const OG_IMAGE =
  "https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?w=1200&h=630&fit=crop&auto=format";

type Pair = readonly [string, string];

export const FAQS: readonly Pair[] = [
  [
    "A OdontoPrime existe?",
    "Não. É uma clínica fictícia criada para um projeto de portfólio. Não há endereço, telefone nem atendimento.",
  ],
  [
    "Posso marcar uma consulta por aqui?",
    "Não. O formulário só demonstra como um contato funcionaria e nenhum horário é reservado.",
  ],
  [
    "Clareamento estraga os dentes?",
    "Com indicação e acompanhamento de um dentista, costuma ser seguro. Os efeitos mais comuns são sensibilidade temporária e irritação na gengiva.",
  ],
  [
    "Quanto tempo leva um implante?",
    "Em geral, alguns meses, porque o osso precisa se integrar ao implante antes da coroa definitiva. Quando há enxerto, o prazo pode aumentar.",
  ],
  [
    "Tratamento de canal dói?",
    "É feito com anestesia local. Algum incômodo nos dias seguintes é comum. Dor forte ou inchaço pedem retorno ao dentista.",
  ],
  [
    "De quanto em quanto tempo devo ir ao dentista?",
    "Não existe um intervalo único. O dentista define conforme o risco de cárie e a saúde da gengiva de cada pessoa.",
  ],
];

const SERVICES: readonly (readonly [string, string, string])[] = [
  [
    "Implantes",
    "Um pino, geralmente de titânio, é instalado no osso para sustentar uma coroa ou prótese.",
    "A indicação depende do osso, da gengiva e da saúde geral, avaliados com exames de imagem.",
  ],
  [
    "Ortodontia",
    "Aparelhos fixos ou alinhadores removíveis movem os dentes aos poucos.",
    "Considerada para dentes apinhados, espaços e problemas de mordida.",
  ],
  [
    "Clareamento",
    "Géis à base de peróxido clareiam o dente natural. Restaurações e coroas não mudam de cor.",
    "Cáries e inflamação na gengiva precisam ser tratadas antes.",
  ],
  [
    "Lentes de contato dental",
    "Lâminas finas de cerâmica coladas na frente do dente para ajustar forma e cor.",
    "Alguns casos exigem desgastar o esmalte, que não se refaz. Vale comparar alternativas.",
  ],
  [
    "Próteses",
    "Peças fixas ou removíveis que repõem um, vários ou todos os dentes.",
    "A escolha considera os dentes restantes, o osso, a higiene e o orçamento.",
  ],
  [
    "Limpeza",
    "Remove a placa e o tártaro que a escovação não consegue soltar.",
    "O intervalo varia. Quem tem doença na gengiva costuma voltar mais vezes.",
  ],
  [
    "Tratamento de canal",
    "Retira a polpa inflamada ou infectada, limpa o interior da raiz e o preenche.",
    "Indicado quando a polpa não se recupera. Permite manter o dente.",
  ],
  [
    "Odontopediatria",
    "Acompanha dentes de leite e permanentes e orienta quem cuida da criança.",
    "A primeira visita é recomendada a partir do primeiro dente, até 1 ano de idade.",
  ],
];

const STEPS: readonly Pair[] = [
  ["Conversa", "O motivo da visita, o histórico de saúde e os remédios em uso."],
  ["Exame", "Avaliação da boca e, quando necessário, exames de imagem."],
  ["Proposta", "Opções por escrito, com prazos e custos, incluindo a de esperar."],
  ["Retorno", "Datas de revisão combinadas conforme cada caso."],
];

const TEAM: readonly Pair[] = [
  ["Dr. Rafael Mendes", "Implantodontia e cirurgia"],
  ["Dra. Carolina Lima", "Ortodontia e estética"],
  ["Dr. André Santos", "Endodontia e periodontia"],
  ["Dr. Bruno Oliveira", "Odontopediatria"],
];

const TESTIMONIALS: readonly (readonly [string, string, string, string])[] = [
  [
    "Fiz lentes de contato dental e o resultado superou todas as minhas expectativas. O Dr. Rafael planejou cada detalhe, o sorriso ficou completamente natural. Mudou minha autoestima de forma incrível.",
    "Mariana Ferreira",
    "Lentes de Contato Dental",
    "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&auto=format",
  ],
  [
    "Tinha muito medo de fazer implante, mas a equipe da OdontoPrime me deixou tranquilo desde o primeiro momento. O procedimento foi tranquilo e o resultado final é impecável. Recomendo demais!",
    "Carlos Eduardo",
    "Implante Dentário",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
  ],
  [
    "Dois anos de tratamento com a Dra. Carolina e o resultado valeu cada consulta. Ambiente impecável, atendimento humanizado e profissionais que realmente se importam com o paciente.",
    "Patrícia Almeida",
    "Ortodontia",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
  ],
  [
    "Fiz o clareamento antes do meu casamento e os dentes ficaram visivelmente mais brancos em apenas uma sessão. Atendimento profissional e cuidadoso. Já indiquei para toda a família.",
    "Roberto Nascimento",
    "Clareamento Dental",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format",
  ],
  [
    "Sempre tive fobia de dentista, mas aqui foi completamente diferente. O Dr. Bruno explicou cada passo, me senti à vontade e ainda me ligaram depois para saber como eu estava.",
    "Fernanda Costa",
    "Tratamento de Canal",
    "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&auto=format",
  ],
];

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
const esc = (value: string) => value.replace(/[&<>"']/g, (c) => ESCAPES[c]);

function stars(label = "Nota 5 de 5") {
  return `<span class="stars" role="img" aria-label="${label}"><span aria-hidden="true">★★★★★</span></span>`;
}

export function renderSections() {
  const services = SERVICES.map(
    ([title, text, note]) =>
      `<li class="treat reveal"><h3>${esc(title)}</h3><div><p>${esc(text)}</p><p class="treat__note">${esc(note)}</p></div></li>`,
  ).join("");
  const steps = STEPS.map(
    ([title, text]) => `<li class="reveal"><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`,
  ).join("");
  const team = TEAM.map(
    ([name, area]) =>
      `<li class="reveal"><strong>${esc(name)}</strong><span>${esc(area)}</span></li>`,
  ).join("");
  const testimonials = TESTIMONIALS.map(
    ([text, name, treatment, img]) =>
      `<article class="quote"><div class="quote__inner">${stars()}<p>“${esc(text)}”</p><div class="quote__author"><img src="${esc(img)}" alt="" width="80" height="80" loading="lazy" /><div><strong>${esc(name)}</strong><small>${esc(treatment)}</small></div></div></div></article>`,
  ).join("");

  const faq = FAQS.map(
    ([q, a], i) =>
      `<div class="faq__item"><h3><button type="button" class="faq__q" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">${esc(q)}<span aria-hidden="true">+</span></button></h3><div class="faq__a" id="faq-a-${i}"><p>${esc(a)}</p></div></div>`,
  ).join("");

  return { services, steps, team, testimonials, faq };
}

export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        name: "OdontoPrime (projeto conceitual)",
        url: `${SITE_URL}/`,
        inLanguage: "pt-BR",
      },
      {
        "@type": "WebPage",
        url: `${SITE_URL}/`,
        name: "OdontoPrime — landing page conceitual",
        description: "Projeto de portfólio: a clínica, as pessoas e os números são fictícios.",
        isPartOf: { "@id": `${SITE_URL}/#site` },
      },
    ],
  };
}
