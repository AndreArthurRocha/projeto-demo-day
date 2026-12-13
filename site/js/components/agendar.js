import { supabase } from './supaBase.js';

const selectPosto = document.getElementById('posto');
const selectAtendimento = document.getElementById('atendimento');
const selectMedico = document.getElementById('medico');
const selectHorario = document.getElementById('hora');
let profissionaisDisponiveis = [];

async function carregarPostos() {

    const { data, error } = await supabase
        .from('posto')
        .select('id_posto, nome');

    if (error) {
        console.error('Erro ao buscar postos:', error);
        return;
    }

    data.forEach(posto => {

        const opcao = document.createElement('option');

        opcao.value = posto.id_posto;
        opcao.textContent = posto.nome;

        selectPosto.appendChild(opcao);

    });
}


async function carregarAtendimentos(idPosto) {

    // Limpa as opções anteriores
    selectAtendimento.innerHTML =
        '<option value="">Selecione um atendimento</option>';

    selectAtendimento.disabled = true;

    // 1. Busca os médicos vinculados ao posto
    const { data: medicos, error: erroMedicos } = await supabase
        .from('vinculo_medico')
        .select('idmedico')
        .eq('idposto', idPosto);

    if (erroMedicos) {
        console.error('Erro ao buscar médicos:', erroMedicos);
        return;
    }

    console.log('Médicos encontrados:', medicos); ///////////////////////////////////////////////////////////////////////////////////////////

    // Verifica se existem médicos vinculados
    if (medicos.length === 0) {
        console.log('Nenhum médico encontrado neste posto.');
        return;
    }

    // Extrai os IDs dos médicos
    const idsMedicos = medicos.map(medico => medico.idmedico);

    // 2. Busca os atendimentos vinculados aos médicos
   const { data: vinculos, error: erroVinculos } = await supabase
    .from('vinculo_atendimento')
    .select('idTipoAtendimento')
    .in('idMedico', idsMedicos);

    if (erroVinculos) {
    console.error('Erro ao buscar vínculos:', erroVinculos);
    return;
    }


    

    console.log('Vínculos encontrados:', vinculos); //////////////////////////////////////////////////////////////////////////////
    console.log('IDs dos médicos:', idsMedicos);

    if (vinculos.length === 0) {
        console.log('Nenhum atendimento encontrado.');
        return;
    }

    // Remove IDs repetidos
    const idsAtendimentos = [
    ...new Set(
        vinculos.map(vinculo => vinculo.idTipoAtendimento)
    )
    ];

    // 3. Busca as descrições dos atendimentos
    const { data: atendimentos, error: erroAtendimentos } = await supabase
        .from('tipo_atendimento')
        .select('id_atendimento, descricao')
        .in('id_atendimento', idsAtendimentos)
        .order('descricao');

    if (erroAtendimentos) {
        console.error('Erro ao buscar atendimentos:', erroAtendimentos);
        return;
    }

    console.log('Atendimentos encontrados:', atendimentos); ///////////////////////////////////////////////////////////////////////////////

    // 4. Adiciona os atendimentos ao formulário
    atendimentos.forEach(atendimento => {

        const opcao = document.createElement('option');

        opcao.value = atendimento.id_atendimento;
        opcao.textContent = atendimento.descricao;

        selectAtendimento.appendChild(opcao);

    });

    // Libera o campo
    if (atendimentos.length > 0) {
        selectAtendimento.disabled = false;
    }
}

selectPosto.addEventListener('change', () => {

    const idPosto = selectPosto.value;

    // Reinicia os campos seguintes
    selectAtendimento.innerHTML =
        '<option value="">Selecione um atendimento</option>';

    selectAtendimento.disabled = true;

    selectMedico.innerHTML =
        '<option value="">Selecione um profissional</option>';

    selectMedico.disabled = true;

    selectHorario.innerHTML =
        '<option value="">Selecione um horário de atendimento</option>';

    selectHorario.disabled = true;

    profissionaisDisponiveis = [];

    if (!idPosto) return;

    carregarAtendimentos(idPosto);

});

