class Cartao_Vacinacao {

    private id_cartao: number;
    private vacinas: Vacina[] = [];
    private dose_aplicada: number;
    private data_vacinacao: Date;
    private data_proxima: Date;

    constructor(id_cartao: number){

        this.id_cartao = id_cartao;
        
    }

}