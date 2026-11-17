

// CONTADOR DE PUNTOS


// Simulador: marcador de equipos
let equipo1 = 0;
let equipo2 = 0;

// BUCLE: se repite hasta que un equipo llegue a 3
while (equipo1 < 3 && equipo2 < 3) {
  const equipoganador = prompt(
    "Ingrese el equipo que anoto un punto (equipo1 o equipo2):"
  );

  // CONDICIONAL dentro del bucle
  if (equipoganador === "equipo1") {
    equipo1++;
    console.log("✅ Equipo 1 anota un punto");
  } else if (equipoganador === "equipo2") {
    equipo2++;
    console.log("✅ Equipo 2 anota un punto");
  } else {
    console.log("Opción incorrecta. Intente nuevamente.");
  }
}

// Resultado final
if (equipo1 > equipo2) {
  console.log("Equipo 1 es el ganador!");
} else if (equipo2 > equipo1) {
  console.log("Equipo 2 es el ganador!");
}

  
