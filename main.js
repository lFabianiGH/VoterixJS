// 1. Variables de control - En futuras implementaciones se reemplazarán por un sistema de login más robusto y seguro
const USUARIO_CORRECTO = "presidente";
const CLAVE_CORRECTA = "1234";

//Constantes del padrón electoral

// emula un padrón de electores con 10 registros de ejemplo, 32 mesas y 350 electores por mesa
const padron = [
  // MESA 1 - 23 electores
  [28145632, "Martín González", 1, 1, false],
  [32456789, "Carolina Fernández", 1, 2, false],
  [25678912, "Jorge Rodríguez", 1, 3, false],
  [30123456, "Florencia López", 1, 4, false],
  [27890123, "Ricardo Martínez", 1, 5, false],
  [33567891, "Gabriela Sánchez", 1, 6, false],
  [26789123, "Federico Ramírez", 1, 7, false],
  [31234567, "Natalia Torres", 1, 8, false],
  [28901234, "Sebastián Romero", 1, 9, false],
  [34567890, "Verónica Díaz", 1, 10, false],
  [29876543, "Pablo Álvarez", 1, 11, false],
  [32109876, "Mariana Castro", 1, 12, false],
  [27654321, "Diego Herrera", 1, 13, false],
  [33456789, "Lucía Molina", 1, 14, false],
  [29123456, "Andrés Silva", 1, 15, false],
  [30987654, "Paola Medina", 1, 16, false],
  [26543210, "Gustavo Suárez", 1, 17, false],
  [32876543, "Camila Ortiz", 1, 18, false],
  [28765432, "Esteban Núñez", 1, 19, false],
  [34123456, "Daniela Acosta", 1, 20, false],
  [27345678, "Hernán Vega", 1, 21, false],
  [31678901, "Micaela Rojas", 1, 22, false],
  [29456781, "Fernando Cabrera", 1, 23, false],

  // MESA 2 - 31 electores
  [33789012, "Julieta Navarro", 2, 1, false],
  [28234567, "Marcelo Benítez", 2, 2, false],
  [31987654, "Agustina Peralta", 2, 3, false],
  [27123456, "Emiliano Flores", 2, 4, false],
  [34678901, "Rocío Giménez", 2, 5, false],
  [29345678, "Nicolás Paredes", 2, 6, false],
  [32567890, "Belén Aguirre", 2, 7, false],
  [28456789, "Santiago Luna", 2, 8, false],
  [33123456, "Milagros Campos", 2, 9, false],
  [26987654, "Facundo Ibarra", 2, 10, false],
  [31456789, "Victoria Sosa", 2, 11, false],
  [29765432, "Leandro Bravo", 2, 12, false],
  [34234567, "Cecilia Domínguez", 2, 13, false],
  [27567890, "Matías Figueroa", 2, 14, false],
  [31890123, "Carla Miranda", 2, 15, false],
  [28678901, "Ramiro Molina", 2, 16, false],
  [33345678, "Silvina Correa", 2, 17, false],
  [29678901, "Ignacio Pereyra", 2, 18, false],
  [32789012, "Antonella Ríos", 2, 19, false],
  [26345678, "Maximiliano Vidal", 2, 20, false],
  [33901234, "Paula Godoy", 2, 21, false],
  [28890123, "Ezequiel Arias", 2, 22, false],
  [34456789, "Jimena Escobar", 2, 23, false],
  [27901234, "Franco Molina", 2, 24, false],
  [32345678, "Melina Quiroga", 2, 25, false],
  [29234567, "Cristian Soto", 2, 26, false],
  [33678901, "Romina Paz", 2, 27, false],
  [30234567, "Alejandro Méndez", 2, 28, false],
  [31123456, "Vanesa Ponce", 2, 29, false],
  [28345678, "Gabriel Arias", 2, 30, false],
  [32678901, "Mariela Torres", 2, 31, false],

  // MESA 3 - 20 electores
  [29567890, "Pablo Roldán", 3, 1, false],
  [28123456, "Lorena Acuña", 3, 2, false],
  [33451234, "Marcos Ferreyra", 3, 3, false],
  [26890123, "Silvia Benítez", 3, 4, false],
  [31567890, "Raúl Molina", 3, 5, false],
  [29781234, "Mónica Suárez", 3, 6, false],
  [34156789, "Eduardo Rivas", 3, 7, false],
  [27681234, "Patricia Gil", 3, 8, false],
  [32901234, "Tomás Cabrera", 3, 9, false],
  [28451234, "Noelia Duarte", 3, 10, false],
  [31789012, "Adrián Acosta", 3, 11, false],
  [29281234, "Elena Paz", 3, 12, false],
  [33890123, "Ramón Vera", 3, 13, false],
  [27381234, "Claudia Ríos", 3, 14, false],
  [32156789, "Damián Soto", 3, 15, false],
  [28651234, "Silvana Luna", 3, 16, false],
  [34512345, "Oscar Medina", 3, 17, false],
  [29981234, "Juliana Vega", 3, 18, false],
  [31281234, "Hugo Ponce", 3, 19, false],
  [26781234, "Celeste Bravo", 3, 20, false],

  // MESA 4 - 42 electores
  [28156789, "Néstor Ramírez", 4, 1, false],
  [32467890, "Alicia Fernández", 4, 2, false],
  [25689012, "Mario González", 4, 3, false],
  [30134567, "Valeria Rodríguez", 4, 4, false],
  [27891234, "Héctor López", 4, 5, false],
  [33578912, "Graciela Martínez", 4, 6, false],
  [26791234, "Fabián Sánchez", 4, 7, false],
  [31245678, "Laura Torres", 4, 8, false],
  [28912345, "Miguel Romero", 4, 9, false],
  [34578901, "Silvia Díaz", 4, 10, false],
  [29887654, "Pedro Álvarez", 4, 11, false],
  [32110987, "Carolina Castro", 4, 12, false],
  [27665432, "Martín Herrera", 4, 13, false],
  [33467890, "Natalia Molina", 4, 14, false],
  [29134567, "Gabriel Silva", 4, 15, false],
  [30998765, "Andrea Medina", 4, 16, false],
  [26554321, "Ricardo Suárez", 4, 17, false],
  [32887654, "Florencia Ortiz", 4, 18, false],
  [28776543, "Javier Núñez", 4, 19, false],
  [34134567, "Mariana Acosta", 4, 20, false],
  [27356789, "Sergio Vega", 4, 21, false],
  [31689012, "Paula Rojas", 4, 22, false],
  [29467812, "Fernando Cabrera", 4, 23, false],
  [33790123, "Luciana Navarro", 4, 24, false],
  [28245678, "Marcelo Benítez", 4, 25, false],
  [31998765, "Agustina Peralta", 4, 26, false],
  [27134567, "Emiliano Flores", 4, 27, false],
  [34689012, "Rocío Giménez", 4, 28, false],
  [29356789, "Nicolás Paredes", 4, 29, false],
  [32578901, "Belén Aguirre", 4, 30, false],
  [28467890, "Santiago Luna", 4, 31, false],
  [33134567, "Milagros Campos", 4, 32, false],
  [26998765, "Facundo Ibarra", 4, 33, false],
  [31467890, "Victoria Sosa", 4, 34, false],
  [29776543, "Leandro Bravo", 4, 35, false],
  [34245678, "Cecilia Domínguez", 4, 36, false],
  [27578901, "Matías Figueroa", 4, 37, false],
  [31891234, "Carla Miranda", 4, 38, false],
  [28689012, "Ramiro Molina", 4, 39, false],
  [33356789, "Silvina Correa", 4, 40, false],
  [29689012, "Ignacio Pereyra", 4, 41, false],
  [32790123, "Antonella Ríos", 4, 42, false],

  // MESA 5 - 27 electores
  [26356789, "Maximiliano Vidal", 5, 1, false],
  [33912345, "Paula Godoy", 5, 2, false],
  [28891234, "Ezequiel Arias", 5, 3, false],
  [34467890, "Jimena Escobar", 5, 4, false],
  [27912345, "Franco Molina", 5, 5, false],
  [32356789, "Melina Quiroga", 5, 6, false],
  [29245678, "Cristian Soto", 5, 7, false],
  [33689012, "Romina Paz", 5, 8, false],
  [30245678, "Alejandro Méndez", 5, 9, false],
  [31134567, "Vanesa Ponce", 5, 10, false],
  [28356789, "Gabriel Arias", 5, 11, false],
  [32689012, "Mariela Torres", 5, 12, false],
  [29578901, "Pablo Roldán", 5, 13, false],
  [28134567, "Lorena Acuña", 5, 14, false],
  [33462345, "Marcos Ferreyra", 5, 15, false],
  [26891234, "Silvia Benítez", 5, 16, false],
  [31578901, "Raúl Molina", 5, 17, false],
  [29792345, "Mónica Suárez", 5, 18, false],
  [34167890, "Eduardo Rivas", 5, 19, false],
  [27692345, "Patricia Gil", 5, 20, false],
  [32912345, "Tomás Cabrera", 5, 21, false],
  [28462345, "Noelia Duarte", 5, 22, false],
  [31790123, "Adrián Acosta", 5, 23, false],
  [29292345, "Elena Paz", 5, 24, false],
  [33891234, "Ramón Vera", 5, 25, false],
  [27392345, "Claudia Ríos", 5, 26, false],
  [32167890, "Damián Soto", 5, 27, false],

  // MESA 6 - 35 electores
  [28662345, "Silvana Luna", 6, 1, false],
  [34523456, "Oscar Medina", 6, 2, false],
  [29992345, "Juliana Vega", 6, 3, false],
  [31292345, "Hugo Ponce", 6, 4, false],
  [26792345, "Celeste Bravo", 6, 5, false],
  [28167890, "Néstor Ramírez", 6, 6, false],
  [32478901, "Alicia Fernández", 6, 7, false],
  [25690123, "Mario González", 6, 8, false],
  [30145678, "Valeria Rodríguez", 6, 9, false],
  [27902345, "Héctor López", 6, 10, false],
  [33589012, "Graciela Martínez", 6, 11, false],
  [26802345, "Fabián Sánchez", 6, 12, false],
  [31256789, "Laura Torres", 6, 13, false],
  [28923456, "Miguel Romero", 6, 14, false],
  [34589012, "Silvia Díaz", 6, 15, false],
  [29898765, "Pedro Álvarez", 6, 16, false],
  [32121098, "Carolina Castro", 6, 17, false],
  [27676543, "Martín Herrera", 6, 18, false],
  [33478901, "Natalia Molina", 6, 19, false],
  [29145678, "Gabriel Silva", 6, 20, false],
  [31009876, "Andrea Medina", 6, 21, false],
  [26565432, "Ricardo Suárez", 6, 22, false],
  [32898765, "Florencia Ortiz", 6, 23, false],
  [28787654, "Javier Núñez", 6, 24, false],
  [34145678, "Mariana Acosta", 6, 25, false],
  [27367890, "Sergio Vega", 6, 26, false],
  [31700123, "Paula Rojas", 6, 27, false],
  [29478923, "Fernando Cabrera", 6, 28, false],
  [33801234, "Luciana Navarro", 6, 29, false],
  [28256789, "Marcelo Benítez", 6, 30, false],
  [32009876, "Agustina Peralta", 6, 31, false],
  [27145678, "Emiliano Flores", 6, 32, false],
  [34700123, "Rocío Giménez", 6, 33, false],
  [29367890, "Nicolás Paredes", 6, 34, false],
  [32589012, "Belén Aguirre", 6, 35, false],

  // MESA 7 - 22 electores
  [28478901, "Santiago Luna", 7, 1, false],
  [33145678, "Milagros Campos", 7, 2, false],
  [27009876, "Facundo Ibarra", 7, 3, false],
  [31478901, "Victoria Sosa", 7, 4, false],
  [29787654, "Leandro Bravo", 7, 5, false],
  [34256789, "Cecilia Domínguez", 7, 6, false],
  [27589012, "Matías Figueroa", 7, 7, false],
  [31902345, "Carla Miranda", 7, 8, false],
  [28690123, "Ramiro Molina", 7, 9, false],
  [33367890, "Silvina Correa", 7, 10, false],
  [29700123, "Ignacio Pereyra", 7, 11, false],
  [32801234, "Antonella Ríos", 7, 12, false],
  [26367890, "Maximiliano Vidal", 7, 13, false],
  [33923456, "Paula Godoy", 7, 14, false],
  [28902345, "Ezequiel Arias", 7, 15, false],
  [34478901, "Jimena Escobar", 7, 16, false],
  [27923456, "Franco Molina", 7, 17, false],
  [32367890, "Melina Quiroga", 7, 18, false],
  [29256789, "Cristian Soto", 7, 19, false],
  [33700123, "Romina Paz", 7, 20, false],
  [30256789, "Alejandro Méndez", 7, 21, false],
  [31145678, "Vanesa Ponce", 7, 22, false],

  // MESA 8 - 40 electores
  [28367890, "Gabriel Arias", 8, 1, false],
  [32690123, "Mariela Torres", 8, 2, false],
  [29589012, "Pablo Roldán", 8, 3, false],
  [28145678, "Lorena Acuña", 8, 4, false],
  [33473456, "Marcos Ferreyra", 8, 5, false],
  [26902345, "Silvia Benítez", 8, 6, false],
  [31589012, "Raúl Molina", 8, 7, false],
  [29803456, "Mónica Suárez", 8, 8, false],
  [34178901, "Eduardo Rivas", 8, 9, false],
  [27703456, "Patricia Gil", 8, 10, false],
  [32923456, "Tomás Cabrera", 8, 11, false],
  [28473456, "Noelia Duarte", 8, 12, false],
  [31801234, "Adrián Acosta", 8, 13, false],
  [29303456, "Elena Paz", 8, 14, false],
  [33902345, "Ramón Vera", 8, 15, false],
  [27403456, "Claudia Ríos", 8, 16, false],
  [32178901, "Damián Soto", 8, 17, false],
  [28673456, "Silvana Luna", 8, 18, false],
  [34534567, "Oscar Medina", 8, 19, false],
  [30003456, "Juliana Vega", 8, 20, false],
  [31303456, "Hugo Ponce", 8, 21, false],
  [26803456, "Celeste Bravo", 8, 22, false],
  [28278901, "Néstor Ramírez", 8, 23, false],
  [32489012, "Alicia Fernández", 8, 24, false],
  [25701234, "Mario González", 8, 25, false],
  [30156789, "Valeria Rodríguez", 8, 26, false],
  [27913456, "Héctor López", 8, 27, false],
  [33590123, "Graciela Martínez", 8, 28, false],
  [26813456, "Fabián Sánchez", 8, 29, false],
  [31267890, "Laura Torres", 8, 30, false],
  [28934567, "Miguel Romero", 8, 31, false],
  [34600123, "Silvia Díaz", 8, 32, false],
  [29909876, "Pedro Álvarez", 8, 33, false],
  [32132109, "Carolina Castro", 8, 34, false],
  [27687654, "Martín Herrera", 8, 35, false],
  [33489012, "Natalia Molina", 8, 36, false],
  [29156789, "Gabriel Silva", 8, 37, false],
  [31020987, "Andrea Medina", 8, 38, false],
  [26576543, "Ricardo Suárez", 8, 39, false],
  [32909876, "Florencia Ortiz", 8, 40, false],

  // MESA 9 - 25 electores
  [28798765, "Javier Núñez", 9, 1, false],
  [34156789, "Mariana Acosta", 9, 2, false],
  [27378901, "Sergio Vega", 9, 3, false],
  [31711234, "Paula Rojas", 9, 4, false],
  [29489034, "Fernando Cabrera", 9, 5, false],
  [33812345, "Luciana Navarro", 9, 6, false],
  [28267890, "Marcelo Benítez", 9, 7, false],
  [32020987, "Agustina Peralta", 9, 8, false],
  [27156789, "Emiliano Flores", 9, 9, false],
  [34711234, "Rocío Giménez", 9, 10, false],
  [29378901, "Nicolás Paredes", 9, 11, false],
  [32590123, "Belén Aguirre", 9, 12, false],
  [28489012, "Santiago Luna", 9, 13, false],
  [33156789, "Milagros Campos", 9, 14, false],
  [27020987, "Facundo Ibarra", 9, 15, false],
  [31489012, "Victoria Sosa", 9, 16, false],
  [29798765, "Leandro Bravo", 9, 17, false],
  [34267890, "Cecilia Domínguez", 9, 18, false],
  [27600123, "Matías Figueroa", 9, 19, false],
  [31913456, "Carla Miranda", 9, 20, false],
  [28701234, "Ramiro Molina", 9, 21, false],
  [33378901, "Silvina Correa", 9, 22, false],
  [29711234, "Ignacio Pereyra", 9, 23, false],
  [32812345, "Antonella Ríos", 9, 24, false],
  [26378901, "Maximiliano Vidal", 9, 25, false],

  // MESA 10 - 33 electores
  [33934567, "Paula Godoy", 10, 1, false],
  [28913456, "Ezequiel Arias", 10, 2, false],
  [34489012, "Jimena Escobar", 10, 3, false],
  [27934567, "Franco Molina", 10, 4, false],
  [32378901, "Melina Quiroga", 10, 5, false],
  [29267890, "Cristian Soto", 10, 6, false],
  [33711234, "Romina Paz", 10, 7, false],
  [30267890, "Alejandro Méndez", 10, 8, false],
  [31156789, "Vanesa Ponce", 10, 9, false],
  [28378901, "Gabriel Arias", 10, 10, false],
  [32701234, "Mariela Torres", 10, 11, false],
  [29590123, "Pablo Roldán", 10, 12, false],
  [28156790, "Lorena Acuña", 10, 13, false],
  [33484567, "Marcos Ferreyra", 10, 14, false],
  [26913456, "Silvia Benítez", 10, 15, false],
  [31600123, "Raúl Molina", 10, 16, false],
  [29814567, "Mónica Suárez", 10, 17, false],
  [34189012, "Eduardo Rivas", 10, 18, false],
  [27714567, "Patricia Gil", 10, 19, false],
  [32934567, "Tomás Cabrera", 10, 20, false],
  [28484567, "Noelia Duarte", 10, 21, false],
  [31812345, "Adrián Acosta", 10, 22, false],
  [29314567, "Elena Paz", 10, 23, false],
  [33913456, "Ramón Vera", 10, 24, false],
  [27414567, "Claudia Ríos", 10, 25, false],
  [32189012, "Damián Soto", 10, 26, false],
  [28684567, "Silvana Luna", 10, 27, false],
  [34545678, "Oscar Medina", 10, 28, false],
  [30014567, "Juliana Vega", 10, 29, false],
  [31314567, "Hugo Ponce", 10, 30, false],
  [26814567, "Celeste Bravo", 10, 31, false],
  [28289012, "Néstor Ramírez", 10, 32, false],
  [32490123, "Alicia Fernández", 10, 33, false],

  // MESA 11 - 29 electores
  [25712345, "Mario González", 11, 1, false],
  [30167890, "Valeria Rodríguez", 11, 2, false],
  [27924567, "Héctor López", 11, 3, false],
  [33601234, "Graciela Martínez", 11, 4, false],
  [26824567, "Fabián Sánchez", 11, 5, false],
  [31278901, "Laura Torres", 11, 6, false],
  [28945678, "Miguel Romero", 11, 7, false],
  [34611234, "Silvia Díaz", 11, 8, false],
  [29920987, "Pedro Álvarez", 11, 9, false],
  [32143210, "Carolina Castro", 11, 10, false],
  [27698765, "Martín Herrera", 11, 11, false],
  [33490123, "Natalia Molina", 11, 12, false],
  [29167890, "Gabriel Silva", 11, 13, false],
  [31032098, "Andrea Medina", 11, 14, false],
  [26587654, "Ricardo Suárez", 11, 15, false],
  [32920987, "Florencia Ortiz", 11, 16, false],
  [28809876, "Javier Núñez", 11, 17, false],
  [34167890, "Mariana Acosta", 11, 18, false],
  [27389012, "Sergio Vega", 11, 19, false],
  [31722345, "Paula Rojas", 11, 20, false],
  [29500145, "Fernando Cabrera", 11, 21, false],
  [33823456, "Luciana Navarro", 11, 22, false],
  [28278912, "Marcelo Benítez", 11, 23, false],
  [32032098, "Agustina Peralta", 11, 24, false],
  [27167890, "Emiliano Flores", 11, 25, false],
  [34722345, "Rocío Giménez", 11, 26, false],
  [29389012, "Nicolás Paredes", 11, 27, false],
  [32601234, "Belén Aguirre", 11, 28, false],
  [28500123, "Santiago Luna", 11, 29, false],

  // MESA 12 - 45 electores
  [33167890, "Milagros Campos", 12, 1, false],
  [27032098, "Facundo Ibarra", 12, 2, false],
  [31500123, "Victoria Sosa", 12, 3, false],
  [29809876, "Leandro Bravo", 12, 4, false],
  [34278901, "Cecilia Domínguez", 12, 5, false],
  [27611234, "Matías Figueroa", 12, 6, false],
  [31924567, "Carla Miranda", 12, 7, false],
  [28712345, "Ramiro Molina", 12, 8, false],
  [33389012, "Silvina Correa", 12, 9, false],
  [29722345, "Ignacio Pereyra", 12, 10, false],
  [32823456, "Antonella Ríos", 12, 11, false],
  [26389012, "Maximiliano Vidal", 12, 12, false],
  [33945678, "Paula Godoy", 12, 13, false],
  [28924567, "Ezequiel Arias", 12, 14, false],
  [34490123, "Jimena Escobar", 12, 15, false],
  [27945678, "Franco Molina", 12, 16, false],
  [32389012, "Melina Quiroga", 12, 17, false],
  [29278901, "Cristian Soto", 12, 18, false],
  [33722345, "Romina Paz", 12, 19, false],
  [30278901, "Alejandro Méndez", 12, 20, false],
  [31167890, "Vanesa Ponce", 12, 21, false],
  [28389012, "Gabriel Arias", 12, 22, false],
  [32712345, "Mariela Torres", 12, 23, false],
  [29601234, "Pablo Roldán", 12, 24, false],
  [28167891, "Lorena Acuña", 12, 25, false],
  [33495678, "Marcos Ferreyra", 12, 26, false],
  [26924567, "Silvia Benítez", 12, 27, false],
  [31611234, "Raúl Molina", 12, 28, false],
  [29825678, "Mónica Suárez", 12, 29, false],
  [34200123, "Eduardo Rivas", 12, 30, false],
  [27725678, "Patricia Gil", 12, 31, false],
  [32945678, "Tomás Cabrera", 12, 32, false],
  [28495678, "Noelia Duarte", 12, 33, false],
  [31823456, "Adrián Acosta", 12, 34, false],
  [29325678, "Elena Paz", 12, 35, false],
  [33924567, "Ramón Vera", 12, 36, false],
  [27425678, "Claudia Ríos", 12, 37, false],
  [32200123, "Damián Soto", 12, 38, false],
  [28695678, "Silvana Luna", 12, 39, false],
  [34556789, "Oscar Medina", 12, 40, false],
  [30025678, "Juliana Vega", 12, 41, false],
  [31325678, "Hugo Ponce", 12, 42, false],
  [26825678, "Celeste Bravo", 12, 43, false],
  [28300123, "Néstor Ramírez", 12, 44, false],
  [32501234, "Alicia Fernández", 12, 45, false],

  // MESA 13 - 24 electores
  [25723456, "Mario González", 13, 1, false],
  [30178901, "Valeria Rodríguez", 13, 2, false],
  [27935678, "Héctor López", 13, 3, false],
  [33612345, "Graciela Martínez", 13, 4, false],
  [26835678, "Fabián Sánchez", 13, 5, false],
  [31289012, "Laura Torres", 13, 6, false],
  [28956789, "Miguel Romero", 13, 7, false],
  [34622345, "Silvia Díaz", 13, 8, false],
  [29932098, "Pedro Álvarez", 13, 9, false],
  [32154321, "Carolina Castro", 13, 10, false],
  [27709876, "Martín Herrera", 13, 11, false],
  [33501234, "Natalia Molina", 13, 12, false],
  [29178901, "Gabriel Silva", 13, 13, false],
  [31043109, "Andrea Medina", 13, 14, false],
  [26598765, "Ricardo Suárez", 13, 15, false],
  [32932098, "Florencia Ortiz", 13, 16, false],
  [28810987, "Javier Núñez", 13, 17, false],
  [34178901, "Mariana Acosta", 13, 18, false],
  [27400123, "Sergio Vega", 13, 19, false],
  [31733456, "Paula Rojas", 13, 20, false],
  [29511234, "Fernando Cabrera", 13, 21, false],
  [33834567, "Luciana Navarro", 13, 22, false],
  [28289023, "Marcelo Benítez", 13, 23, false],
  [32043109, "Agustina Peralta", 13, 24, false],

  // MESA 14 - 38 electores
  [27178901, "Emiliano Flores", 14, 1, false],
  [34733456, "Rocío Giménez", 14, 2, false],
  [29400123, "Nicolás Paredes", 14, 3, false],
  [32612345, "Belén Aguirre", 14, 4, false],
  [28511234, "Santiago Luna", 14, 5, false],
  [33278901, "Milagros Campos", 14, 6, false],
  [27043109, "Facundo Ibarra", 14, 7, false],
  [31511234, "Victoria Sosa", 14, 8, false],
  [29820987, "Leandro Bravo", 14, 9, false],
  [34300123, "Cecilia Domínguez", 14, 10, false],
  [27622345, "Matías Figueroa", 14, 11, false],
  [31935678, "Carla Miranda", 14, 12, false],
  [28723456, "Ramiro Molina", 14, 13, false],
  [33400123, "Silvina Correa", 14, 14, false],
  [29733456, "Ignacio Pereyra", 14, 15, false],
  [32834567, "Antonella Ríos", 14, 16, false],
  [26400123, "Maximiliano Vidal", 14, 17, false],
  [33956789, "Paula Godoy", 14, 18, false],
  [28935678, "Ezequiel Arias", 14, 19, false],
  [34501234, "Jimena Escobar", 14, 20, false],
  [27956789, "Franco Molina", 14, 21, false],
  [32400123, "Melina Quiroga", 14, 22, false],
  [29289012, "Cristian Soto", 14, 23, false],
  [33733456, "Romina Paz", 14, 24, false],
  [30289012, "Alejandro Méndez", 14, 25, false],
  [31178901, "Vanesa Ponce", 14, 26, false],
  [28400123, "Gabriel Arias", 14, 27, false],
  [32723456, "Mariela Torres", 14, 28, false],
  [29612345, "Pablo Roldán", 14, 29, false],
  [28178901, "Lorena Acuña", 14, 30, false],
  [33506789, "Marcos Ferreyra", 14, 31, false],
  [26935678, "Silvia Benítez", 14, 32, false],
  [31622345, "Raúl Molina", 14, 33, false],
  [29836789, "Mónica Suárez", 14, 34, false],
  [34211234, "Eduardo Rivas", 14, 35, false],
  [27736789, "Patricia Gil", 14, 36, false],
  [32956789, "Tomás Cabrera", 14, 37, false],
  [28506789, "Noelia Duarte", 14, 38, false],

  // MESA 15 - 30 electores
  [31834567, "Adrián Acosta", 15, 1, false],
  [29336789, "Elena Paz", 15, 2, false],
  [33935678, "Ramón Vera", 15, 3, false],
  [27436789, "Claudia Ríos", 15, 4, false],
  [32211234, "Damián Soto", 15, 5, false],
  [28706789, "Silvana Luna", 15, 6, false],
  [34567891, "Oscar Medina", 15, 7, false],
  [30036789, "Juliana Vega", 15, 8, false],
  [31336789, "Hugo Ponce", 15, 9, false],
  [26836789, "Celeste Bravo", 15, 10, false],
  [28311234, "Néstor Ramírez", 15, 11, false],
  [32512345, "Alicia Fernández", 15, 12, false],
  [25734567, "Mario González", 15, 13, false],
  [30189012, "Valeria Rodríguez", 15, 14, false],
  [27946789, "Héctor López", 15, 15, false],
  [33623456, "Graciela Martínez", 15, 16, false],
  [26846789, "Fabián Sánchez", 15, 17, false],
  [31300123, "Laura Torres", 15, 18, false],
  [28967890, "Miguel Romero", 15, 19, false],
  [34633456, "Silvia Díaz", 15, 20, false],
  [29943109, "Pedro Álvarez", 15, 21, false],
  [32165432, "Carolina Castro", 15, 22, false],
  [27720987, "Martín Herrera", 15, 23, false],
  [33512345, "Natalia Molina", 15, 24, false],
  [29189012, "Gabriel Silva", 15, 25, false],
  [31054210, "Andrea Medina", 15, 26, false],
  [26609876, "Ricardo Suárez", 15, 27, false],
  [32943109, "Florencia Ortiz", 15, 28, false],
  [28821098, "Javier Núñez", 15, 29, false],
  [34189012, "Mariana Acosta", 15, 30, false],

  // MESA 16 - 48 electores
  [27411234, "Sergio Vega", 16, 1, false],
  [31744567, "Paula Rojas", 16, 2, false],
  [29522345, "Fernando Cabrera", 16, 3, false],
  [33845678, "Luciana Navarro", 16, 4, false],
  [28290134, "Marcelo Benítez", 16, 5, false],
  [32054210, "Agustina Peralta", 16, 6, false],
  [27189012, "Emiliano Flores", 16, 7, false],
  [34744567, "Rocío Giménez", 16, 8, false],
  [29411234, "Nicolás Paredes", 16, 9, false],
  [32623456, "Belén Aguirre", 16, 10, false],
  [28522345, "Santiago Luna", 16, 11, false],
  [33289012, "Milagros Campos", 16, 12, false],
  [27054210, "Facundo Ibarra", 16, 13, false],
  [31522345, "Victoria Sosa", 16, 14, false],
  [29832098, "Leandro Bravo", 16, 15, false],
  [34311234, "Cecilia Domínguez", 16, 16, false],
  [27633456, "Matías Figueroa", 16, 17, false],
  [31946789, "Carla Miranda", 16, 18, false],
  [28734567, "Ramiro Molina", 16, 19, false],
  [33411234, "Silvina Correa", 16, 20, false],
  [29744567, "Ignacio Pereyra", 16, 21, false],
  [32845678, "Antonella Ríos", 16, 22, false],
  [26411234, "Maximiliano Vidal", 16, 23, false],
  [33967890, "Paula Godoy", 16, 24, false],
  [28946789, "Ezequiel Arias", 16, 25, false],
  [34512345, "Jimena Escobar", 16, 26, false],
  [27967890, "Franco Molina", 16, 27, false],
  [32411234, "Melina Quiroga", 16, 28, false],
  [29300123, "Cristian Soto", 16, 29, false],
  [33744567, "Romina Paz", 16, 30, false],
  [30300123, "Alejandro Méndez", 16, 31, false],
  [31189012, "Vanesa Ponce", 16, 32, false],
  [28411234, "Gabriel Arias", 16, 33, false],
  [32734567, "Mariela Torres", 16, 34, false],
  [29623456, "Pablo Roldán", 16, 35, false],
  [28189012, "Lorena Acuña", 16, 36, false],
  [33517890, "Marcos Ferreyra", 16, 37, false],
  [26946789, "Silvia Benítez", 16, 38, false],
  [31633456, "Raúl Molina", 16, 39, false],
  [29847890, "Mónica Suárez", 16, 40, false],
  [34222345, "Eduardo Rivas", 16, 41, false],
  [27747890, "Patricia Gil", 16, 42, false],
  [32967890, "Tomás Cabrera", 16, 43, false],
  [28517890, "Noelia Duarte", 16, 44, false],
  [31845678, "Adrián Acosta", 16, 45, false],
  [29347890, "Elena Paz", 16, 46, false],
  [33946789, "Ramón Vera", 16, 47, false],
  [27447890, "Claudia Ríos", 16, 48, false],

  // MESA 17 - 21 electores
  [32222345, "Damián Soto", 17, 1, false],
  [28717890, "Silvana Luna", 17, 2, false],
  [34578912, "Oscar Medina", 17, 3, false],
  [30047890, "Juliana Vega", 17, 4, false],
  [31347890, "Hugo Ponce", 17, 5, false],
  [26847890, "Celeste Bravo", 17, 6, false],
  [28322345, "Néstor Ramírez", 17, 7, false],
  [32523456, "Alicia Fernández", 17, 8, false],
  [25745678, "Mario González", 17, 9, false],
  [30200123, "Valeria Rodríguez", 17, 10, false],
  [27957890, "Héctor López", 17, 11, false],
  [33634567, "Graciela Martínez", 17, 12, false],
  [26857890, "Fabián Sánchez", 17, 13, false],
  [31311234, "Laura Torres", 17, 14, false],
  [28978901, "Miguel Romero", 17, 15, false],
  [34644567, "Silvia Díaz", 17, 16, false],
  [29954210, "Pedro Álvarez", 17, 17, false],
  [32176543, "Carolina Castro", 17, 18, false],
  [27732098, "Martín Herrera", 17, 19, false],
  [33523456, "Natalia Molina", 17, 20, false],
  [29200123, "Gabriel Silva", 17, 21, false],

  // MESA 18 - 36 electores
  [31065321, "Andrea Medina", 18, 1, false],
  [26620987, "Ricardo Suárez", 18, 2, false],
  [32954210, "Florencia Ortiz", 18, 3, false],
  [28832109, "Javier Núñez", 18, 4, false],
  [34233456, "Mariana Acosta", 18, 5, false],
  [27422345, "Sergio Vega", 18, 6, false],
  [31755678, "Paula Rojas", 18, 7, false],
  [29533456, "Fernando Cabrera", 18, 8, false],
  [33856789, "Luciana Navarro", 18, 9, false],
  [28301234, "Marcelo Benítez", 18, 10, false],
  [32065321, "Agustina Peralta", 18, 11, false],
  [27200123, "Emiliano Flores", 18, 12, false],
  [34755678, "Rocío Giménez", 18, 13, false],
  [29422345, "Nicolás Paredes", 18, 14, false],
  [32634567, "Belén Aguirre", 18, 15, false],
  [28533456, "Santiago Luna", 18, 16, false],
  [33300123, "Milagros Campos", 18, 17, false],
  [27065321, "Facundo Ibarra", 18, 18, false],
  [31533456, "Victoria Sosa", 18, 19, false],
  [29843109, "Leandro Bravo", 18, 20, false],
  [34322345, "Cecilia Domínguez", 18, 21, false],
  [27644567, "Matías Figueroa", 18, 22, false],
  [31957890, "Carla Miranda", 18, 23, false],
  [28745678, "Ramiro Molina", 18, 24, false],
  [33422345, "Silvina Correa", 18, 25, false],
  [29755678, "Ignacio Pereyra", 18, 26, false],
  [32856789, "Antonella Ríos", 18, 27, false],
  [26422345, "Maximiliano Vidal", 18, 28, false],
  [33978901, "Paula Godoy", 18, 29, false],
  [28957890, "Ezequiel Arias", 18, 30, false],
  [34523456, "Jimena Escobar", 18, 31, false],
  [27978901, "Franco Molina", 18, 32, false],
  [32422345, "Melina Quiroga", 18, 33, false],
  [29311234, "Cristian Soto", 18, 34, false],
  [33755678, "Romina Paz", 18, 35, false],
  [30311234, "Alejandro Méndez", 18, 36, false],

  // MESA 19 - 28 electores
  [31100123, "Vanesa Ponce", 19, 1, false],
  [28422345, "Gabriel Arias", 19, 2, false],
  [32745678, "Mariela Torres", 19, 3, false],
  [29634567, "Pablo Roldán", 19, 4, false],
  [28200123, "Lorena Acuña", 19, 5, false],
  [33528901, "Marcos Ferreyra", 19, 6, false],
  [26957890, "Silvia Benítez", 19, 7, false],
  [31644567, "Raúl Molina", 19, 8, false],
  [29858901, "Mónica Suárez", 19, 9, false],
  [34233457, "Eduardo Rivas", 19, 10, false],
  [27758901, "Patricia Gil", 19, 11, false],
  [32978901, "Tomás Cabrera", 19, 12, false],
  [28528901, "Noelia Duarte", 19, 13, false],
  [31856789, "Adrián Acosta", 19, 14, false],
  [29358901, "Elena Paz", 19, 15, false],
  [33957890, "Ramón Vera", 19, 16, false],
  [27458901, "Claudia Ríos", 19, 17, false],
  [32233457, "Damián Soto", 19, 18, false],
  [28728901, "Silvana Luna", 19, 19, false],
  [34589013, "Oscar Medina", 19, 20, false],
  [30058901, "Juliana Vega", 19, 21, false],
  [31358901, "Hugo Ponce", 19, 22, false],
  [26858901, "Celeste Bravo", 19, 23, false],
  [28333457, "Néstor Ramírez", 19, 24, false],
  [32534567, "Alicia Fernández", 19, 25, false],
  [25756789, "Mario González", 19, 26, false],
  [30211234, "Valeria Rodríguez", 19, 27, false],
  [27968901, "Héctor López", 19, 28, false],

  // MESA 20 - 50 electores
  [33645678, "Graciela Martínez", 20, 1, false],
  [26868901, "Fabián Sánchez", 20, 2, false],
  [31322345, "Laura Torres", 20, 3, false],
  [28989012, "Miguel Romero", 20, 4, false],
  [34655678, "Silvia Díaz", 20, 5, false],
  [29965321, "Pedro Álvarez", 20, 6, false],
  [32187654, "Carolina Castro", 20, 7, false],
  [27743109, "Martín Herrera", 20, 8, false],
  [33534567, "Natalia Molina", 20, 9, false],
  [29211234, "Gabriel Silva", 20, 10, false],
  [31076432, "Andrea Medina", 20, 11, false],
  [26632098, "Ricardo Suárez", 20, 12, false],
  [32965321, "Florencia Ortiz", 20, 13, false],
  [28843210, "Javier Núñez", 20, 14, false],
  [34244567, "Mariana Acosta", 20, 15, false],
  [27433456, "Sergio Vega", 20, 16, false],
  [31766789, "Paula Rojas", 20, 17, false],
  [29544567, "Fernando Cabrera", 20, 18, false],
  [33867890, "Luciana Navarro", 20, 19, false],
  [28312345, "Marcelo Benítez", 20, 20, false],
  [32076432, "Agustina Peralta", 20, 21, false],
  [27211234, "Emiliano Flores", 20, 22, false],
  [34766789, "Rocío Giménez", 20, 23, false],
  [29433456, "Nicolás Paredes", 20, 24, false],
  [32645678, "Belén Aguirre", 20, 25, false],
  [28544567, "Santiago Luna", 20, 26, false],
  [33311234, "Milagros Campos", 20, 27, false],
  [27076432, "Facundo Ibarra", 20, 28, false],
  [31544567, "Victoria Sosa", 20, 29, false],
  [29854210, "Leandro Bravo", 20, 30, false],
  [34333456, "Cecilia Domínguez", 20, 31, false],
  [27655678, "Matías Figueroa", 20, 32, false],
  [31968901, "Carla Miranda", 20, 33, false],
  [28756789, "Ramiro Molina", 20, 34, false],
  [33433456, "Silvina Correa", 20, 35, false],
  [29766789, "Ignacio Pereyra", 20, 36, false],
  [32867890, "Antonella Ríos", 20, 37, false],
  [26433456, "Maximiliano Vidal", 20, 38, false],
  [33989012, "Paula Godoy", 20, 39, false],
  [28968901, "Ezequiel Arias", 20, 40, false],
  [34534567, "Jimena Escobar", 20, 41, false],
  [27989012, "Franco Molina", 20, 42, false],
  [32433456, "Melina Quiroga", 20, 43, false],
  [29322345, "Cristian Soto", 20, 44, false],
  [33766789, "Romina Paz", 20, 45, false],
  [30322345, "Alejandro Méndez", 20, 46, false],
  [31111234, "Vanesa Ponce", 20, 47, false],
  [28433456, "Gabriel Arias", 20, 48, false],
  [32756789, "Mariela Torres", 20, 49, false],
  [29645678, "Pablo Roldán", 20, 50, false],
];

