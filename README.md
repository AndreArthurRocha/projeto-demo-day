# Projeto Demo Day

O projeto tem como objetivo facilitar o acesso dos pacientes aos serviços de saúde, permitindo consultar a disponibilidade de vacinas e medicamentos nos postos de saúde, além de simplificar o processo de agendamento de atendimentos. A proposta busca oferecer mais praticidade e acessibilidade, evitando deslocamentos desnecessários e tornando a busca por serviços de saúde mais simples e organizada.

> **Status atual:** somente o banco de dados está implementado e funcionando. A aplicação, a interface e a integração entre o sistema e o banco de dados ainda não estão implementadas.

## Objetivo

Estruturar uma base de dados para armazenar e relacionar informações sobre unidades de saúde, usuários, profissionais, consultas, medicamentos, estoque e vacinação.

## Escopo do banco de dados

O modelo contempla as seguintes áreas:

- **Unidades de saúde:** postos, endereços e telefones.
- **Profissionais:** médicos, vínculos com postos e horários de atendimento.
- **Usuários:** dados cadastrais e informações relacionadas a alergias.
- **Consultas:** usuários, vínculos médicos e tipos de atendimento.
- **Medicamentos e insumos:** drogas, medicamentos, vacinas e soros.
- **Estoque:** lotes, quantidades disponíveis, validade e histórico de movimentações.
- **Vacinação:** cartões de vacinação e registros de doses aplicadas.

## Tecnologias utilizadas

- **PostgreSQL:** sistema gerenciador de banco de dados relacional.
- **Supabase:** plataforma utilizada para hospedar e gerenciar o banco de dados.

## Estrutura do repositório

```text
projeto-demo-day/
├── Banco de Dados/
│   ├── dados/
│   │   ├── dados-csv/
│   │   └── dados.sql
│   ├── modelo-logico.pdf
│   ├── supabase-entidades.svg
│   ├── supabase.md
│   └── tabelas-banco.sql
├── docs/
├── dominio/
│   ├── entidades/
│   └── regras/
├── infra/
│   └── repositorios/
├── site/
├── src/
├── supabase/
│   └── dados/
│       └── dados-csv/
└── README.md
```

### Arquivos do banco de dados

| Arquivo | Descrição |
|---|---|
| `Banco de Dados/tabelas-banco.sql` | Script SQL com a definição das tabelas e de seus relacionamentos. |
| `Banco de Dados/dados/dados.sql` | Script com comandos para inserção de dados. |
| `Banco de Dados/modelo-logico.pdf` | Documento com o modelo lógico do banco. |
| `Banco de Dados/supabase-entidades.svg` | Diagrama visual das entidades. |
| `Banco de Dados/supabase.md` | Documentação das tabelas e colunas do banco. |

## Modelo de dados

Entre as tabelas documentadas estão:

`posto`, `endereco_posto`, `telefone_posto`, `usuario`, `alergia`, `alergias_usuario`, `medico`, `vinculo_medico`, `horario_atendimento`, `consulta`, `tipo_atendimento`, `droga`, `medicamento`, `vacina`, `soro`, `estoque`, `historico_estoque`, `cartao_vacinacao` e `registro_vacina`.

O relacionamento entre essas tabelas permite estruturar os dados necessários para o gerenciamento das informações previstas no projeto.

## Situação atual e próximos passos

Atualmente, o banco de dados é a parte funcional do projeto. As demais partes ainda estão em desenvolvimento ou aguardam implementação.

Próximas etapas previstas:

- Desenvolver a aplicação que utilizará o banco de dados.
- Implementar a integração da aplicação com o Supabase.
- Desenvolver a interface do usuário.
- Implementar as funcionalidades de acordo com as regras de negócio.


