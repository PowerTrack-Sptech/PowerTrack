var database = require("../database/config");

function contarGeradores() {
    var instrucaoSql = `
    SELECT totalGeradores FROM vw_total_geradores;
    `;

    return database.executar(instrucaoSql);
}

function contarLeituras() {
    var instrucaoSql = `
    SELECT COUNT(*) AS totalLeituras
    FROM medida;
    `

    return database.executar(instrucaoSql)
}

function contarCriticos() {
    var instrucaoSql = `
    SELECT * FROM vw_total_criticos;
    `;

    return database.executar(instrucaoSql);
}

function contarAtencao() {
    var instrucaoSql = `
    SELECT * FROM vw_total_atencao;
    `;

    return database.executar(instrucaoSql);
}

function contarNormal() {
    var instrucaoSql = `
    SELECT * FROM vw_total_normais;
    `;

    return database.executar(instrucaoSql);
}

function listarGeradores() {
    var instrucaoSql = `
    SELECT * FROM vw_listagem_geradores
    ORDER BY percentualCombustivel ASC;
    `;

    return database.executar(instrucaoSql);
}

module.exports = {
    contarGeradores,
    contarLeituras,
    contarCriticos,
    contarAtencao,
    contarNormal,
    listarGeradores
}