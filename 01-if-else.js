/**
 * let edad = prompt("ingresa tu edad");

if (edad >= 18) {
  console.log("Eres mayor de edad");
} else {
  console.log("Error eres menor de edad");
}
 * 
 */


/**
 * 
 * let numero = Number(prompt("Ingresa un número"));

if (numero >=1) {
  console.log("Numero positivo "+ numero);
} else if(numero <=-1) {
  console.log("numero negativo");
}else if(numero==0){
  console.log("El numero es 0")
}else{ //si no es ninguna de las anteriores se ejecutara la instrucción else
  console.log("error introduce un numero valido.")
}

 * 
 */

/**
 * let pass = prompt("Ingresa una contraseña:")
let admin = "1234"
if(pass===admin){
  console.log("Acceso concedido.");
}else{
  console.log("Contraseña incorrecta");
}

 */
/*

//calificación escolar
let numero = Number(prompt("Ingresa un número"));

if(isNaN(numero)||numero<0||numero>100){
  console.log("numero no valido")
}
else if(numero>=90&&numero<=100){
  console.log("Excelente");
}
else if(numero>=70){
  console.log("bien");
}
else if(numero>=50){
  console.log("suficiente");
}
else if(numero>=0){
  console.log("necesitas mejorar");
}
else{
console.log("numero no valido");
}
*/ 

let numero = Number(prompt("Ingresa un numero"))
let par= numero % 2
if(isNaN(numero)||numero<0){
    console.log("introduce un numero valido")
}
else if(numero%2 ===0){
  console.log("Es un numero par")
}else{
  console.log("Numero impar")
}