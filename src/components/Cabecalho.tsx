import type { CSSProperties } from "react";

interface CabecalhoProps {
  feitos: number;
  total: number;
}

function Cabecalho({ feitos, total }: CabecalhoProps) {
  const porcentagem = total === 0 ? 0 : Math.round((feitos / total) * 100);
  const data = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  let mensagem = "Adicione seu primeiro hábito para começar.";
  if (total > 0 && feitos === total) {
    mensagem = "Tudo feito por hoje. Bom trabalho!";
  } else if (total > 0) {
    mensagem = `Faltam ${total - feitos} para fechar o dia.`;
  }

  return (
    <header className="cabecalho">
      <div className="cabecalho-decoracao cabecalho-decoracao-esquerda" />
      <div className="cabecalho-decoracao cabecalho-decoracao-direita" />

      <div className="cabecalho-conteudo">
        <p className="cabecalho-data">{data}</p>
        <div className="cabecalho-titulo">
          <div className="cabecalho-marca" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M6 12.5l3.5 3.5L18 7" />
            </svg>
          </div>
          <h1>For Good</h1>
        </div>
        <p className="cabecalho-mensagem">{mensagem}</p>
      </div>

      <div className="cabecalho-progresso">
        <div
          className="cabecalho-circulo"
          style={{ "--progresso": `${porcentagem * 3.6}deg` } as CSSProperties}
          role="progressbar"
          aria-label="Progresso dos hábitos"
          aria-valuenow={porcentagem}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="cabecalho-circulo-interno">
            <strong>{porcentagem}%</strong>
            <span>concluído</span>
          </div>
        </div>
        <div className="cabecalho-contagem">
          <strong>{feitos}</strong>
          <span>de {total} hábitos</span>
          <div
            className="cabecalho-barra"
            aria-hidden="true"
          />
        </div>
      </div>
    </header>
  );
}

export default Cabecalho;