var database = require("../database/config");

function buscarDetalhes(idGerador) {
    var instrucaoSql = `SELECT * FROM vw_detalhes_geradores
                        WHERE id = ?;
                        `;

console.log("Executando a instrução SQL: <br>" + instrucaoSql);

return database.executar(instrucaoSql, [idGerador]);
}

function listarLeituras(idGerador) {
    var instrucaoSql = `
    SELECT * FROM vw_ultimas_leituras
    WHERE idGerador = ?
    ORDER BY dataMedicao DESC LIMIT 6
    `

    return database.executar(instrucaoSql, [idGerador])
}

module.exports = {
    buscarDetalhes,
    listarLeituras
};