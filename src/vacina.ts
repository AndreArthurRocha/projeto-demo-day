class Vacina extends Droga {

    private doenca_alvo: string;
    private numero_doses: number;
    private faixa_etaria: string;
    private via_aplicacao: string

    constructor(id_droga: number, nome: string, descricao: string, doenca_alvo: string, numero_doses: number, faixa_etaria: string, via_aplicacao: string){

        super(id_droga, nome, descricao);

        this.doenca_alvo = doenca_alvo;
        this.numero_doses = numero_doses;
        this.faixa_etaria = faixa_etaria;
        this.via_aplicacao = via_aplicacao;

    }

}