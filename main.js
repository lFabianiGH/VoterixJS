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

// 3. Control de acceso con límite de intentos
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

// 4. Menú interactivo
if (loginExitoso) {
  let opcion = "";

  // 5. Bucle principal del sistema electoral
  // El bucle se ejecuta mientras la opción no sea "3" (Cerrar sesión) y no sea null (cancelar prompt)
  // Controlar el retorno de null es determinante poara evitar un bucle infinito en caso de que el usuario cancele el prompt
  while (opcion !== "3" && opcion !== null) {
    opcion = prompt(
      "SISTEMA ELECTORAL\n" +
      "1. Registrar voto\n" +
      "2. Ver estadísticas\n" +
      "3. Cerrar sesión"
    );

    switch (opcion) {
      // 6. Registro de votos
      case "1":
        let mesa = parseInt(prompt("Ingrese número de mesa (1 a " + PADRON_TOTAL_MESAS + "):"));
        let orden = parseInt(prompt("Ingrese número de orden del elector (1 a " + PADRON_TOTAL_ELECTORES_POR_MESA + "):"));

        if (mesa >= 1 && mesa <= PADRON_TOTAL_MESAS && orden >= 1 && orden <= PADRON_TOTAL_ELECTORES_POR_MESA) {
          votosEmitidos++;
          alert("Voto registrado con éxito.");
        } else {
          alert("Número de orden inválido.");
        }
        break;
      // 7. Estadísticas de votación
      case "2":
        let porcentaje = (votosEmitidos / (PADRON_TOTAL_MESAS * PADRON_TOTAL_ELECTORES_POR_MESA)) * 100;
        let pendientes = (PADRON_TOTAL_MESAS * PADRON_TOTAL_ELECTORES_POR_MESA) - votosEmitidos;
        alert(
          "ESTADÍSTICAS:\n" +
          "- Padrón total: " + (PADRON_TOTAL_MESAS * PADRON_TOTAL_ELECTORES_POR_MESA) + "\n" +
          "- Votos emitidos: " + votosEmitidos + "\n" +
          "- Votos pendientes: " + pendientes + "\n" +
          "- Participación: " + porcentaje.toFixed(2) + "%"
        );
        break;

      // 8. Cierre de sesión por opción del usuario o cancelación del prompt
      case "3":
      case null:
        alert("Sesión finalizada.");
        break;

      // 9. Manejo de opciones inválidas (opciones diferentes a 1, 2 o 3)  
      default:
        alert("Opción no válida.");
        break;
    }
  }
}
