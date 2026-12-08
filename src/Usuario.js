
const { createClient }= supabase;

const supabaseUrl = "https://xcpbplrcmhvyiypvqsac.supabase.co"
const supabaseKey="sb_publishable_JPvbPIGBYm3Tu7Jcx-P6uA_rsEAnpHa"

const banco = createClient(supabaseUrl,supabaseKey);

console.log(banco);


const formularioUsuario=document.querySelectorAll("#nome, #cpf","#Sexo","#dataNascimento");
const cadastrar=document.querySelector("#cadastrar")



cadastrar.addEventListener("click", async function(){

    const formulario = formularioUsuario.value;

    const { data, error } = await banco
        .from("usuario")
        .insert({

            nome: formularioUsuario[0].value,
            cpf: formularioUsuario[1].value

        });

    if (error) {
        console.log("Erro:", error);
    } else {
        console.log("Cadastro realizado!");
    }

});


// Verificar cadastro



