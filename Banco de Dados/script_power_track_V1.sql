CREATE DATABASE PowerTrack;
DROP DATABASE PowerTrack;

USE PowerTrack;

CREATE TABLE empresa (
	id INT AUTO_INCREMENT PRIMARY KEY,
	nome_fantasia VARCHAR(100) NOT NULL,
	cnpj CHAR(14) NOT NULL UNIQUE,
	email VARCHAR(150) NOT NULL UNIQUE,
	telefone_empresa CHAR(11) NOT NULL,
    codigo_empresa CHAR(8) NOT NULL UNIQUE,
    fk_empresa_fabricante INT,
	CONSTRAINT chk_empresa_fabricante
	FOREIGN KEY(fk_empresa_fabricante)
	REFERENCES empresa(id)
);

CREATE TABLE usuario (
	id INT AUTO_INCREMENT PRIMARY KEY,
	nome VARCHAR(40) NOT NULL,
    sobrenome VARCHAR(100) NOT NULL,
	email VARCHAR(100) NOT NULL UNIQUE,
	senha VARCHAR(45) NOT NULL,
    status_usuario TINYINT NOT NULL DEFAULT 1,
	CONSTRAINT chk_usuario_status CHECK (status_usuario IN (0, 1)),
	fk_empresa INT NOT NULL,
	CONSTRAINT chk_usuario_empresa
    FOREIGN KEY (fk_empresa)
    REFERENCES empresa(id)
); 

CREATE TABLE endereco (
	id INT AUTO_INCREMENT PRIMARY KEY,
    logradouro VARCHAR(50) NOT NULL,
    numero VARCHAR(50),
    bairro VARCHAR(50) NOT NULL,
    cidade VARCHAR(50) NOT NULL,
    cep CHAR(8) NOT NULL,
    fk_empresa INT NOT NULL,
    CONSTRAINT chk_endereco_empresa 
    FOREIGN KEY (fk_empresa) 
    REFERENCES empresa(id)
);

CREATE TABLE gerador (
	id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(45) NOT NULL,
	modelo VARCHAR(50) NOT NULL,
	capacidade_tanque_litros DECIMAL(12,2) NOT NULL,
	largura_tanque_cm DECIMAL(6,2) NOT NULL,
	altura_tanque_cm DECIMAL(6,2) NOT NULL,
	fk_empresa INT NOT NULL,
	CONSTRAINT chk_gerador_empresa
    FOREIGN KEY (fk_empresa)
    REFERENCES empresa(id)
);

CREATE TABLE sensor (
	id INT AUTO_INCREMENT PRIMARY KEY,
	modelo VARCHAR(20) NOT NULL,
	data_instalacao_sensor DATE NOT NULL,
	status_sensor VARCHAR(20) NOT NULL DEFAULT 'Ativo',
	CONSTRAINT chk_status_sensor CHECK (status_sensor IN ('Ativo', 'Inativo')),
    tipo_alerta VARCHAR(20) DEFAULT 'Normal', -- Vai ser definido através do nivel do combustivel, com Case
    CONSTRAINT chk_tipo_alerta CHECK (tipo_alerta IN ('Critico', 'Atenção', 'Normal')),
	fk_gerador INT NOT NULL,
	CONSTRAINT chk_sensor_gerador
	FOREIGN KEY (fk_gerador)
	REFERENCES gerador(id)
    ON DELETE CASCADE
);

CREATE TABLE medida (
	id INT AUTO_INCREMENT PRIMARY KEY,
	data_medicao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
	distancia_cm DECIMAL(6,2) NOT NULL,
	fk_sensor INT NOT NULL,
  	CONSTRAINT chk_medidas_sensor
	FOREIGN KEY (fk_sensor)
	REFERENCES sensor(id)
    ON DELETE CASCADE
);

INSERT INTO empresa (nome_fantasia, cnpj, email, telefone_empresa, codigo_empresa, fk_empresa_fabricante) VALUES
('Data Center 67', '11111111111111', 'batata@gmail.com', '11999999999', '11111111', NULL);



-- INSERINDO DADOS NAS TABELAS 
INSERT INTO empresa (nome_fantasia, cnpj, email, telefone_empresa, codigo_empresa, fk_empresa_fabricante) VALUES 
('Data Center Alpha','67283849000198', 'datacenteralpha@gmail.com', '11973625364', '77890651', NULL),
('Hospital Vida+', '24873281000175', 'hospitalvida@gmail.com', '11928352182', '28970985', 1),
('Shopping Central', '26137895000177', 'shoppingcentral@gmail.com', '11987886576', '51278642', 1),
('Universidade São Paulo', '76243547000197', 'universidadesp@gmail.com', '11924351167', '78329045', 1),
('Shopping Paulista', '23775668000139', 'shoppingpaulista@gmail.com', '11988045865', '87538426', 1);


