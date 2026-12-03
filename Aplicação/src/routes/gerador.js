var express = require("express");
var router = express.Router();

var geradorController = require("../controllers/geradorController");

router.post("/cadastroGerador", function (req, res) {
    geradorController.cadastrar(req, res);
});

router.get("/listar/:idEmpresa", function (req, res) {
    geradorController.listar(req, res);
});

router.get("/listarEmpresas/:idEmpresa", function (req, res) {
    geradorController.listarEmpresas(req, res);
});

router.get("/excluir/:id", function (req, res) {
    geradorController.excluirGerador(req, res);
});

router.put("/editar/:id", function (req, res) {
    geradorController.editarGerador(req, res);
});



module.exports = router;