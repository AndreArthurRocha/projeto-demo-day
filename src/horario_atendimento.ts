class Horario_Atendimento {

    private id_horario_atendimento: number;
    private dia_semana: "Segunda" | "Terça" | "Quarta" | "Quinta" | "Sexta" | "Sábado" | "Domingo";
    private hora_inicio: string;
    private hora_fim: string;
    private vinculo_medico: Vinculo_Medico;

    constructor(id_horario_atendimento: number, dia_semana: string, hora_inicio: string, hora_fim: string){

        this.id_horario_atendimento = id_horario_atendimento;
        this.hora_inicio = hora_inicio;
        this.hora_fim = hora_fim;

    }

}