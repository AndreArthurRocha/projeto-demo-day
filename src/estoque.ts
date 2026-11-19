class Estoque {

    private id_estoque: number;
    private numero_lote: string;
    private validade: Date;
    private quantidade_disponivel: number;
    private data_atualizacao: Date;
    private historico_estoque: Historico_Estoque[] = [];

    constructor (id_estoque: number, numero_lote: string, validade: Date, quantidade_disponivel: number, data_atualizacao: Date){

        this.id_estoque = id_estoque;
        this.numero_lote = numero_lote;
        this.validade = validade;
        this.quantidade_disponivel = quantidade_disponivel;
        this.data_atualizacao = data_atualizacao;

    }

}