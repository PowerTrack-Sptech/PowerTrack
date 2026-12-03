var dashboardModel = require("../models/dashboardModel")

// function listarIndicadores(req, res) {
//     let geradoresMonitorados 
//     let geradoresCriticos
//     let geradoresAtencao
//     let geradoresEstaveis

//     dashboardModel.contarGeradores()
//         .then(function (retornoQuery) {
//             geradoresMonitorados = retornoQuery[0].totalGeradores
//         });
        
//     dashboardModel.contarCriticos()
//         .then(function (retornoQuery) {
//             geradoresCriticos = retornoQuery[0].totalCriticos
//         });

//     dashboardModel.contarAtencao()
//         .then(function (retornoQuery) {
//             geradoresAtencao = retornoQuery[0].totalAtencao
//         });

//     dashboardModel.contarNormal()
//         .then(function (retornoQuery) {
//             geradoresEstaveis = retornoQuery[0].totalNormais
//         });

//     const contrato = {
//         geradoresMonitorados,
//         geradoresCriticos,
//         geradoresAtencao,
//         geradoresEstaveis
//     }

//     console.log(contrato)

//     res.status(200).json(contrato)
// }



function contarGeradores(req, res) {
    dashboardModel.contarGeradores()
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

function contarLeituras(req,res) {
    dashboardModel.contarLeituras()
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

function contarCriticos(req, res) {
    dashboardModel.contarCriticos()
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

function contarAtencao(req, res) {
    dashboardModel.contarAtencao()
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

function contarNormal(req, res) {
    dashboardModel.contarNormal()
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

function listarGeradores(req, res) {
    dashboardModel.listarGeradores()
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

module.exports = {
    contarGeradores,
    contarLeituras,
    contarCriticos,
    contarAtencao,
    contarNormal,
    listarGeradores
}