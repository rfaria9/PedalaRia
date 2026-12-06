import { useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import { useAuth } from "../context/useAuth.js";
import { useDados } from "../hooks/useDados.js";
import {
  buscarServicos,
  buscarMarcacoesDoDia,
  criarMarcacao,
} from "../services/oficina.js";
import "../components/oficina.css";

// Horas de início: 9-12 e 14-19, de hora a hora
const HORAS = [9, 10, 11, 14, 15, 16, 17, 18];

function textoHora(h) {
  const dois = (n) => String(n).padStart(2, "0");
  return `${dois(h)}:00 – ${dois(h + 1)}:00`;
}

// Data de hoje no formato do <input type="date"> (yyyy-mm-dd), na hora local
function hoje() {
  const d = new Date();
  const dois = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
}

function Marcacoes() {
  const { cliente, abrirModal } = useAuth();
  const [params] = useSearchParams();

  const [servicoId, setServicoId] = useState(params.get("servico") ?? "");
  const [data, setData] = useState(hoje);
  const [hora, setHora] = useState(null);
  const [descricao, setDescricao] = useState("");
  const [versao, setVersao] = useState(0); // muda depois de marcar, para voltar a pedir os horários
  const [erro, setErro] = useState("");
  const [aEnviar, setAEnviar] = useState(false);
  const [feita, setFeita] = useState(null);

  const { dados: servicos } = useDados(buscarServicos, "servicos");

  // horários já ocupados nesse dia
  const buscarDia = useCallback(
    () => (data ? buscarMarcacoesDoDia(data) : Promise.resolve([])),
    [data],
  );
  const { dados: doDia, falhou: falhouDia } = useDados(
    buscarDia,
    `${data}|${versao}`,
  );

  const ocupadas = new Set((doDia ?? []).map((m) => m.hora));
  const agora = new Date();
  const ePassado = (h) => data === hoje() && h <= agora.getHours();

  function escolherData(valor) {
    setData(valor);
    setHora(null);
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErro("");

    if (!cliente) return abrirModal("entrar");
    if (!servicoId) return setErro("Escolhe um serviço.");
    if (!data) return setErro("Escolhe uma data.");
    if (hora === null) return setErro("Escolhe um horário.");

    const servico = servicos.find((s) => String(s.id) === String(servicoId));

    setAEnviar(true);
    try {
      const criada = await criarMarcacao({
        clienteId: cliente.id,
        servicoId: servico.id,
        servicoNome: servico.nome,
        data,
        hora,
        descricao: descricao.trim(),
      });
      setFeita({ ...criada, servicoNome: servico.nome });
      setVersao(versao + 1);
    } catch (e) {
      setErro(
        e instanceof TypeError
          ? "Não foi possível ligar ao servidor. O json-server está ligado?"
          : e.message,
      );
      setVersao(versao + 1);
      setHora(null);
    } finally {
      setAEnviar(false);
    }
  }

  function novaMarcacao() {
    setFeita(null);
    setHora(null);
    setDescricao("");
    setServicoId("");
  }

  if (feita) {
    return (
      <>
        <Navbar />
        <main className="pagina pagina--larga">
          <p className="pagina__categoria">Oficina</p>
          <h1 className="pagina__titulo">Marcação registada</h1>
          <hr className="pagina__linha" />
          <ul className="marcacao__resumo">
            <li>
              <span>Serviço</span> {feita.servicoNome}
            </li>
            <li>
              <span>Data</span>{" "}
              {new Date(`${feita.data}T00:00`).toLocaleDateString("pt-PT")}
            </li>
            <li>
              <span>Horário</span> {textoHora(feita.hora)}
            </li>
            {feita.descricao && (
              <li>
                <span>Descrição</span> {feita.descricao}
              </li>
            )}
          </ul>
          <button className="marcacao__enviar" onClick={novaMarcacao}>
            Fazer outra marcação
          </button>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pagina pagina--larga">
        <p className="pagina__categoria">Oficina</p>
        <h1 className="pagina__titulo">Marcações</h1>
        <hr className="pagina__linha" />

        <form className="marcacao" onSubmit={enviar}>
          <label className="marcacao__campo">
            <span>Serviço</span>
            <select
              value={servicoId}
              onChange={(e) => setServicoId(e.target.value)}
              required
            >
              <option value="">Escolhe um serviço...</option>
              {(servicos ?? []).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nome}
                </option>
              ))}
            </select>
          </label>

          <label className="marcacao__campo">
            <span>Descrição detalhada do serviço (opcional)</span>
            <textarea
              rows={4}
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Ex.: a corrente salta na 3.ª mudança..."
            />
          </label>

          <label className="marcacao__campo marcacao__campo--data">
            <span>Data</span>
            <input
              type="date"
              value={data}
              min={hoje()}
              onChange={(e) => escolherData(e.target.value)}
              required
            />
          </label>

          <fieldset className="marcacao__horarios">
            <legend>Horário</legend>
            <div className="horarios">
              {HORAS.map((h) => {
                const indisponivel = ocupadas.has(h) || ePassado(h);
                return (
                  <button
                    key={h}
                    type="button"
                    className={
                      h === hora ? "horario horario--ativo" : "horario"
                    }
                    disabled={indisponivel}
                    aria-pressed={h === hora}
                    onClick={() => setHora(h)}
                  >
                    {textoHora(h)}
                    {indisponivel && (
                      <small>
                        {ocupadas.has(h) ? "Indisponível" : "Indisponível"}
                      </small>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="marcacao__nota">Manhã: 9h–12h · Tarde: 14h–19h.</p>
            {falhouDia && (
              <p className="modal__erro">
                Não foi possível ver os horários. O json-server está ligado?
              </p>
            )}
          </fieldset>

          {erro && (
            <p className="modal__erro" role="alert">
              {erro}
            </p>
          )}

          <button type="submit" className="marcacao__enviar" disabled={aEnviar}>
            {aEnviar
              ? "A marcar..."
              : cliente
                ? "Confirmar marcação"
                : "Entrar para marcar"}
          </button>
        </form>
      </main>
    </>
  );
}

export default Marcacoes;
