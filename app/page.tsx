const WHATSAPP =
  "https://wa.me/5583988195457?text=" +
  encodeURIComponent("Olá! Vim pelo site da Lever e quero conversar sobre um projeto.");

const servicos = [
  { t: "Sites que passam confiança", d: "Seu negócio no Google e no celular do cliente, com a sua cara e o seu domínio." },
  { t: "Agendamento online", d: "O cliente escolhe serviço, dia e horário sozinho. Você só abre a agenda do dia." },
  { t: "Sistemas sob medida", d: "Painéis e controles feitos em volta de como o seu negócio já funciona." },
];

const passos = [
  { t: "Conversa", d: "Você conta o que toma tempo no seu dia. Eu entendo o que resolver primeiro.", r: "Uma proposta com escopo e valor fechados" },
  { t: "Protótipo", d: "Você vê as telas antes de eu escrever o código.", r: "Telas aprovadas por você" },
  { t: "Construção", d: "Eu faço, testo e reviso a segurança.", r: "Sistema funcionando, não só bonito" },
  { t: "Entrega e suporte", d: "Eu publico, te ensino a usar e continuo disponível.", r: "Atendimento direto pelo WhatsApp" },
];

const combinados = [
  "Os dados do seu negócio são seus.",
  "O domínio fica no seu nome.",
  "Você pode revogar o meu acesso quando quiser.",
  "O valor é fechado antes de começar. Sem surpresa.",
];

const faq = [
  { q: "Quanto custa?", a: "Depende do que você precisa. A gente conversa primeiro e você recebe o valor fechado antes de começar." },
  { q: "Em quanto tempo fica pronto?", a: "Depende do tamanho do projeto. O prazo vem combinado na proposta, antes de começar." },
  { q: "E se eu precisar de ajuda depois?", a: "Você continua falando direto comigo pelo WhatsApp. O suporte é combinado na proposta." },
  { q: "De quem é o código?", a: "Os dados e o domínio são sempre seus. Sobre o código, deixamos combinado em contrato." },
];

export default function Home() {
  return (
    <>
      <header className="bar">
        <span className="logo">lever<i>.dev</i></span>
        <a className="btn small" href={WHATSAPP}>Falar no WhatsApp</a>
      </header>

      <main>
        <section className="hero">
          <p className="tag">Sites e sistemas para negócios locais</p>
          <h1>Seu negócio no celular do cliente, sem complicação.</h1>
          <p className="lead">
            A Lever cria o site e o sistema de agendamento do seu negócio. Você conversa direto com quem constrói.
          </p>
          <a className="btn" href={WHATSAPP}>Chamar no WhatsApp</a>
        </section>

        <section>
          <h2>O que a Lever faz</h2>
          <div className="grid">
            {servicos.map((s) => (
              <article key={s.t} className="card"><h3>{s.t}</h3><p>{s.d}</p></article>
            ))}
          </div>
        </section>

        <section>
          <h2>Como funciona</h2>
          <ol className="steps">
            {passos.map((p, i) => (
              <li key={p.t}>
                <span className="n">{i + 1}</span>
                <div><h3>{p.t}</h3><p>{p.d}</p><small>Você recebe: {p.r}</small></div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Combinados</h2>
          <ul className="checks">{combinados.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>

        <section>
          <h2>Perguntas frequentes</h2>
          {faq.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </section>

        <section className="cta">
          <h2>Vamos conversar sobre o seu negócio?</h2>
          <p>Conte o que hoje toma tempo. A resposta vem de quem vai construir.</p>
          <a className="btn" href={WHATSAPP}>Chamar no WhatsApp</a>
          <p><a href="https://instagram.com/lever.dev">@lever.dev no Instagram</a></p>
        </section>
      </main>

      <footer>© 2026 Lever</footer>
    </>
  );
}