INSERT INTO endereco (logradouro, numero, bairro, cidade, cep, fk_empresa) VALUES
('Avenida Paulista', '1500', 'Bela Vista', 'São Paulo', '01310200', 1),
('Rua das Flores', '245', 'Centro', 'Santo André', '09010120', 2),
('Avenida Industrial', '850', 'Campestre', 'Santo André', '09080510', 3),
('Rua do Comércio', '1200', 'Centro', 'São Bernardo do Campo', '09710100', 4),
('Avenida Universitária', '500', 'Butantã', 'São Paulo', '05508000', 5);

INSERT INTO usuario (nome, sobrenome, email, senha, status_usuario, fk_empresa) VALUES 
('Admin', 'teste', 'teste@gmail.com', 'Teste1234', 1, 1 ),
('Teste', 'admin', 'admin@gmail.com', 'Admin1234', 1, 1);

INSERT INTO gerador (nome, modelo, capacidade_tanque_litros, largura_tanque_cm, altura_tanque_cm, fk_empresa) VALUES
('GER - 01', 'VoltForce', 10000.00, 200.00, 200.00, 2),
('GER - 02', 'VoltForce', 5000.00, 160.00, 160.00, 3),
('GER - 03', 'VoltForce', 8000.00, 200.00, 200.00, 4),
('GER - 04', 'VoltForce', 6000.00, 180.00, 180.00, 5);


INSERT INTO sensor (modelo, data_instalacao_sensor, status_sensor, fk_gerador) VALUES 
('HC-SR04','2026-10-01','Ativo',1),
('HC-SR04','2026-10-02','Ativo',2),
('HC-SR04','2026-10-03','Ativo',3),
('HC-SR04','2026-10-04','Ativo',4);


INSERT INTO medida (data_medicao, distancia_cm, fk_sensor) VALUES

-- GER-01 | Altura: 200 cm | Final: 82%
('2026-12-01 09:00:00', 26.00, 1), -- 87%
('2026-12-01 09:30:00', 28.00, 1), -- 86%
('2026-12-01 10:00:00', 30.00, 1), -- 85%
('2026-12-01 10:30:00', 32.00, 1), -- 84%
('2026-12-01 11:00:00', 34.00, 1), -- 83%
('2026-12-01 11:30:00', 36.00, 1), -- 82%

-- GER-02 | Altura: 160 cm | Final: 64%
('2026-12-01 09:00:00', 48.00, 2), -- 70%
('2026-12-01 09:30:00', 49.60, 2), -- 69%
('2026-12-01 10:00:00', 51.20, 2), -- 68%
('2026-12-01 10:30:00', 52.80, 2), -- 67%
('2026-12-01 11:00:00', 56.00, 2), -- 65%
('2026-12-01 11:30:00', 57.60, 2), -- 64%

-- GER-03 | Altura: 200 cm | Final: 25%
('2026-12-01 09:00:00', 136.00, 3), -- 32%
('2026-12-01 09:30:00', 138.00, 3), -- 31%
('2026-12-01 10:00:00', 140.00, 3), -- 30%
('2026-12-01 10:30:00', 144.00, 3), -- 28%
('2026-12-01 11:00:00', 146.00, 3), -- 27%
('2026-12-01 11:30:00', 150.00, 3), -- 25%

-- GER-04 | Altura: 180 cm | Final: 73%
('2026-12-01 09:00:00', 37.80, 4), -- 79%
('2026-12-01 09:30:00', 39.60, 4), -- 78%
('2026-12-01 10:00:00', 41.40, 4), -- 77%
('2026-12-01 10:30:00', 43.20, 4), -- 76%
('2026-12-01 11:00:00', 46.80, 4), -- 74%
('2026-12-01 11:30:00', 48.60, 4); -- 73%


-- CRIAÇÃO DAS VIEWS PARA API 

-- SELECTS DA DASHBOARD GERAL 
-- VIEW GERADORES MONITORADOS  
CREATE VIEW vw_geradores_monitorados AS
SELECT
    g.id,
    g.nome AS nomeGerador,
    e.nome_fantasia AS nomeEmpresa
FROM gerador g
JOIN empresa e
    ON g.fk_empresa = e.id;

SELECT * FROM vw_geradores_monitorados;


-- VIEW KPI TOTAL_GERADORES
CREATE VIEW vw_total_geradores AS
SELECT COUNT(*) AS totalGeradores
FROM vw_geradores_monitorados;

SELECT * FROM vw_total_geradores;


