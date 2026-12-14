
const { createClient } = supabase;

const supabaseUrl = "https://xcpbplrcmhvyiypvqsac.supabase.co";
const supabaseKey = "sb_publishable_JPvbPIGBYm3Tu7Jcx-P6uA_rsEAnpHa";

const banco = createClient(supabaseUrl, supabaseKey);

console.log(banco);

// Selecionar os campos
const formularioUsuario = document.querySelectorAll(
    "#nome, #cpf, #senhaPaciente, #Sexo, #dataNascimento"
);

const cadastro = document.querySelector("#cadastro");

// Evento de envio do formulário
cadastro.addEventListener("submit", async function(event) {

    event.preventDefault();

    console.log("Formulário enviado!");

    const { data, error } = await banco
        .from("usuario")
        .insert({
            nome: formularioUsuario[0].value,
            cpf: formularioUsuario[1].value,
            senha: formularioUsuario[2].value,
            data_nascimento: formularioUsuario[4].value
        });

    if (error) {
        console.log("Erro:", error);
        alert("Cadastro não realizado!");
    } else {
        console.log("Cadastro realizado!");
        /*Auth.entrar({ cpf: formularioUsuario[1].value, nome: formularioUsuario[0].value });*/
        window.location.href = "dashboard.html";
    }

});
