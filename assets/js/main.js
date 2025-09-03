

const btnEnviar = document.getElementById("btnEnviar");
btnEnviar.addEventListener("click", (e) => {
    e.preventDefault();

    let nombre = document.getElementById("txtNombre").value;
    let apellido = document.getElementById("txtApellido").value;
    let email = document.getElementById("txtEmail").value;

    let lblErrorNombre = document.getElementById("lblErrorNombre");
    lblErrorNombre.innerText = "";

    if(nombre === ""){
        lblErrorNombre.innerText = "El nombre es obligatorio";
        lblErrorNombre.style.color = "red";
        lblErrorNombre.style.fontWeight = "bold";
        return;
    }
    
    console.log("Datos guardados con exito");
    
});







// const saludar = nombre => {
//     console.log(`Hola ${nombre}`);
// }

// saludar("Carlos");

// saludar();

// function saludar(nombre){
//     console.log(`Hola ${nombre}`);
// }   

// let algo = null;
// let otraCosa; // undefined

// console.log(typeof(algo));
// console.log(typeof(otraCosa));

// let valor1 = 1
// let valor2 = "1"

// valor1 === valor2 ? 
//     console.log("Son iguales")
//     :
//     console.log("No son iguales");


// console.warn(typeof(valor1));
// console.warn(typeof(valor2));

// if(valor1 === valor2){
//     console.log("Son iguales");
// }else{
//     console.log("No son iguales");
// }


// const nombre = "Juan";
// const apellido = "Pérez";
// const edad = 30;
// const peso = 70.5;


// console.log("Hola", nombre);

// console.log(`Nombre: ${nombre} | Apellido: ${apellido}`);

// const nombre = "Juan";
// nombre = "Pedro";

// let nombre = "Juan";
// nombre = "Pedro";
// console.log(nombre);

// var nombre = "Juan";
// nombre = "Pedro";