import Motion from "./Motion";

const WHATSAPP =
  "https://wa.me/5583988195457?text=" +
  encodeURIComponent("Olá! Vim pelo site da Lever e quero conversar sobre um projeto.");


const IG = (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const MAIL = (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7.5l8 6 8-6" />
  </svg>
);
const WA = (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.08.89.9-3-.2-.31a8.1 8.1 0 1 1 6.81 3.73zm4.45-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-3.28-2.87c-.25-.43.25-.4.71-1.32.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
  </svg>
);
const contatos = [
  { t: "WhatsApp", v: "(83) 98819-5457", h: WHATSAPP, i: WA, c: "wa" },
  { t: "E-mail", v: "leverdev7@gmail.com", h: "mailto:leverdev7@gmail.com", i: MAIL, c: "ml" },
  { t: "Instagram", v: "@lever.dev", h: "https://instagram.com/lever.dev", i: IG, c: "ig" },
];

const menu = [
  ["servicos", "Serviços"],
  ["como-funciona", "Como funciona"],
  ["trabalhos", "Trabalhos"],
  ["compromissos", "Compromissos"],
  ["duvidas", "Dúvidas"],
];

const servicos = [
  { t: "Sites profissionais", d: "Da página que apresenta o seu negócio ao site completo, com a sua identidade, domínio próprio e carregamento rápido no celular." },
  { t: "Sistemas completos", d: "Sistemas de gestão, painéis, controles internos e o que mais o seu negócio precisar, desenvolvidos em torno de como ele já funciona." },
  { t: "Agendamento online", d: "O seu cliente escolhe serviço, dia e horário sozinho, e você acompanha tudo em um painel simples." },
];

const passos = [
  { t: "Conversa", d: "Entendo o seu negócio e o que hoje toma o seu tempo.", r: "Proposta com escopo e valor fechados" },
  { t: "Protótipo", d: "Você vê e aprova as telas antes de qualquer código.", r: "Telas aprovadas por você" },
  { t: "Construção", d: "Desenvolvimento com testes e revisão de segurança.", r: "Sistema funcionando de verdade" },
  { t: "Entrega e suporte", d: "Publico, treino você no uso e sigo disponível.", r: "Atendimento direto pelo WhatsApp" },
];

const trabalhos = [
  { t: "Serralheria Ferrofort", d: "Vitrine dos trabalhos da serralheria, feita para o link do Instagram. Quem vê o serviço chama direto." },
  { t: "Site de evento com pagamento", d: "Convite online com confirmação de presença e pagamento pelo celular, sem planilha e sem troca de mensagens." },
  { t: "Zêlo Desapego", d: "Loja de desapego pensada para o celular, com produtos à vista e contato direto com a vendedora." },
];

const compromissos = [
  { t: "Dados e domínio são seus", d: "Tudo fica no seu nome. Você revoga o meu acesso quando quiser." },
  { t: "Segurança em cada entrega", d: "Antes de publicar, reviso acessos, senhas e a proteção dos dados dos seus clientes, com atenção à LGPD." },
  { t: "Testado antes de ir ao ar", d: "Cada funcionalidade passa por testes antes da entrega, e não depois." },
  { t: "Valor fechado", d: "Você sabe quanto vai pagar antes de começar. Sem surpresa no meio do caminho." },
];

const faq = [
  { q: "Quanto custa?", a: "Depende do que você precisa. Conversamos primeiro e você recebe o valor fechado antes de começar." },
  { q: "Em quanto tempo fica pronto?", a: "Depende do tamanho do projeto. O prazo vem combinado na proposta, antes de começar." },
  { q: "E se eu precisar de ajuda depois?", a: "Você continua falando direto comigo pelo WhatsApp. O suporte é combinado na proposta." },
  { q: "De quem é o código?", a: "Os dados e o domínio são sempre seus. Sobre o código, deixamos combinado em contrato." },
];

export default function Home() {
  return (
    <>
      <Motion />
      <header className="top">
        <div className="wrap nav">
          <a className="brand" href="#topo"><img src="/lever-head.png" alt="" width="34" height="40" />LEVER</a>
          <nav>{menu.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}</nav>
          <a className="btn small" href={WHATSAPP}>Falar no WhatsApp</a>
        </div>
      </header>

      <main>
        <section id="topo" className="dark hero">
          <div className="wrap hero-in">
            <div>
              <p className="tag">Desenvolvimento de sites e sistemas</p>
              <h1>Tecnologia sob medida para o seu negócio <em>decolar</em>.</h1>
              <p className="lead">
                A Lever desenvolve sites e sistemas sob medida para negócios, do diagnóstico ao suporte, com acompanhamento direto de quem constrói.
              </p>
              <a className="btn" href={WHATSAPP}>Chamar no WhatsApp</a>
            </div>
            <div className="orb">
              <span className="ring" />
              <img className="mascot" src="/lever.png" alt="Lever, o mascote da Lever" width="380" height="459" />
              <img className="rocketfly" src="/rocket.png" alt="" width="150" height="126" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section id="servicos" className="dark alt rv">
          <div className="wrap">
            <div className="sechead">
              <div>
                <p className="eyebrow">Serviços</p><h2>O que a Lever faz</h2>
                <p className="secsub">Da ideia ao sistema funcionando. Cada projeto é pensado do zero para a rotina do seu negócio, sem solução pronta e sem enrolação.</p>
              </div>
              <div className="guide">
                <p className="bubble">Me conta o que o seu negócio precisa que eu puxo a alavanca!</p>
                <img src="/lever.png" alt="" width="190" height="230" />
              </div>
            </div>
            <div className="grid">
              {servicos.map((s) => <article key={s.t} className="card"><h3>{s.t}</h3><p>{s.d}</p></article>)}
            </div>
          </div>
        </section>

        <section id="como-funciona" className="light rv">
          <div className="wrap">
            <p className="eyebrow">Processo</p><h2>Como funciona</h2>
            <div className="steps">
              {passos.map((p, i) => (
                <article key={p.t} className="step">
                  <span className="num">0{i + 1}</span>
                  <h3>{p.t}</h3><p>{p.d}</p>
                  <div className="get"><b>Você recebe</b>{p.r}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="trabalhos" className="dark rv">
          <div className="wrap">
            <p className="eyebrow">Portfólio</p><h2>Trabalhos no ar</h2>
            <div className="grid">
              {trabalhos.map((w) => <article key={w.t} className="card"><span className="pill">No ar</span><h3>{w.t}</h3><p>{w.d}</p></article>)}
            </div>
          </div>
        </section>

        <section id="compromissos" className="light rv">
          <div className="wrap">
            <p className="eyebrow">Compromissos</p><h2>Como a Lever trabalha</h2>
            <div className="grid two">
              {compromissos.map((c) => <article key={c.t} className="pledge"><h3>{c.t}</h3><p>{c.d}</p></article>)}
            </div>
          </div>
        </section>

        <section id="duvidas" className="dark rv">
          <div className="wrap narrow">
            <p className="eyebrow">Dúvidas</p><h2>Perguntas frequentes</h2>
            {faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </section>

        <section id="contato" className="dark alt cta rv">
          <div className="wrap">
            <img className="cta-m" src="/lever.png" alt="" width="150" height="181" />
            <p className="eyebrow">Contato</p>
            <h2>Pronto para decolar?</h2>
            <p className="sub">Conte o que hoje toma tempo no seu negócio. A resposta vem de quem vai construir.</p>
            <a className="btn" href={WHATSAPP}>Chamar no WhatsApp</a>
            <div className="contacts">
              {contatos.map((c) => (
                <a key={c.t} className={`contact ${c.c}`} href={c.h} target={c.c === "ml" ? undefined : "_blank"} rel="noopener noreferrer">
                  <span className="ico">{c.i}</span>
                  <span><b>{c.t}</b><small>{c.v}</small></span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <div className="fbrand">
            <span className="brand"><img src="/lever-head.png" alt="" width="30" height="35" />LEVER</span>
            <p>Sites e sistemas sob medida para o seu negócio.</p>
          </div>
          <div className="fsocial">
            <a href="https://instagram.com/lever.dev" aria-label="Instagram" target="_blank" rel="noopener noreferrer">{IG}</a>
            <a href="mailto:leverdev7@gmail.com" aria-label="E-mail">{MAIL}</a>
            <a href={WHATSAPP} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">{WA}</a>
          </div>
        </div>
        <div className="wrap copy">© 2026 Lever. Todos os direitos reservados.</div>
      </footer>
    </>
  );
}
