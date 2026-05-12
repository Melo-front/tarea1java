function Car(fabricante, model, year) {
  this.fabricante = fabricante;
  this.model = model;
  this.year = year;
}

const car1 = new Car("Ford", "Mustang", 1969);
const car2 = new Car("Ferrari", "488 GTB", 2019);
const car3 = new Car("Lamborghini", "Huracán EVO", 2020);

function Comic(titulo, editorial, year) {
  this.titulo = titulo;
  this.editorial = editorial;
  this.year = year;
}

const comic1 = new Comic("Spider-Man", "Marvel", 1962);
const comic2 = new Comic("Batman", "DC", 1939);
const comic3 = new Comic("Watchmen", "DC", 1986);

function Celular(marca, modelo, year) {
  this.marca = marca;
  this.modelo = modelo;
  this.year = year;
}

const cel1 = new Celular("Apple", "iPhone 14", 2022);
const cel2 = new Celular("Samsung", "Galaxy S23", 2023);
const cel3 = new Celular("Xiaomi", "Redmi Note 12", 2023);

console.table([car1,car2,car3])
console.table([comic1, comic2, comic3]);
console.table([cel1, cel2, cel3]);

let personas = [
  
];

mostrarObjetos();

function crearObjeto() {

  
  let nombre = document.getElementById("nombre").value;

  let edad = document.getElementById("edad").value;

  let edad = document.getElementById("carrera").value;

  let nuevaPersona = {
    nombre: nombre,
    edad: edad,
    carrera: carrera,
  };

  
  personas.push(nuevaPersona);

  
  mostrarObjetos();
}

function mostrarObjetos() {

  let resultado = document.getElementById("resultado");

  resultado.innerHTML = "";

  for(let i = 0; i < personas.length; i++) {

    resultado.innerHTML += `
      <p>
        Nombre: ${personas[i].nombre}
        <br>
        Edad: ${personas[i].edad}
        <br>
        Carrera: ${personas[i].carrera}
      </p>
      <hr>
    `;
  }
}