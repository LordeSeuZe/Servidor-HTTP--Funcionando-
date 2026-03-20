import http from "http";//repositório node
import { buscarUsuarioController, retornaUsuarios } from "./userController.js";

const server = http.createServer(async (req, res) => {//cria o sevidor
    //req = dados da requisição
    //res = resposta ao cliente
    //res.end = finaliza resposta
    console.log(req.url);
    console.log(req.method);

    //Rotas || Páginas || Sessões || Do que vc quiser chamar
    if (req.url === "/") {
        res.end("Servidor Funcionando")
    } else if (req.url === "/usuarios") {
        const usuarios = await retornaUsuarios()

        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(usuarios));
    }
    else if (req.url === "/usuarios/1") { 
        //startsWITH
    }
    else if (req.url === "/usuarios/2") {

    } else if (req.url === "/uzuarios" || req.url === "/usuarrios" || req.url === "/uzuarrios") {

        res.end("... https://pt.wikipedia.org/wiki/Ortografia_da_l%C3%ADngua_portuguesa veja um pouco disso antes de continuar")

    } else if (req.url === "/uzuario" || req.url === "/usuarrio" || req.url === "/uzuarrio") {
        res.end("... https://pt.wikipedia.org/wiki/Ortografia_da_l%C3%ADngua_portuguesa veja um pouco disso antes de continuar")

    } else {
        res.statusCode = 404;
        res.end('404\n Num tem nada aqui nao chefe! \n agora finja que voce sabe oque o erro 404 significa.');
    }
});


//Inicia o servidor
server.listen(5000, () => {
    console.log(`Servidor rodando em http://localhost:5000`);
    //Rota padrão 
});
//req.url: caminho acessado
//req.method: tipo da requisição
//GET: leitura de dados
// POST: envio de dados
// PUT: atualização
// DELETE: remoção