var geradorModel = require("../models/geradorModels");

function cadastrar(req, res) {
  var nome = req.body.nomeServer;
  var modelo = req.body.modeloServer;
  var capacidade = req.body.capacidadeServer;
  var empresa = req.body.empresaServer;
  var largura = req.body.larguraServer;
  var altura = req.body.alturaServer;
  
  

  if (nome == undefined) {
    res.status(400).send("nome está undefined!");
  } else if (modelo == undefined) {
    res.status(400).send("modelo está undefined!");
  } else if (capacidade == undefined) {
    res.status(400).send("capacidade está undefined!");
  } else if (empresa == undefined) {
    res.status(400).send("empresa está undefined!");
  } else if (largura == undefined) {
    res.status(400).send("largura está undefined!");
  } else if (altura == undefined) {
    res.status(400).send("altura está undefined!");
  } 
  else {
    geradorModel.cadastrar(nome, modelo, capacidade, largura, altura, empresa) 
      .then(function (resultado) {
            res.status(200).json(resultado);
      }
      ).catch(function(erro){
        console.log(erro);
        console.log(
          "\nHouve um erro ao realizar o cadastro! Erro: ",
          erro.sqlMessage
        );
        res.status(500).json(erro.sqlMessage);
      });
  }
}

function listar(req, res) {
  var idEmpresa = req.params.idEmpresa;
  
  console.log("ID recebido no Controller:", idEmpresa);
  console.log("Tipo do ID:", typeof idEmpresa);
  geradorModel.listar(idEmpresa)
  .then(function (resultado) {
  console.log("Geradores encontrados:", resultado);
  res.status(200).json(resultado);
  })
   .catch(function (erro) {
      console.log("Geradores encontrados:", resultado);
            console.log(erro);
            res.status(500).send(erro.sqlMessage);
  });;
}
function listarEmpresas(req, res) {
   var idEmpresa = req.params.idEmpresa;
    geradorModel.listarEmpresas(idEmpresa)
        .then(function (resultado) {
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).send(erro.sqlMessage);
        });
}

function editar(req, res) {

    var id = req.params.id;
    var nome = req.body.nomeServer;
    var modelo = req.body.modeloServer;
    var capacidade = req.body.capacidadeServer;
    var empresa = req.body.empresaServer;
    var largura = req.body.larguraServer;
    var altura = req.body.alturaServer;

    geradorModel.editar(id, nome, modelo, capacidade, largura, altura, empresa) 
        .then(function (resultado) {
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).send(erro.sqlMessage);
        });
}

function excluir(req, res) {

    var id = req.params.id;

    geradorModel.excluir(id)
        .then(function (resultado) {
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).send(erro.sqlMessage);
        });
}

module.exports ={
    cadastrar,
    listar,
    listarEmpresas,
    editar,
    excluir
}