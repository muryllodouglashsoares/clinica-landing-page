import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import {
  HERO_IMAGE,
  OG_IMAGE,
  SITE_URL,
  buildJsonLd,
  renderSections,
} from "../content/odontoprime";

const TITLE = "OdontoPrime — Projeto conceitual de clínica odontológica";
const DESCRIPTION =
  "Projeto de portfólio de uma clínica odontológica fictícia, com tratamentos explicados. Sem atendimento real.";
const SCRIPT_SRC = "/odontoprime/js/script.js";

// Marca o <html> com a classe "js" antes do primeiro paint (as animações de
// "reveal" só escondem o conteúdo quando há JavaScript). Se o script.js não
// inicializar em 5 s, a classe é removida e todo o conteúdo fica visível.
const JS_FLAG_SNIPPET =
  "document.documentElement.classList.add('js');" +
  "setTimeout(function(){if(!window.__odontoprimeReady)document.documentElement.classList.remove('js')},5000);";

// Escapa "<" para que o JSON nunca possa fechar a tag <script>.
const JSON_LD = JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c");

declare global {
  interface Window {
    OdontoPrime?: { init: () => () => void };
    __odontoprimeReady?: boolean;
  }
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "OdontoPrime — clínica odontológica fictícia" },
      {
        property: "og:description",
        content: "Projeto de portfólio: clínica, pessoas e números fictícios.",
      },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: "Foto ilustrativa de uma pessoa sorrindo" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "OdontoPrime" },
      { property: "og:url", content: `${SITE_URL}/` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "OdontoPrime — clínica odontológica fictícia" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "preconnect", href: "https://images.unsplash.com" },
      { rel: "preload", as: "image", href: HERO_IMAGE, fetchPriority: "high" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600&family=Newsreader:opsz,wght@6..72,400&display=swap",
      },
      { rel: "stylesheet", href: "/odontoprime/css/style.css" },
    ],
    scripts: [{ children: JS_FLAG_SNIPPET }],
  }),
  component: Index,
});

// Carrega o script.js uma única vez (a tag permanece no documento) e resolve
// quando `window.OdontoPrime` estiver disponível.
function loadScript(): Promise<void> {
  if (window.OdontoPrime) return Promise.resolve();
  return new Promise((resolve, reject) => {
    let tag = document.querySelector<HTMLScriptElement>("script[data-odontoprime]");
    if (!tag) {
      tag = document.createElement("script");
      tag.src = SCRIPT_SRC;
      tag.async = true;
      tag.dataset.odontoprime = "";
      document.body.appendChild(tag);
    }
    tag.addEventListener("load", () => resolve(), { once: true });
    tag.addEventListener("error", () => reject(new Error(`Falha ao carregar ${SCRIPT_SRC}`)), {
      once: true,
    });
  });
}

// O conteúdo da landing page é HTML renderizado no servidor (BODY_HTML), com as
// listas geradas a partir de src/content/odontoprime.ts (fonte única de dados).
// O script.js (CSS/JS puro, sem dependências) só adiciona interações e devolve
// uma função de limpeza, chamada quando a rota é desmontada (Strict Mode incluso).
function Index() {
  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;

    loadScript()
      .then(() => {
        if (!cancelled) destroy = window.OdontoPrime?.init();
      })
      .catch((error) => console.error(error));

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div
        id="portfolio-notice"
        className="portfolio-notice"
        role="note"
        aria-label="Aviso de portfólio: clínica e dados fictícios"
      >
        <span>Projeto de portfólio — dados fictícios</span>
        <button
          type="button"
          className="portfolio-notice__close"
          data-portfolio-notice-close
          aria-label="Fechar aviso"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div id="top" dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
    </>
  );
}

