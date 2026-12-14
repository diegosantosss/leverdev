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
  { t: "Landing pages", d: "Uma página objetiva que apresenta o seu negócio e leva o cliente direto ao seu WhatsApp." },
  { t: "Sites profissionais", d: "Site completo com a sua identidade, domínio próprio e carregamento rápido no celular." },
  { t: "Sistemas completos", d: "Gestão, painéis e controles internos, desenvolvidos em torno de como o seu negócio já funciona." },
  { t: "Aplicativos e agendamento online", d: "O seu cliente agenda sozinho pelo celular, e você acompanha tudo em um painel simples." },
];

const passos = [
  { t: "Conversa", d: "Entendo o seu negócio e o que hoje toma o seu tempo.", r: "Proposta com escopo e valor fechados" },
  { t: "Protótipo", d: "Em reunião, mostro as telas funcionando para você mexer e opinar antes de qualquer código.", r: "Telas aprovadas por você" },
  { t: "Construção", d: "Desenvolvimento com testes e revisão de segurança.", r: "Sistema funcionando de verdade" },
  { t: "Entrega e suporte", d: "Publico, treino você no uso e sigo disponível.", r: "Atendimento direto pelo WhatsApp" },
];

const trabalhos = [
  { t: "Metalúrgica Ferrofort", d: "Vitrine dos trabalhos em metal da Ferrofort, feita para o link do Instagram. Quem vê o serviço chama direto." },
  { t: "Site de evento com pagamento", d: "Convite online com confirmação de presença e pagamento pelo celular, sem planilha e sem troca de mensagens." },
  { t: "Zêlo Desapego", d: "Loja de desapego pensada para o celular, com produtos à vista e contato direto com a vendedora.", u: "https://zeledesapego.com.br" },
];

const compromissos = [
  { t: "Dados e domínio são seus", d: "Tudo fica no seu nome. Você revoga o meu acesso quando quiser." },
  { t: "Sem ficar preso a ninguém", d: "Se um dia quiser trocar de profissional, o seu site e o seu sistema continuam funcionando." },
  { t: "Segurança em cada entrega", d: "Antes de publicar, reviso acessos, senhas e a proteção dos dados dos seus clientes, com atenção à LGPD." },
  { t: "Testado antes de ir ao ar", d: "Cada funcionalidade passa por testes antes da entrega, e não depois." },
  { t: "Valor fechado", d: "Você sabe quanto vai pagar antes de começar. Sem surpresa no meio do caminho." },
  { t: "Atendimento direto", d: "Quem fala com você é quem constrói, pelo WhatsApp, sem intermediários." },
];

const faq = [
  { q: "Quanto custa?", a: "O valor é fechado antes de começar, depois de uma conversa sobre o que você precisa. A proposta traz o preço e tudo o que está incluso." },
  { q: "Em quanto tempo fica pronto?", a: "O prazo vem combinado na proposta. Um site simples sai rápido, e sistemas maiores são entregues em etapas, para você acompanhar cada uma." },
  { q: "Vocês fazem aplicativo?", a: "Fazemos. O aplicativo ganha um ícone na tela inicial do celular do cliente e abre como qualquer outro, sem precisar baixar da loja." },
  { q: "Onde o meu site ou sistema fica hospedado?", a: "Em contas no seu nome: domínio, hospedagem e banco de dados. Eu entro como colaborador, e você pode revogar o meu acesso quando quiser." },
  { q: "E se eu precisar de ajuda depois?", a: "Você continua falando direto comigo pelo WhatsApp. O suporte é combinado na proposta." },
  { q: "De quem é o código?", a: "Os dados e o domínio são sempre seus. A propriedade do código fica definida em contrato, antes de começar." },
];

export default function Home() {
  return (
    <>
      <Motion />
      <header className="top">
        <div className="wrap nav">
          <a className="brand" href="#topo"><img src="/rocket.png" alt="" width="40" height="34" />LEVER</a>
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
            <div className="orb"><span className="ring" /><img src="/rocket.png" alt="Foguete da Lever" width="460" height="387" /></div>
          </div>
        </section>

        <section id="servicos" className="dark alt rv">
          <div className="wrap">
            <div className="sechead">
              <div>
                <p className="eyebrow">Serviços</p><h2>O que a Lever faz</h2>
                <p className="secsub">Do site mais simples ao sistema completo. Da ideia ao sistema funcionando. Cada projeto é pensado do zero para a rotina do seu negócio, sem solução pronta e sem enrolação.</p>
              </div>
              <div className="guide">
                <p className="bubble">Oi, eu sou o Lever! Cheguei para alavancar o seu negócio.</p>
                <img src="/lever.png" alt="" width="190" height="230" />
              </div>
            </div>
            <div className="grid four">
              {servicos.map((s) => <article key={s.t} className="card"><h3>{s.t}</h3><p>{s.d}</p></article>)}
            </div>
          </div>
        </section>

        <section id="aplicativo" className="light rv">
          <div className="wrap">
            <p className="eyebrow">Aplicativo</p><h2>O seu negócio no celular dos seus clientes</h2>
            <p className="secsub">Além do site, o seu negócio pode ter um aplicativo com ícone na tela inicial. O cliente agenda, consulta e fala com você sem baixar nada na loja.</p>
            <div className="phones" aria-label="Exemplo de aplicativo no celular">
              <figure className="phone">
                <div className="screen home">
                  <span className="notch" />
                  <div className="icons">
                    <i /><i /><i /><i /><i /><i /><i />
                    <b className="app"><span className="logo">SN</span><em>Seu Negócio</em></b>
                  </div>
                </div>
                <figcaption>1. O ícone do seu negócio na tela inicial</figcaption>
              </figure>
              <svg className="arrow" viewBox="0 0 120 60" aria-hidden="true"><path d="M4 40 C 40 4, 80 4, 112 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 8" /><path d="M100 18 L114 31 L97 38" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <figure className="phone big">
                <div className="screen appui">
                  <span className="notch" />
                  <div className="abar"><span className="logo sm">SN</span><strong>Seu Negócio</strong></div>
                  <p className="ah">Agende o seu horário</p>
                  <div className="opt on"><span>Serviço 1</span><small>40 min</small></div>
                  <div className="opt"><span>Serviço 2</span><small>30 min</small></div>
                  <p className="al">Hoje</p>
                  <div className="chips"><u>09:00</u><u className="on">10:30</u><u>14:00</u><u>16:30</u></div>
                  <div className="appcta">Confirmar agendamento</div>
                  <p className="by"><img src="/rocket.png" alt="" width="14" height="12" />Desenvolvido pela Lever</p>
                </div>
                <figcaption>2. O cliente agenda em poucos toques</figcaption>
              </figure>
            </div>
            <p className="note">Exemplo ilustrativo. O aplicativo leva o nome, a logo e as cores do seu negócio. A Lever desenvolve e fica nos bastidores.</p>
          </div>
        </section>

        <section id="como-funciona" className="dark alt rv">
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
              {trabalhos.map((w) => <article key={w.t} className="card"><span className="pill">No ar</span><h3>{w.t}</h3><p>{w.d}</p>{w.u && <a className="visit" href={w.u} target="_blank" rel="noopener noreferrer">Ver site no ar →</a>}</article>)}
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
            <span className="brand"><img src="/rocket.png" alt="" width="34" height="29" />LEVER</span>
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
