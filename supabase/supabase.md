## Table `posto`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_posto` | `int8` | Primary Identity |
| `nome` | `varchar` |  |
| `horario_funcionamento` | `varchar` |  Nullable |
| `idendereco` | `int8` |  Nullable |

## Table `droga`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_droga` | `int8` | Primary Identity |
| `nome` | `varchar` |  |
| `descricao` | `varchar` |  Nullable |

## Table `medicamento`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_medicamento` | `int8` | Primary Identity |
| `principio_ativo` | `varchar` |  Nullable |
| `concentracao` | `varchar` |  Nullable |
| `forma_farmaceutica` | `varchar` |  Nullable |
| `fabricante` | `varchar` |  Nullable |
| `iddroga` | `int8` |  Unique |

## Table `vacina`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_vacina` | `int8` | Primary Identity |
| `doenca_alvo` | `varchar` |  Nullable |
| `numero_de_doses` | `int4` |  Nullable |
| `faixa_etaria` | `varchar` |  Nullable |
| `via_aplicacao` | `varchar` |  Nullable |
| `iddroga` | `int8` |  Unique |

## Table `soro`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_soro` | `int8` | Primary Identity |
| `tipo_soro` | `varchar` |  Nullable |
| `indicacao` | `varchar` |  Nullable |
| `via_aplicacao` | `varchar` |  Nullable |
| `iddroga` | `int8` |  Unique |

## Table `estoque`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_estoque` | `int8` | Primary Identity |
| `numero_lote` | `varchar` |  |
| `validade` | `date` |  Nullable |
| `quantidade_disponivel` | `int4` |  |
| `data_atualizacao` | `timestamptz` |  |
| `idposto` | `int8` |  |
| `iddroga` | `int8` |  |

## Table `historico_estoque`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_historico` | `int8` | Primary Identity |
| `tipo_movimentacao` | `varchar` |  |
| `quantidade` | `int8` |  Nullable |
| `data_movimentacao` | `timestamptz` |  |
| `descricao` | `varchar` |  Nullable |
| `idestoque` | `int8` |  Unique |

## Table `medico`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_medico` | `int8` | Primary Identity |
| `nome` | `varchar` |  |
| `especializacao` | `varchar` |  Nullable |
| `crm` | `varchar` |  Unique |

## Table `vinculo_medico`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_vinculo` | `int8` | Primary Identity |
| `idmedico` | `int8` |  |
| `idposto` | `int8` |  |

## Table `horario_atendimento`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_horario` | `int8` | Primary Identity |
| `dia_semana` | `varchar` |  |
| `hora_inicio` | `time` |  |
| `hora_fim` | `time` |  |
| `idvinculo_medico` | `int8` |  |

## Table `cartao_vacinacao`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_cartao` | `int8` | Primary Identity |

## Table `alergia`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_alergia` | `int8` | Primary Identity |
| `nome` | `varchar` |  |
| `tipo` | `varchar` |  Nullable |
| `gravidade` | `varchar` |  Nullable |
| `descricao` | `varchar` |  Nullable |

## Table `usuario`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_usuario` | `int8` | Primary Identity |
| `idcartao` | `int8` |  Nullable Unique |
| `nome` | `varchar` |  |
| `cpf` | `int4` |  Nullable |
| `idade` | `int4` |  Nullable |
| `data_nascimento` | `date` |  Nullable |
| `sexo` | `varchar` |  Nullable |
| `auth_id` | `uuid` |  Nullable Unique |

## Table `alergias_usuario`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `idusuario` | `int8` |  Nullable |
| `idalergia` | `int8` |  Nullable |

## Table `registro_vacina`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_registro` | `int8` | Primary Identity |
| `idcartao` | `int8` |  |
| `idvacina` | `int8` |  |
| `idmedico` | `int8` |  Nullable |
| `idposto` | `int8` |  |
| `dose_aplicada` | `int4` |  |
| `data_vacinacao` | `date` |  |
| `data_proxima` | `date` |  Nullable |

## Table `tipo_atendimento`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_atendimento` | `int8` | Primary Identity |
| `descricao` | `varchar` |  Unique |

## Table `consulta`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_consulta` | `int8` | Primary Identity |
| `idusuario` | `int8` |  |
| `idvinculo` | `int8` |  Unique |
| `idatendimento` | `int8` |  |
| `data_horario` | `timestamp` |  Unique |

## Table `endereco_posto`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_endereco` | `int8` | Primary Identity |
| `cep` | `int4` |  |
| `uf` | `varchar` |  |
| `cidade` | `varchar` |  |
| `logradouro` | `varchar` |  |
| `bairro` | `varchar` |  |
| `complemento` | `varchar` |  |

## Table `telefone_posto`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id_telefone` | `int8` | Primary Identity |
| `idposto` | `int8` |  Nullable |
| `ddd` | `int4` |  |
| `numero` | `int4` |  |
| `tipo` | `varchar` |  |

