var geradorModel = require("../models/geradorModels");

function cadastrar(req, res) {
  var nome = req.body.nome;
  var modelo = req.body.modelo;
  var modelo = req.body.modelo;
  var modelo = req.body.modelo;
  var modelo = req.body.modelo;
  

  if (nome == undefined) {
    res.status(400).send("nome está undefined!");
  } else if (modelo == undefined) {
    res.status(400).send("modelo está undefined!");
  } else {


    geradorModel.cadastrar(nome, modelo)
      .then((resultado) => {
        res.status(201).json(resultado);
      }
      ).catch((erro) => {
        console.log(erro);
        console.log(
          "\nHouve um erro ao realizar o cadastro! Erro: ",
          erro.sqlMessage
        );
        res.status(500).json(erro.sqlMessage);
      });
  }
}

module.exports ={
    cadastrar
}