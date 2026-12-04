var telaGeradorModel = require("../models/telaGeradorModel");

function buscarDetalhes(req, res) {

    var idGerador = req.params.idGerador;

    telaGeradorModel.buscarDetalhes(idGerador)
        .then(function (resultado) {

            console.log(resultado);
            res.status(200).json(resultado);

        })
        .catch(function (erro) {

            console.log(erro);
            res.status(500).json(erro.sqlMessage);

        });
}

function listarLeituras(req, res) {
    var idGerador = req.params.idGerador;

    telaGeradorModel.listarLeituras(idGerador)
        .then(function (resultado) {

            res.status(200).json(resultado)

        })
        .catch(function (erro) {

            console.log(erro);
            res.status(500).json(erro.sqlMessage);

        });
}

module.exports = {
    buscarDetalhes,
    listarLeituras
};