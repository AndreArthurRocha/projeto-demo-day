const SUPABASE_URL = "https://xcpbplrcmhvyiypvqsac.supabase.co";
const SUPABASE_KEY = "sb_publishable_JPvbPIGBYm3Tu7Jcx-P6uA_rsEAnpHa";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const menuItems = document.querySelectorAll(".menu-item");
const menuLinks = document.querySelectorAll(".menu-item a");
const panels = document.querySelectorAll(".tab-panel");

const usuarioNomeEl = document.getElementById("usuario-nome");
const usuarioDetalhesEl = document.getElementById("usuario-detalhes");
const statusEl = document.getElementById("dashboard-status");
const btnSair = document.getElementById("btn-sair");

const listaConsultasEl = document.getElementById("lista-consultas");
const tabelaVacinasEl = document.getElementById("tabela-vacinas-corpo");
const tabelaAlergiasEl = document.getElementById("tabela-alergias-corpo");

const btnToggleAlergia = document.getElementById("btn-toggle-alergia");
const btnCancelarAlergia = document.getElementById("btn-cancelar-alergia");
const formAlergia = document.getElementById("form-alergia");
const alergiaFeedbackEl = document.getElementById("alergia-feedback");

let usuarioAtual = null;

function setStatus(mensagem = "", isErro = false) {
  if (!statusEl) return;
  statusEl.textContent = mensagem;
  statusEl.classList.toggle("is-error", isErro);
  statusEl.hidden = !mensagem;
}

function formatarData(valorData) {
  if (!valorData) return "—";
  const data = new Date(valorData);
  if (Number.isNaN(data.getTime())) return String(valorData);
  return data.toLocaleDateString("pt-BR");
}

function calcularIdade(dataNascimento) {
  if (!dataNascimento) return null;
  const nascimento = new Date(dataNascimento);
  if (Number.isNaN(nascimento.getTime())) return null;

  const hoje = new Date();
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const diferencaMes = hoje.getMonth() - nascimento.getMonth();

  if (diferencaMes < 0 || (diferencaMes === 0 && hoje.getDate() < nascimento.getDate())) {
    idade -= 1;
  }

  return idade;
}

function formatarSexo(sexo) {
  if (!sexo) return "";
  const normalizado = String(sexo).trim().toLowerCase();
  if (normalizado === "m" || normalizado === "masculino") return "Masculino";
  if (normalizado === "f" || normalizado === "feminino") return "Feminino";
  return sexo;
}

function renderizarPerfil(perfil) {
  if (!perfil) {
    usuarioNomeEl.textContent = "—";
    usuarioDetalhesEl.textContent = "";
    return;
  }

  const nome = perfil.nome || "—";
  const sexoFormatado = formatarSexo(perfil.sexo);
  const idade = calcularIdade(perfil.data_nascimento);

  usuarioNomeEl.textContent = nome;

  const partes = [];
  if (sexoFormatado) partes.push(sexoFormatado);
  if (idade !== null) partes.push(`${idade} ${idade === 1 ? "ano" : "anos"}.`);

  usuarioDetalhesEl.textContent = partes.join(", ");
}

function renderizarConsultas(consultas) {
  listaConsultasEl.innerHTML = "";

  if (!consultas || consultas.length === 0) {
    listaConsultasEl.innerHTML = `<p class="empty-state">Nenhuma consulta agendada encontrada.</p>`;
    return;
  }

  consultas.forEach((consulta) => {
    const card = document.createElement("article");
    card.className = "card consulta-card";

    const titulo = document.createElement("h2");
    titulo.className = "card-title";
    const dataFormatada = formatarData(consulta.data_consulta);
    titulo.textContent = `${consulta.tipo || "Consulta"} — ${dataFormatada}`;

    const medico = document.createElement("p");
    medico.className = "card-text";
    medico.textContent = `Médico: ${consulta.medico || "Não informado"}`;

    const local = document.createElement("p");
    local.className = "card-text";
    local.textContent = `Local: ${consulta.local || "Não informado"}`;

    card.append(titulo, medico, local);
    listaConsultasEl.appendChild(card);
  });
}

