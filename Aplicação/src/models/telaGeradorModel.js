var database = require("../database/config");

function buscarDetalhes(idGerador) {
    var instrucaoSql = `SELECT * FROM vw_detalhes_geradores
                        WHERE id = ?;
                        `;

console.log("Executando a instrução SQL: <br>" + instrucaoSql);

return database.executar(instrucaoSql, [idGerador]);
}

module.exports = {
    buscarDetalhes
};