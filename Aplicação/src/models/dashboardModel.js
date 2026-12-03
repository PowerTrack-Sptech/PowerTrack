var database = require("../database/config");


function contarGeradores(idEmpresa) {
    var instrucaoSql = `
    SELECT totalGeradores FROM vw_total_geradores
    WHERE fk_empresa = ?;

    `;

    return database.executar(instrucaoSql, [idEmpresa]);
}

function contarLeituras(idEmpresa) {
    var instrucaoSql = `
    SELECT COUNT(*) AS totalLeituras
    FROM medida
    WHERE fk_empresa = ?;

    `;

    return database.executar(instrucaoSql, [idEmpresa])
}

function contarCriticos(idEmpresa) {
    var instrucaoSql = `
    SELECT * FROM vw_total_criticos
    WHERE fk_empresa = ?;
    `;

    return database.executar(instrucaoSql, [idEmpresa]);
}

function contarAtencao(idEmpresa) {
    var instrucaoSql = `
    SELECT * FROM vw_total_atencao
    WHERE fk_empresa = ?;
    `;

    return database.executar(instrucaoSql, [idEmpresa]);
}

function contarNormal(idEmpresa) {
    var instrucaoSql = `
    SELECT * FROM vw_total_normais
    WHERE fk_empresa = ?;
    `;

    return database.executar(instrucaoSql, [idEmpresa]);
}

function listarGeradores(idEmpresa) {
    var instrucaoSql = `
    SELECT * FROM vw_listagem_geradores
    ORDER BY percentualCombustivel ASC
    WHERE fk_empresa = ?;
    `;

    return database.executar(instrucaoSql, [idEmpresa]);

}

module.exports = {
    contarGeradores,
    contarLeituras,
    contarCriticos,
    contarAtencao,
    contarNormal,
    listarGeradores
}