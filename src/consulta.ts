class Consulta {

    private id_consulta: number;
    private usuario: Usuario;
    private medico: Medico;
    private horario_atendimento: Horario_Atendimento;

    constructor(id_consulta: number, usuario: Usuario, medico: Medico, horario_atendimento: Horario_Atendimento){

        this.id_consulta = id_consulta;
        this.usuario = usuario;
        this.medico = medico;
        this.horario_atendimento = horario_atendimento;

    }

}