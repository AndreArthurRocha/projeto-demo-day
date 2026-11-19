class Posto {

    private id_posto: number;
    private nome: string;
    private endereco: string;
    private numero: number;
    private bairro: string;
    private cidade: string;
    private telefone: string;
    private horario_funcionamento: string;
    private vinculos: Vinculo_Medico[] = [];    

    constructor(id_posto: number, nome: string, endereco: string, numero: number, bairro: string, cidade: string, telefone: string, horario_funcionamento: string){

        this.id_posto = id_posto;
        this.nome = nome;
        this.endereco = endereco;
        this.numero = numero;
        this.bairro = bairro;
        this.cidade = cidade;
        this.telefone = telefone;
        this.horario_funcionamento = horario_funcionamento;

    }

}