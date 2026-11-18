class Posto {

    private id_posto: number;
    private nome: string;
    private endereco: string;
    private numero_telefone: number;
    private bairro: string;

    constructor(id_posto: number, nome: string, endereco: string, numero_telefone: number, bairro: string){

        this.id_posto = id_posto;
        this.nome = nome;
        this.endereco = endereco;
        this.numero_telefone = numero_telefone;
        this.bairro = bairro;

    }

}