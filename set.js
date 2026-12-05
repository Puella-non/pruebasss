// Definición:
// Set es una estructura de datos que permite almacenar valores únicos,
// es decir, no permite elementos duplicados.

// Métodos que necesitarás:

// Método	    Función
// new Set()	Crea un conjunto
// add()	    Agrega un elemento
// delete()	    Elimina un elemento
// has()	    Comprueba si existe
// size      	Devuelve la cantidad de elementos
// clear()	    Elimina todos los elementos (vaciar un conjunto)
// for...of	    Recorre los elementos
// ...          Expandir sus elementos


// Declaración
const mySet = new Set();

//.add es un método de set()

//num
mySet.add(10);

//string
mySet.add("hola");

//float
mySet.add(3.6);

//Boolean
mySet.add(true);

//Objeto
mySet.add({dato: 30, nombre: "pablo"})

// ciclo for para imrpimir cada elemento que contiene mySet
// Delete con fof
for (const m of mySet) {

    console.log("dato: " + m);
    if(m===(10)){
        console.log("se eliminió: " + m);
        mySet.delete(m)
    }

    if(mySet.has(10)){
        mySet.delete(10)
    }

    if(m==="hola"){
        console.log("se eliminió: " + m);
        mySet.delete(m)
    }

    console.log("tamaño " + mySet.size);
    console.log("\n Siguiente dato:");
}

const myArray = Array.from(mySet)

console.log(mySet);
console.log("tamaño del set: " + mySet.size);

console.log("\n");

myArray.push(100)
console.log(myArray);
console.log("tamaño del array " + myArray.length);

//////////Print/////////

/*
// Tamaño del set
console.log("tamaño" + mySet.size);

//Mostrar el set
console.log(mySet);

//.delete es un método de set() que elimina datos u objetos
mySet.delete("hola")

//.has es un método de la clase set()
//Si contiene algún elemento con has (if)
console.log("tienes el 10: " + mySet.has(10));
*/