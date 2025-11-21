function validarUsuario(usuario) {
    if (!usuario.nombre || usuario.nombre.trim() === "") {
        return {
            valido: false,
            mensaje: "El nombre no puede estar vacío."
        };
    }

    if (usuario.edad < 18) {
        return {
            valido: false,
            mensaje: "El usuario debe ser mayor o igual a 18 años."
        };
    }

    if (!usuario.correo.includes("@")) {
        return {
            valido: false,
            mensaje: "El correo debe contener el símbolo @."
        };
    }

    return {
        valido: true,
        mensaje: "Usuario válido."
    };
}

module.exports = validarUsuario; // 👈 Necesario para que test.js pueda importarlo
