class Soro extends Droga {

    private tipo_soro: string;
    private indicacao: string;
    private via_aplicacao: string;

    constructor(id_droga: number, nome: string, descricao: string, tipo_soro: string, indicacao: string, via_aplicacao: string){

        super(id_droga, nome, descricao);

        this.tipo_soro = tipo_soro;
        this.indicacao = indicacao;
        this.via_aplicacao = via_aplicacao;

    }

}