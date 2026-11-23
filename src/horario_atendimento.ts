class Horario_Atendimento {

    private id_horario_atendimento: number;
    private dia_semana: "Segunda" | "Terça" | "Quarta" | "Quinta" | "Sexta" | "Sábado" | "Domingo";
    private hora_inicio: string;
    private hora_fim: string;
    private posto: Posto;
    private medico: Medico;

    constructor(id_horario_atendimento: number, dia_semana: "Segunda" | "Terça" | "Quarta" | "Quinta" | "Sexta" | "Sábado" | "Domingo", hora_inicio: string, hora_fim: string, posto: Posto, medico: Medico){

        this.id_horario_atendimento = id_horario_atendimento;
        this.dia_semana = dia_semana;
        this.hora_inicio = hora_inicio;
        this.hora_fim = hora_fim;
        this.posto = posto;
        this.medico = medico;

    }

}