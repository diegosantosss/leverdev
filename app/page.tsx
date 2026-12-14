import Motion from "./Motion";

const WHATSAPP =
  "https://wa.me/5583988195457?text=" +
  encodeURIComponent("Olá! Vim pelo site da Lever e quero conversar sobre um projeto.");

const menu = [
  ["servicos", "Serviços"],
  ["como-funciona", "Como funciona"],
  ["trabalhos", "Trabalhos"],
  ["compromissos", "Compromissos"],
  ["duvidas", "Dúvidas"],
];

const servicos = [
  { t: "Sites profissionais", d: "Presença digital com a identidade do seu negócio, domínio próprio e carregamento rápido no celular." },
  { t: "Agendamento online", d: "O cliente escolhe serviço, dia e horário sozinho. Você acompanha a agenda em um painel simples." },
  { t: "Sistemas sob medida", d: "Painéis e controles desenvolvidos em torno de como o seu negócio já funciona." },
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
                A Lever desenvolve sites e sistemas de agendamento para negócios locais, do diagnóstico ao suporte, com acompanhamento direto de quem constrói.
              </p>
              <a className="btn" href={WHATSAPP}>Chamar no WhatsApp</a>
            </div>
            <div className="orb"><span className="ring" /><img src="/rocket.png" alt="Foguete da Lever" width="460" height="387" /></div>
          </div>
        </section>

        <section id="servicos" className="dark alt rv">
          <div className="wrap">
            <p className="eyebrow">Serviços</p><h2>O que a Lever faz</h2>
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
            <h2>Pronto para decolar?</h2>
            <p>Conte o que hoje toma tempo no seu negócio. A resposta vem de quem vai construir.</p>
            <a className="btn" href={WHATSAPP}>Chamar no WhatsApp</a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span className="brand"><img src="/rocket.png" alt="" width="34" height="29" />LEVER</span>
          <span>Sites e sistemas sob medida</span>
          <a href="https://instagram.com/lever.dev">@lever.dev</a>
          <span>© 2026 Lever</span>
        </div>
      </footer>
    </>
  );
}