// se reconstruye a partir de la función flecha construirMesas y
// padron.
let mesas = [];


// 2. Variables de estado

// Variable para controlar el estado del login que será obsoleta al implementar el sistema de login seguro
let loginExitoso = false;

// Flag de situación de comicio
let comicioAbierto = true;

// 3. Declaración de funciones

// 3.1. Función para iniciar el sistema electoral con control de acceso
function iniciarSistemaElectoral(loginExitoso) {
  let intentos = 0;
  mesas = construirMesas(padron);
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

// 3.2. Función para cerrar sesión
function cerrarSesion(loginExitoso) {
  console.log("Sesión finalizada.");
  loginExitoso = false;
  return loginExitoso;
}

// 3.3. Función para ingresar un DNI, se evitan líneas repetidas
const dniBuscado = () => {
  let dniVotante = parseInt(prompt("Ingrese DNI del elector:"));
  if (dniVotante === null) {
    return -1;
  } else {
    return dniVotante;
  }
};

// 3.4. Función para registrar un voto
function registrarVoto(comicioAbierto) {
  if (!comicioAbierto) {
    alert("El comicio está cerrado. No se pueden registrar más votos.");
    return;
  }
  // estado del padrón antes de registrar el voto
  console.log("============================================================");
  console.log("Estado del Padrón antes de registrar el voto:", padron);
  console.log("===========================================================");

  // requerimiento de votante
  let dniVotante = dniBuscado();
  let encontrado = consultarPadron(dniVotante);
  //let electorEliminado = [];

  //estado de busqueda del votante en el padrón
  console.log("-----------------------------------------------------------");
  console.log("Resultado de la consulta del padrón:", encontrado);
  console.log("-----------------------------------------------------------");
  console.log("Valor de encontrado[0][4]:", encontrado[0][4]);
  console.log("-----------------------------------------------------------");

  // registro del voto en el padrón y presentación de estado del padrón después de registrar el voto
  if (encontrado[5] === -1) {
    alert("Elector no encontrado en el padrón.");
    console.log("============================================================");
    console.log("Estado del Padrón después de RECHAZAR el elector:", padron);
    console.log("============================================================");
    return false;
  } else {
    // comprueba si el elector ya emitió voto o no
    if (padron[encontrado[5]][4]) {
      console.log(`Elector ya votó.`);
      alert(`Elector ya votó.`);
      return false;
    } else {
      padron[encontrado[5]][4] = true;
      console.log("============================================================",);
      console.log("Estado del Padrón después de REGISTRAR el voto del elector:", padron,);
      console.log("============================================================",);
      return true;
    }
  }
}

// 3.5. Función para desmarcar un voto
function desmarcarVoto(comicioAbierto) {
  if (!comicioAbierto) {
    alert("El comicio está cerrado. No se pueden desmarcar más votos.");
    return false;
  }

  // estado del padrón antes de desmarcar el voto
  console.log("============================================================");
  console.log("Estado del Padrón antes de desmarcar el voto:", padron);
  console.log("===========================================================");

  // requerimiento de votante
  let dniVotante = dniBuscado();
  let encontrado = consultarPadron(dniVotante);

  //estado de busqueda del votante en el padrón
  console.log("-----------------------------------------------------------");
  console.log("Resultado de la consulta del padrón:", encontrado);
  console.log("-----------------------------------------------------------");
  console.log("Valor de encontrado[4]:", encontrado[4]);
  console.log("-----------------------------------------------------------");

  // desmarcado del voto en el padrón y presentación de estado del padrón después de la operación de desmarcado
  if (encontrado[5] === -1) {
    alert("Elector no encontrado en el padrón.");
    console.log("============================================================");
    console.log("Estado del Padrón después de RECHAZAR el elector:", padron);
    console.log("============================================================");
    return false;
  } else {
    // comprueba si el elector ya emitió voto o no
    if (!padron[encontrado[5]][4]) {
      console.log(`Elector aun no votó.`);
      alert(`Elector aun no votó.`);
      return false;
    } else {
      padron[encontrado[5]][4] = false;
      console.log("============================================================",);
      console.log("Estado del Padrón después de DESMARCAR el voto del elector:", padron,);
      console.log("============================================================",);
      return true;
    }
  }
}

// 3.6. Función para calcular el porcentaje de participación
const porcentaje = (localVotosEmitidos, localTotalElectores) =>
  (localVotosEmitidos / localTotalElectores) * 100;

// 3.7. Función flecha para contabilizar los votos emitidos
// sustituye a la variable votosEmitidos.
const votosEmitidos = () => {
  let total = 0;
  // recorre padron de extremo a extremo
  padron.forEach((fila) => {
    // comprubena si emitió voto
    if (fila[4] === true) {
      total++;
    }
  });
  return total;
};

// 3.8. Función para crear el vector mesas las mesas habilitadas en el padrón electoral
const construirMesas = (padron) => {
  let mesas = [];
  // recorre todo el array padrón
  padron.forEach(
    // comprueba si la mesa del electo ya existe en el array mesas, en caso negativo la agrega
    (fila) => {
      if (!mesas.includes(fila[2])) {
        mesas.push(fila[2]);
      }
    }
  );
  //console.log('Mesas habilitadas en el padrón electoral:', mesas)
  return mesas;
};


// 3.9. Función para calcular los votos pendientes
const pendientes = (localVotosEmitidos, localTotalElectores) =>
  localTotalElectores - localVotosEmitidos;

// 3.10. Función para calcular el total de electores
// A continuación se presenta la versión 2 de la función electoresTotales,
// que devuelve un la cantidad total de electores a partir del método Length
const electoresTotales = (padron) => {
  let totalElectores = padron.length;
  return totalElectores;
};

// 3.11. Función para mostrar las estadísticas de votación
function verEstadisticas(veVotosEmitidos, vePorcentaje, vePendientes, veElectoresTotales,) {
  // concatena y presenta en pantalla y por consola los valores significativos de la estadística
  let mensajeEstadisticas =
    "ESTADÍSTICAS:\n" +
    "- Padrón total: " +
    veElectoresTotales +
    "\n" +
    "- Votos emitidos: " +
    veVotosEmitidos +
    "\n" +
    "- Votos pendientes: " +
    vePendientes +
    "\n" +
    "- Participación: " +
    vePorcentaje.toFixed(2) +
    "%";
  console.log(mensajeEstadisticas);
  alert(mensajeEstadisticas);
}

// 3.12. Función para cerrar el comicio
function cerrarComicio(ceComicioAbierto) {
  if (!ceComicioAbierto) {
    alert("El comicio ya está cerrado.");
    return;
  }
  alert("Comicio cerrado. No se podrán registrar más votos.");
  return false;
}

// 3.13. Función para consultar el padrón electoral
// busca un dni en el padrón, si lo encuneta devuelve el registro completo del elector,
// caso contrario devuelve un registro vacío.
// Brinda la posibilidad de que funcione en modo interactivo o en modo silencioso con
// retornos por consola unicamente.
function consultarPadron(dniConsulta, conDialogo = true) {
  const encontrado = padron.some((fila) => fila.includes(dniConsulta));
  if (encontrado) {
    const fila = padron.find((fila) => fila.includes(dniConsulta));
    if (conDialogo) {
      alert(
        "Elector encontrado:\n" +
        "DNI: " +
        fila[0] +
        "\nNombre: " +
        fila[1] +
        "\nMesa: " +
        fila[2] +
        "\nOrden: " +
        fila[3],
      );
    }
    return [fila[0], fila[1], fila[2], fila[3], fila[4], padron.indexOf(fila)];
  } else {
    if (conDialogo) {
      alert("Elector no encontrado.");
    }
    return [0, "0", 0, 0, false, -1];
  }
}

// 3.14. función para actualizar la identidad de un elector siempre y cuando
// aún no haya emitido voto en el sistema, en cuyo caso será necesario
// desmarcar el voto previamente.
function sustituirIdentidadElector(dniSustituir) {
  // comrueba si el elector existe dentro del array padron
  const elector = padron.find((fila) => fila.includes(dniSustituir));
  if (elector) {
    //busca el indice del elector en el array padron
    const index = padron.indexOf(elector);

    //requiere el nuevo nro de DNI
    let nuevoDNI = parseInt(prompt("Ingrese el nuevo DNI del elector:"));

    // comprueba si el nuevo DNI ya existe en otro elector, en caso TRUE
    // cancela la sustitución de identidad
    let electorBuscado = consultarPadron(nuevoDNI, false);
    console.log(electorBuscado);
    console.log(electorBuscado[5]);

    if (electorBuscado[5] !== -1) {
      console.log(`ERROR: DNI ${nuevoDNI}. El DNI especificado ya existe en el padrón para otro elector.`);
      alert(`ERROR: DNI ${nuevoDNI}. El DNI especificado ya existe en el padrón para otro elector.`);
      return false;
    }

    const nuevoNombre = prompt("Ingrese el nuevo nombre del elector:");
    // comprueba si el elector preexistente en el padrón ya emitió voto, en caso TRUE
    // rechaza toda modificación
    if (!elector[4]) {
      let electorEliminado = padron.splice(index, 1, [nuevoDNI, nuevoNombre, elector[2], elector[3], false]);
      alert("Identidad del elector sustituida.");
      console.log("Estado del padrón luego de actualizar (splice):", padron);
      return [[electorEliminado[0], electorEliminado[1], electorEliminado[2], electorEliminado[3], electorEliminado[4], index]];
    } else {
      alert("El elector ya emitió su voto y no puede ser modificado.");
      return [[0, "", 0, 0, false, -1]];
    }
  } else {
    alert("Elector no encontrado.");
    return [[0, "", 0, 0, false, -1]];
  }
}

// 3.15. Función para crear una nueva mesa de votación en el array mesas.
// La nueva mesa existirá en principio como mesa vacía hasta que se agregue
// al menos un elector nuevo a la misma.
function agregarMesa(comicioAbierto) {
  // si el comicio está cerrado impide la creación de mesas
  if (!comicioAbierto) {
    console.log("El comicio se encuentra cerrado. No se pueden agregar mesas.");
    alert("El comicio se encuentra cerrado. No se pueden agregar mesas.");
    return false;
  }

  // requiere el número de la nueva mesa
  let nuevaMesa = parseInt(prompt("Ingrese el Nro. de mesa:"));

  // valida que el número sea mayor que cero y distinto de null,
  // NaN y Undefined
  if (!Number.isNaN(nuevaMesa) && nuevaMesa > 0 && nuevaMesa !== null && nuevaMesa && nuevaMesa !== undefined) {
    let existeMesa = false;
    console.log(mesas);

    // comprueba si la mesa existe previamente, en caso afirmativo (existe) aborta la ejecución
    for (let mesa of mesas) {
      if (mesa === nuevaMesa) {
        existeMesa = true;
        console.log(`ERROR: Mesa: ${nuevaMesa}. La mesa ya existe.`);
        alert(`ERROR: Mesa: ${nuevaMesa}. La mesa ya existe.`);
        return false;
      }
    }

    // si la mesa no existe la crea
    if (!existeMesa) {
      mesas.push(nuevaMesa);
      console.log(`Mesa: ${nuevaMesa}. La mesa se agregó exitosamente.`);
      alert(`Mesa: ${nuevaMesa}. La mesa se agregó exitosamente.`);
      return true;
    }
  }
}

// 3.16. funcion para validar si existe una mesa
function buscarMesa(bmMesa, bmMesas) {
  for (const elementoMesa of bmMesas) {
    if (elementoMesa == bmMesa) {
      // al encontrar al menos una coincidencia significa que la mesa existe
      // en la lista de mesas
      console.log("bmMesa:", bmMesa);
      console.log("elementoMesa:", bmMesa);
      console.log("Retorno:", true);
      return true;
    }
  }
  console.log("bmMesa:", bmMesa);
  console.log("elementoMesa:", bmMesa);
  console.log("Retorno:", false);
  return false;
}

// 3.17. Función para determinar el mayor orden de mesa existente
function ultimoOrdenDeMesa(uoMesa, uoMesas, uoPadron) {
  console.log(`uoMesa: ${uoMesa}`, `uoMesas: ${uoMesas}`);
  if (!buscarMesa(uoMesa, uoMesas)) {
    console.log(`MESA ${uoMesa}: La mesa no existe`);
    return -1;
  }
  let ultimoOrden = 0;
  console.log(`================= iteraciones de máximos =================`);
  uoPadron.forEach((fila) => {
    if (fila[2] === uoMesa && fila[3] > ultimoOrden) {
      console.log(`Iteración --> Mesa: ${fila[2]}; orden ${fila[3]}`);
      ultimoOrden = fila[3];
    }
  });
  console.log(
    `NUEVO MAXIMO ENCONTRADO MESA ${uoMesa}, ultimoOrden ${ultimoOrden}`,
  );
  return ultimoOrden;
}

// 3.18. Agregar un nuevo elector al padrón
function nuevoElector(comicioAbierto) {
  if (!comicioAbierto) {
    console.log(`Elcomicio se encuentra cerrado, no se pueden agregar electores.`);
    alert(`Elcomicio se encuentra cerrado, no se pueden agregar electores.`);
    return false;
  }
  // se requiere DNI, la comprobación por el momento es DNI mayor que cero
  let nuevoDNI = parseInt(prompt(`Ingrese el DNI del elector:`));
  if (nuevoDNI > 0) {
    // comprueba que el dni no exista ya en el padrón
    let encontrado = consultarPadron(nuevoDNI, false);
    // la función consultarPadron (... , ...) devuelve -1 en la posición [4]
    // si el DNI no existe en padron[]
    if (encontrado[5] > -1) {
      console.log(`El DNI ingresado ya existe en la base de datos.`);
      alert(`El DNI ingresado ya existe en la base de datos.`);
      return false;
    } else {
      // si DNI ok se requiere mesa
      let neMesa = parseInt(prompt(`Ingrese la mesa en la que agrega el elector`));

      // se comprueba que la mesa exista en padrón
      if (!buscarMesa(neMesa, mesas)) {
        // mesa inexistente aborta el proceso
        console.log(`La mesa solicitado no existe. Deberá crearla antes de agregar electores nuevos`);
        alert(`La mesa solicitado no existe. Deberá crearla antes de agregar electores nuevos`);
        return false;
      }
      let nuevoNombre = prompt("Ingrese el nuevo nombre del elector:");
      let neNuevoOrden = ultimoOrdenDeMesa(neMesa, mesas, padron) + 1;

      // construye registro de datos
      let nuevoElector = [nuevoDNI, nuevoNombre, neMesa, neNuevoOrden, false];

      // se agrega al final
      padron.push(nuevoElector);
      alert(`Elector agregado exitosamente`);

    }
  }
}

// 3.19. Eliminar el ultimo elector agregado
function eliminarUltimoElector(comicioAbierto) {
  if (!comicioAbierto) {
    console.log(`Elcomicio se encuentra cerrado, no se pueden eliminar electores.`);
    alert(`Elcomicio se encuentra cerrado, no se pueden eliminar electores.`);
    return false;
  }

  if (padron.length > 0) {
    if (!padron[padron.length - 1][4]) {
      let electorEliminado = padron.pop();
      alert(
        "Elector eliminado:\n" +
        "DNI: " +
        electorEliminado[0] +
        "\nNombre: " +
        electorEliminado[1] +
        "\nMesa: " +
        electorEliminado[2] +
        "\nOrden: " +
        electorEliminado[3] +
        "\n\n" +
        "El elector eliminado exitosamente.",
      );
      return electorEliminado;
    } else {
      alert(`El elector ya emitió su voto. Si desea eliminar primero deberá desmarcar su voto.`);
      return [];
    }
  } else {
    console.log(`El padrón está vacío.`);
    alert(`El padrón está vacío.`);
    return [];
  }
}

// 3.20. Ver el estado de mesas
function estadoMesas(emPadron, emMesas) {
  let emVotaron = 0;
  let emNoVotaron = 0;
  const emResumenMesas = [];
  let reporteMesa = ``;
  let reporteMesas = ``;

  for (let emMesa of emMesas) {
    for (let emElector of emPadron) {
      if (emElector[2] === emMesa) {
        if (emElector[4]) {
          emVotaron++;
        } else {
          emNoVotaron++;
        }
      }
    }
    reporteMesa = `------------------------------------------------------------------------\n` +
      `Mesa: ${emMesa}, Emitidos: ${emVotaron}, Pendientes: ${emNoVotaron}\n`;
    reporteMesas = reporteMesas + reporteMesa;
    console.log(reporteMesa);
    emResumenMesas.push([emMesa, emVotaron, emNoVotaron]);
    reporteMesas = reporteMesas + reporteMesa;
    emVotaron = 0;
    emNoVotaron = 0;
  }
}

// 4.0 Función para construir el menú interactivo del subsistema
// de administración del padrón electoral
function administrarPadron() {
  let electorEliminado = [];
  let opcion = "";
  // Bucle subsistema para administrar el padrón electoral
  // El bucle se ejecuta mientras la opción no sea "00" (Cerrar sesión) y no sea null (cancelar prompt)
  // Controlar el retorno de null es determinante para evitar un bucle infinito en caso de que el usuario cancele el prompt
  while (opcion !== "00" && opcion !== null) {
    opcion = prompt(
      "ADMINISTRACIÓN DEL PADRÓN ELECTORAL\n" +
      "01. Registrar ELECTOR OMITIDO \n" +
      "02. Deshacer último REGISTRO DE ELECTOr OMITIDO\n" +
      "03. Consultar padrón\n" +
      "04. SUSTITUIR/RECTIFICAR IDENTIDAD DEL ELECTOR\n" +
      "05. HABILITAR NUEVA MESA\n" +
      "00. VOLVER AL MENÚ PRINCIPAL",
    );

    switch (opcion) {
      // Registrar nuevo elector
      case "01":
        nuevoElector(comicioAbierto);
        break;

      // Eliminar elector existente
      case "02":
        electorEliminado = eliminarUltimoElector(comicioAbierto);
        break;

      // Consulta de padrón
      case "03":
        let dniConsulta = dniBuscado();
        let resultado = consultarPadron(dniConsulta);
        console.log("Resultado de la consulta del padrón:", resultado);
        break;

      case "04":
        let dniSustituir = dniBuscado();
        let resultadoSustituir = sustituirIdentidadElector(dniSustituir);
        console.log(
          "Resultado de la sustitución de identidad:",
          resultadoSustituir,
        );
        break;

      case "05":
        agregarMesa(comicioAbierto);
        break;

      // Cierre de sesión por opción del usuario o cancelación del prompt
      case "00":
      case null:
        return null;

      // Manejo de opciones inválidas (opciones inexistentes en el menú)
      default:
        alert("Opción no válida.");
        break;
    }
  }
}

// 5.0 Función para construir el menú interactivo del sistema electoral
function constructorSistema() {
  loginExitoso = iniciarSistemaElectoral(loginExitoso);

  if (loginExitoso) {
    let opcion = "";

    // Bucle principal del sistema electoral
    // El bucle se ejecuta mientras la opción no sea "00" (Cerrar sesión) y no sea null (cancelar prompt)
    // Controlar el retorno de null es determinante para evitar un bucle infinito en caso de que el usuario cancele el prompt
    while (opcion !== "00" && opcion !== null) {
      opcion = prompt(
        "SISTEMA ELECTORAL\n" +
        "01. Registrar voto\n" +
        "02. Desmarcar voto\n" +
        "03. Consultar padrón\n" +
        "04. Administrar padrón\n" +
        "05. Estado de mesas\n" +
        "08. Cerrar comicio\n" +
        "09. Ver estadísticas\n" +
        "00. Cerrar sesión",
      );

      switch (opcion) {
        // Registro de votos
        case "01":
          if (registrarVoto(comicioAbierto)) {
            console.log(
              "Voto registrado. Total de votos emitidos: " + votosEmitidos(),
            );
            alert("Voto registrado con éxito.");
          } else {
            console.log(
              "No se pudo registrar el voto. Total de votos emitidos: " +
              votosEmitidos(),
            );
            alert("No se pudo registrar el voto.");
          }
          break;

        // Desmarcar voto
        case "02":
          if (desmarcarVoto(comicioAbierto)) {
            console.log(
              "Voto desmarcado. Total de votos emitidos: " + votosEmitidos(),
            );
            alert("Voto desmarcado con éxito.");
          } else {
            console.log(
              "No se pudo desmarcar el voto. Total de votos emitidos: " +
              votosEmitidos(),
            );
            alert("No se pudo desmarcar el voto.");
          }
          break;

        // Consulta de padrón
        case "03":
          let dniConsulta = dniBuscado();
          let resultado = consultarPadron(dniConsulta);
          console.log("Resultado de la consulta del padrón:", resultado);
          break;

        // Administrar padrón
        case "04":
          administrarPadron(comicioAbierto);
          break;

        // Mostrar el estado de las mesas
        case "05":
          estadoMesas(padron, mesas);
          break;

        // Cierre de comicio
        case "08":
          comicioAbierto = cerrarComicio(comicioAbierto);
          break;

        // Estadísticas de votación
        case "09":
          verEstadisticas(
            votosEmitidos(),
            porcentaje(votosEmitidos(), padron.length),
            pendientes(votosEmitidos(), padron.length),
            padron.length,
          );
          break;

        // Cierre de sesión por opción del usuario o cancelación del prompt
        case "00":
        case null:
          loginExitoso = cerrarSesion(loginExitoso);
          return null;

        // Manejo de opciones inválidas (opciones inexistentes en el menú)
        default:
          alert("Opción no válida.");
          break;
      }
    }
  }
}

