// 1. Variables de control - En futuras implementaciones se reemplazarán por un sistema de login más robusto y seguro
const USUARIO_CORRECTO = 'presidente'
const CLAVE_CORRECTA = '1234'

//Constantes del padrón electoral - emula un padrón de electores con 10 registros de ejemplo, 32 mesas y 350 electores por mesa
const padron = [
  [11111111, 'Lucas', 1, 1, false],
  [99999999, 'María', 1, 2, false],
  [88888888, 'Pedro', 2, 1, false],
  [77777777, 'Ana', 2, 2, false],
  [66666666, 'Juan', 3, 1, false],
  [55555555, 'Laura', 3, 2, false],
  [44444444, 'Carlos', 4, 1, false],
  [33333333, 'Sofía', 4, 2, false],
  [22222222, 'Diego', 5, 1, false],
  [10000000, 'Valentina', 5, 2, false],
  [10000000, 'Valentina', 5, 2, false],
  [10000000, 'Valentina', 5, 2, false]
]
const PADRON_TOTAL_MESAS = 32
const PADRON_TOTAL_ELECTORES_POR_MESA = 350

// 2. Variables de estado

// Variable para contar los votos emitidos
let votosEmitidos = 0

// Variable para controlar el estado del login que será obsoleta al implementar el sistema de login seguro
let loginExitoso = false

// Flag de situación de comicio
let comicioAbierto = true

// 3. Declaración de funciones

// 3.1. Función para iniciar el sistema electoral con control de acceso
function iniciarSistemaElectoral(loginExitoso) {
  let intentos = 0
  while (intentos < 3 && !loginExitoso) {
    let user = prompt('Ingrese usuario:')
    let pass = prompt('Ingrese contraseña:')

    if (user === USUARIO_CORRECTO && pass === CLAVE_CORRECTA) {
      console.log('Acceso concedido al comicio.')
      return true
    } else {
      intentos++
      alert('Credenciales incorrectas. Intento ' + intentos + ' de 3.')
    }
  }
  return false
}

// 3.2. Función para cerrar sesión
function cerrarSesion(loginExitoso) {
  console.log('Sesión finalizada.')
  loginExitoso = false
}

// 3.3. Función para registrar un voto
function registrarVoto(comicioAbierto) {
  if (!comicioAbierto) {
    alert('El comicio está cerrado. No se pueden registrar más votos.')
    return
  }
  // estado del padrón antes de registrar el voto
  console.log('============================================================')
  console.log('Estado del Padrón antes de registrar el voto:', padron)
  console.log('===========================================================')

  // requerimiento de votante
  let dniVotante = parseInt(prompt('Ingrese DNI del elector:'))
  let encontrado = consultarPadron(dniVotante)

  //estado de busqueda del votante en el padrón
  console.log('-----------------------------------------------------------')
  console.log('Resultado de la consulta del padrón:', encontrado)
  console.log('-----------------------------------------------------------')
  console.log('Valor de encontrado[0][4]:', encontrado[0][4])
  console.log('-----------------------------------------------------------')

  // registro del voto en el padrón y presentación de estado del padrón después de registrar el voto
  if (encontrado[0][4] === -1) {
    alert('Elector no encontrado en el padrón.')
    console.log('============================================================')
    console.log('Estado del Padrón después de RECHAZAR el elector:', padron)
    console.log('============================================================')
    return false
  } else {
    padron[encontrado[0][4]][4] = true
    console.log('============================================================')
    console.log('Estado del Padrón después de REGISTRAR el voto del elector:', padron)
    console.log('============================================================')
    return true
  }
}

// 3.4. Función para desmarcar un voto
const desmarcarVoto = comicioAbierto => {
  if (!comicioAbierto) {
    alert('El comicio está cerrado. No se pueden desmarcar más votos.')
    return
  }

  // estado del padrón antes de desmarcar el voto
  console.log('============================================================')
  console.log('Estado del Padrón antes de desmarcar el voto:', padron)
  console.log('===========================================================')

  // requerimiento de votante
  let dniVotante = parseInt(prompt('Ingrese DNI del elector:'))
  let encontrado = consultarPadron(dniVotante)

  //estado de busqueda del votante en el padrón
  console.log('-----------------------------------------------------------')
  console.log('Resultado de la consulta del padrón:', encontrado)
  console.log('-----------------------------------------------------------')
  console.log('Valor de encontrado[0][4]:', encontrado[0][4])
  console.log('-----------------------------------------------------------')


  // desmarcado del voto en el padrón y presentación de estado del padrón después de la operación de desmarcado
  if (encontrado[0][4] === -1) {
    alert('Elector no encontrado en el padrón.')
    console.log('============================================================')
    console.log('Estado del Padrón después de RECHAZAR el elector:', padron)
    console.log('============================================================')
    return false
  } else {
    padron[encontrado[0][4]][4] = false
    console.log('============================================================')
    console.log('Estado del Padrón después de DESMARCAR el voto del elector:', padron)
    console.log('============================================================')
    return true
  }

}

// 3.5 Función para calcular el porcentaje de participación
const porcentaje = (
  localComicioAbierto,
  localVotosEmitidos,
  localTotalMesas,
  localTotalElectoresPorMesa
) =>
  localComicioAbierto === false
    ? (localVotosEmitidos / (localTotalMesas * localTotalElectoresPorMesa)) *
    100
    : 0