function buildBodyHtml(S: ReturnType<typeof renderSections>) {
  return `
<header class="nav" id="nav">
  <div class="progress" id="progress" aria-hidden="true"></div>
  <div class="wrap nav__inner">
    <a class="brand" href="#top">OdontoPrime</a>
    <nav class="nav__links" aria-label="Navegação principal"><a href="#especialidades">Tratamentos</a><a href="#sobre">A clínica</a><a href="#depoimentos">Avaliações</a><a href="#faq">Dúvidas</a><a href="#agendar">Contato</a></nav>
    <button type="button" class="nav__burger" id="burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span></button>
  </div>
  <nav class="nav__mobile wrap" id="mobileMenu" aria-label="Menu" hidden><a href="#especialidades">Tratamentos</a><a href="#sobre">A clínica</a><a href="#depoimentos">Avaliações</a><a href="#faq">Dúvidas</a><a href="#agendar">Contato</a></nav>
</header>
<main id="conteudo" tabindex="-1">
<section class="wrap hero">
  <div class="hero__copy">
    <h1><span>Antes do tratamento, </span><span>uma conversa sobre ele.</span></h1>
    <p>A OdontoPrime é uma clínica odontológica fictícia, criada como projeto de portfólio. Aqui você vê o que cada tratamento faz e o que pesa na indicação.</p>
    <a class="btn" href="#especialidades">Ver tratamentos <span aria-hidden="true">↓</span></a>
  </div>
  <figure class="hero__photo">
    <div class="frame"><img src="${HERO_IMAGE}" alt="Foto ilustrativa de uma pessoa sorrindo" width="800" height="900" fetchpriority="high" decoding="async" /></div>
    <figcaption>Foto de banco de imagens. Não retrata paciente da clínica.</figcaption>
  </figure>
</section>
<section class="wrap split" id="especialidades">
  <header class="reveal reveal--side"><h2>Tratamentos</h2><p>Informação geral. A indicação para cada pessoa depende de exame com um dentista.</p></header>
  <ul class="treats">${S.services}</ul>
</section>
<section class="band" id="sobre">
  <div class="wrap about">
    <figure class="reveal reveal--wipe">
      <img src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=900&h=700&fit=crop&auto=format" alt="Foto ilustrativa de um consultório" width="900" height="700" loading="lazy" />
      <figcaption>Imagem ilustrativa; este consultório não é da OdontoPrime.</figcaption>
    </figure>
    <div class="reveal">
      <h2>Uma clínica imaginada</h2>
      <p>A proposta da marca é que o paciente entenda o que foi encontrado, quais são as opções e o que acontece se preferir esperar.</p>
      <h3>Personagens do projeto</h3>
      <ul class="team">${S.team}</ul>
    </div>
  </div>
</section>
<section class="wrap split" id="processo">
  <header class="reveal reveal--side"><h2>A primeira consulta</h2><p>Como ela seria nesta proposta.</p></header>
  <ol class="steps">${S.steps}</ol>
</section>
<section class="reviews" id="depoimentos">
  <div class="wrap">
    <header class="reveal reveal--side"><h2>Avaliações demonstrativas</h2><p><strong>4.9</strong> de média fictícia. Depoimentos inventados, com fotos de banco de imagens.</p></header>
    <div class="slider" role="region" aria-roledescription="carousel" aria-label="Depoimentos fictícios">
      <div class="slider__track" id="testimonials">${S.testimonials}</div>
      <div class="slider__nav">
        <button type="button" class="arrow" id="tPrev" aria-label="Depoimento anterior">←</button>
        <div class="dots" id="tDots"></div>
        <button type="button" class="arrow" id="tNext" aria-label="Próximo depoimento">→</button>
      </div>
    </div>
  </div>
</section>
<section class="wrap split" id="faq">
  <header class="reveal reveal--side"><h2>Dúvidas</h2></header>
  <div id="faqList">${S.faq}</div>
</section>
<section class="band" id="agendar">
  <div class="wrap split">
    <header class="reveal reveal--side"><h2>Contato de demonstração</h2><p>A clínica não existe. O formulário não agenda consultas; use dados fictícios.</p></header>
    <div>
      <form id="contactForm" method="post" action="/api/contact" novalidate>
        <noscript><p class="form-note form-note--error">O envio do formulário precisa de JavaScript. Nada será enviado.</p></noscript>
        <div class="field">
          <label for="nome">Nome completo</label>
          <input id="nome" name="nome" type="text" placeholder="Seu nome" autocomplete="name" maxlength="100" aria-describedby="err-nome" required />
          <span class="error" id="err-nome" data-error-for="nome"></span>
        </div>
        <div class="field">
          <label for="telefone">Telefone</label>
          <input id="telefone" name="telefone" type="tel" inputmode="tel" placeholder="(11) 90000-0000" autocomplete="tel" maxlength="20" aria-describedby="err-telefone" required />
          <span class="error" id="err-telefone" data-error-for="telefone"></span>
        </div>
        <div class="field">
          <label for="email">E-mail</label>
          <input id="email" name="email" type="email" placeholder="voce@email.com" autocomplete="email" maxlength="254" aria-describedby="err-email" required />
          <span class="error" id="err-email" data-error-for="email"></span>
        </div>
        <div class="field">
          <label for="mensagem">Mensagem</label>
          <textarea id="mensagem" name="mensagem" rows="4" maxlength="1000" placeholder="Escreva uma mensagem fictícia"></textarea>
        </div>
        <div class="hp" aria-hidden="true"><label for="website">Não preencha este campo</label><input id="website" name="website" type="text" tabindex="-1" autocomplete="off" /></div>
        <button class="btn btn--block" type="submit" disabled>Enviar solicitação</button>
        <p class="form-privacy">Projeto de portfólio: se a automação estiver configurada, os dados vão para Make.com → Google Sheets, apenas para teste. Em modo demonstração, nada é enviado nem salvo.</p>
        <p class="form-note" id="formNote" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
</section>
</main>
<footer class="wrap footer">
  <a class="brand" href="#top">OdontoPrime</a>
  <p>Projeto conceitual de portfólio. Pessoas, depoimentos e números são fictícios. Sem atendimento real.</p>
  <small>© 2026</small>
</footer>
<a class="totop" id="totop" href="#top" aria-label="Voltar ao topo">↑</a>
`;
}

const BODY_HTML = buildBodyHtml(renderSections());
