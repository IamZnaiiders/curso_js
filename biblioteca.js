class Libro{
 constructor(titulo,autor){
  this.titulo = titulo //Inicializamos los atributos con this. 
  this.autor = autor
  this.prestar = false //true = fue prestado y por lo tanto no esta disponible
                        //false = Esta disponible
 }

 prestarlibro(){
      if(!this.prestar){ //false -> disponible
            this.prestar =true //ahora queda prestado
            console.log( `Haz prestado el libro: ${this.titulo}`)
      }
      else{ //True ya estaba prestado 
            console.log("El libro no esta disponible ")
      }
 }

 estado(){
      return this.prestar ? `El libro  ${this.titulo} esta prestado` : `El libro  ${this.titulo} esta disponible` //true - false
      
   
 }
 devolver(){
      if(!this.prestar){ //False, el libro ya estaba disponible
           console.log("Disponible")
      }
      else{       
            this.prestar=false; //El libro fue devuelto ahora esta disponible
             console.log(`El libro  ${this.titulo} esta ha sido devulto`)
            
      }
     
}
 info(){
      console.log(`Titulo: ${this.titulo}, autor: ${this.autor}`)
 }
}

// Variables del DOM
      let libroActual = null;
      const inputTitulo=document.getElementById("titulo");
      const inputAutor =document.getElementById("autor");
      const btnCrear = document.getElementById("crear");
      const prestar = document.getElementById("prestar");
      const btndevolver = document.getElementById("devolver");
      const btnestado = document.getElementById("estado");
      const mensaje = document.getElementById("mensaje");
      
      //crear libro
      btnCrear.addEventListener("click", () =>{
            const  titulo = inputTitulo.value.trim();
            const autor = inputAutor.value.trim();
            if(autor ==""||titulo==""){
                  mensaje.textContent="Completa el titulo y el autor";
                  return;
            }else{
                           libroActual = new Libro(titulo,autor);
                           mensaje.textContent =`Libro "${titulo}" creado.`;
            }
      });

      //Devolver un libro
      btndevolver.addEventListener("click", () =>{
            if(libroActual){
                  textContent=libroActual.devolver();
            }

      });

    
      



let libro2 = new Libro("El principito", "Antoine de Saint-Exupéry");

   console.log(libro2.estado());
      libro2.prestarlibro();
        libro2.devolver();
        
       
   
        



