
const {createClient}= supabase;

const supabaseUrl = "https://xcpbplrcmhvyiypvqsac.supabase.co"
const supabaseKey="sb_publishable_JPvbPIGBYm3Tu7Jcx-P6uA_rsEAnpHa"

const banco = createClient(supabaseUrl,supabaseKey);


// const loginPaciente=document.querySelectorAll("#email, #senha");
// const botaoLogar=document.querySelector("#logar");


// botaoLogar.addEventListener("click" , async function verificarCpf(){

// const {data} = await banco

//      .from("usuario")
//      .select("cpf")
//      .eq("cpf",loginPaciente[0].value);

//  if (data.length >0){


//      console.log("Tem cadastro")


//  }

//  else{


//      console.log("Não tem cadastro")

//  }

// });



const cpf=document.querySelector("#cpf");
const senha=document.querySelector("#senha");
const botaoLogar=document.querySelector("#logar");


botaoLogar.addEventListener("click" , async function (){


const {data , error} = await banco

.from("usuario")
.select("cpf,senha")
/*.select("cpf,senha,nome")*/
.eq("cpf",cpf.value)
.eq("senha",senha.value)




if (data.length>0) {

    console.log("logou")
    /*Auth.entrar({ cpf: data[0].cpf, nome: data[0].nome });*/
    window.location.href = "dashboard.html";   
}
else{


    console.log("Dado incorreto")
     alert("Dados incorretos")
}



});


 
   