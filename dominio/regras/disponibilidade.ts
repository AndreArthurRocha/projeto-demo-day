import type { Estoque } from "../entidades/estoque";

export function hojeISO(): string {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

export function lotesDisponiveis(lotes: Estoque[]): Estoque[] {
  const hoje = hojeISO();
  return lotes
    .filter((lote) => lote.estaDisponivel(hoje))
    .sort((a, b) => (a.validade ?? "9999-12-31").localeCompare(b.validade ?? "9999-12-31"));
}

export function quantidadeTotal(lotes: Estoque[]): number {
  return lotesDisponiveis(lotes).reduce((soma, lote) => soma + lote.quantidade_disponivel, 0);
}

export function agruparPor<T>(itens: T[], chave: (item: T) => number): Map<number, T[]> {
  const grupos = new Map<number, T[]>();
  for (const item of itens) {
    const k = chave(item);
    const grupo = grupos.get(k);
    if (grupo) grupo.push(item);
    else grupos.set(k, [item]);
  }
  return grupos;
}