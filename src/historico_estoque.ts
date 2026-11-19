class Historico_Estoque {

    private id_historico: number;
    private tipo_movimentacao: string;
    private quantidade: number;
    private data_movimentacao: Date;
    private descricao: string;

    constructor(id_historico: number, tipo_movimentacao: string, quantidade: number, data_movimentacao: Date, descricao: string){

        this.id_historico = id_historico;
        this.tipo_movimentacao = tipo_movimentacao;
        this.quantidade = quantidade;
        this.data_movimentacao = data_movimentacao;
        this.descricao = descricao;

    }

}