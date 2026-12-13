import { Droga, montarDetalhes, type Detalhe, type TipoDroga } from "./droga";

export class Vacina extends Droga {
  constructor(
    id_droga: number,
    nome: string,
    descricao: string | null,
    public readonly doenca_alvo: string | null,
    public readonly numero_doses: number | null,
    public readonly faixa_etaria: string | null,
    public readonly via_aplicacao: string | null,
  ) {
    super(id_droga, nome, descricao);
  }

  get tipo(): TipoDroga {
    return "vacina";
  }

  get resumo(): string {
    const doses =
      this.numero_doses === null ? null : this.numero_doses === 1 ? "1 dose" : `${this.numero_doses} doses`;
    return [this.doenca_alvo, doses, this.faixa_etaria].filter(Boolean).join(" · ");
  }

  get detalhes(): Detalhe[] {
    return montarDetalhes([
      ["Doença alvo", this.doenca_alvo],
      ["Número de doses", this.numero_doses],
      ["Faixa etária", this.faixa_etaria],
      ["Via de aplicação", this.via_aplicacao],
    ]);
  }
}