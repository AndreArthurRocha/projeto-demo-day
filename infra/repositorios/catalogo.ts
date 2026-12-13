import { supabase } from "../supabase";
import {
  Medicamento,
  Vacina,
  Soro,
  Posto,
  Endereco_Posto,
  Telefone_Posto,
  Estoque,
  type Droga,
} from "../../dominio";

type Linha = Record<string, any>;

function um(valor: Linha | Linha[] | null | undefined): Linha | null {
  if (Array.isArray(valor)) return valor[0] ?? null;
  return valor ?? null;
}

async function buscarDrogas(): Promise<Droga[]> {
  const { data, error } = await supabase
    .from("droga")
    .select("id_droga, nome, descricao, medicamento(*), vacina(*), soro(*)")
    .order("nome");
  if (error) throw new Error(`Erro ao buscar drogas: ${error.message}`);

  const drogas: Droga[] = [];
  for (const l of (data ?? []) as Linha[]) {
    const med = um(l.medicamento);
    const vac = um(l.vacina);
    const sor = um(l.soro);

    if (med) {
      drogas.push(new Medicamento(l.id_droga, l.nome, l.descricao,
        med.principio_ativo, med.concentracao, med.forma_farmaceutica, med.fabricante));
    } else if (vac) {
      drogas.push(new Vacina(l.id_droga, l.nome, l.descricao,
        vac.doenca_alvo, vac.numero_de_doses, vac.faixa_etaria, vac.via_aplicacao));
    } else if (sor) {
      drogas.push(new Soro(l.id_droga, l.nome, l.descricao,
        sor.tipo_soro, sor.indicacao, sor.via_aplicacao));
    }
  }
  return drogas;
}

async function buscarPostos(): Promise<Posto[]> {
  const { data, error } = await supabase
    .from("posto")
    .select("id_posto, nome, horario_funcionamento, endereco_posto(*), telefone_posto(*)")
    .order("nome");
  if (error) throw new Error(`Erro ao buscar postos: ${error.message}`);

  return ((data ?? []) as Linha[]).map((l) => {
    const e = um(l.endereco_posto);
    const endereco = e
      ? new Endereco_Posto(e.id_endereco, e.cep, e.uf, e.cidade, e.logradouro, e.bairro, e.complemento)
      : null;
    const telefones = ((l.telefone_posto ?? []) as Linha[]).map(
      (t) => new Telefone_Posto(t.id_telefone, t.ddd, t.numero, t.tipo),
    );
    return new Posto(l.id_posto, l.nome, l.horario_funcionamento, endereco, telefones);
  });
}

async function buscarEstoques(): Promise<Estoque[]> {
  const { data, error } = await supabase.from("estoque").select("*");
  if (error) throw new Error(`Erro ao buscar estoque: ${error.message}`);

  return ((data ?? []) as Linha[]).map(
    (l) => new Estoque(l.id_estoque, l.idposto, l.iddroga, l.numero_lote,
      l.validade, l.quantidade_disponivel, new Date(l.data_atualizacao)),
  );
}

export interface Catalogo {
  drogas: Droga[];
  postos: Posto[];
  estoques: Estoque[];
}

export async function carregarCatalogo(): Promise<Catalogo> {
  const [drogas, postos, estoques] = await Promise.all([
    buscarDrogas(),
    buscarPostos(),
    buscarEstoques(),
  ]);
  return { drogas, postos, estoques };
}