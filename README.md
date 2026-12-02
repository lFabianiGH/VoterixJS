# VoterixJS

**Simulador de gestión electoral desarrollado con HTML5 y JavaScript.**

## Descripción del proyecto

VoterixJS es un proyecto de desarrollo web que propone una simulación básica de un sistema de gestión electoral, utilizando HTML5 y JavaScript.

La aplicación permite representar algunas de las operaciones fundamentales de un proceso electoral, desde el control de acceso de las autoridades responsables hasta el registro de votos y la consulta de estadísticas de participación.

El proyecto tiene un propósito principalmente educativo: aplicar y consolidar conceptos fundamentales de programación mediante la resolución de una problemática concreta, utilizando estructuras de control, variables, operadores, funciones nativas y lógica algorítmica.

## Objetivos

- Desarrollar una aplicación web utilizando HTML5 y JavaScript.
- Implementar mecanismos básicos de autenticación y control de acceso.
- Aplicar estructuras de control de flujo para administrar diferentes operaciones.
- Gestionar información mediante variables y operaciones aritméticas.
- Procesar datos y generar indicadores estadísticos.
- Resolver situaciones propias de un sistema de gestión mediante lógica de programación.

## Funcionalidades implementadas

### 1. Control de acceso

- Solicitud de usuario y contraseña.
- Validación de credenciales.
- Límite máximo de tres intentos de autenticación.
- Confirmación de acceso o notificación de credenciales incorrectas.

### 2. Menú de operaciones

Una vez autenticado, el usuario accede a un menú interactivo con las siguientes opciones:

- **Registrar voto:** permite ingresar el número de orden del elector y validar que se encuentre dentro del rango establecido del padrón.
- **Consultar estadísticas:** presenta información sobre la cantidad de votos registrados, votos pendientes y porcentaje de participación.
- **Cerrar sesión:** finaliza el acceso al sistema.

### 3. Estadísticas electorales

El sistema calcula y presenta:

- Total de electores del padrón.
- Cantidad de votos emitidos.
- Cantidad de votos pendientes.
- Porcentaje de participación electoral.

## Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| HTML5 | Estructura del documento web. |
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
4. Seguir las instrucciones que aparecen en los cuadros de diálogo.

### Credenciales de acceso de prueba

| Parámetro | Valor |
|---|---|
| Usuario | presidente |
| Contraseña | 1234 |

Estas credenciales corresponden exclusivamente al entorno de demostración.

## Conceptos de JavaScript aplicados

El desarrollo permite trabajar con diferentes fundamentos del lenguaje:

- Declaración de variables mediante `const` y `let`.
- Tipos de datos y operadores.
- Operadores de comparación y lógicos.
- Estructuras condicionales (`if`, `else`).
- Estructuras repetitivas (`while`).
- Estructura de selección múltiple (`switch`).
- Funciones nativas del navegador: `prompt()`, `alert()` y `parseInt()`.
- Operaciones aritméticas y cálculos porcentuales.
- Métodos de formato numérico como `toFixed()`.

## Alcances y limitaciones

VoterixJS constituye una simulación didáctica de determinadas operaciones de gestión electoral. Su implementación actual no contempla mecanismos de seguridad informática, almacenamiento persistente de información, identificación individual de electores ni controles que impidan registrar más de un voto por persona.

Las credenciales se encuentran definidas en el código fuente y no existe una infraestructura de autenticación en servidor.

Por lo tanto, la aplicación no debe utilizarse para procesos electorales reales ni para el tratamiento de información sensible.

## Posibles mejoras futuras

Entre las líneas de evolución del proyecto se pueden considerar:

- Incorporación de controles para evitar la duplicación de votos.
- Validaciones adicionales de los datos ingresados.
- Persistencia de información.
- Desarrollo de una interfaz gráfica más completa.
- Separación de responsabilidades y modularización del código.
- Ampliación de las herramientas de consulta y análisis estadístico.

## Autoría

Proyecto desarrollado con fines educativos y de aprendizaje de programación web.

**Repositorio:** [VoterixJS – GitHub](https://github.com/lFabianiGH/VoterixJS)