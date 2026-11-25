BEGIN;

-- 1. ENDERECO_POSTO (3 registros)
INSERT INTO ENDERECO_POSTO (id_endereco, cep, uf, cidade, logradouro, bairro, complemento) VALUES
  (1, 49010120, 'SE', 'Aracaju', 'Rua Propria', 101, 'Centro'),
  (2, 49020240, 'SE', 'Aracaju', 'Av. Beira Mar', 202, 'Jardins'),
  (3, 49030360, 'SE', 'Aracaju', 'Rua Estancia', 303, 'Atalaia');

-- 2. POSTO (3 registros)
INSERT INTO POSTO (id_posto, idENDERECO, nome, numero, bairro, cidade, horario_funcionamento) VALUES
  (1, 1, 'UBS Centro Saude', '101', 'Centro', 'Aracaju', '07:00-19:00'),
  (2, 2, 'UBS Jardins Familia', '202', 'Jardins', 'Aracaju', '08:00-18:00'),
  (3, 3, 'UBS Atalaia Litoral', '303', 'Atalaia', 'Aracaju', '07:00-20:00');

-- 3. TELEFONE_POSTO (6 registros: 2 telefones por posto)
INSERT INTO TELEFONE_POSTO (id_telefone, ddd, numero, tipo, idPOSTO) VALUES
  (1, 79, 32111001, 'Fixo', 1),
  (2, 79, 999111001, 'Celular', 1),
  (3, 79, 32111002, 'Fixo', 2),
  (4, 79, 999111002, 'Celular', 2),
  (5, 79, 32111003, 'Fixo', 3),
  (6, 79, 999111003, 'Celular', 3);

-- 4. MEDICO (5 registros)
INSERT INTO MEDICO (id_medico, nome, especializacao, CRM) VALUES
  (1, 'Dra. Camila Menezes', 'Clinica Geral', 'CRM-SE 4101'),
  (2, 'Dr. Rafael Andrade', 'Pediatria', 'CRM-SE 4102'),
  (3, 'Dra. Beatriz Fontes', 'Infectologia', 'CRM-SE 4103'),
  (4, 'Dr. Lucas Tavares', 'Medicina de Familia', 'CRM-SE 4104'),
  (5, 'Dra. Patricia Gois', 'Clinica Geral', 'CRM-SE 4105');

-- 5. VINCULO_MEDICO (5 registros)
INSERT INTO VINCULO_MEDICO (id_vinculo, idPOSTO, idMEDICO) VALUES
  (1, 1, 1),
  (2, 1, 2),
  (3, 2, 3),
  (4, 2, 4),
  (5, 3, 5);

-- 6. HORARIO_ATENDIMENTO (5 registros)
INSERT INTO HORARIO_ATENDIMENTO (id_horario, idVINCULO_MEDICO, dia_semana, hora_inicio, hora_fim) VALUES
  (1, 1, 'Segunda', '08:00:00', '12:00:00'),
  (2, 2, 'Terca', '08:00:00', '12:00:00'),
  (3, 3, 'Quarta', '13:00:00', '17:00:00'),
  (4, 4, 'Quinta', '08:00:00', '12:00:00'),
  (5, 5, 'Sexta', '14:00:00', '18:00:00');

-- 7. DROGA (10 registros)
INSERT INTO DROGA (id_droga, nome, descricao) VALUES
  (1, 'Dipirona Sodica', 'Analgesico e antitermico'),
  (2, 'Amoxicilina', 'Antibiotico betalactamico'),
  (3, 'Losartana Potassica', 'Anti-hipertensivo'),
  (4, 'Metformina', 'Hipoglicemiante oral'),
  (5, 'Omeprazol', 'Inibidor de bomba de protons'),
  (6, 'Azitromicina', 'Antibiotico macrolideo'),
  (7, 'Ibuprofeno', 'Anti-inflamatorio nao esteroide'),
  (8, 'Salbutamol', 'Broncodilatador'),
  (9, 'Sinvastatina', 'Hipolipemiante'),
  (10, 'Paracetamol', 'Analgesico e antitermico');

