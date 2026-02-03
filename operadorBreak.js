for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    console.log("Número 5 encontrado. Deteniendo el ciclo...");
    break; // Aquí el ciclo se detiene de golpe
  }
  console.log("Revisando número: " + i);
}

console.log("Ya estoy fuera del for.");

for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i);
}

//Haciendo un triángulo con bucles
let symbol = "";
let index = 1;
for (index = 1; index <= 7; index++) {
  symbol += "#"; //Acumulador
  console.log(symbol);
}

let abd = "a,b,c";
console.log(abd.length);

/**FizzBuzz
 * Escribe un programa que use console.log para imprimir todos los números del 1 al 100,
 * con dos excepciones. Para los números divisibles por 3, imprime "Fizz" en lugar del número,
 *  y para los números divisibles por 5 (y no por 3), imprime "Buzz" en su lugar.
 */
let mostrar = "";
let numeros = 0;
let remplazo = "";
for (let index = 1; index <= 100; index++) {
  numeros += 1;
  if (index % 3 === 0 && index % 5 === 0) {
    console.log("FizzBuzz");
  } else if (index % 3 === 0) {
    console.log("Fizz");
  } else if (index % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(index);
  }
}

/**
 * 
 * Tablero de ajedrez
Escribe un programa que cree una cadena que represente un tablero de 8x8, usando caracteres de salto de línea para separar las líneas. En cada posición del tablero hay un carácter de espacio o un carácter "#". Los caracteres deben formar un tablero de ajedrez.
 */

let tamaño = 8; // Puedes cambiar esto a cualquier número
let tablero = "";

for (let y = 0; y < tamaño; y++) {
  for (let x = 0; x < tamaño; x++) {
    // Si la suma de x + y es par, ponemos espacio, si no, #
    if ((x + y) % 2 === 0) {
      tablero += " ";
    } else {
      tablero += "#";
    }
  }
  // Al terminar una fila, añadimos el salto de línea
  tablero += "\n";
}

console.log(tablero);

/**
 * Escribe un programa que imprima un cuadrado de 5x5 hecho de puntos (.), pero que dibuje una línea diagonal de almohadillas (#) que vaya desde la esquina superior izquierda a la inferior derecha
 *
 */
let size = 5;
let area = "";
6
for (let i = 0; i < size; i++) {
  for (let j = 0; j < size; j++) {
    if ((i + j) % 2 === 0) {
      area += "# ";
    }else if(i===3||j){
    area += "."
    }
    else {
      area += ".";
    }
  }
  area += "\n";
}
console.log(area);
