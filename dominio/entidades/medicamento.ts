import { Droga, montarDetalhes, type Detalhe, type TipoDroga } from "./droga";

export class Medicamento extends Droga {
  constructor(
    id_droga: number,
    nome: string,
    descricao: string | null,
    public readonly principio_ativo: string | null,
    public readonly concentracao: string | null,
    public readonly forma_farmaceutica: string | null,
    public readonly fabricante: string | null,
  ) {
    super(id_droga, nome, descricao);
  }

  get tipo(): TipoDroga {
    return "medicamento";
  }

  get resumo(): string {
    return [this.concentracao, this.forma_farmaceutica, this.fabricante].filter(Boolean).join(" · ");
  }

  get detalhes(): Detalhe[] {
    return montarDetalhes([
      ["Princípio ativo", this.principio_ativo],
      ["Concentração", this.concentracao],
      ["Forma farmacêutica", this.forma_farmaceutica],
      ["Fabricante", this.fabricante],
    ]);
  }
}