    var express = require("express")
    var router = express.Router()

    var dashboardController = require("../controllers/dashboardController");

    // router.get("/listarIndicadores", function (req, res) {
    //     dashboardController.listarIndicadores(req, res)
    // })

    router.get("/contarGeradores", function (req, res) {
        dashboardController.contarGeradores(req, res);
    });

    router.get("/contarLeituras", function (req, res) {
        dashboardController.contarLeituras(req, res);
    });

    router.get("/contarCriticos", function (req, res) {
        dashboardController.contarCriticos(req, res);
    });

    router.get("/contarAtencao", function (req, res) {
        dashboardController.contarAtencao(req, res);
    });

    router.get("/contarNormal", function (req, res) {
        dashboardController.contarNormal(req, res);
    });

    router.get("/listarGeradores", function (req, res) {
        dashboardController.listarGeradores(req, res);
    });

    module.exports = router