const users = [
    { id: 1, nome: "Rafael Cacho" },
    { id: 2, nome: "Leandro Guedes" },
];

export function retornarTudo() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (users.length > 0) {
                resolve(users);
            } else {
                reject("Nenhum usuário encontrado");
            }
        }, 2000);
    });
}

export function buscarUsuario(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const usuario = users.find(user => user.id == id)
            if (usuario) {
                resolve(`Usuário: ${usuario.nome}, com o ID: ${usuario.id}, foi encontrado!`);
            } else {
                reject(`Usuário não encontrado`)
            }
        }, 2000);
    })
}

