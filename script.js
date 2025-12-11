// ## **Exercícios Práticos**

// 1. **Criando uma Promise:**
//     - Escreva uma Promise que simule um download de arquivo:
//         - A Promise deve ser resolvida com a mensagem "Download concluído!" após 3 segundos.
//         - Se ocorrer um erro (simule com uma condição), ela deve ser rejeitada com a mensagem "Erro no download.".
// 2. **Encadeando Promises:**
//     - Crie uma função que retorne uma Promise simulando a verificação de um login:
//         - Se o login for válido, retorne "Login bem-sucedido!".
//         - Se o login falhar, rejeite com "Credenciais inválidas.".
//     - Encadeie `.then` e `.catch` para lidar com as respostas.
// 3. **Analogia com Compra Online:**
//     - Implemente uma Promise que:
//         - Simule um pedido pendente por 2 segundos.
//         - Resolva com a mensagem "Pedido aprovado e enviado!".
//         - Rejeite com a mensagem "Erro no pedido." caso uma condição falhe. 


const baixarArquivo = new Promise((resolve, reject) => {
    const erro = false; 
    setTimeout(() => {
        if (!erro) {
            resolve("Download concluído!");
        } else {
            reject("Erro no download.");
        }
    }, 3000);
});

baixarArquivo
    .then(message => console.log(message))
    .catch(error => console.error(error));


function verificarLogin(valido) {
    return new Promise((resolve, reject) => {
        if (valido) {
            resolve("Login bem-sucedido!");
        } else {
            reject("Credenciais inválidas.");
        }
    });
}


verificarLogin(true)
    .then(message => console.log(message))
    .catch(error => console.error(error));
verificarLogin(false)
    .then(message => console.log(message))
    .catch(error => console.error(error));


const pedido = new Promise((resolve, reject) => {
    const pedidoFeitoComSucesso = true; 
    setTimeout(() => {
        if (pedidoFeitoComSucesso) {
            resolve("Pedido aprovado e enviado!");
        }else {
            reject("Erro no pedido.");
        }
    }, 2000);
});
pedido
    .then(message => console.log(message))
    .catch(error => console.error(error));
