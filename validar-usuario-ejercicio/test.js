const validarUsuario = require("./validarUsuario");

// Usuario válido
const usuario1 = {
    nombre: "Carol",
    edad: 25,
    correo: "carol@example.com"
};

// Usuario inválido
const usuario2 = {
    nombre: "",
    edad: 17,
    correo: "correoSinArroba.com"
};

console.log("Prueba usuario 1:", validarUsuario(usuario1));
console.log("Prueba usuario 2:", validarUsuario(usuario2));
