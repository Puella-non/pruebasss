/*Tu reto:

Crea una función llamada registrarUsuario(nombre) que:
1. Reciba un nombre como parámetro.
2. Compruebe si el usuario ya existe utilizando has().
3. Si existe, muestre: "El usuario ya está registrado".
4. Si no existe, lo agregue utilizando add().
5. Muestre cuántos usuarios hay registrados. */

const usuarios = [
    "admin",
    "carlos123",
    "maria22",
    "pedro99",
];

const SetUsuarios = new Set([...usuarios]);

function registrarUsuario(nombre) {
    if (SetUsuarios.has(nombre)) {
        console.log("El usuario ya está registrado");
    }
    else {
        SetUsuarios.add(nombre);
        console.log("Usuario registrado correctamente");
        usuarios.push(nombre)
    }
}

registrarUsuario("pepito");
registrarUsuario("maria22");
registrarUsuario("pepito2");
registrarUsuario("pepito3");
registrarUsuario("pepito4");
console.log("Total de usuarios:", SetUsuarios.size);
console.log(SetUsuarios);
console.log(usuarios);
