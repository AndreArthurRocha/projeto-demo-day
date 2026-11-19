class Medicamento extends Droga {

    private principio_ativo: string;
    private concentracao: string;
    private forma_farmaceutica: string;
    private fabricante: string

    constructor(id_droga: number, nome: string, descricao: string, principio_ativo: string, concentracao: string, forma_farmaceutica: string, fabricante: string){

        super(id_droga, nome, descricao);

        this.principio_ativo = principio_ativo;
        this.concentracao = concentracao;
        this.forma_farmaceutica = forma_farmaceutica;
        this.fabricante = fabricante;

    }

}