abstract class Droga {

    private id_droga: number;
    private nome: string;
    private descricao: string;

    constructor(id_droga: number, nome: string, descricao: string) {
    
        this.id_droga = id_droga;
        this.nome = nome;
        this.descricao = descricao;        

    }

}