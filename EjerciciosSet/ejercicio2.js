/*Tu reto:
1. Crear un conjunto vacío.
2. Recorrer el arreglo con un ciclo.
3. Agregar cada estudiante al Set.
4. Mostrar los estudiantes que asistieron sin repetir.
5. Mostrar el total de estudiantes presentes. */

const estudiantes = [
  "Carlos",
  "María",
  "Pedro",
  "Carlos",
  "Ana",
  "María",
  "Luis",
  "Pedro"
];

const estu = new Set();

for (const e of estudiantes) {
    estu.add(e);
}

for(const e of estu) {
    console.log(e);
}

console.log("estudiantes totales:", estu.size);