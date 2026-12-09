const {createClient}= supabase;

const supabaseUrl = "https://xcpbplrcmhvyiypvqsac.supabase.co"
const supabaseKey="sb_publishable_JPvbPIGBYm3Tu7Jcx-P6uA_rsEAnpHa"

const banco = createClient(supabaseUrl,supabaseKey);


const loginPaciente=document.querySelectorAll("#email, #senha");
const botaoLogar=document.querySelector("#logar");


loginPaciente.addEventListener("click" , async function(){

const logar=loginPaciente.values;

const {data} = await banco

		.from('usuario')

});