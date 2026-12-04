var express = require("express");
var router = express.Router();

var telaGeradorController = require("../controllers/telaGeradorController");

router.get("/detalhes/:idGerador", function (req, res) {
    telaGeradorController.buscarDetalhes(req, res);
})

router.get("/leituras/:idGerador", function (req, res) {
    telaGeradorController.listarLeituras(req, res);
})

module.exports = router;