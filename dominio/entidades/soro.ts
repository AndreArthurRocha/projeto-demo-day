import { Droga, montarDetalhes, type Detalhe, type TipoDroga } from "./droga";

export class Soro extends Droga {
  constructor(
    id_droga: number,
    nome: string,
    descricao: string | null,
    public readonly tipo_soro: string | null,
    public readonly indicacao: string | null,
    public readonly via_aplicacao: string | null,
  ) {
    super(id_droga, nome, descricao);
  }

  get tipo(): TipoDroga {
    return "soro";
  }

  get resumo(): string {
    return [this.tipo_soro, this.indicacao].filter(Boolean).join(" · ");
  }

  get detalhes(): Detalhe[] {
    return montarDetalhes([
      ["Tipo de soro", this.tipo_soro],
      ["Indicação", this.indicacao],
      ["Via de aplicação", this.via_aplicacao],
    ]);
  }
}