import type { Droga } from "../entidades/droga";
import type { Posto } from "../entidades/posto";

export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function contem(alvo: string, termo: string): boolean {
  const palavras = normalizar(termo).split(/\s+/).filter(Boolean);
  const texto = normalizar(alvo);
  return palavras.every((palavra) => texto.includes(palavra));
}

export function filtrarDrogas(drogas: Droga[], termo: string, tipo: string): Droga[] {
  return drogas.filter((d) => (tipo === "" || d.tipo === tipo) && contem(d.textoBusca, termo));
}

export function filtrarPostos(postos: Posto[], termo: string): Posto[] {
  return postos.filter((p) => contem(p.textoBusca, termo));
}