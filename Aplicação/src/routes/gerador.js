var express = require("express");
var router = express.Router();

var geradorController = require("../controllers/geradorController");

router.get("/cadastroGerador", function (req, res) {
    geradorController.cadastroGerador(req, res);
});

router.get("/listarEmpresa", function (req, res) {
    geradorController.listarEmpresa(req, res);
});

router.get("/excluirGerador", function (req, res) {
    geradorController.excluirGerador(req, res);
});

router.get("/editarGerador", function (req, res) {
    geradorController.editarGerador(req, res);
});



module.exports = router;