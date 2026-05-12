let edades=[18,30,40,35,22,50];

let frutas=["manzana", "pera","piña","mora","banano"];

let identificación=["cedula", "pasaporte","NIT","contraseña"]

console.log(edades)

console.log(frutas)

console.log(identificación)

let nombres = ["Juan", "Ana", "Carlos"];


mostrarArray();

function agregarDato() {


  let valor = document.getElementById("dato").value;


  nombres.push(valor);

 
  mostrarArray();

  
  document.getElementById("dato").value = "";
}

function mostrarArray() {

  let lista = document.getElementById("lista");

 
  lista.innerHTML = "";

  
  for(let i = 0; i < nombres.length; i++) {

    lista.innerHTML += `<li>${nombres[i]}</li>`;
  }
}

function quitarDato() {

  nombres.pop();
  
  mostrarArray();
}

function agregarInicio() {

  let valor = document.getElementById("dato").value;

  nombres.unshift(valor);

  mostrarArray();
}


function quitarInicio() {

  nombres.shift();

  mostrarArray();
}