async function carregarProfissionais(idPosto, idAtendimento) {

    // Reinicia o campo
    selectMedico.innerHTML =
        '<option value="">Selecione um profissional</option>';

    selectMedico.disabled = true;

    profissionaisDisponiveis = [];

    // 1. Buscar os médicos vinculados ao posto
    const { data: medicosPosto, error: erroPosto } = await supabase
        .from('vinculo_medico')
        .select('idmedico')
        .eq('idposto', idPosto);

    if (erroPosto) {
        console.error('Erro ao buscar médicos do posto:', erroPosto);
        return;
    }

    if (!medicosPosto || medicosPosto.length === 0) {
        console.log('Nenhum médico vinculado ao posto.');
        return;
    }

    const idsMedicos = medicosPosto.map(m => m.idmedico);

    // 2. Buscar médicos que oferecem o atendimento selecionado
    const { data: vinculos, error: erroVinculos } = await supabase
        .from('vinculo_atendimento')
        .select('idMedico')
        .eq('idTipoAtendimento', idAtendimento)
        .in('idMedico', idsMedicos);

    if (erroVinculos) {
        console.error('Erro ao buscar vínculos:', erroVinculos);
        return;
    }

    if (!vinculos || vinculos.length === 0) {
        console.log('Nenhum profissional oferece este atendimento.');
        return;
    }

    // Remove possíveis IDs repetidos
    const idsProfissionais = [
        ...new Set(vinculos.map(v => v.idMedico))
    ];

    // 3. Buscar os nomes dos profissionais
    const { data: profissionais, error: erroProfissionais } = await supabase
        .from('medico')
        .select('id_medico, nome')
        .in('id_medico', idsProfissionais)
        .order('nome');

    if (erroProfissionais) {
        console.error('Erro ao buscar profissionais:', erroProfissionais);
        return;
    }

    profissionaisDisponiveis = profissionais || [];

    // 4. Adicionar a opção de sorteio
    if (profissionaisDisponiveis.length > 0) {

        const opcaoQualquer = document.createElement('option');

        opcaoQualquer.value = 'qualquer';
        opcaoQualquer.textContent = 'Qualquer profissional (sortear)';

        selectMedico.appendChild(opcaoQualquer);

        // 5. Adicionar os profissionais encontrados
        profissionaisDisponiveis.forEach(profissional => {

            const opcao = document.createElement('option');

            opcao.value = profissional.id_medico;
            opcao.textContent = profissional.nome;

            selectMedico.appendChild(opcao);

        });

        selectMedico.disabled = false;
    }

    console.log('Profissionais disponíveis:', profissionaisDisponiveis);
}


selectAtendimento.addEventListener('change', () => {

    const idPosto = selectPosto.value;
    const idAtendimento = selectAtendimento.value;

    selectMedico.innerHTML =
        '<option value="">Selecione um profissional</option>';

    selectMedico.disabled = true;

    selectHorario.innerHTML =
        '<option value="">Selecione um horário de atendimento</option>';

    selectHorario.disabled = true;

    if (!idAtendimento) return;

    carregarProfissionais(idPosto, idAtendimento);

});


selectMedico.addEventListener('change', async () => {

    // Se escolheu qualquer profissional, realiza o sorteio
    if (selectMedico.value === 'qualquer') {

        if (profissionaisDisponiveis.length === 0) {
            return;
        }

        const indiceSorteado = Math.floor(
            Math.random() * profissionaisDisponiveis.length
        );

        const profissionalSorteado =
            profissionaisDisponiveis[indiceSorteado];

        const opcaoSorteada = Array.from(selectMedico.options)
            .find(opcao =>
                opcao.value == profissionalSorteado.id_medico
            );

        opcaoSorteada.textContent =
            profissionalSorteado.nome + ' (sorteado)';

        selectMedico.value = profissionalSorteado.id_medico;

        console.log('Profissional sorteado:', profissionalSorteado);
    }

    // Carrega os horários do profissional selecionado
    const idPosto = selectPosto.value;
    const idMedico = selectMedico.value;

    await carregarHorarios(idPosto, idMedico);

});

async function carregarHorarios(idPosto, idMedico) {

    // Reinicia o campo
    selectHorario.innerHTML =
        '<option value="">Selecione um horário de atendimento</option>';

    selectHorario.disabled = true;

    // 1. Busca o vínculo do médico com o posto
    const { data: vinculos, error: erroVinculos } = await supabase
        .from('vinculo_medico')
        .select('id_vinculo')
        .eq('idposto', idPosto)
        .eq('idmedico', idMedico);

    if (erroVinculos) {
        console.error('Erro ao buscar vínculo:', erroVinculos);
        return;
    }

    if (!vinculos || vinculos.length === 0) {
        console.log('Vínculo médico-posto não encontrado.');
        return;
    }

    // Extrai os IDs dos vínculos
    const idsVinculos = vinculos.map(v => v.id_vinculo);

    // 2. Busca os horários relacionados aos vínculos
    const { data: horarios, error: erroHorarios } = await supabase
        .from('horario_atendimento')
        .select('id_horario, dia_semana, hora_inicio, hora_fim')
        .in('idvinculo_medico', idsVinculos)
        .order('dia_semana')
        .order('hora_inicio');

    if (erroHorarios) {
        console.error('Erro ao buscar horários:', erroHorarios);
        return;
    }

    console.log('Horários encontrados:', horarios);

    if (!horarios || horarios.length === 0) {
        console.log('Nenhum horário cadastrado para este profissional.');
        return;
    }

    // 3. Adiciona os horários ao formulário
    horarios.forEach(horario => {

        const opcao = document.createElement('option');

        opcao.value = horario.id_horario;

        opcao.textContent =
            `${horario.dia_semana} - ${horario.hora_inicio.slice(0, 5)} às ${horario.hora_fim.slice(0, 5)}`;

        selectHorario.appendChild(opcao);

    });

    // 4. Libera o campo
    selectHorario.disabled = false;
}




carregarPostos();

