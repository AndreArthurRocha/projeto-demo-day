export type Situacao = "disponivel" | "vencido" | "esgotado";

export class Estoque {
  constructor(
    public readonly id_estoque: number,
    public readonly id_posto: number,
    public readonly id_droga: number,
    public readonly numero_lote: string,
    public readonly validade: string | null,
    public readonly quantidade_disponivel: number,
    public readonly data_atualizacao: Date,
  ) {}

  situacao(hoje: string): Situacao {
    if (this.validade !== null && this.validade < hoje) return "vencido";
    if (this.quantidade_disponivel <= 0) return "esgotado";
    return "disponivel";
  }

  estaDisponivel(hoje: string): boolean {
    return this.situacao(hoje) === "disponivel";
  }
}