const USUARIO_CORRECTO = "presidente";
const CLAVE_CORRECTA = "1234";
const PADRON_TOTAL = 50;

let votosEmitidos = 0;
let loginExitoso = false;
let intentos = 0;

// 1. Control de acceso con límite de intentos
while (intentos < 3 && !loginExitoso) {
  let user = prompt("Ingrese usuario:");
  let pass = prompt("Ingrese contraseña:");

  if (user === USUARIO_CORRECTO && pass === CLAVE_CORRECTA) {
    loginExitoso = true;
    alert("Acceso concedido al comicio.");
  } else {
    intentos++;
    alert("Credenciales incorrectas. Intento " + intentos + " de 3.");
  }
}

// 2. Menú interactivo
if (loginExitoso) {
  let opcion = "";

  while (opcion !== "3") {
    opcion = prompt(
      "SISTEMA ELECTORAL\n" +
      "1. Registrar voto\n" +
      "2. Ver estadísticas\n" +
      "3. Cerrar sesión"
    );

    switch (opcion) {
      case "1":
        let orden = parseInt(prompt("Ingrese número de orden del elector (1 a " + PADRON_TOTAL + "):"));
        if (orden >= 1 && orden <= PADRON_TOTAL) {
          votosEmitidos++;
          alert("Voto registrado con éxito.");
        } else {
          alert("Número de orden inválido.");
        }
        break;

      case "2":
        let porcentaje = (votosEmitidos / PADRON_TOTAL) * 100;
        let pendientes = PADRON_TOTAL - votosEmitidos;
        alert(
          "ESTADÍSTICAS:\n" +
          "- Padrón total: " + PADRON_TOTAL + "\n" +
          "- Votos emitidos: " + votosEmitidos + "\n" +
          "- Votos pendientes: " + pendientes + "\n" +
          "- Participación: " + porcentaje.toFixed(2) + "%"
        );
        break;

      case "3":
        alert("Sesión finalizada.");
        break;

      default:
        alert("Opción no válida.");
        break;
    }
  }
}
