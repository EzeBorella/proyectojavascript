
function saludar(nombre) {
  alert("Hola " + nombre + ", este es mi trabajo numero 3");
}

saludar("Profe");


function pregunta(nombre) {
  alert("Hola, " + nombre + "! Bienvenido.");
}

let nombreIngresado = prompt("Cual es tu nombre?");

pregunta(nombreIngresado);


function invitacion(trabajo) {
  alert("Te invito a ver mi " + trabajo);
}

invitacion("trabajo numero 3");


function triplicar(numero) {
  return numero * 3;
}

let numeroIngresado = Number(prompt("Ingrese un numero para triplicarlo:"));

let miResultado;

if (isNaN(numeroIngresado)) {
  alert("Por favor, ingresá un número válido");
} else {
  miResultado = triplicar(numeroIngresado);

  alert("El resultado es: " + miResultado);

  console.log("El resultado de triplicar es: " + miResultado);

  if (miResultado > 10) {
    alert("El resultado es mayor que 10");
  } else {
    alert("El resultado es menor o igual a 10");
  }
}


const multiplicar = (a, b) => a * b;

let resultadoMultiplicacion = multiplicar(5, 3);

alert("El resultado de multiplicar 5 por 3 es: " + resultadoMultiplicacion);

console.log("Resultado de la multiplicacion: " + resultadoMultiplicacion);


console.log("Tabla del 3");

for (let i = 1; i <= 10; i++) {
  console.log("3 x " + i + " = " + (3 * i));
}

// Simulador: control de stock de una tienda
// El array es el DATO sobre el que operan los ciclos y funciones que ya tenías.

// 1) La colección, con nombre semántico de TU proyecto
const listaSupermercado = ["Queso", "Leche", "Pan", "Huevos", "Manteca"];

// 2) Manipulación de extremos
listaSupermercado.push("Carne");     // entra al final
listaSupermercado.unshift("Frutas");   // entra al principio: es prioridad

const agotado = listaSupermercado.pop(); // sale el último y lo guardamos
console.log(`Se ha eliminado el elemento: ${agotado}`);

// 3) Búsqueda y validación
const buscado = prompt("¿Qué producto querés buscar?");

if (listaSupermercado.includes(buscado)) {
  const posicion = listaSupermercado.indexOf(buscado);
  console.log(`✅ "${buscado}" está en stock, en la posición ${posicion}`);
} else {
  console.log(`❌ "${buscado}" no está en stock`);
}

// 4) Actualización por índice con splice
listaSupermercado.splice(2, 1, "Yerba"); // reemplaza el ítem del índice 2

// 5) Reporte iterativo: la función que recorre y muestra
function listarSupermercado(lista) {
  console.log("--- Stock actual ---");
  for (const producto of lista) {
    console.log(`Producto: ${producto}`);
  }
  console.log(`Total: ${lista.length} productos`);
}

listarSupermercado(listaSupermercado);
