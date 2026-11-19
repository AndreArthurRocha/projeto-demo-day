class Alergia {

    id_alergia: number;
    nome: string;
    tipo: string;
    gravidade: string;
    descricao: string;

    constructor(id_alergia: number, nome: string, tipo: string, gravidade: string, descricao: string){

        this.id_alergia = id_alergia;
        this.nome = nome;
        this.tipo = tipo;
        this.gravidade = gravidade;
        this.descricao = descricao;

    }

}