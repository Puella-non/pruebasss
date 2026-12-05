/*Tu reto:

Crea una función llamada verificarPermisos() que realice lo siguiente:
1. Compruebe cuáles permisos solicitados ya tiene el usuario.
2. Identifique cuáles permisos le hacen falta.
3. Compruebe si existen permisos solicitados que no estén disponibles en el sistema.
4. Muestre si el usuario tiene todos los permisos solicitados o no.
5. Muestre cuántos permisos tiene actualmente el usuario.*/

const permisosDisponibles = new Set([
    "leer",
    "crear",
    "editar",
    "eliminar",
    "administrar"
]);

const permisosUsuario = new Set([
    "leer",
    "crear",
    "editar"
]);

const permisosSolicitados = new Set([
    "leer",
    "editar",
    "eliminar",
    "administrar"
]);

//Se recorren todos los permisos del set permisosSolicitados
//Se comprueba si cada permiso también existe en el set de permisosUsuario
function verificarPermisos() {

    const permisosQueTiene = new Set();

    for (const permiso of permisosSolicitados) {

        if (permisosUsuario.has(permiso)) {

            // Se guardan los permisos repetidos en el array vacío
            permisosQueTiene.add(permiso)
        }
    }

    const permisosQueFaltan = new Set();

    for (const permiso of permisosSolicitados) {

        if (!permisosUsuario.has(permiso)) {

            // Se guardan los permisos que NO! están en permisosUsuarios
            permisosQueFaltan.add(permiso)
        }
    }

    const permisosNoDisponibles = new Set();

    for (const permiso of permisosSolicitados) {

        if (!permisosDisponibles.has(permiso)) {

            // Se guardan los permisos que NO! están en permisosDisponibles
            permisosNoDisponibles.add(permiso)
        }
    }

    //Mostrar resultados
    console.log("Permisos solicitados que ya tiene el usuario: ", permisosQueTiene);

    console.log("Permisos que le hacen falta: ", permisosQueFaltan);
    
    console.log("Permisos solicitados que no estén disponibles en el sistema");
    if (permisosNoDisponibles=== 0){
        console.log("no hay");
    }
    else {
        console.log(permisosNoDisponibles);
    }

    console.log("El usuario tiene todos los permisos solicitados?");
    if (permisosQueFaltan.size === 0) {
        console.log("Si tiene todos los permisos");
    } else {
        console.log("No tiene todos los permisos");
    }

    console.log("Número de permisos que el usuario tiene actualmente: ", permisosUsuario.size);
}

verificarPermisos()

