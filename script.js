class Mascota {
  constructor(nombre, edad, especie) {
    this.nombre = nombre;
    this.edad = edad;
    this.especie = especie;
    this.estado = "en adopcion";
  }
}

const nombreAnimal = document.getElementById("nombreMascota");
const edadAnimal = document.getElementById("edadMascota");
const especieSelect = document.getElementById("especieMascota");
const botonAgregar = document.getElementById("botonRegistrar");
