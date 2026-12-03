    var express = require("express")
    var router = express.Router()

    var dashboardController = require("../controllers/dashboardController");


    // router.get("/listarIndicadores", function (req, res) {
    //     dashboardController.listarIndicadores(req, res)
    // })

    router.get("/contarGeradores/:idEmpresa", function (req, res) {
        dashboardController.contarGeradores(req, res);
    });

    router.get("/contarLeituras/:idEmpresa", function (req, res) {
        dashboardController.contarLeituras(req, res);
    });

    router.get("/contarCriticos/:idEmpresa", function (req, res) {
        dashboardController.contarCriticos(req, res);
    });

    router.get("/contarAtencao/:idEmpresa", function (req, res) {
        dashboardController.contarAtencao(req, res);
    });

    router.get("/contarNormal/:idEmpresa", function (req, res) {
        dashboardController.contarNormal(req, res);
    });

    router.get("/listarGeradores/:idEmpresa", function (req, res) {
        dashboardController.listarGeradores(req, res);
    });

    router.get("/listarIndicadores", function (req, res) {
        dashboardController.listarIndicadores(req, res)
    })

    module.exports = router