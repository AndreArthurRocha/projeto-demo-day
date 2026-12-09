

// ==========================================
// 1. ELEMENTOS HTML
// ==========================================

const postoSelect = document.getElementById('posto');
const atendimentoSelect = document.getElementById('atendimento');
const medicoSelect = document.getElementById('medico');
const btnContinuar = document.getElementById('btnContinuar');


// ==========================================
// 2. CARREGAR POSTOS DE SAÚDE
// ==========================================

async function carregarPostos() {

    const { data, error } = await supabaseClient
        .from('posto')
        .select('id_posto, nome')
        .order('nome');

    if (error) {
        console.error('Erro ao carregar postos:', error);
        alert('Não foi possível carregar os postos de saúde.');
        return;
    }

    data.forEach(posto => {

        const option = document.createElement('option');

        option.value = posto.id_posto;
        option.textContent = posto.nome;

        postoSelect.appendChild(option);

    });
}


// ==========================================
// 3. CARREGAR TIPOS DE ATENDIMENTO
// ==========================================

async function carregarAtendimentos() {

    const { data, error } = await supabaseClient
        .from('tipo_atendimento')
        .select('id_atendimento, descricao')
        .order('descricao');

    if (error) {
        console.error('Erro ao carregar atendimentos:', error);
        alert('Não foi possível carregar os tipos de atendimento.');
        return;
    }

    data.forEach(atendimento => {

        const option = document.createElement('option');

        option.value = atendimento.id_atendimento;
        option.textContent = atendimento.descricao;

        atendimentoSelect.appendChild(option);

    });

}


// ==========================================
// 4. CARREGAR MÉDICOS
// ==========================================

async function carregarMedicos(idPosto, idAtendimento) {

    medicoSelect.innerHTML =
        '<option value="">Selecione um profissional</option>';

    medicoSelect.disabled = true;

    // Buscar médicos vinculados ao posto selecionado

    const { data: vinculosPosto, error } = await supabaseClient
        .from('vinculo_medico')
        .select('id_vinculo, idmedico')
        .eq('idposto', idPosto);

    if (error) {
        console.error('Erro ao buscar vínculos do posto:', error);
        return;
    }

    const idsMedicos = [
        ...new Set(vinculosPosto.map(v => v.idmedico))
    ];

    if (idsMedicos.length === 0) {
        return;
    }

    // Buscar os médicos que realizam o atendimento escolhido

    const { data: vinculosAtendimento, error: erroAtendimento } =
        await supabaseClient
            .from('vinculo_atendimento')
            .select('idMedico')
            .eq('idTipoAtendimento', idAtendimento)
            .in('idMedico', idsMedicos);

    if (erroAtendimento) {
        console.error('Erro ao buscar vínculos de atendimento:', erroAtendimento);
        return;
    }

    const idsDisponiveis = [
        ...new Set(vinculosAtendimento.map(v => v.idMedico))
    ];

    if (idsDisponiveis.length === 0) {
        return;
    }

    // Buscar os dados dos médicos

    const { data: medicos, error: erroMedicos } =
        await supabaseClient
            .from('medico')
            .select('id_medico, nome')
            .in('id_medico', idsDisponiveis)
            .order('nome');

    if (erroMedicos) {
        console.error('Erro ao carregar médicos:', erroMedicos);
        return;
    }

    // Adicionar médicos ao select

    medicos.forEach(medico => {

        const option = document.createElement('option');

        option.value = medico.id_medico;
        option.textContent = medico.nome;

        medicoSelect.appendChild(option);

    });

    medicoSelect.disabled = false;

}


// ==========================================
// 5. EVENTO: SELECIONAR POSTO
// ==========================================

postoSelect.addEventListener('change', () => {

    // Limpar seleções anteriores

    atendimentoSelect.value = '';
    medicoSelect.innerHTML =
        '<option value="">Selecione um profissional</option>';

    medicoSelect.disabled = true;

    // O atendimento depende apenas do tipo escolhido,
    // então pode ser selecionado após escolher o posto.

    atendimentoSelect.disabled = !postoSelect.value;

});


// ==========================================
// 6. EVENTO: SELECIONAR ATENDIMENTO
// ==========================================

atendimentoSelect.addEventListener('change', () => {

    const idPosto = postoSelect.value;
    const idAtendimento = atendimentoSelect.value;

    medicoSelect.innerHTML =
        '<option value="">Selecione um profissional</option>';

    medicoSelect.disabled = true;

    if (!idPosto || !idAtendimento) {
        return;
    }

    carregarMedicos(idPosto, idAtendimento);

});


// ==========================================
// 7. BOTÃO CONTINUAR
// ==========================================

btnContinuar.addEventListener('click', () => {

    const idPosto = postoSelect.value;
    const idAtendimento = atendimentoSelect.value;
    const idMedico = medicoSelect.value;

    if (!idPosto || !idAtendimento || !idMedico) {

        alert('Preencha todos os campos antes de continuar.');

        return;
    }

    // Por enquanto, apenas confirma as seleções.
    // Na próxima etapa vamos abrir a tela de data e horário.

    console.log('Posto selecionado:', idPosto);
    console.log('Atendimento selecionado:', idAtendimento);
    console.log('Médico selecionado:', idMedico);

    alert('Seleções realizadas! Vamos implementar a próxima etapa.');

});


// ==========================================
// 8. INICIALIZAR A PÁGINA
// ==========================================

document.addEventListener('DOMContentLoaded', async () => {

    await carregarPostos();
    await carregarAtendimentos();

    atendimentoSelect.disabled = true;

});