function renderizarVacinas(vacinas) {
  tabelaVacinasEl.innerHTML = "";

  if (!vacinas || vacinas.length === 0) {
    tabelaVacinasEl.innerHTML = `
      <tr>
        <td colspan="6" class="empty-cell">Nenhuma vacina registrada.</td>
      </tr>
    `;
    return;
  }

  vacinas.forEach((vacina) => {
    const tr = document.createElement("tr");

    const campos = [
      vacina.nome || "—",
      vacina.dose_aplicada || "—",
      vacina.posto || "—",
      vacina.medico || "—",
      formatarData(vacina.data_aplicacao),
      formatarData(vacina.data_proxima)
    ];

    campos.forEach((valor) => {
      const td = document.createElement("td");
      td.textContent = valor;
      tr.appendChild(td);
    });

    tabelaVacinasEl.appendChild(tr);
  });
}

function criarLinhaAlergia(alergia) {
  const tr = document.createElement("tr");

  const tdNome = document.createElement("td");
  const nomeSpan = document.createElement("span");
  nomeSpan.className = "alergia-nome";
  nomeSpan.textContent = alergia.nome || "—";
  tdNome.appendChild(nomeSpan);

  if (alergia.descricao) {
    const descSpan = document.createElement("small");
    descSpan.className = "alergia-descricao";
    descSpan.textContent = alergia.descricao;
    tdNome.appendChild(descSpan);
  }

  const tdTipo = document.createElement("td");
  tdTipo.textContent = alergia.tipo || "—";

  const tdGravidade = document.createElement("td");
  const badge = document.createElement("span");
  const gravidade = alergia.gravidade || "—";
  const gravidadeSlug = gravidade.toLowerCase();
  badge.className = `badge badge-${gravidadeSlug}`;
  badge.textContent = gravidade;
  tdGravidade.appendChild(badge);

  tr.append(tdNome, tdTipo, tdGravidade);
  return tr;
}

function renderizarAlergias(alergias) {
  tabelaAlergiasEl.innerHTML = "";

  if (!alergias || alergias.length === 0) {
    tabelaAlergiasEl.innerHTML = `
      <tr>
        <td colspan="3" class="empty-cell">Nenhuma alergia registrada.</td>
      </tr>
    `;
    return;
  }

  alergias.forEach((alergia) => {
    tabelaAlergiasEl.appendChild(criarLinhaAlergia(alergia));
  });
}

async function obterUsuarioAutenticado() {
  const { data, error } = await db.auth.getUser();
  if (error || !data?.user) {
    return null;
  }
  return data.user;
}

async function carregarDadosDashboard() {
  setStatus("");

  const authUser = await obterUsuarioAutenticado();

  // Sem usuário logado: mantém o dashboard visível com campos em branco
  if (!authUser) {
    renderizarPerfil(null);
    renderizarConsultas([]);
    renderizarVacinas([]);
    renderizarAlergias([]);
    return;
  }

  const { data: perfil, error: erroPerfil } = await db
    .from("usuarios")
    .select("id, nome, sexo, data_nascimento")
    .eq("id", authUser.id)
    .single();

  if (erroPerfil || !perfil) {
    console.error("Erro ao carregar perfil:", erroPerfil);
    renderizarPerfil(null);
    renderizarConsultas([]);
    renderizarVacinas([]);
    renderizarAlergias([]);
    return;
  }

  usuarioAtual = perfil;
  renderizarPerfil(perfil);

  const [resConsultas, resVacinas, resAlergias] = await Promise.all([
    db
      .from("consultas")
      .select("id, tipo, data_consulta, medico, local")
      .eq("usuario_id", perfil.id)
      .order("data_consulta", { ascending: true }),
    db
      .from("vacinas")
      .select("id, nome, dose_aplicada, posto, medico, data_aplicacao, data_proxima")
      .eq("usuario_id", perfil.id)
      .order("data_aplicacao", { ascending: false }),
    db
      .from("alergias")
      .select("id, nome, tipo, gravidade, descricao")
      .eq("usuario_id", perfil.id)
      .order("id", { ascending: false })
  ]);

  if (resConsultas.error || resVacinas.error || resAlergias.error) {
    console.error("Erros ao carregar registros:", {
      consultas: resConsultas.error,
      vacinas: resVacinas.error,
      alergias: resAlergias.error
    });
    setStatus("Alguns registros não puderam ser carregados.", true);
  }

  renderizarConsultas(resConsultas.data || []);
  renderizarVacinas(resVacinas.data || []);
  renderizarAlergias(resAlergias.data || []);
}

