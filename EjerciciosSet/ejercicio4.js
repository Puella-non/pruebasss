/*Tu reto:
1. Encontrar los clientes que aparecen en ambas tiendas.
2. Encontrar los clientes que compraron solamente en la tienda A.
3. Encontrar los clientes que compraron solamente en la tienda B.
4. Mostrar cuántos clientes diferentes hay entre las dos tiendas. */

const tiendaA = new Set([
    "Carlos",
    "María",
    "Pedro",
    "Ana",
    "Luis"
]);

const tiendaB = new Set([
    "María",
    "Pedro",
    "Sofía",
    "Andrés",
    "Carlos"
]);

 //Se recorren todos los clientes de la tienda A
 //Se comprueba si cada cliente también existe en la tienda B
console.log("clientes que compran en ambas tiendas:");
for (const cliente of tiendaA) {

    if (tiendaB.has(cliente)) {
        console.log(cliente);
    }
}

//Se comprueba si el cliente de tienda A NO! está en tienda B
console.log("clientes que compran en tienda A:");
for (const cliente of tiendaA) {

    if (!tiendaB.has(cliente)) {
        console.log(cliente);
    }
}

 //Se recorren todos los clientes de la tienda B
//Se comprueba si el cliente de tienda B NO! está en tienda A
console.log("clientes que compran en tienda B:");
for (const cliente of tiendaB) {

    if (!tiendaA.has(cliente)) {
        console.log(cliente);
    }

}

// Todos los clientes sin repetir
const totalClientes = new Set([...tiendaA, ...tiendaB]);
console.log("Clientes totales: ", totalClientes.size);