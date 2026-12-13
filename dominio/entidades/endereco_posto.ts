export class Endereco_Posto {
  constructor(
    public readonly id_endereco: number,
    public readonly cep: number,
    public readonly uf: string,
    public readonly cidade: string,
    public readonly logradouro: string,
    public readonly bairro: string,
    public readonly complemento: string | null,
  ) {}

  get cepFormatado(): string {
    const c = String(this.cep).padStart(8, "0");
    return `${c.slice(0, 5)}-${c.slice(5)}`;
  }

  get texto(): string {
    const rua = this.complemento ? `${this.logradouro}, ${this.complemento}` : this.logradouro;
    return `${rua} - ${this.bairro}, ${this.cidade}/${this.uf}`;
  }
}