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

router.delete("/excluir/:id", function (req, res) {
    geradorController.excluir(req, res);
});

router.put("/editar/:id", function (req, res) {
    geradorController.editar(req, res);
});



module.exports = router;