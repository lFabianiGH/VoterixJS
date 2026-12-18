# VoterixJS

**Simulador de gestión electoral desarrollado con HTML5 y JavaScript.**

## Descripción del proyecto

VoterixJS es un proyecto de desarrollo web que propone una simulación básica de un sistema de gestión electoral, utilizando HTML5 y JavaScript.

La aplicación permite representar distintas operaciones de un proceso electoral, desde el control de acceso de las autoridades responsables hasta la administración del padrón, el registro y desmarcado de votos, el cierre del comicio y la consulta de estadísticas de participación.

El proyecto tiene un propósito principalmente educativo: aplicar y consolidar conceptos fundamentales de programación mediante la resolución de una problemática concreta.

## Objetivos

- Desarrollar una aplicación web utilizando HTML5 y JavaScript.
- Implementar mecanismos básicos de autenticación y control de acceso.
- Aplicar estructuras de control de flujo para administrar diferentes operaciones.
- Gestionar información mediante variables, arrays y operaciones aritméticas.
- Modularizar la lógica del programa mediante funciones.
- Incorporar operaciones de búsqueda, consulta, modificación y eliminación de datos.
- Procesar información y generar indicadores estadísticos.
- Aplicar los fundamentos de programación a una problemática concreta.

## Funcionalidades implementadas

### 1. Control de acceso

- Solicitud de usuario y contraseña.
- Validación de credenciales.
- Límite máximo de tres intentos de autenticación.
- Confirmación de acceso o notificación de credenciales incorrectas.

### 2. Menú de operaciones

Una vez autenticado, el usuario accede a un menú interactivo que permite realizar distintas operaciones:

- **Registrar voto:** permite ingresar el número de mesa y el número de orden del elector, verificando que ambos datos correspondan a registros válidos del padrón.
- **Desmarcar voto:** permite revertir un registro de voto, verificando que el comicio permanezca abierto y que exista un voto previamente registrado.
- **Cerrar comicio:** finaliza la instancia de votación e impide registrar o desmarcar nuevos votos.
- **Consultar estadísticas:** presenta información sobre la cantidad de votos registrados, votos pendientes y porcentaje de participación.
- **Administrar padrón:** permite realizar operaciones de incorporación, eliminación, consulta y sustitución de datos de los electores.
- **Cerrar sesión:** finaliza el acceso del usuario al sistema.

### 3. Administración del padrón electoral

El sistema utiliza un array multidimensional para representar el padrón electoral. Cada registro contiene los siguientes datos:

- DNI del elector.
- Nombre y apellido.
- Número de mesa.
- Número de orden.
- Estado del voto.

La administración del padrón contempla las siguientes operaciones:

- **Consultar elector:** permite buscar un registro a partir del DNI.
- **Incorporar elector:** agrega un nuevo registro al padrón.
- **Eliminar elector:** permite quitar el último registro incorporado, siempre que el elector no haya emitido su voto.
- **Sustituir identidad:** permite modificar los datos de identificación de un elector, conservando su mesa y número de orden.
- **Agregar mesa:** permite incorporar nuevas mesas a la estructura de gestión electoral.

Las operaciones incluyen controles para validar los datos ingresados y preservar la consistencia de la información.

### 4. Gestión de mesas

El sistema utiliza una estructura de arrays para representar las mesas habilitadas y relacionarlas con los electores registrados en el padrón.

Permite consultar la existencia de una mesa y generar información sobre su estado de participación.

### 5. Estadísticas electorales

El sistema calcula y presenta diferentes indicadores:

- Total de electores del padrón.
- Cantidad de votos emitidos.
- Cantidad de votos pendientes.
- Porcentaje de participación electoral.
- Estado de participación de cada mesa.

Los indicadores de participación y votos pendientes se calculan considerando el estado del comicio.

## Tecnologías utilizadas

| Tecnología | Aplicación                                                |
| ---------- | --------------------------------------------------------- |
| HTML5      | Estructura del documento web.                             |
| JavaScript | Lógica de programación y funcionamiento de la aplicación. |

El proyecto utiliza JavaScript nativo (Vanilla JavaScript), sin frameworks ni bibliotecas externas.

## Estructura del proyecto

```text
VoterixJS/
│
├── index.html    # Documento principal de la aplicación
├── main.js       # Lógica y funcionalidades del sistema
└── README.md     # Documentación del proyecto
```

## Ejecución

La aplicación no requiere instalación de dependencias ni configuración de servidores.

Para ejecutarla:

1. Clonar o descargar el repositorio.
2. Abrir la carpeta del proyecto.
3. Ejecutar el archivo `index.html` desde un navegador web.
4. Presionar el botón **Iniciar Sistema Electoral**.
5. Seguir las instrucciones que aparecen en los cuadros de diálogo.