-- 8. MEDICAMENTO (10 registros)
INSERT INTO MEDICAMENTO (idDROGA, principio_ativo, concentracao, forma_farmaceutica, fabricante) VALUES
  (1, 'Dipirona Sodica', '500mg', 'Comprimido', 'EMS'),
  (2, 'Amoxicilina', '500mg', 'Capsula', 'Medley'),
  (3, 'Losartana Potassica', '50mg', 'Comprimido', 'Neo Quimica'),
  (4, 'Cloridrato de Metformina', '850mg', 'Comprimido', 'Eurofarma'),
  (5, 'Omeprazol', '20mg', 'Capsula', 'Sandoz'),
  (6, 'Azitromicina', '500mg', 'Comprimido', 'Teuto'),
  (7, 'Ibuprofeno', '400mg', 'Comprimido', 'Apsen'),
  (8, 'Sulfato de Salbutamol', '100mcg/dose', 'Aerossol', 'Glaxo'),
  (9, 'Sinvastatina', '20mg', 'Comprimido', 'Ache'),
  (10, 'Paracetamol', '750mg', 'Comprimido', 'Hypera');

-- 9. VACINA (10 registros)
INSERT INTO VACINA (idDROGA, doenca_alvo, numero_de_doses, faixa_etaria, via_aplicacao) VALUES
  (1, 'Febre Amarela', 1, 'A partir de 9 meses', 'Subcutanea'),
  (2, 'Hepatite B', 3, 'Todas as idades', 'Intramuscular'),
  (3, 'Influenza', 1, 'A partir de 6 meses', 'Intramuscular'),
  (4, 'Tetano', 3, 'Todas as idades', 'Intramuscular'),
  (5, 'Difteria', 3, 'Infantil e adulto', 'Intramuscular'),
  (6, 'Sarampo', 2, '12 meses a 59 anos', 'Subcutanea'),
  (7, 'Rubeola', 2, '12 meses a 59 anos', 'Subcutanea'),
  (8, 'Caxumba', 2, '12 meses a 59 anos', 'Subcutanea'),
  (9, 'Poliomielite', 3, '2 meses a 4 anos', 'Intramuscular'),
  (10, 'HPV', 1, '9 a 14 anos', 'Intramuscular');

-- 10. SORO (5 registros)
INSERT INTO SORO (idDROGA, tipo_soro, indicacao, via_aplicacao) VALUES
  (1, 'Antibotulinico', 'Botulismo', 'Intravenosa'),
  (2, 'Antirrabico', 'Exposicao a raiva grave', 'Intramuscular'),
  (3, 'Antitetanico', 'Prevencao/tratamento de tetano', 'Intramuscular'),
  (4, 'Antiofidico Botropico', 'Picada de jararaca', 'Intravenosa'),
  (5, 'Antidifterico', 'Difteria', 'Intravenosa');

-- 11. ESTOQUE (10 registros)
INSERT INTO ESTOQUE (id_estoque, idPOSTO, idDROGA, numero_lote, validade, quantidade_disponivel, data_atualizacao) VALUES
  (1, 1, 1, 'LOTE-A01', '2027-08-31', 120, '2026-11-20 08:30:00'),
  (2, 1, 2, 'LOTE-A02', '2027-06-15', 80, '2026-11-20 09:00:00'),
  (3, 1, 3, 'LOTE-A03', '2027-10-10', 150, '2026-11-20 09:15:00'),
  (4, 2, 4, 'LOTE-B01', '2027-05-20', 95, '2026-11-21 10:00:00'),
  (5, 2, 5, 'LOTE-B02', '2027-09-01', 110, '2026-11-21 10:20:00'),
  (6, 2, 6, 'LOTE-B03', '2027-11-30', 60, '2026-11-21 11:00:00'),
  (7, 3, 7, 'LOTE-C01', '2027-07-12', 140, '2026-11-22 14:00:00'),
  (8, 3, 8, 'LOTE-C02', '2027-04-25', 50, '2026-11-22 14:30:00'),
  (9, 3, 9, 'LOTE-C03', '2027-12-01', 85, '2026-11-22 15:00:00'),
  (10, 3, 10, 'LOTE-C04', '2028-01-15', 200, '2026-11-22 15:30:00');

