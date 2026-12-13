import type { Endereco_Posto } from "./endereco_posto";
import type { Telefone_Posto } from "./telefone_posto";

export class Posto {
  constructor(
    public readonly id_posto: number,
    public readonly nome: string,
    public readonly horario_funcionamento: string | null,
    public readonly endereco: Endereco_Posto | null,
    public readonly telefones: Telefone_Posto[] = [],
  ) {}

  get enderecoTexto(): string {
    return this.endereco ? this.endereco.texto : "Endereço não informado";
  }

  get textoBusca(): string {
    return `${this.nome} ${this.endereco ? this.endereco.texto : ""}`;
  }
}