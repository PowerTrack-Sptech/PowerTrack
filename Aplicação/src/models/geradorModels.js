var database = require("../database/config");

function cadastrar(nome, modelo, capacidade, largura, altura, empresaId) {
  
  var instrucaoSql = `INSERT INTO gerador (nome, modelo, capacidade_tanque_litros, largura_tanque, altura_tanque, fk_empresa)
VALUES (?, ?, ?, ?, ?, ?);`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql,[
    nome, modelo, capacidade, largura, altura, empresaId]);
}

function listar(idUsuario) {
  var instrucaoSql = `
  SELECT u.nome, 
  u.fk_empresa, 
  e.id, 
  e.nome_fantasia, 
  f.nome_fantasia, 
  e.cnpj, e.email, 
  e.telefone_empresa 
  FROM empresa e 
  JOIN empresa f ON e.id = f.fk_empresa_fabricante
  JOIN usuario u ON u.fk_empresa = e.id 
  WHERE u.id = ?; `;

  return database.executar(instrucaoSql, [idUsuario]);
}

function listarEmpresa() {

    var instrucaoSql = `
        SELECT id, nome_fantasia
        FROM empresa
        ORDER BY nome_fantasia;
    `;

    return database.executar(instrucaoSql);
}

function excluirGerador(){
 var instrucaoSql = `DELETE FROM gerador WHERE id = ?;`
 
return database.executar(instrucaoSql);
}

function editar(id, nome, modelo, capacidade, largura, altura, empresa) {

    var instrucaoSql = `
        UPDATE gerador
        SET nome = ?,
            modelo = ?,
            capacidade_tanque_litros = ?,
            largura_tanque_cm = ?,
            altura_tanque_cm = ?,
            fk_empresa = ?
        WHERE id = ?;
    `;
  return database.executar(instrucaoSql, [
        nome, modelo, capacidade, largura, altura, empresa, id
    ]);
}


module.exports = {
  cadastrar,
  listar,
  listarEmpresa,
  editar
}
