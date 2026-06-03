-- ============================================================
--  NAZCA COSMÉTICOS — Banco de Dados (Versão MySQL)
-- ============================================================

-- 1. SETOR
CREATE TABLE setor (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nome        VARCHAR(100)  NOT NULL,
    descricao   TEXT,
    ativo       BOOLEAN       NOT NULL DEFAULT TRUE,
    criado_em   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. CARGO
CREATE TABLE cargo (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nome        VARCHAR(100)  NOT NULL,
    setor_id    INT           NOT NULL,
    descricao   TEXT,
    ativo       BOOLEAN       NOT NULL DEFAULT TRUE,
    criado_em   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (setor_id) REFERENCES setor(id)
) ENGINE=InnoDB;

-- 3. COLABORADOR
CREATE TABLE colaborador (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    nome            VARCHAR(150)  NOT NULL,
    email           VARCHAR(150)  UNIQUE NOT NULL,
    matricula       VARCHAR(50)   UNIQUE NOT NULL,
    cargo_id        INT           NOT NULL,
    data_admissao   DATE          NOT NULL,
    ativo           BOOLEAN       NOT NULL DEFAULT TRUE,
    criado_em       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cargo_id) REFERENCES cargo(id)
) ENGINE=InnoDB;

-- 4. POP (Procedimento Operacional Padrão)
CREATE TABLE pop (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    codigo          VARCHAR(20)   UNIQUE NOT NULL,
    titulo          VARCHAR(255)  NOT NULL,
    setor_id        INT           NOT NULL,
    versao          VARCHAR(10)   NOT NULL,
    data_validade   DATE          NOT NULL,
    descricao       TEXT,
    status          ENUM('ativo', 'revisao', 'obsoleto') DEFAULT 'ativo',
    criado_em       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (setor_id) REFERENCES setor(id)
) ENGINE=InnoDB;

-- 5. RELAÇÃO CARGO x POP (Define quais POPs são obrigatórios por cargo)
CREATE TABLE cargo_pop (
    cargo_id    INT NOT NULL,
    pop_id      INT NOT NULL,
    PRIMARY KEY (cargo_id, pop_id),
    FOREIGN KEY (cargo_id) REFERENCES cargo(id),
    FOREIGN KEY (pop_id)   REFERENCES pop(id)
) ENGINE=InnoDB;

-- 6. TREINAMENTO (Controle de conclusão)
CREATE TABLE treinamento_colaborador (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    colaborador_id  INT NOT NULL,
    pop_id          INT NOT NULL,
    data_conclusao  DATE NOT NULL,
    validade_trein  DATE NOT NULL,
    evidencia_url   VARCHAR(255), -- Link para PDF/Foto
    status          ENUM('concluido', 'pendente', 'vencido') DEFAULT 'concluido',
    criado_em       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (colaborador_id) REFERENCES colaborador(id),
    FOREIGN KEY (pop_id)         REFERENCES pop(id)
) ENGINE=InnoDB;

-- ============================================================
--  VIEWS (Relatórios Automáticos)
-- ============================================================

-- Relatório de POPs que vencem nos próximos 30 dias
CREATE VIEW vw_pops_vencendo AS
SELECT 
    p.id, p.codigo, p.titulo, s.nome AS setor, p.data_validade,
    DATEDIFF(p.data_validade, CURDATE()) AS dias_ate_vencimento
FROM pop p
JOIN setor s ON s.id = p.setor_id
WHERE p.data_validade <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)
  AND p.status = 'ativo';

-- Indicador de conformidade por setor (%)
CREATE VIEW vw_conformidade_setor AS
SELECT 
    s.nome AS setor,
    COUNT(tc.id) AS total_treinamentos,
    SUM(CASE WHEN tc.status = 'concluido' THEN 1 ELSE 0 END) AS concluidos,
    ROUND((SUM(CASE WHEN tc.status = 'concluido' THEN 1 ELSE 0 END) / COUNT(tc.id)) * 100, 2) AS percentual
FROM treinamento_colaborador tc
JOIN colaborador c ON c.id = tc.colaborador_id
JOIN cargo ca ON ca.id = c.cargo_id
JOIN setor s ON s.id = ca.setor_id
GROUP BY s.nome;

-- ============================================================
--  VIEW: Conformidade por colaborador
--  obrig = concluidos + pendentes  (nunca lido de campo salvo)
-- ============================================================

CREATE VIEW vw_conformidade_colaborador AS
SELECT
    c.id,
    c.nome,
    ca.nome                                          AS cargo,
    s.nome                                           AS setor,
    -- concluídos
    SUM(CASE WHEN tc.status = 'concluido' THEN 1 ELSE 0 END)  AS conc,
    -- pendentes (inclui vencidos que ainda precisam ser refeitos)
    SUM(CASE WHEN tc.status IN ('pendente', 'vencido') THEN 1 ELSE 0 END) AS pend,
    -- obrigatórios = soma dos dois acima (regra central)
    COUNT(tc.id)                                     AS obrig,
    ROUND(
      SUM(CASE WHEN tc.status = 'concluido' THEN 1 ELSE 0 END)
      / NULLIF(COUNT(tc.id), 0) * 100
    , 2)                                             AS conformidade_pct
FROM colaborador c
JOIN cargo   ca ON ca.id = c.cargo_id
JOIN setor   s  ON s.id  = ca.setor_id
LEFT JOIN treinamento_colaborador tc ON tc.colaborador_id = c.id
WHERE c.ativo = TRUE
GROUP BY c.id, c.nome, ca.nome, s.nome;
