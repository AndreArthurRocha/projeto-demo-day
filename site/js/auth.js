(function () {
  const CHAVE = "aravita_sessao";
  const PROTEGIDAS = ["dashboard.html", "carteira.html", "agendar.html"];

  // Edite aqui os links do menu
  const MENU_PUBLICO = [
    { texto: "Início", href: "./index.html" },
    { texto: "Medicamentos", href: "./medicamentos.html" },
    { texto: "Postos", href: "./postos.html" },
  ];
  const MENU_LOGADO = [
    { texto: "Dashboard", href: "./dashboard.html" },
    { texto: "Carteira", href: "./carteira.html" },
    { texto: "Agendamento", href: "./agendar.html" },
  ];

  function usuario() {
    try { return JSON.parse(localStorage.getItem(CHAVE)); } catch { return null; }
  }
  function logado() {
    const u = usuario();
    return !!(u && u.cpf);
  }
  function entrar(dados) {
    localStorage.setItem(CHAVE, JSON.stringify({ cpf: dados.cpf, nome: dados.nome || "" }));
  }
  function sair() {
    localStorage.removeItem(CHAVE);
    window.location.href = "./index.html";
  }

  window.Auth = { usuario, logado, entrar, sair };

  const pagina = location.pathname.split("/").pop() || "index.html";

  // Bloqueia páginas protegidas
  if (PROTEGIDAS.includes(pagina) && !logado()) {
    location.replace("./login.html");
    return;
  }

  function montarMenu() {
    const lista = document.querySelector("#main-nav .nav-list");
    if (!lista) return;

    const itens = logado() ? [...MENU_PUBLICO, ...MENU_LOGADO] : MENU_PUBLICO;

    lista.innerHTML = itens
      .map((i) => {
        const atual = i.href.endsWith(pagina) ? ' aria-current="page"' : "";
        return `<li><a href="${i.href}"${atual}>${i.texto}</a></li>`;
      })
      .join("");

    const li = document.createElement("li");
    li.innerHTML = logado()
      ? '<a href="#" id="btn-sair" class="btn btn-primary">Sair</a>'
      : '<a href="./login.html" class="btn btn-primary">Entrar</a>';
    lista.appendChild(li);

    const btnSair = document.querySelector("#btn-sair");
    if (btnSair) {
      btnSair.addEventListener("click", (e) => {
        e.preventDefault();
        sair();
      });
    }
  }
  if (document.querySelector("#main-nav")) montarMenu();
  else document.addEventListener("DOMContentLoaded", montarMenu);
})();