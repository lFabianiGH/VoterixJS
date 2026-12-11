// 1. Variables de control - En futuras implementaciones se reemplazarán por un sistema de login más robusto y seguro
const USUARIO_CORRECTO = "presidente";
const CLAVE_CORRECTA = "1234";
const PADRON_TOTAL_MESAS = 32;
const PADRON_TOTAL_ELECTORES_POR_MESA = 350;

// 2. Variables de estado

// Variable para contar los votos emitidos
let votosEmitidos = 0;
// Variable para controlar el estado del login que será obsoleta al implementar el sistema de login seguro
let loginExitoso = false;
// Variable para contar los intentos de login que será obsoleta al implementar el sistema de login seguro
let intentos = 0;
// Flag de situación de comicio
let comicioAbierto = true;
// 3. Declaración de funciones

// 3.1 Función para iniciar el sistema electoral con control de acceso
function iniciarSistemaElectoral() {

  while (intentos < 3 && !loginExitoso) {
    let user = prompt("Ingrese usuario:");
    let pass = prompt("Ingrese contraseña:");

    if (user === USUARIO_CORRECTO && pass === CLAVE_CORRECTA) {
      console.log("Acceso concedido al comicio.");
      return true;
    } else {
      intentos++;
      alert("Credenciales incorrectas. Intento " + intentos + " de 3.");
    }
  }
  return false;
}

// 3.2 Función para cerrar sesión
function cerrarSesion() {
  console.log("Sesión finalizada.");
  loginExitoso = false;
}

// 3.3 Función para registrar un voto
function registrarVoto(comicioAbierto) {
  if (!comicioAbierto) {
    alert("El comicio está cerrado. No se pueden registrar más votos.");
    return;
  }

  let mesa = parseInt(prompt("Ingrese número de mesa (1 a " + PADRON_TOTAL_MESAS + "):"));
  let orden = parseInt(prompt("Ingrese número de orden del elector (1 a " + PADRON_TOTAL_ELECTORES_POR_MESA + "):"));

  if (mesa >= 1 && mesa <= PADRON_TOTAL_MESAS && orden >= 1 && orden <= PADRON_TOTAL_ELECTORES_POR_MESA) {
    votosEmitidos++;
    return true;
  } else {
    return false;
  }
}

// 3.4 Función para desmarcar un voto
const desmarcarVoto = (comicioAbierto) => {
  if (!comicioAbierto) {
    alert("El comicio está cerrado. No se pueden desmarcar más votos.");
    return;
  }

  if (!(votosEmitidos > 0)) {
    alert("No hay votos para desmarcar.");
    return;
  }

  let mesa = parseInt(prompt("Ingrese número de mesa (1 a " + PADRON_TOTAL_MESAS + "):"));
  let orden = parseInt(prompt("Ingrese número de orden del elector (1 a " + PADRON_TOTAL_ELECTORES_POR_MESA + "):"));

  if (mesa >= 1 && mesa <= PADRON_TOTAL_MESAS && orden >= 1 && orden <= PADRON_TOTAL_ELECTORES_POR_MESA) {
    votosEmitidos--;
    return true;
  } else {
    return false;
  }
}

// 3.5 Función para calcular el porcentaje de participación
const porcentaje = (localComicioAbierto,localVotosEmitidos,localTotalMesas,localTotalElectoresPorMesa) => {
  if (localComicioAbierto === false) {
    return (localVotosEmitidos / (localTotalMesas * localTotalElectoresPorMesa)) * 100;
  };
  return 0;
}

// 3.6 Función para calcular los votos pendientes
const pendientes = (localComicioAbierto,localVotosEmitidos,localTotalMesas,localTotalElectoresPorMesa) => {
  if (localComicioAbierto === false) {
    return (localTotalMesas * localTotalElectoresPorMesa) - localVotosEmitidos;
  }
  return 0;
}

// 3.7 Función para calcular el total de electores
const electoresTotales = (localTotalMesas,localTotalElectoresPorMesa) => {
  return (localTotalMesas * localTotalElectoresPorMesa);
}

// 3.8 Función para mostrar las estadísticas de votación 
function verEstadisticas(veVotosEmitidos, vePorcentaje, vePpendientes, veElectoresTotales) {
  let mensajeEstadisticas = 
    "ESTADÍSTICAS:\n" +
    "- Padrón total: " + veElectoresTotales + "\n" +
    "- Votos emitidos: " + veVotosEmitidos + "\n" +
    "- Votos pendientes: " + vePpendientes + "\n" +
    "- Participación: " + vePorcentaje.toFixed(2) + "%"
  ;
  console.log(mensajeEstadisticas);
  alert(mensajeEstadisticas);
}

function cerrarComicio(ceComicioAbierto) {
  if (!ceComicioAbierto) {
    alert("El comicio ya está cerrado.");
    return;
  }
  alert("Comicio cerrado. No se podrán registrar más votos.");
  return false;
}
// 3.9 Función para construir el menú interactivo del sistema electoral
function constructorSistema() {
  loginExitoso = iniciarSistemaElectoral();

  if (loginExitoso) {
    let opcion = "";

    // Bucle principal del sistema electoral
    // El bucle se ejecuta mientras la opción no sea "0" (Cerrar sesión) y no sea null (cancelar prompt)
    // Controlar el retorno de null es determinante poara evitar un bucle infinito en caso de que el usuario cancele el prompt
    while (opcion !== "0" && opcion !== null) {
      opcion = prompt(
        "SISTEMA ELECTORAL\n" +
        "1. Registrar voto\n" +
        "2. Desmarcar voto\n" +
        "8. Cerrar comicio\n" +
        "9. Ver estadísticas\n" +
        "0. Cerrar sesión"
      );

      switch (opcion) {
        // Registro de votos
        case "1":
          if (registrarVoto(comicioAbierto)) {
            console.log("Voto registrado. Total de votos emitidos: " + votosEmitidos);
            alert("Voto registrado con éxito.");
          }
          else {
            console.log("No se pudo registrar el voto. Total de votos emitidos: " + votosEmitidos);
            alert("No se pudo registrar el voto.");
          }
          break;

        // Desmarcar voto
        case "2":
          if (desmarcarVoto(comicioAbierto)) {
            console.log("Voto desmarcado. Total de votos emitidos: " + votosEmitidos);
            alert("Voto desmarcado con éxito.");
          }
          else {
            console.log("No se pudo desmarcar el voto. Total de votos emitidos: " + votosEmitidos);
            alert("No se pudo desmarcar el voto.");
          }
          break;
        
        // Cierre de comicio
        case "8":
          comicioAbierto = cerrarComicio(comicioAbierto);
          break;

        // Estadísticas de votación
        case "9":
          verEstadisticas(votosEmitidos, porcentaje(comicioAbierto, votosEmitidos, PADRON_TOTAL_MESAS, PADRON_TOTAL_ELECTORES_POR_MESA), pendientes(comicioAbierto, votosEmitidos, PADRON_TOTAL_MESAS, PADRON_TOTAL_ELECTORES_POR_MESA), electoresTotales(PADRON_TOTAL_MESAS, PADRON_TOTAL_ELECTORES_POR_MESA));
          break;

        // Cierre de sesión por opción del usuario o cancelación del prompt
        case "0":
        case null:
          cerrarSesion();
          return null;
          break;

        // Manejo de opciones inválidas (opciones inexistentes en el menú)  
        default:
          alert("Opción no válida.");
          break;
      }
    }
  }

}