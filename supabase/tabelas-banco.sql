-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.posto (
  id_posto bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  nome character varying NOT NULL,
  horario_funcionamento character varying,
  idendereco bigint,
  CONSTRAINT posto_pkey PRIMARY KEY (id_posto),
  CONSTRAINT posto_idendereco_fkey FOREIGN KEY (idendereco) REFERENCES public.endereco_posto(id_endereco)
);
CREATE TABLE public.droga (
  id_droga bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  nome character varying NOT NULL,
  descricao character varying,
  CONSTRAINT droga_pkey PRIMARY KEY (id_droga)
);
CREATE TABLE public.medicamento (
  id_medicamento bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  principio_ativo character varying,
  concentracao character varying,
  forma_farmaceutica character varying,
  fabricante character varying,
  iddroga bigint NOT NULL UNIQUE,
  CONSTRAINT medicamento_pkey PRIMARY KEY (id_medicamento),
  CONSTRAINT medicamento_iddroga_fkey FOREIGN KEY (iddroga) REFERENCES public.droga(id_droga)
);
CREATE TABLE public.vacina (
  id_vacina bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  doenca_alvo character varying,
  numero_de_doses integer CHECK (numero_de_doses > 0),
  faixa_etaria character varying,
  via_aplicacao character varying,
  iddroga bigint NOT NULL UNIQUE,
  CONSTRAINT vacina_pkey PRIMARY KEY (id_vacina),
  CONSTRAINT vacina_iddroga_fkey FOREIGN KEY (iddroga) REFERENCES public.droga(id_droga)
);
CREATE TABLE public.soro (
  id_soro bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  tipo_soro character varying,
  indicacao character varying,
  via_aplicacao character varying,
  iddroga bigint NOT NULL UNIQUE,
  CONSTRAINT soro_pkey PRIMARY KEY (id_soro),
  CONSTRAINT soro_iddroga_fkey FOREIGN KEY (iddroga) REFERENCES public.droga(id_droga)
);
CREATE TABLE public.estoque (
  id_estoque bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  numero_lote character varying NOT NULL,
  validade date,
  quantidade_disponivel integer NOT NULL DEFAULT 0 CHECK (quantidade_disponivel >= 0),
  data_atualizacao timestamp with time zone NOT NULL DEFAULT now(),
  idposto bigint NOT NULL,
  iddroga bigint NOT NULL,
  CONSTRAINT estoque_pkey PRIMARY KEY (id_estoque),
  CONSTRAINT estoque_idposto_fkey FOREIGN KEY (idposto) REFERENCES public.posto(id_posto),
  CONSTRAINT estoque_iddroga_fkey FOREIGN KEY (iddroga) REFERENCES public.droga(id_droga)
);
CREATE TABLE public.historico_estoque (
  id_historico bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  tipo_movimentacao character varying NOT NULL CHECK (tipo_movimentacao::text = ANY (ARRAY['entrada'::character varying, 'saida'::character varying, 'ajuste'::character varying]::text[])),
  quantidade bigint,
  data_movimentacao timestamp with time zone NOT NULL DEFAULT now(),
  descricao character varying,
  idestoque bigint NOT NULL UNIQUE,
  CONSTRAINT historico_estoque_pkey PRIMARY KEY (id_historico),
  CONSTRAINT historico_estoque_idestoque_fkey FOREIGN KEY (idestoque) REFERENCES public.estoque(id_estoque)
);
CREATE TABLE public.medico (
  id_medico bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  nome character varying NOT NULL,
  especializacao character varying,
  crm character varying NOT NULL UNIQUE,
  CONSTRAINT medico_pkey PRIMARY KEY (id_medico)
);
CREATE TABLE public.vinculo_medico (
  id_vinculo bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  idmedico bigint NOT NULL,
  idposto bigint NOT NULL,
  CONSTRAINT vinculo_medico_pkey PRIMARY KEY (id_vinculo),
  CONSTRAINT vinculo_medico_idmedico_fkey FOREIGN KEY (idmedico) REFERENCES public.medico(id_medico),
  CONSTRAINT vinculo_medico_idposto_fkey FOREIGN KEY (idposto) REFERENCES public.posto(id_posto)
);
CREATE TABLE public.horario_atendimento (
  id_horario bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  dia_semana character varying NOT NULL CHECK (dia_semana::text = ANY (ARRAY['segunda'::character varying, 'terça'::character varying, 'quarta'::character varying, 'quinta'::character varying, 'sexta'::character varying, 'sábado'::character varying, 'domingo'::character varying]::text[])),
  hora_inicio time without time zone NOT NULL,
  hora_fim time without time zone NOT NULL,
  idvinculo_medico bigint NOT NULL,
  CONSTRAINT horario_atendimento_pkey PRIMARY KEY (id_horario),
  CONSTRAINT horario_atendimento_idvinculo_medico_fkey FOREIGN KEY (idvinculo_medico) REFERENCES public.vinculo_medico(id_vinculo)
);
CREATE TABLE public.cartao_vacinacao (
  id_cartao bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  CONSTRAINT cartao_vacinacao_pkey PRIMARY KEY (id_cartao)
);
CREATE TABLE public.alergia (
  id_alergia bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  nome character varying NOT NULL,
  tipo character varying,
  gravidade character varying CHECK (gravidade::text = ANY (ARRAY['leve'::character varying, 'severa'::character varying]::text[])),
  descricao character varying,
  CONSTRAINT alergia_pkey PRIMARY KEY (id_alergia)
);
CREATE TABLE public.usuario (
  id_usuario bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  idcartao bigint UNIQUE,
  nome character varying NOT NULL,
  cpf integer,
  idade integer,
  data_nascimento date,
  sexo character varying,
  auth_id uuid UNIQUE,
  CONSTRAINT usuario_pkey PRIMARY KEY (id_usuario),
  CONSTRAINT usuario_idcartao_fkey FOREIGN KEY (idcartao) REFERENCES public.cartao_vacinacao(id_cartao),
  CONSTRAINT usuario_auth_id_fkey FOREIGN KEY (auth_id) REFERENCES auth.users(id)
);
CREATE TABLE public.alergias_usuario (
  idusuario bigint,
  idalergia bigint,
  CONSTRAINT alergias_usuario_idusuario_fkey FOREIGN KEY (idusuario) REFERENCES public.usuario(id_usuario),
  CONSTRAINT alergias_usuario_idalergia_fkey FOREIGN KEY (idalergia) REFERENCES public.alergia(id_alergia)
);
CREATE TABLE public.registro_vacina (
  id_registro bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  idcartao bigint NOT NULL,
  idvacina bigint NOT NULL,
  idmedico bigint,
  idposto bigint NOT NULL,
  dose_aplicada integer NOT NULL CHECK (dose_aplicada > 0),
  data_vacinacao date NOT NULL,
  data_proxima date,
  CONSTRAINT registro_vacina_pkey PRIMARY KEY (id_registro),
  CONSTRAINT registro_vacina_idcartao_fkey FOREIGN KEY (idcartao) REFERENCES public.cartao_vacinacao(id_cartao),
  CONSTRAINT registro_vacina_idvacina_fkey FOREIGN KEY (idvacina) REFERENCES public.vacina(id_vacina),
  CONSTRAINT registro_vacina_idmedico_fkey FOREIGN KEY (idmedico) REFERENCES public.medico(id_medico),
  CONSTRAINT registro_vacina_idposto_fkey FOREIGN KEY (idposto) REFERENCES public.posto(id_posto)
);
CREATE TABLE public.tipo_atendimento (
  id_atendimento bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  descricao character varying NOT NULL UNIQUE,
  CONSTRAINT tipo_atendimento_pkey PRIMARY KEY (id_atendimento)
);
CREATE TABLE public.consulta (
  id_consulta bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  idusuario bigint NOT NULL,
  idvinculo bigint NOT NULL UNIQUE,
  idatendimento bigint NOT NULL,
  data_horario timestamp without time zone NOT NULL UNIQUE,
  CONSTRAINT consulta_pkey PRIMARY KEY (id_consulta),
  CONSTRAINT consulta_idusuario_fkey FOREIGN KEY (idusuario) REFERENCES public.usuario(id_usuario),
  CONSTRAINT consulta_idvinculo_fkey FOREIGN KEY (idvinculo) REFERENCES public.vinculo_medico(id_vinculo),
  CONSTRAINT consulta_idatendimento_fkey FOREIGN KEY (idatendimento) REFERENCES public.tipo_atendimento(id_atendimento)
);
CREATE TABLE public.endereco_posto (
  id_endereco bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  cep integer NOT NULL,
  uf character varying NOT NULL,
  cidade character varying NOT NULL,
  logradouro character varying NOT NULL,
  bairro character varying NOT NULL,
  complemento character varying NOT NULL,
  CONSTRAINT endereco_posto_pkey PRIMARY KEY (id_endereco)
);
CREATE TABLE public.telefone_posto (
  id_telefone bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  idposto bigint,
  ddd integer NOT NULL,
  numero integer NOT NULL,
  tipo character varying NOT NULL,
  CONSTRAINT telefone_posto_pkey PRIMARY KEY (id_telefone),
  CONSTRAINT telefone_posto_idposto_fkey FOREIGN KEY (idposto) REFERENCES public.posto(id_posto)
);