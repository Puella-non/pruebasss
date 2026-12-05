
//Eliminar productos duplicados de un super mercado
/* Tu reto:
1. Crear un Set a partir del arreglo.
2. Eliminar automáticamente los productos duplicados.
3. Mostrar la lista de productos únicos.
4. Mostrar cuántos productos diferentes hay. */

const productos = [
  "Arroz",
  "Leche",
  "Pan",
  "Arroz",
  "Huevos",
  "Leche",
  "Café",
  "Pan"
];
 
// Los tres puntos es para desestructurar y hacer una copia del Array, para no modificar el arreglo original.
const productosNoRepetidos = [... new Set(productos)];
console.log(productosNoRepetidos);
console.log("cantidad de productos no duplicados: " + productosNoRepetidos.length);

const unicas = new Set(productos);
console.log([...unicas]);
console.log(unicas.size);

const unicas2 = [...new Set(productos)];
console.log(unicas2.length, unicas2);

// Notas:
// Set son llaves {} en este se utiliza .size
// Array son corchetes [] en este se utiliza .length