-- 12. HISTORICO_ESTOQUE (6 registros)
INSERT INTO HISTORICO_ESTOQUE (id_historico, idESTOQUE, tipo_movimentacao, quantidade, data_movimentacao, descricao) VALUES
  (1, 1, 'ENTRADA', 150, '2026-11-01 08:00:00', 'Remessa mensal'),
  (2, 1, 'SAIDA', 30, '2026-11-10 11:15:00', 'Dispensacao ambulatorial'),
  (3, 2, 'ENTRADA', 100, '2026-11-02 09:00:00', 'Remessa mensal'),
  (4, 4, 'ENTRADA', 120, '2026-11-03 08:30:00', 'Reposicao de estoque'),
  (5, 7, 'ENTRADA', 160, '2026-11-04 10:00:00', 'Remessa mensal'),
  (6, 7, 'SAIDA', 20, '2026-11-15 16:00:00', 'Atendimento de urgencia');

-- 13. ALERGIA (5 registros)
INSERT INTO ALERGIA (id_alergia, nome, tipo, gravidade, descricao) VALUES
  (1, 'Penicilina', 'Medicamento', 'Alta', 'Reacao cutanea e risco anafilatico'),
  (2, 'Dipirona', 'Medicamento', 'Moderada', 'Urticaria leve'),
  (3, 'Amendoim', 'Alimentar', 'Alta', 'Edema labial e falta de ar'),
  (4, 'Poeira Domestica', 'Ambiental', 'Leve', 'Rinite alergica sazonal'),
  (5, 'Latex', 'Contato', 'Moderada', 'Dermatite de contato');

-- 14. CARTAO_VACINACAO (3 registros)
INSERT INTO CARTAO_VACINACAO (id_cartao) VALUES
  (1),
  (2),
  (3);

-- 15. USUARIO (3 registros)
INSERT INTO USUARIO (id_usuario, idCARTAO, nome, cpf, senha, idade, data_nascimento, sexo) VALUES
  (1, 1, 'Mariana Santos', 123456789, 'hash_senha_01', 28, '1998-04-12', 'F'),
  (2, 2, 'Carlos Oliveira', 234567890, 'hash_senha_02', 35, '1991-09-23', 'M'),
  (3, 3, 'Fernanda Lima', 345678901, 'hash_senha_03', 22, '2004-01-17', 'F');

-- 16. ALERGIAS_USUARIO (4 registros: Usuario 1 = 3 alergias; Usuario 2 = 1 alergia; Usuario 3 = 0 alergias)
INSERT INTO ALERGIAS_USUARIO (idUSUARIO, idALERGIA) VALUES
  (1, 1),
  (1, 3),
  (1, 4),
  (2, 2);

-- 17. REGISTRO_VACINA (9 registros: 3 vacinas diferentes por usuario)
INSERT INTO REGISTRO_VACINA (id_registro, idCARTAO, idVACINA, idMEDICO, idPOSTO, dose_aplicada, data_vacinacao, data_proxima) VALUES
  -- Cartao 1 (Usuario 1): vacinas 1, 2, 3
  (1, 1, 1, 1, 1, 1, '2025-03-10', NULL),
  (2, 1, 2, 2, 1, 1, '2025-05-15', '2025-06-15'),
  (3, 1, 3, 1, 1, 1, '2026-04-02', '2027-04-02'),
  -- Cartao 2 (Usuario 2): vacinas 4, 5, 6
  (4, 2, 4, 3, 2, 1, '2025-02-20', '2025-03-20'),
  (5, 2, 5, 4, 2, 1, '2025-07-08', '2025-08-08'),
  (6, 2, 6, 3, 2, 1, '2026-01-19', '2026-02-19'),
  -- Cartao 3 (Usuario 3): vacinas 7, 8, 9
  (7, 3, 7, 5, 3, 1, '2025-06-11', '2025-07-11'),
  (8, 3, 8, 5, 3, 1, '2025-09-25', '2025-10-25'),
  (9, 3, 9, 5, 3, 1, '2026-08-14', '2026-09-14');

-- 18. TIPO_ATENDIMENTO (3 registros)
INSERT INTO TIPO_ATENDIMENTO (id_atendimento, descricao) VALUES
  (1, 'Consulta de Rotina'),
  (2, 'Atendimento de Urgencia'),
  (3, 'Acompanhamento de Vacinacao');

-- 19. CONSULTA (3 registros)
INSERT INTO CONSULTA (id_consulta, idUSUARIO, idVINCULO, idDATAHORARIO, idATENDIMENTO) VALUES
  (1, 1, 1, '2026-11-23 08:30:00', 1),
  (2, 2, 3, '2026-11-24 14:00:00', 3),
  (3, 3, 5, '2026-11-25 15:00:00', 2);

COMMIT;