import { carregarCatalogo } from "../../infra/repositorios/catalogo.ts";
import {
  agruparPor,
  lotesDisponiveis,
  quantidadeTotal,
  filtrarDrogas,
  filtrarPostos,
  hojeISO,
} from "../../dominio/index.ts";

const $ = (id) => document.getElementById(id);

const el = {
  status: $("mensagem-status"),
  form: $("form-busca"),
  termo: $("campo-termo"),
  tipo: $("campo-tipo"),
  disponiveis: $("campo-disponiveis"),
  contador: $("contador-resultados"),
  lista: $("lista-resultados"),
  vazia: $("mensagem-vazia"),
  visaoLista: $("visao-lista"),
  visaoDroga: $("visao-droga"),
  visaoPosto: $("visao-posto"),
  detalheDroga: $("detalhe-droga"),
  detalhePosto: $("detalhe-posto"),
};

const estado = {
  drogas: [],
  postos: [],
  drogaPorId: new Map(),
  postoPorId: new Map(),
  lotesPorDroga: new Map(),
  lotesPorPosto: new Map(),
};

const ROTULO_TIPO = { medicamento: "Medicamento", vacina: "Vacina", soro: "Soro" };
const ROTULO_SITUACAO = { disponivel: "Disponível", vencido: "Vencido", esgotado: "Esgotado" };
function esc(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function formatarData(iso) {
  if (!iso) return "sem validade";
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function formatarDataHora(data) {
  return data.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

function pl(n, singular, plural) {
  return `${n} ${n === 1 ? singular : plural}`;
}

const lotesDaDroga = (id) => estado.lotesPorDroga.get(id) ?? [];
const lotesDoPosto = (id) => estado.lotesPorPosto.get(id) ?? [];

function postosComItem(idDroga) {
  return new Set(lotesDisponiveis(lotesDaDroga(idDroga)).map((l) => l.id_posto)).size;
}

function itensNoPosto(idPosto) {
  return new Set(lotesDisponiveis(lotesDoPosto(idPosto)).map((l) => l.id_droga)).size;
}

function cartaoDroga(droga) {
  const qtdPostos = postosComItem(droga.id_droga);
  const disponivel = qtdPostos > 0;

  return `
    <li>
      <a class="cartao" href="#droga-${droga.id_droga}"
         data-status="${disponivel ? "disponivel" : "indisponivel"}">
        <header class="cartao__topo">
          <div>
            <p class="etiqueta">${ROTULO_TIPO[droga.tipo]}</p>
            <h3 class="cartao__titulo">${esc(droga.nome)}</h3>
            <p class="cartao__subtitulo">${esc(droga.resumo)}</p>
          </div>
          <span class="selo ${disponivel ? "selo--disponivel" : "selo--indisponivel"}">
            ${disponivel ? "Disponível" : "Indisponível"}
          </span>
        </header>
        <p class="cartao__info">
          ${disponivel ? `Em ${pl(qtdPostos, "posto", "postos")}` : "Nenhum posto com estoque no momento"}
        </p>
      </a>
    </li>`;
}

function cartaoPosto(posto) {
  return `
    <li>
      <a class="cartao" href="#posto-${posto.id_posto}">
        <header class="cartao__topo">
          <div>
            <p class="etiqueta">Posto</p>
            <h3 class="cartao__titulo">${esc(posto.nome)}</h3>
            <p class="cartao__subtitulo">${esc(posto.enderecoTexto)}</p>
          </div>
        </header>
        <p class="cartao__info">${esc(posto.horario_funcionamento ?? "Horário não informado")}</p>
        <p class="cartao__info">${pl(itensNoPosto(posto.id_posto), "item disponível", "itens disponíveis")}</p>
      </a>
    </li>`;
}

function desenharLista() {
  const buscandoPostos = el.tipo.value === "posto";
  el.disponiveis.disabled = buscandoPostos;

  let cartoes;
  if (buscandoPostos) {
    cartoes = filtrarPostos(estado.postos, el.termo.value).map(cartaoPosto);
  } else {
    let drogas = filtrarDrogas(estado.drogas, el.termo.value, el.tipo.value);
    if (el.disponiveis.checked) {
      drogas = drogas.filter((d) => postosComItem(d.id_droga) > 0);
    }
    cartoes = drogas.map(cartaoDroga);
  }

  el.lista.innerHTML = cartoes.join("");
  el.contador.textContent = pl(cartoes.length, "resultado encontrado", "resultados encontrados");
  el.vazia.hidden = cartoes.length > 0;
}

function desenharDroga(droga) {
  const hoje = hojeISO();
  const porPosto = agruparPor(lotesDaDroga(droga.id_droga), (l) => l.id_posto);

  const blocos = [...porPosto.entries()]
    .map(([idPosto, lotes]) => ({ posto: estado.postoPorId.get(idPosto), lotes, total: quantidadeTotal(lotes) }))
    .filter((b) => b.posto)
    .sort((a, b) => b.total - a.total)
    .map(({ posto, lotes, total }) => {
      const linhasLotes = lotes
        .map((lote) => {
          const situacao = lote.situacao(hoje);
          return `
            <li class="lote" data-situacao="${situacao}">
              <span class="selo ${situacao === "disponivel" ? "selo--disponivel" : "selo--indisponivel"}">
                ${ROTULO_SITUACAO[situacao]}
              </span>
              <span>Lote ${esc(lote.numero_lote)}</span>
              <span>${pl(lote.quantidade_disponivel, "unidade", "unidades")}</span>
              <span>Validade: ${formatarData(lote.validade)}</span>
              <span>Atualizado em ${formatarDataHora(lote.data_atualizacao)}</span>
            </li>`;
        })
        .join("");

      return `
        <li class="posto-bloco">
          <div class="posto-bloco__topo">
            <h4><a href="#posto-${posto.id_posto}">${esc(posto.nome)}</a></h4>
            <span class="selo ${total > 0 ? "selo--disponivel" : "selo--indisponivel"}">
              ${total > 0 ? pl(total, "unidade disponível", "unidades disponíveis") : "Indisponível"}
            </span>
          </div>
          <p class="posto-bloco__endereco">
            ${esc(posto.enderecoTexto)} · ${esc(posto.horario_funcionamento ?? "horário não informado")}
          </p>
          <ul class="lista-lotes">${linhasLotes}</ul>
        </li>`;
    });

  el.detalheDroga.innerHTML = `
    <p class="etiqueta">${ROTULO_TIPO[droga.tipo]}</p>
    <h2>${esc(droga.nome)}</h2>
    ${droga.descricao ? `<p class="detalhe__descricao">${esc(droga.descricao)}</p>` : ""}

    <dl class="detalhe__dados">
      ${droga.detalhes.map((d) => `<div><dt>${esc(d.rotulo)}</dt><dd>${esc(d.valor)}</dd></div>`).join("")}
    </dl>

    <h3>Onde encontrar</h3>
    ${
      blocos.length > 0
        ? `<ul class="lista-postos">${blocos.join("")}</ul>`
        : `<p class="mensagem-vazia">Este item ainda não tem estoque cadastrado em nenhum posto.</p>`
    }`;
}
function desenharPosto(posto) {
  const porDroga = agruparPor(lotesDisponiveis(lotesDoPosto(posto.id_posto)), (l) => l.id_droga);

  const itens = [...porDroga.entries()]
    .map(([idDroga, lotes]) => {
      const droga = estado.drogaPorId.get(idDroga);
      if (!droga) return "";
      return `
        <li>
          <a class="item-link" href="#droga-${idDroga}">
            <strong>${esc(droga.nome)}</strong>
            <span>${ROTULO_TIPO[droga.tipo]} · ${esc(droga.resumo)}</span>
            <span>${pl(quantidadeTotal(lotes), "unidade", "unidades")}</span>
          </a>
        </li>`;
    })
    .join("");

  const telefones = posto.telefones
    .map((t) => `<li>${esc(t.tipo)}: ${esc(t.formatado)}</li>`)
    .join("");

  el.detalhePosto.innerHTML = `
    <p class="etiqueta">Posto</p>
    <h2>${esc(posto.nome)}</h2>

    <dl class="detalhe__dados">
      <div><dt>Endereço</dt><dd>${esc(posto.enderecoTexto)}</dd></div>
      ${posto.endereco ? `<div><dt>CEP</dt><dd>${posto.endereco.cepFormatado}</dd></div>` : ""}
      <div><dt>Horário de funcionamento</dt><dd>${esc(posto.horario_funcionamento ?? "Não informado")}</dd></div>
    </dl>

    ${telefones ? `<h3>Telefones</h3><ul class="lista-telefones">${telefones}</ul>` : ""}

    <h3>Disponível neste posto</h3>
    ${
      itens
        ? `<ul class="lista-itens">${itens}</ul>`
        : `<p class="mensagem-vazia">Nenhum item disponível neste posto no momento.</p>`
    }`;
}

function mostrarVisao(nome) {
  el.visaoLista.hidden = nome !== "lista";
  el.visaoDroga.hidden = nome !== "droga";
  el.visaoPosto.hidden = nome !== "posto";
}

function rotear() {
  const [tipo, id] = location.hash.replace("#", "").split("-");
  const numero = Number(id);

  if (tipo === "droga" && estado.drogaPorId.has(numero)) {
    desenharDroga(estado.drogaPorId.get(numero));
    mostrarVisao("droga");
  } else if (tipo === "posto" && estado.postoPorId.has(numero)) {
    desenharPosto(estado.postoPorId.get(numero));
    mostrarVisao("posto");
  } else {
    mostrarVisao("lista");
  }
  window.scrollTo(0, 0);
}

function aoBuscar() {
  desenharLista();
  if (location.hash.startsWith("#droga-") || location.hash.startsWith("#posto-")) {
    location.hash = "#lista";
  }
}

el.form.addEventListener("submit", (e) => {
  e.preventDefault();
  aoBuscar();
});
el.termo.addEventListener("input", aoBuscar);
el.tipo.addEventListener("change", aoBuscar);
el.disponiveis.addEventListener("change", aoBuscar);
el.form.addEventListener("reset", () => setTimeout(aoBuscar, 0));
window.addEventListener("hashchange", rotear);

async function iniciar() {
  try {
    const catalogo = await carregarCatalogo();

    estado.drogas = catalogo.drogas;
    estado.postos = catalogo.postos;
    estado.drogaPorId = new Map(catalogo.drogas.map((d) => [d.id_droga, d]));
    estado.postoPorId = new Map(catalogo.postos.map((p) => [p.id_posto, p]));
    estado.lotesPorDroga = agruparPor(catalogo.estoques, (l) => l.id_droga);
    estado.lotesPorPosto = agruparPor(catalogo.estoques, (l) => l.id_posto);

    el.status.hidden = true;
    desenharLista();
    rotear();
  } catch (erro) {
    console.error(erro);
    el.status.textContent = "Não foi possível carregar os dados. Tente novamente em instantes.";
    el.status.dataset.tipo = "erro";
  }
}

iniciar();