-- VIEW PARA SITUAÇÃO DOS GERADORES 
CREATE VIEW vw_situacao_geradores AS
SELECT
    g.id AS idGerador,
    g.nome AS nomeGerador,
    e.nome_fantasia AS nomeEmpresa,

    ROUND(
        (1 - (m.distancia_cm / g.altura_tanque_cm)) * 100,
        2
    ) AS percentualCombustivel,

    CASE
        WHEN (1 - (m.distancia_cm / g.altura_tanque_cm)) * 100 <= 25
            THEN 'Crítico'
        WHEN (1 - (m.distancia_cm / g.altura_tanque_cm)) * 100 <= 75
            THEN 'Atenção'
        ELSE 'Normal'
    END AS statusCombustivel

FROM gerador g
JOIN empresa e
    ON g.fk_empresa = e.id
JOIN sensor s
    ON s.fk_gerador = g.id
JOIN medida m
    ON m.fk_sensor = s.id

  AND s.status_sensor = 'Ativo'
  AND m.data_medicao = (
      SELECT MAX(m2.data_medicao)
      FROM medida m2
      WHERE m2.fk_sensor = s.id
  );
  
SELECT * FROM vw_situacao_geradores;


-- VIEW KPI CRITICOS
CREATE VIEW vw_total_criticos AS
SELECT COUNT(*) AS totalCriticos
FROM vw_situacao_geradores
WHERE statusCombustivel = 'Crítico';

SELECT * FROM vw_total_criticos;


-- VIEW KPI ATENÇÃO
CREATE VIEW vw_total_atencao AS
SELECT COUNT(*) AS totalAtencao
FROM vw_situacao_geradores
WHERE statusCombustivel = 'Atenção';

SELECT * FROM vw_total_atencao;

-- VIEW KPI NORMAL
CREATE VIEW vw_total_normais AS
SELECT COUNT(*) AS totalNormais
FROM vw_situacao_geradores
WHERE statusCombustivel = 'Normal';

SELECT * FROM vw_total_normais;


-- VIEW LISTAGEM DOS GERADORES TABELA DASHBOARD
CREATE VIEW vw_listagem_geradores AS
SELECT
    gm.id,
    gm.nomeGerador,
    gm.nomeEmpresa,
    sg.percentualCombustivel,
    sg.statusCombustivel
FROM vw_geradores_monitorados gm
LEFT JOIN vw_situacao_geradores sg
    ON gm.id = sg.idGerador;

SELECT * FROM vw_listagem_geradores;



-- SELECTS DA TELA GERADOR ESPECIFICO 

CREATE VIEW vw_detalhes_geradores AS
SELECT
    g.id,
    g.nome AS nomeGerador,
    g.modelo,
    g.capacidade_tanque_litros,
    s.status_sensor,
    s.data_instalacao_sensor,
    
	ROUND(
        (1 - (m.distancia_cm / g.altura_tanque_cm)) * 100,
        2
    ) AS percentualCombustivel,

    CASE
        WHEN m.id IS NULL THEN 'Sem leitura'
        WHEN (1 - (m.distancia_cm / g.altura_tanque_cm)) * 100 <= 25
            THEN 'Crítico'
        WHEN (1 - (m.distancia_cm / g.altura_tanque_cm)) * 100 <= 75
            THEN 'Atenção'
        ELSE 'Normal'
    END AS statusCombustivel,

    e.nome_fantasia AS nomeEmpresa,
	en.logradouro,
    en.numero,
    en.bairro,
    en.cidade,
	TIMESTAMPDIFF(
    MINUTE,
    m.data_medicao,
    NOW()
) AS minutosDesdeUltimaLeitura

FROM gerador g
JOIN empresa e
    ON g.fk_empresa = e.id
LEFT JOIN endereco en
    ON en.fk_empresa = e.id
LEFT JOIN sensor s
    ON s.fk_gerador = g.id
LEFT JOIN medida m
    ON m.fk_sensor = s.id
    AND m.data_medicao = (
        SELECT MAX(m2.data_medicao)
        FROM medida m2
        WHERE m2.fk_sensor = s.id
    );

SELECT * FROM vw_detalhes_geradores;

-- SELECT PARA ULTIMAS LEITURAS 
CREATE VIEW vw_ultimas_leituras AS
SELECT
    g.id AS idGerador,
    g.nome AS nomeGerador,
    m.id AS idMedicao,
    m.data_medicao AS dataMedicao,

    ROUND(
        (1 - (m.distancia_cm / g.altura_tanque_cm)) * 100,
        2
    ) AS percentualCombustivel,

    CASE
        WHEN (1 - (m.distancia_cm / g.altura_tanque_cm)) * 100 <= 25
            THEN 'Crítico'
        WHEN (1 - (m.distancia_cm / g.altura_tanque_cm)) * 100 <= 75
            THEN 'Atenção'
        ELSE 'Normal'
    END AS statusCombustivel

FROM medida m
JOIN sensor s
    ON m.fk_sensor = s.id
JOIN gerador g
    ON s.fk_gerador = g.id;
    
SELECT * FROM vw_ultimas_leituras
 ORDER BY dataMedicao DESC LIMIT 6;
