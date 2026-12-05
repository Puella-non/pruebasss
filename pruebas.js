
class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);

    if (!this.cabeza) {
      this.cabeza = nuevo;
    } else {
      this.cola.siguiente = nuevo;
    }

    this.cola = nuevo;
    this.tamanio++;
  }

  eliminar(condicion) {
    if (!this.cabeza) return null;

    if (condicion(this.cabeza.dato)) {
      const dato = this.cabeza.dato;
      this.cabeza = this.cabeza.siguiente;

      if (!this.cabeza) this.cola = null;

      this.tamanio--;
      return dato;
    }

    let anterior = this.cabeza;

    while (anterior.siguiente) {
      if (condicion(anterior.siguiente.dato)) {
        const dato = anterior.siguiente.dato;

        anterior.siguiente = anterior.siguiente.siguiente;

        if (!anterior.siguiente) this.cola = anterior;

        this.tamanio--;
        return dato;
      }

      anterior = anterior.siguiente;
    }

    return null;
  }

  aArreglo() {
    const datos = [];
    let actual = this.cabeza;

    while (actual) {
      datos.push(actual.dato);
      actual = actual.siguiente;
    }

    return datos;
  }
}

// DATOS DE PRUEBA
const historial = new ListaEnlazada();

historial.agregarAlFinal({
  id: 1,
  nombre: "Vacunación",
  costo: 85000
});

historial.agregarAlFinal({
  id: 2,
  nombre: "Control de peso",
  costo: 40000
});

historial.agregarAlFinal({
  id: 3,
  nombre: "Limpieza dental",
  costo: 150000
});

historial.agregarAlFinal({
  id: 4,
  nombre: "Desparasitación",
  costo: 35000
});

// MOSTRAR LISTA ORIGINAL
console.log("LISTA ORIGINAL:");
console.table(historial.aArreglo());

// PRUEBA DE ELIMINACIÓN
const eliminado = historial.eliminar(
  visita => visita.id === 2
);

console.log("ELEMENTO ELIMINADO:");
console.log(eliminado);

console.log("LISTA DESPUÉS DE ELIMINAR:");
console.table(historial.aArreglo());

console.log("TAMAÑO ACTUAL:", historial.tamanio);