### Credenciales de acceso de prueba

| Parámetro  | Valor      |
| ---------- | ---------- |
| Usuario    | presidente |
| Contraseña | 1234       |

Estas credenciales corresponden exclusivamente al entorno de demostración.

## Conceptos de JavaScript aplicados

El desarrollo permite trabajar con diferentes fundamentos del lenguaje:

### Fundamentos del lenguaje

- Declaración de variables mediante `const` y `let`.
- Tipos de datos y operadores.
- Operadores de comparación y lógicos.
- Conversión de datos mediante `parseInt()`.
- Operaciones aritméticas y cálculos porcentuales.
- Métodos de formato numérico como `toFixed()`.

### Estructuras de control

- Estructuras condicionales (`if`, `else`).
- Estructuras repetitivas (`while`).
- Estructura de selección múltiple (`switch`).
- Recorridos mediante `for...of`.

### Funciones

- Funciones declaradas y funciones flecha.
- Parámetros y argumentos.
- Retorno de valores mediante `return`.
- Modularización de operaciones y reutilización de funciones.

### Arrays y manipulación de datos

- Creación y utilización de arrays unidimensionales y multidimensionales.
- Incorporación y eliminación de elementos mediante `push()` y `pop()`.
- Búsqueda y validación mediante `includes()` e `indexOf()`.
- Localización de registros mediante `find()` y `some()`.
- Recorrido de colecciones mediante `forEach()` y `for...of`.
- Modificación de registros mediante `splice()`.

### Interacción con el usuario

- `prompt()`: solicitud de información.
- `alert()`: presentación de mensajes.
- `console.log()`: visualización de información y resultados en la consola.

## Alcances y limitaciones

VoterixJS constituye una primera etapa de desarrollo de un sistema de gestión electoral, concebido con fines educativos y de aprendizaje de programación web.

En su implementación actual, la aplicación utiliza estructuras de datos en memoria para administrar el padrón electoral y las operaciones del simulador. Por este motivo, la información y las modificaciones realizadas durante la ejecución no se conservan al finalizar o recargar la aplicación.

El proyecto se encuentra planteado como una solución evolutiva, cuya arquitectura y funcionalidades podrán ampliarse progresivamente para incorporar mecanismos de persistencia y almacenamiento de información mediante bases de datos.

Entre sus futuras etapas de desarrollo se contempla la integración de una base de datos que permita almacenar, consultar, modificar y recuperar registros de manera permanente, así como la incorporación de una infraestructura de servidor para gestionar las operaciones del sistema.

Por tratarse de una aplicación en desarrollo, todavía no contempla mecanismos de seguridad informática ni las garantías de integridad, disponibilidad y confidencialidad necesarias para operar en un proceso electoral real.

En consecuencia, VoterixJS no debe utilizarse actualmente para procesos electorales reales ni para el tratamiento de información sensible.

## Posibles mejoras futuras

VoterixJS se concibe como un proyecto en evolución, con posibilidades de ampliar progresivamente sus funcionalidades y capacidades técnicas.

Entre las principales líneas de desarrollo futuro se consideran:

- **Persistencia de datos:** incorporar mecanismos que permitan conservar la información administrada, evitando su pérdida al finalizar o reiniciar la aplicación.
- **Integración de bases de datos:** implementar un sistema de almacenamiento que permita registrar, consultar, modificar y recuperar de manera permanente la información del padrón electoral, las mesas y los resultados del comicio.
- **Desarrollo de una arquitectura cliente-servidor:** incorporar un servidor y una API que centralicen el procesamiento de las operaciones y la comunicación con la base de datos.
- **Autenticación y gestión de usuarios:** implementar mecanismos de identificación, autenticación y asignación de permisos según los distintos perfiles de usuario.
- **Seguridad e integridad de la información:** incorporar controles que permitan proteger los datos, validar las operaciones y preservar la consistencia de los registros.
- **Ampliación de las herramientas de gestión y análisis:** desarrollar nuevas funcionalidades de consulta, generación de reportes e indicadores estadísticos.
- **Desarrollo de una interfaz gráfica más completa:** evolucionar la interacción actual hacia una interfaz visual que facilite la utilización del sistema y la presentación de la información.

Estas mejoras representan posibles etapas de evolución del proyecto y no funcionalidades actualmente implementadas.

## Autoría

Proyecto desarrollado con fines educativos y de aprendizaje de programación web.

**Repositorio:** [VoterixJS – GitHub](https://github.com/lFabianiGH/VoterixJS)
