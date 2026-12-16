// Muestra la hora a la que se ha cargado la página
const hora = document.getElementById("hora");
hora.textContent = new Date().toLocaleTimeString("es-ES");

// Contador de visitas simuladas
const boton = document.getElementById("boton");
const contador = document.getElementById("contador");
let visitas = 0;

boton.addEventListener("click", () => {
  visitas++;
  contador.textContent = visitas;
});