// 3.6 Función para calcular los votos pendientes
const pendientes = (
  localComicioAbierto,
  localVotosEmitidos,
  localTotalMesas,
  localTotalElectoresPorMesa
) =>
  localComicioAbierto === false
    ? localTotalMesas * localTotalElectoresPorMesa - localVotosEmitidos
    : 0

// 3.7. Función para calcular el total de electores
// funcion que calcula la cantidad total de electores.
//
// Versión 1: usando la función de flecha y el operador ternario sin arrays
// const electoresTotales = (localTotalMesas, localTotalElectoresPorMesa) =>
//   localTotalMesas * localTotalElectoresPorMesa
// ---------------------------------------------------------------------------
// A continuación se presenta la versión 2 de la función electoresTotales, 
// que devuelve un la cantidad total de electores a partir del método Length
const electoresTotales = (padron) => {
  let totalElectores = padron.length
  return totalElectores
}

  

// 3.8 Función para mostrar las estadísticas de votación
function verEstadisticas(
  veVotosEmitidos,
  vePorcentaje,
  vePendientes,
  veElectoresTotales
) {
  let mensajeEstadisticas =
    'ESTADÍSTICAS:\n' +
    '- Padrón total: ' +
    veElectoresTotales +
    '\n' +
    '- Votos emitidos: ' +
    veVotosEmitidos +
    '\n' +
    '- Votos pendientes: ' +
    vePendientes +
    '\n' +
    '- Participación: ' +
    vePorcentaje.toFixed(2) +
    '%'
  console.log(mensajeEstadisticas)
  alert(mensajeEstadisticas)
}

// 3.9 Función para cerrar el comicio
function cerrarComicio(ceComicioAbierto) {
  if (!ceComicioAbierto) {
    alert('El comicio ya está cerrado.')
    return
  }
  alert('Comicio cerrado. No se podrán registrar más votos.')
  return false
}

// 3.10 Función para consultar el padrón electoral
function consultarPadron(dniConsulta) {
  const encontrado = padron.some(fila => fila.includes(dniConsulta))
  if (encontrado) {
    const fila = padron.find(fila => fila.includes(dniConsulta))
    alert(
      'Elector encontrado:\n' +
      'DNI: ' +
      fila[0] +
      '\nNombre: ' +
      fila[1] +
      '\nMesa: ' +
      fila[2] +
      '\nVoto: ' +
      fila[3]
    )
    return [[fila[0], fila[1], fila[2], fila[3], padron.indexOf(fila)]]
  } else {
    alert('Elector no encontrado.')
    return [[0, '0', 0, false, -1]]
  }
}

// 4.0 Función para construir el menú interactivo del sistema electoral
function constructorSistema() {
  loginExitoso = iniciarSistemaElectoral(loginExitoso)

  if (loginExitoso) {
    let opcion = ''

    // Bucle principal del sistema electoral
    // El bucle se ejecuta mientras la opción no sea "0" (Cerrar sesión) y no sea null (cancelar prompt)
    // Controlar el retorno de null es determinante para evitar un bucle infinito en caso de que el usuario cancele el prompt
    while (opcion !== '0' && opcion !== null) {
      opcion = prompt(
        'SISTEMA ELECTORAL\n' +
        '1. Registrar voto\n' +
        '2. Desmarcar voto\n' +
        '3. Consultar padrón\n' +
        '8. Cerrar comicio\n' +
        '9. Ver estadísticas\n' +
        '0. Cerrar sesión'
      )

      switch (opcion) {
        // Registro de votos
        case '1':
          if (registrarVoto(comicioAbierto)) {
            console.log(
              'Voto registrado. Total de votos emitidos: ' + votosEmitidos
            )
            alert('Voto registrado con éxito.')
          } else {
            console.log(
              'No se pudo registrar el voto. Total de votos emitidos: ' +
              votosEmitidos
            )
            alert('No se pudo registrar el voto.')
          }
          break

        // Desmarcar voto
        case '2':
          if (desmarcarVoto(comicioAbierto)) {
            console.log(
              'Voto desmarcado. Total de votos emitidos: ' + votosEmitidos
            )
            alert('Voto desmarcado con éxito.')
          } else {
            console.log(
              'No se pudo desmarcar el voto. Total de votos emitidos: ' +
              votosEmitidos
            )
            alert('No se pudo desmarcar el voto.')
          }
          break

        // Consulta de padrón
        case '3':
          let dniConsulta = parseInt(prompt('Ingrese DNI del elector:'))
          let resultado = consultarPadron(dniConsulta)
          console.log('Resultado de la consulta del padrón:', resultado)
          break

        // Cierre de comicio
        case '8':
          comicioAbierto = cerrarComicio(comicioAbierto)
          break

        // Estadísticas de votación
        case '9':
          verEstadisticas(
            votosEmitidos,
            porcentaje(
              comicioAbierto,
              votosEmitidos,
              PADRON_TOTAL_MESAS,
              PADRON_TOTAL_ELECTORES_POR_MESA
            ),
            pendientes(
              comicioAbierto,
              votosEmitidos,
              PADRON_TOTAL_MESAS,
              PADRON_TOTAL_ELECTORES_POR_MESA
            ),
            electoresTotales(
              PADRON_TOTAL_MESAS,
              PADRON_TOTAL_ELECTORES_POR_MESA
            )
          )
          break

        // Cierre de sesión por opción del usuario o cancelación del prompt
        case '0':
        case null:
          loginExitoso = cerrarSesion(loginExitoso)
          return null

        // Manejo de opciones inválidas (opciones inexistentes en el menú)
        default:
          alert('Opción no válida.')
          break
      }
    }
  }
}
