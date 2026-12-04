
// var ambiente_processo = 'producao';
var ambiente_processo = 'desenvolvimento';

var caminho_env = ambiente_processo === 'producao' ? '.env' : '.env.dev';
// Acima, temos o uso do operador ternário para definir o caminho do arquivo .env
// A sintaxe do operador ternário é: condição ? valor_se_verdadeiro : valor_se_falso

require("dotenv").config({ path: caminho_env });

var express = require("express");
var cors = require("cors");
var path = require("path");
var PORTA_APP = process.env.APP_PORT;
var HOST_APP = process.env.APP_HOST;

var app = express();

var indexRouter = require("./Aplicação/src/routes/index");
var usuarioRouter = require("./Aplicação/src/routes/usuario");

var telaGeradorRouter = require("./Aplicação/src/routes/telaGerador");
var geradorRouter = require("./Aplicação/src/routes/gerador");

var dashboardRouter = require("./Aplicação/src/routes/dashboard")

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "Aplicação")));

app.use(cors());

app.use("/", indexRouter);
app.use("/usuarios", usuarioRouter);
app.use("/dashboard", dashboardRouter);

app.use("/telaGerador", telaGeradorRouter);

app.use("/dashboard", dashboardRouter);

app.use("/gerador", geradorRouter);

app.listen(PORTA_APP, function () {
    console.log(`
    ##   ##  ######   #####             ####       ##     ######     ##              ##  ##    ####    ######
    ##   ##  ##       ##  ##            ## ##     ####      ##      ####             ##  ##     ##         ##
    ##   ##  ##       ##  ##            ##  ##   ##  ##     ##     ##  ##            ##  ##     ##        ##
    ## # ##  ####     #####    ######   ##  ##   ######     ##     ######   ######   ##  ##     ##       ##
    #######  ##       ##  ##            ##  ##   ##  ##     ##     ##  ##            ##  ##     ##      ##
    ### ###  ##       ##  ##            ## ##    ##  ##     ##     ##  ##             ####     ##      ##
    ##   ##  ######   #####             ####     ##  ##     ##     ##  ##              ##      ####    ######
    
    Servidor do seu site já está rodando! Acesse o caminho a seguir para visualizar .: http://${HOST_APP}:${PORTA_APP} :.

    Você está rodando sua aplicação em ambiente de .:${process.env.AMBIENTE_PROCESSO}:.

        Se .:desenvolvimento:. você está se conectando ao banco local.
        Se .:producao:. você está se conectando ao banco remoto.

        Para alterar o ambiente, comente ou descomente as linhas 1 ou 2 no arquivo 'app.js'

    `);
});
