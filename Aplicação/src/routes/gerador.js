var express = require("express");
var router = express.Router();

var geradorController = require("../controllers/geradorController");

router.get("/cadastroGerador", function (req, res) {
    geradorController.cadastroGerador(req, res);
});

module.exports = router;