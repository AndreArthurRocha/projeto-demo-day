// const {createClient}= supabase

// const supabaseUrl="https://xcpbplrcmhvyiypvqsac.supabase.co";
// const supabaseKey="sb_publishable_JPvbPIGBYm3Tu7Jcx-P6uA_rsEAnpHa";

// const  banco = createClient(supabaseUrl,supabaseKey);


// const selecionar= document.querySelector("#selecionarPosto");

//  async function carregarListaPosto(){


//  	const{ data , error} = await banco
//  			.from("posto")
//  			.select("id_posto , nome");

//  	data.forEach(posto => {


// 	const opcao = document.createElement("option");

// 	opcao.value= posto.id_posto;
// 	opcao.value=posto.nome

// });

// }

// carregarListaPosto();




const { createClient } = supabase;

const supabaseUrl = "https://xcpbplrcmhvyiypvqsac.supabase.co";
const supabaseKey = "sb_publishable_JPvbPIGBYm3Tu7Jcx-P6uA_rsEAnpHa";

const banco = createClient(supabaseUrl, supabaseKey);

const selecionar = document.querySelector("#selecionarPosto");
const buscarPosto= document.querySelector("#pesquisarPosto")




async function carregarListaPosto() {

    const { data ,error  } = await banco
        .from("posto")
        .select("id_posto, nome");

    if (error) {
        console.log(error);
        return;
    }

    data.forEach(posto => {

        const opcao = document.createElement("option");

        opcao.value = posto.id_posto;
        opcao.textContent = posto.nome;

        selecionar.appendChild(opcao);

    });


}


buscarPosto.addEventListener("click", async function(){


        const{data}= await banco
        
        .from("estoque")
        .select("iddroga , droga(nome)")
        .eq("idposto" , selecionar.value)

        console.log(data[0].droga.nome);
});




carregarListaPosto();
