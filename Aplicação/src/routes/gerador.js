var express = require("express");
var router = express.Router();

var geradorController = require("../controllers/geradorController");

router.get("/cadastroGerador", function (req, res) {
    geradorController.cadastroGerador(req, res);
});

router.get("/listar", function (req, res) {
    geradorController.listar(req, res);
});

router.get("/listarEmpresas", function (req, res) {
    geradorController.listarEmpresas(req, res);
});

router.get("/excluir/:id", function (req, res) {
    geradorController.excluirGerador(req, res);
});

router.get("/editar/:id", function (req, res) {
    geradorController.editarGerador(req, res);
});



module.exports = router;