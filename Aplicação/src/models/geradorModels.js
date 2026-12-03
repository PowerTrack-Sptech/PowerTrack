var database = require("../database/config");

function cadastrar(nome, modelo, capacidade, largura, altura, idEmpresa) {
  
  var instrucaoSql = `INSERT INTO gerador (nome, modelo, capacidade_tanque_litros, largura_tanque_cm , altura_tanque_cm, fk_empresa)
VALUES (?, ?, ?, ?, ?, ?);`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql,[
    nome, modelo, capacidade, largura, altura, idEmpresa]);
}

function listar(idEmpresa) {
  var instrucaoSql = `
     SELECT
        g.id,
        g.nome,
        g.modelo,
        g.capacidade_tanque_litros,
        g.largura_tanque_cm,
        g.altura_tanque_cm,
        g.fk_empresa,
        e.nome_fantasia,
        e.fk_empresa_fabricante
        FROM gerador g
        INNER JOIN empresa e ON g.fk_empresa = e.id
        WHERE e.fk_empresa_fabricante = ?`;

  return database.executar(instrucaoSql, [idEmpresa]);
}

function listarEmpresas(idEmpresa) {

    var instrucaoSql = `
   SELECT id, nome_fantasia
        FROM empresa
        WHERE fk_empresa_fabricante = ?
        ORDER BY nome_fantasia;
    `;

    return database.executar(instrucaoSql,[idEmpresa]);
}

function excluir(id){
 var instrucaoSql = `DELETE FROM gerador WHERE id = ?;`
 
return database.executar(instrucaoSql, [id]);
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
  listarEmpresas,
  editar,
  excluir
}
