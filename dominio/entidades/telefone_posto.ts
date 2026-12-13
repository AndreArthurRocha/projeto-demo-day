export class Telefone_Posto {
  constructor(
    public readonly id_telefone: number,
    public readonly ddd: number,
    public readonly numero: number,
    public readonly tipo: string,
  ) {}

  get formatado(): string {
    const n = String(this.numero);
    return `(${this.ddd}) ${n.slice(0, -4)}-${n.slice(-4)}`;
  }
}