class Usuario {

    private id_usuario: number;
    private nome: string;
    private cpf: number;
    private senha: string;
    private idade: number;
    private data_nascimento: Date;
    private sexo: string;
    private alergias: Alergia[] = [];
    private cartao_vacinacao: Cartao_Vacinacao;

    constructor(id_usuario: number, nome: string, cpf: number, senha: string, idade: number, data_nascimento: Date, sexo: string){

        this.id_usuario = id_usuario;
        this.nome = nome;
        this.cpf = cpf;
        this.senha = senha;
        this.idade = idade;
        this.data_nascimento = data_nascimento;
        this.sexo = sexo;

    }

}