'use client'

import { useInViewReveal } from "@/hooks/useAnimation";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Heart, Code, Rocket, Users } from "lucide-react";

interface SobreClientProps {
  portraitUrl: string;
  musicUrl: string;
}

export function SobreClient({ portraitUrl, musicUrl }: SobreClientProps) {
  const section1Ref = useInViewReveal<HTMLDivElement>();
  const section2Ref = useInViewReveal<HTMLDivElement>();
  const section3Ref = useInViewReveal<HTMLDivElement>();

  return (
    <div style={{ width: "100%" }}>
      {/* Page Header */}
      <section className="ed-page-header">
        <div className="ed-container">
          <span className="ed-eyebrow">Biografia &amp; Propósito</span>
          <h1 className="ed-display-h1" style={{ marginTop: "0.55rem" }}>
            Sobre <span className="ed-hero-accent">Mim</span>
          </h1>
          <p className="ed-lead" style={{ marginTop: "0.85rem", maxWidth: "40rem" }}>
            Conheça mais sobre minha história, paixões e projetos
          </p>
        </div>
      </section>

      {/* Minha História */}
      <section className="ed-band ed-band--ivory">
        <div className="ed-container">
          <div
            ref={section1Ref}
            className="ed-reveal"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "clamp(2rem, 5vw, 4.5rem)",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                <div className="ed-contact-icon">
                  <Code size={20} />
                </div>
                <h2 className="ed-display-h3">Minha Jornada</h2>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  color: "var(--ink-body)",
                  lineHeight: 1.72,
                }}
              >
                <p>
                  Minha paixão por tecnologia começou ainda na infância, quando observava
                  meu tio mexendo em uma tela preta com várias letrinhas coloridas. Não
                  sabia oque era, mas aquilo me fascinava. Essa vivência sempre me deu
                  curiosidade pra entender como as coisas funcionavam por trás das telas.
                  Anos depois, essa curiosidade me levou a cursar o{" "}
                  <b>técnico em informática</b> ainda no ensino médio pelo <b>IFPE</b>,
                  onde dei meus primeiros passos na programação e na área de tecnologia
                  como um todo.
                </p>
                <p>
                  Ao longo do curso, tive oportunidade de conhecer diversas áreas da
                  tecnologia, além de me engajar em projetos variados, desde palestras que
                  ministrei, até projetos de <b>pesquisa e extensão</b>. minha conclusão do
                  curso técnico foi através de um projeto que une tanto a tecnologia como{" "}
                  <b>arte e cultura</b>, que é outro campo onde pertenço e atuo. Esse
                  projeto onde apliquei meus conhecimentos foi aprovado em um edital de
                  fomento que permitiu finalizar o primeiro MVP e me deu base para fundar
                  minha startup, a <b>Social Tech PE na Arte</b>.
                </p>
                <p>
                  Após minha conclusão do técnico, decidi aprofundar ainda mais meus
                  conhecimentos e habilidades ingressando no curso{" "}
                  <b>técnologo em Análise e Desenvolvimento de Sistemas</b> também no{" "}
                  <b>IFPE</b>, onde me encontro na metade da graduação.
                </p>
                <p>
                  Durante o primeiro período da graduação, consegui meu primeiro estágio
                  como <b>DevOps Engineer</b> na <b>Sauter Digital</b>, atuando ativamente
                  em diversos projetos e clientes com infraestrutura em nuvem nos
                  ambientes <b>GCP</b> e <b>AWS</b>, <b>Kubernetes</b>,{" "}
                  <b>monitoramento</b>, <b>automação de pipelines</b> além de projetos
                  internos com <b>React</b>.
                </p>
                <p>
                  Hoje, como Engenheiro de Software Full Stack, combino{" "}
                  <b>conhecimento técnico</b>, <b>experiência</b> e{" "}
                  <b>habilidades de comunicação</b> para entregar soluções ponta a ponta
                  que realmente fazem diferença na vida das pessoas.
                </p>
              </div>
            </div>

            <div
              style={{
                borderRadius: "var(--radius-frame)",
                overflow: "hidden",
                border: "1px solid var(--line-subtle)",
                backgroundColor: "var(--surface-pure)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <ImageWithFallback
                src={portraitUrl}
                alt="João Revoredo"
                style={{ width: "100%", height: "auto", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Meus Valores */}
      <section className="ed-band ed-band--sage">
        <div className="ed-container">
          <div ref={section2Ref} className="ed-reveal">
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "2rem" }}>
              <div className="ed-contact-icon" style={{ backgroundColor: "var(--surface-pure)" }}>
                <Heart size={20} />
              </div>
              <div>
                <span className="ed-eyebrow">Princípios</span>
                <h2 className="ed-display-h2">Meus Valores</h2>
              </div>
            </div>

            <div className="ed-values-grid">
              <div className="ed-value-card">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div className="ed-contact-icon">
                    <Rocket size={20} />
                  </div>
                  <span className="ed-exp-index">01</span>
                </div>
                <h3 className="ed-display-h3">Inovação</h3>
                <p style={{ color: "var(--ink-body)", lineHeight: 1.65 }}>
                  Busco constantemente boas tecnologias e abordagens sólidas para resolver
                  problemas de forma produtiva e eficiente.
                </p>
              </div>

              <div className="ed-value-card">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div className="ed-contact-icon">
                    <Code size={20} />
                  </div>
                  <span className="ed-exp-index">02</span>
                </div>
                <h3 className="ed-display-h3">Qualidade</h3>
                <p style={{ color: "var(--ink-body)", lineHeight: 1.65 }}>
                  Código limpo, bem documentado e testado é a base de qualquer projeto de
                  sucesso.
                </p>
              </div>

              <div className="ed-value-card">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div className="ed-contact-icon">
                    <Users size={20} />
                  </div>
                  <span className="ed-exp-index">03</span>
                </div>
                <h3 className="ed-display-h3">Serviço</h3>
                <p style={{ color: "var(--ink-body)", lineHeight: 1.65 }}>
                  Acredito que eficiência, comunicação aberta e profissionalismo são
                  essenciais para o sucesso de qualquer projeto.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fora do Código */}
      <section className="ed-band ed-band--forest">
        <div className="ed-container">
          <div
            ref={section3Ref}
            className="ed-reveal"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "clamp(2rem, 5vw, 4.5rem)",
              alignItems: "center",
            }}
          >
            <div
              style={{
                borderRadius: "var(--radius-frame)",
                overflow: "hidden",
                border: "1px solid var(--line-on-dark)",
                boxShadow: "var(--shadow-float)",
              }}
            >
              <ImageWithFallback
                src={musicUrl}
                alt="João Revoredo cantando no palco"
                style={{ width: "100%", height: "auto", objectFit: "cover" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <span className="ed-eyebrow ed-eyebrow--light">Arte, Música &amp; Cultura</span>
              <h2 className="ed-display-h2" style={{ color: "var(--surface-ivory)" }}>
                Fora do Código
              </h2>
              <p style={{ color: "rgba(246, 244, 238, 0.86)", lineHeight: 1.72 }}>
                Quando não estou desenvolvendo, me mantenho ativo em atividades culturais e
                artísticas. Toco violão, percussão e canto, participando de eventos,
                projetos e produções de arte e cultura como um todo. Mas atuo sempre
                tentando unir as duas paixões, tecnologia e arte, buscando inovar e criar
                novas experiências.
              </p>
              <p style={{ color: "rgba(246, 244, 238, 0.86)", lineHeight: 1.72 }}>
                Também sou apaixonado por esportes e jogos, que me ajudam a relaxar e
                recarregar as energias para novos desafios.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
