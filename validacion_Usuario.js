let nombre = prompt("Ingresa tu nombre");
let edad = Number(prompt("Ingresa tu edad"))
let password =prompt("Ingresa una contraseña")
let numeroFavorito = Number(prompt("Ingresa tu numero favorito"))

if(isNaN(edad)||isNaN(numeroFavorito)||nombre===""||password===""||password.length<4)
  {//Validamos los datos
       console.log("Error introduce los datos correctos") //si es un numero devuelve un false
  }//Datos validados
else{
  
   if(edad>=18)
    { //Verificar edad
        console.log("eres mayor de edad")
    }else{
        console.log("Eres menor de edad")
      }
      //verificar si el numero es par o impar
      if(numeroFavorito%2===0){
      console.log("Es un numero par")
      }else{
      console.log("es un numero impar")
      }
}
