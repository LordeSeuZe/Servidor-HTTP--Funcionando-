import { obterUsuario, obterTudo } from "./userService.js";

export async function buscarUsuarioController(id) {
    try {
        return await obterUsuario(id);
    } catch (error) {
        throw error;
    }
}

export async function retornaUsuarios() {
    try {
        return await obterTudo();
    } catch (error) {
        throw error;
    }
}