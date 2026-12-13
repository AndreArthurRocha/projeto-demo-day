export type TipoDroga = "medicamento" | "vacina" | "soro";

export interface Detalhe {
  rotulo: string;
  valor: string;
}

export abstract class Droga {
  constructor(
    public readonly id_droga: number,
    public readonly nome: string,
    public readonly descricao: string | null,
  ) {}

  abstract get tipo(): TipoDroga;
  abstract get resumo(): string;
  abstract get detalhes(): Detalhe[];

  get textoBusca(): string {
    const valores = this.detalhes.map((d) => d.valor);
    return [this.nome, this.descricao ?? "", ...valores].join(" ");
  }
}

export function montarDetalhes(pares: [string, string | number | null][]): Detalhe[] {
  const detalhes: Detalhe[] = [];
  for (const [rotulo, valor] of pares) {
    if (valor !== null && valor !== "") detalhes.push({ rotulo, valor: String(valor) });
  }
  return detalhes;
}