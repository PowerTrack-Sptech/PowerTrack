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
    var idEmpresa = req.params.idEmpresa;
    dashboardModel.contarGeradores(idEmpresa)
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

function contarLeituras(req,res) {
    var idEmpresa = req.params.idEmpresa;
    dashboardModel.contarLeituras(idEmpresa)
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

function contarCriticos(req, res) {
    var idEmpresa = req.params.idEmpresa;
    dashboardModel.contarCriticos(idEmpresa)
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

function contarAtencao(req, res) {
    var idEmpresa = req.params.idEmpresa;
    dashboardModel.contarAtencao(idEmpresa)
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

function contarNormal(req, res) {
    var idEmpresa = req.params.idEmpresa;
    dashboardModel.contarNormal(idEmpresa)
        .then(function (resultado) {
            res.status(200).json(resultado);
        });
}

function listarGeradores(req, res) {
    var idEmpresa = req.params.idEmpresa;
    dashboardModel.listarGeradores(idEmpresa)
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