var express = require("express");
var router = express.Router();

var telaGeradorController = require("../controllers/telaGeradorController");

router.get("/detalhes/:idGerador", function (req, res) {

    telaGeradorController.buscarDetalhes(req, res);

})

module.exports = router;