// Troca de abas do menu lateral
menuLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const targetId = link.dataset.target;
    const targetPanel = document.getElementById(targetId);
    if (!targetPanel) return;

    menuItems.forEach((item) => {
      item.classList.remove("active");
      const itemLink = item.querySelector("a");
      if (itemLink) itemLink.removeAttribute("aria-current");
    });

    link.parentElement.classList.add("active");
    link.setAttribute("aria-current", "page");

    panels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === targetId);
    });
  });
});

// Abrir / fechar formulário de nova alergia
btnToggleAlergia?.addEventListener("click", () => {
  const vaiAbrir = formAlergia.hidden;
  formAlergia.hidden = !vaiAbrir;
  btnToggleAlergia.setAttribute("aria-expanded", String(vaiAbrir));
  alergiaFeedbackEl.textContent = "";
});

btnCancelarAlergia?.addEventListener("click", () => {
  formAlergia.reset();
  formAlergia.hidden = true;
  btnToggleAlergia.setAttribute("aria-expanded", "false");
  alergiaFeedbackEl.textContent = "";
});

// Cadastrar nova alergia no Supabase e atualizar a tabela
formAlergia?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!usuarioAtual) {
    alergiaFeedbackEl.textContent = "Faça login para salvar alergias no banco de dados.";
    return;
  }

  const formData = new FormData(formAlergia);
  const novaAlergia = {
    usuario_id: usuarioAtual.id,
    nome: String(formData.get("nome") || "").trim(),
    tipo: String(formData.get("tipo") || "").trim(),
    gravidade: String(formData.get("gravidade") || "").trim(),
    descricao: String(formData.get("descricao") || "").trim()
  };

  if (!novaAlergia.nome || !novaAlergia.tipo || !novaAlergia.gravidade) {
    alergiaFeedbackEl.textContent = "Preencha Nome, Tipo e Gravidade.";
    return;
  }

  const btnSalvar = document.getElementById("btn-salvar-alergia");
  btnSalvar.disabled = true;
  alergiaFeedbackEl.textContent = "Salvando...";

  const { data: inserida, error } = await db
    .from("alergias")
    .insert(novaAlergia)
    .select("id, nome, tipo, gravidade, descricao")
    .single();

  btnSalvar.disabled = false;

  if (error) {
    console.error("Erro ao cadastrar alergia:", error);
    alergiaFeedbackEl.textContent = "Erro ao salvar alergia. Tente novamente.";
    return;
  }

  const emptyRow = tabelaAlergiasEl.querySelector(".empty-cell");
  if (emptyRow) {
    tabelaAlergiasEl.innerHTML = "";
  }

  tabelaAlergiasEl.prepend(criarLinhaAlergia(inserida || novaAlergia));
  formAlergia.reset();
  formAlergia.hidden = true;
  btnToggleAlergia.setAttribute("aria-expanded", "false");
  alergiaFeedbackEl.textContent = "";
});

btnSair?.addEventListener("click", async () => {
  await db.auth.signOut();
  window.location.href = "./login.html";
});

if (window.lucide) {
  window.lucide.createIcons();
}

carregarDadosDashboard();