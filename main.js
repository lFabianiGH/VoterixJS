// 1. Variables de control - En futuras implementaciones se reemplazarán por un sistema de login más robusto y seguro
const USUARIO_CORRECTO = 'presidente'
const CLAVE_CORRECTA = '1234'

//Constantes del padrón electoral

// emula un padrón de electores con 10 registros de ejemplo, 32 mesas y 350 electores por mesa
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
  [20000000, 'Valentina', 6, 1, false],
  [30000000, 'Valentina', 7, 2, false]
]

// se reconstruye a partir de la función flecha construirMesas y 
// padron.
let mesas = []

// Constante que almacena la cantidad total de mesas habilitadas 
// en el padrón electoral
const PADRON_TOTAL_MESAS = mesas.length

// Constante que almacena la cantidad total de electores por mesa
const PADRON_TOTAL_ELECTORES = padron.length

// 2. Variables de estado

// Variable para controlar el estado del login que será obsoleta al implementar el sistema de login seguro
let loginExitoso = false

// Flag de situación de comicio
let comicioAbierto = true

// 3. Declaración de funciones

// 3.1. Función para iniciar el sistema electoral con control de acceso
function iniciarSistemaElectoral(loginExitoso) {
  let intentos = 0
  mesas = construirMesas(padron)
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

const dniBuscado = () => {
  let dniVotante = parseInt(prompt('Ingrese DNI del elector:'))
  return dniVotante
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
  let dniVotante = dniBuscado()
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
function desmarcarVoto(comicioAbierto) {
  if (!comicioAbierto) {
    alert('El comicio está cerrado. No se pueden desmarcar más votos.')
    return false
  }

  // estado del padrón antes de desmarcar el voto
  console.log('============================================================')
  console.log('Estado del Padrón antes de desmarcar el voto:', padron)
  console.log('===========================================================')

  // requerimiento de votante
  let dniVotante = dniBuscado()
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
  localVotosEmitidos,
  localTotalElectores
) =>
  (localVotosEmitidos / localTotalElectores) * 100

// 3.6. Función flecha para solicitar contabilizar los votos emitidos
// sustituye a la variable votosEmitidos.
const votosEmitidos = () => {
  let total = 0
  padron.forEach(fila => {
    if (fila[4] === true) {
      total++
    }
  })
  return total
}

// 3.7. Función para crear el vector mesas las mesas habilitadas en el padrón electoral
const construirMesas = (padron) => {
  let mesas = []
  padron.forEach(fila => {
    if (!mesas.includes(fila[2])) {
      mesas.push(fila[2])
    }
  })
  //console.log('Mesas habilitadas en el padrón electoral:', mesas)
  return mesas
}
// 3.8 Función para calcular los votos pendientes
const pendientes = (
  localVotosEmitidos,
  localTotalElectores
) =>
  localTotalElectores - localVotosEmitidos

// 3.9. Función para calcular el total de electores
// A continuación se presenta la versión 2 de la función electoresTotales, 
// que devuelve un la cantidad total de electores a partir del método Length
const electoresTotales = (padron) => {
  let totalElectores = padron.length
  return totalElectores
}



// 3.10 Función para mostrar las estadísticas de votación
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

// 3.11 Función para cerrar el comicio
function cerrarComicio(ceComicioAbierto) {
  if (!ceComicioAbierto) {
    alert('El comicio ya está cerrado.')
    return
  }
  alert('Comicio cerrado. No se podrán registrar más votos.')
  return false
}

// 3.12 Función para consultar el padrón electoral
function consultarPadron(dniConsulta, conDialogo = true) {
  const encontrado = padron.some(fila => fila.includes(dniConsulta))
  if (encontrado) {
    const fila = padron.find(fila => fila.includes(dniConsulta))
    if (conDialogo) {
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
    }
    return [[fila[0], fila[1], fila[2], fila[3], padron.indexOf(fila)]]
  } else {
    if (conDialogo) {
      alert('Elector no encontrado.')
    }
    return [[0, '0', 0, false, -1]]
  }
}

// 3.13 función para actualizar la identidad de un elector siempre y cuando
// aún no haya emitido voto en el sistema, en cuyo caso será necesario
// desmarcar el voto previamente.
function sustituirIdentidadElector(dniSustituir) {
  const elector = padron.find(fila => fila.includes(dniSustituir))
  if (elector) {
    const index = padron.indexOf(elector)
    const nuevoDNI = parseInt(prompt('Ingrese el nuevo DNI del elector:'))
    // comprueba si el nuevo DNI ya existe en otro elector, en caso TRUE
    // cancela la sustitución de identidad
    if (consultarPadron(nuevoDNI, false)) {
      console.log(`ERROR: DNI ${nuevoDNI}. El DNI especificado ya existe en el padrón para otro elector.`)
      alert(`ERROR: DNI ${nuevoDNI}. El DNI especificado ya existe en el padrón para otro elector.`)
      return false
    }
    const nuevoNombre = prompt('Ingrese el nuevo nombre del elector:')
    if (!elector[4]) {
      padron.splice(index, 1, [nuevoDNI, nuevoNombre, elector[2], elector[3], false])
      alert('Identidad del elector sustituida.')
      console.log("Estado del padrón luego de actualizar (splice):", padron)
      return [[nuevoDNI, nuevoNombre, elector[2], elector[3], false, index]]
    } else {
      alert('El elector ya emitió su voto y no puede ser modificado.')
      return [[0, '', 0, 0, false, -1]]
    }
  } else {
    alert('Elector no encontrado.')
    return [[0, '', 0, 0, false, -1]]
  }
}

// 3.14 Función para crear una nueva mesa de votación en el array mesas.
// La nueva mesa existirá en principio como mesa vacía hasta que se agregue
// al menos un elector nuevo a la misma.
function agregarMesa(comicioAbierto) {
  // si el comicio está cerrado impide la creación de mesas
  if (!comicioAbierto) {
    console.log("El comicio se encuentra cerrado. No se pueden agregar mesas.")
    alert("El comicio se encuentra cerrado. No se pueden agregar mesas.")
    return false
  }

  // requiere el número de la nueva mesa
  let nuevaMesa = parseInt(prompt('Ingrese el Nro. de mesa:'))

  // valida que el número sea mayor que cero y distinto de null, 
  // NaN y Undefined
  if (
    nuevaMesa !== 0 &&
    nuevaMesa !== null &&
    nuevaMesa !== NaN &&
    nuevaMesa !== undefined
  ) {
    let existeMesa = false
    console.log(mesas)
    for (let mesa of mesas) {
      if (mesa === nuevaMesa) {
        existeMesa = true
        console.log(`ERROR: Mesa: ${nuevaMesa}. La mesa ya existe.`)
        alert(`ERROR: Mesa: ${nuevaMesa}. La mesa ya existe.`)
        return false
      }
    }
    if (!existeMesa) {
      mesas.push(nuevaMesa)
      console.log(`Mesa: ${nuevaMesa}. La mesa se agregó exitosamente.`)
      alert(`Mesa: ${nuevaMesa}. La mesa se agregó exitosamente.`)
      return true
    }
  }
}

// 3.15 Función para Agregar un nuevo elector
// valida si el DNI ingresado, la mesa y el orden ya existen
function agregarElector(comicioAbierto) {
  if (!comicioAbierto) {
    console.log(`Elcomicio se encuentra cerrado, no se pueden agregar electores.`)
    alert(`Elcomicio se encuentra cerrado, no se pueden agregar electores.`)
  }
  let nuevoDNI = dniBuscado()
  let elector = consultarPadron(nuevoDNI, false)
  if (elector[4] === -1) {
    let nuevoNombre = prompt("Ingrese el nombre del elector:")
    let nuevaMesa = parseInt(prompt("Ingrese la mesa asignada:"))
    let nuevoOrden = buscarOrden(nuevaMesa, mesas, padron)
  }
}

// 3.16 funcion para validar si existe una mesa
function buscarMesa(bmMesa, bmMesas) {
  bmMesas.forEach((elementoMesa) => {
    console.log(`elementoMesa: ${elementoMesa}`, `bmMesa: ${bmMesa}`, `bmMesas: ${bmMesas}` )
    if (elementoMesa === bmMesa){
      // al encontrar al menos una coincidencia significa que la mesa existe
      // en la lista de mesas
      return true
    }
  });
  // luego de recorrer todo el array mesa, llegar a este punto implica
  // que la mesa no existe.
  return false
}

// 3.17 Función para determinar el mayor orden de mesa existente
function ultimoOrdenDeMesa(uoMesa, uoMesas, uoPadron){
  console.log(`uoMesa: ${uoMesa}`,`uoMesas: ${uoMesas}`)
  if (!buscarMesa(uoMesa, uoMesas)){
    console.log("La mesa no existe")
    return false
  }
  let ultimoOrden = 0
  uoPadron.forEach(fila => {
    console.log(`Iteración --> Mesa: ${fila[2]}; orden${fila[3]}`)
    if (fila[2] = uoMesa && fila[3] > ultimoOrden) {
      ultimoOrden === fila[3]
      console.log(`NUEVO MAXIMO ENCONTRADO MESA ${uoMesa}, ORDEN ${ultimoOrden}`)
    }
  })
}

// 4.0 Función para construir el menú interactivo del subsistema 
// de administración del padrón electoral
function administrarPadron() {
  opcion = ''
  // Bucle subsistema para administrar el padrón electoral
  // El bucle se ejecuta mientras la opción no sea "00" (Cerrar sesión) y no sea null (cancelar prompt)
  // Controlar el retorno de null es determinante para evitar un bucle infinito en caso de que el usuario cancele el prompt
  while (opcion !== '00' && opcion !== null) {
    opcion = prompt(
      'ADMINISTRACIÓN DEL PADRÓN ELECTORAL\n' +
      '01. Registrar ELECTOR OMITIDO \n' +
      '02. Eliminar ELECTOR EXISTENTE\n' +
      '03. Consultar padrón\n' +
      '04. SUSTITUIR/RECTIFICAR IDENTIDAD DEL ELECTOR\n' +
      '05. Nueva mesa\n' +
      '00. VOLVER AL MENÚ PRINCIPAL'
    )

    switch (opcion) {
      // Registro de votos
      case '01':

        break

      // Desmarcar voto
      case '02':

        break

      // Consulta de padrón
      case '03':
        let dniConsulta = dniBuscado()
        let resultado = consultarPadron(dniConsulta)
        console.log('Resultado de la consulta del padrón:', resultado)
        break

      case '04':
        let dniSustituir = dniBuscado()
        let resultadoSustituir = sustituirIdentidadElector(dniSustituir)
        console.log('Resultado de la sustitución de identidad:', resultadoSustituir)
        break

      case '05':
        agregarMesa(comicioAbierto)
        break

      // Cierre de sesión por opción del usuario o cancelación del prompt
      case '00':
      case null:
        return null

      // Manejo de opciones inválidas (opciones inexistentes en el menú)
      default:
        alert('Opción no válida.')
        break
    }
  }
}


// 5.0 Función para construir el menú interactivo del sistema electoral
function constructorSistema() {
  loginExitoso = iniciarSistemaElectoral(loginExitoso)

  if (loginExitoso) {
    let opcion = ''

    // Bucle principal del sistema electoral
    // El bucle se ejecuta mientras la opción no sea "00" (Cerrar sesión) y no sea null (cancelar prompt)
    // Controlar el retorno de null es determinante para evitar un bucle infinito en caso de que el usuario cancele el prompt
    while (opcion !== '00' && opcion !== null) {
      opcion = prompt(
        'SISTEMA ELECTORAL\n' +
        '01. Registrar voto\n' +
        '02. Desmarcar voto\n' +
        '03. Consultar padrón\n' +
        '04. Administrar padrón\n' +
        '08. Cerrar comicio\n' +
        '09. Ver estadísticas\n' +
        '00. Cerrar sesión'
      )

      switch (opcion) {
        // Registro de votos
        case '01':
          if (registrarVoto(comicioAbierto)) {
            console.log(
              'Voto registrado. Total de votos emitidos: ' + votosEmitidos()
            )
            alert('Voto registrado con éxito.')
          } else {
            console.log(
              'No se pudo registrar el voto. Total de votos emitidos: ' +
              votosEmitidos()
            )
            alert('No se pudo registrar el voto.')
          }
          break

        // Desmarcar voto
        case '02':
          if (desmarcarVoto(comicioAbierto)) {
            console.log(
              'Voto desmarcado. Total de votos emitidos: ' + votosEmitidos()
            )
            alert('Voto desmarcado con éxito.')
          } else {
            console.log(
              'No se pudo desmarcar el voto. Total de votos emitidos: ' +
              votosEmitidos()
            )
            alert('No se pudo desmarcar el voto.')
          }
          break

        // Consulta de padrón
        case '03':
          let dniConsulta = dniBuscado()
          let resultado = consultarPadron(dniConsulta)
          console.log('Resultado de la consulta del padrón:', resultado)
          break

        // Administrar padrón
        case '04':
          administrarPadron()
          break

        // Cierre de comicio
        case '08':
          comicioAbierto = cerrarComicio(comicioAbierto)
          break

        // Estadísticas de votación
        case '09':
          verEstadisticas(
            votosEmitidos(),
            porcentaje(
              votosEmitidos(),
              PADRON_TOTAL_ELECTORES
            ),
            pendientes(
              votosEmitidos(),
              PADRON_TOTAL_ELECTORES
            ),
            PADRON_TOTAL_ELECTORES
          )
          break

        // Cierre de sesión por opción del usuario o cancelación del prompt
        case '00':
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
