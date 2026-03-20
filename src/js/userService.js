import  { buscarUsuario , retornarTudo}   from "./userRepository.js";

export function obterUsuario(id) {
    return buscarUsuario(id);
}

export function obterTudo() {
    return retornarTudo();
}