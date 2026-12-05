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

function verificarPermisos() {

};