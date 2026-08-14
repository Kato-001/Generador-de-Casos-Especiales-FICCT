// ============================================================
// MALLAS CURRICULARES COMPLETAS - FICCT UAGRM
// 7 carreras con sus códigos [187-X] y directores actualizados
// ============================================================

const CARRERAS_DATA = [
  // ==========================================
  // 1. INGENIERÍA EN REDES Y TELECOMUNICACIONES [187-5]
  // ==========================================
  {
    id: 'redes',
    nombre: 'Ingeniería en Redes y Telecomunicaciones [187-5]',
    director: 'Ing. Mauricio Christian Caballero Rua',
    mallaCurricular: [
      { nivel: 1, materias: [
        { nombre: 'Física I', sigla: 'FIS100', electiva: false },
        { nombre: 'Introducción a la Informática', sigla: 'INF110', electiva: false },
        { nombre: 'Estructuras Discretas', sigla: 'INF119', electiva: false },
        { nombre: 'Inglés Técnico I', sigla: 'LIN100', electiva: false },
        { nombre: 'Cálculo I', sigla: 'MAT101', electiva: false }
      ]},
      { nivel: 2, materias: [
        { nombre: 'Física II', sigla: 'FIS102', electiva: false, prerequisito: ['FIS100'] },
        { nombre: 'Programación I', sigla: 'INF120', electiva: false, prerequisito: ['INF110'] },
        { nombre: 'Álgebra Lineal', sigla: 'MAT103', electiva: false, prerequisito: ['INF119'] },
        { nombre: 'Inglés Técnico II', sigla: 'LIN101', electiva: false, prerequisito: ['LIN100'] },
        { nombre: 'Cálculo II', sigla: 'MAT102', electiva: false, prerequisito: ['MAT101'] }
      ]},
      { nivel: 3, materias: [
        { nombre: 'Teoría de Campos', sigla: 'ELT241', electiva: false, prerequisito: ['FIS102'] },
        { nombre: 'Programación II', sigla: 'INF210', electiva: false, prerequisito: ['INF120', 'MAT103'] },
        { nombre: 'Arquitectura de Computadoras', sigla: 'INF211', electiva: false, prerequisito: ['FIS102', 'INF120'] },
        { nombre: 'Análisis de Circuitos', sigla: 'RDS210', electiva: false, prerequisito: ['FIS102'] },
        { nombre: 'Ecuaciones Diferenciales', sigla: 'MAT207', electiva: false, prerequisito: ['MAT102'] }
      ]},
      { nivel: 4, materias: [
        { nombre: 'Probabilidades y Estadística I', sigla: 'MAT202', electiva: false, prerequisito: ['MAT102'] },
        { nombre: 'Estructura de Datos I', sigla: 'INF220', electiva: false, prerequisito: ['INF210', 'MAT101'] },
        { nombre: 'Programación Ensamblador', sigla: 'INF221', electiva: false, prerequisito: ['INF211'] },
        { nombre: 'Análisis de Circuitos Electrónicos', sigla: 'RDS220', electiva: false, prerequisito: ['RDS210'] },
        { nombre: 'Métodos Numéricos', sigla: 'MAT205', electiva: false, prerequisito: ['MAT207'] }
      ]},
      { nivel: 5, materias: [
        { nombre: 'Probabilidades y Estadística II', sigla: 'MAT302', electiva: false, prerequisito: ['MAT202'] },
        { nombre: 'Sistemas Lógicos y Digitales I', sigla: 'ELT352', electiva: false, prerequisito: ['RDS220'] },
        { nombre: 'Señales y Sistemas', sigla: 'ELT354', electiva: false, prerequisito: ['ELT241', 'MAT207'] },
        { nombre: 'Electrónica Aplicada a Redes', sigla: 'RDS310', electiva: false, prerequisito: ['RDS220'] },
        { nombre: 'Base de Datos I', sigla: 'INF312', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Diseño de Circuitos Integrados', sigla: 'ELC201', electiva: true },
        { nombre: 'Instrumentación', sigla: 'ELC202', electiva: true }
      ]},
      { nivel: 6, materias: [
        { nombre: 'Investigación Operativa I', sigla: 'MAT329', electiva: false, prerequisito: ['MAT302'] },
        { nombre: 'Sistemas Operativos I', sigla: 'INF323', electiva: false, prerequisito: ['RDS310'] },
        { nombre: 'Interpretación de Sistemas y Señales', sigla: 'RDS320', electiva: false, prerequisito: ['ELT354', 'MAT205'] },
        { nombre: 'Base de Datos II', sigla: 'INF322', electiva: false, prerequisito: ['INF312'] },
        { nombre: 'Sistemas Lógicos y Digitales II', sigla: 'ELT362', electiva: false, prerequisito: ['ELT352'] },
        { nombre: 'Sistemas de Comunicación SCADA', sigla: 'ELC203', electiva: true },
        { nombre: 'Televisión Digital', sigla: 'ELC204', electiva: true }
      ]},
      { nivel: 7, materias: [
        { nombre: 'Investigación Operativa II', sigla: 'MAT419', electiva: false, prerequisito: ['MAT329'] },
        { nombre: 'Sistemas de Comunicación I', sigla: 'ELT374', electiva: false, prerequisito: ['ELT354', 'RDS320'] },
        { nombre: 'Sistemas Operativos II', sigla: 'INF413', electiva: false, prerequisito: ['INF323'] },
        { nombre: 'Redes I', sigla: 'INF433', electiva: false, prerequisito: ['INF323', 'ELT354'] },
        { nombre: 'Apps con Microprocesadores', sigla: 'RDS410', electiva: false, prerequisito: ['ELT362', 'INF221'] },
        { nombre: 'Domótica', sigla: 'ELC205', electiva: true },
        { nombre: 'Líneas y Transmisión de Antenas', sigla: 'ELC206', electiva: true }
      ]},
      { nivel: 8, materias: [
        { nombre: 'Preparación y Evaluación de Proyectos', sigla: 'ECO449', electiva: false, prerequisito: ['MAT419'] },
        { nombre: 'Sistemas de Comunicación II', sigla: 'ELT384', electiva: false, prerequisito: ['ELT374'] },
        { nombre: 'Legislación en Redes y Comunicaciones', sigla: 'RDS429', electiva: false, prerequisito: ['INF433', 'ELT374'] },
        { nombre: 'Redes II', sigla: 'INF423', electiva: false, prerequisito: ['INF433'] },
        { nombre: 'Taller de Análisis y Diseño de Redes', sigla: 'RDS421', electiva: false, prerequisito: ['INF433'] },
        { nombre: 'Técnicas para Presentación para Ingeniería', sigla: 'ELC207', electiva: true },
        { nombre: 'Redes ADHOC', sigla: 'ELC208', electiva: true }
      ]},
      { nivel: 9, materias: [
        { nombre: 'Taller de Grado I', sigla: 'INF511', electiva: false, prerequisito: ['ECO449', 'RDS421', 'INF423', 'RDS429', 'ELT384'] },
        { nombre: 'Tecnología Web', sigla: 'INF513', electiva: false, prerequisito: ['ECO449', 'RDS421', 'INF423', 'RDS429', 'ELT384'] },
        { nombre: 'Gestión y Administración de Redes', sigla: 'RDS511', electiva: false, prerequisito: ['ECO449', 'RDS421', 'INF423', 'RDS429', 'ELT384'] },
        { nombre: 'Redes Inalámbricas y Comunicaciones Móviles', sigla: 'RDS512', electiva: false, prerequisito: ['ECO449', 'RDS421', 'INF423', 'RDS429', 'ELT384'] },
        { nombre: 'Seguridad en Redes y Transmisión de Datos', sigla: 'RDS519', electiva: false, prerequisito: ['ECO449', 'RDS421', 'INF423', 'RDS429', 'ELT384'] }
      ]}
    ]
  },

  // ==========================================
  // 2. INGENIERÍA EN SISTEMAS [187-4]
  // ==========================================
  {
    id: 'sistemas',
    nombre: 'Ingeniería en Sistemas [187-4]',
    director: 'MSc. Leonardo Vargas Peña',
    mallaCurricular: [
      { nivel: 1, materias: [
        { nombre: 'Física I', sigla: 'FIS100', electiva: false },
        { nombre: 'Introducción a la Informática', sigla: 'INF110', electiva: false },
        { nombre: 'Estructuras Discretas', sigla: 'INF119', electiva: false },
        { nombre: 'Inglés Técnico I', sigla: 'LIN100', electiva: false },
        { nombre: 'Cálculo I', sigla: 'MAT101', electiva: false }
      ]},
      { nivel: 2, materias: [
        { nombre: 'Física II', sigla: 'FIS102', electiva: false, prerequisito: ['FIS100'] },
        { nombre: 'Programación I', sigla: 'INF120', electiva: false, prerequisito: ['INF110'] },
        { nombre: 'Inglés Técnico II', sigla: 'LIN101', electiva: false, prerequisito: ['LIN100'] },
        { nombre: 'Cálculo II', sigla: 'MAT102', electiva: false, prerequisito: ['MAT101'] },
        { nombre: 'Álgebra Lineal', sigla: 'MAT103', electiva: false, prerequisito: ['INF119'] }
      ]},
      { nivel: 3, materias: [
        { nombre: 'Administración', sigla: 'ADM100', electiva: false },
        { nombre: 'Física III', sigla: 'FIS200', electiva: false, prerequisito: ['FIS102'] },
        { nombre: 'Programación II', sigla: 'INF210', electiva: false, prerequisito: ['INF120', 'MAT103'] },
        { nombre: 'Arquitectura de Computadoras', sigla: 'INF211', electiva: false, prerequisito: ['INF120', 'FIS102'] },
        { nombre: 'Ecuaciones Diferenciales', sigla: 'MAT207', electiva: false, prerequisito: ['MAT102'] }
      ]},
      { nivel: 4, materias: [
        { nombre: 'Contabilidad', sigla: 'ADM200', electiva: false, prerequisito: ['ADM100'] },
        { nombre: 'Estructura de Datos I', sigla: 'INF220', electiva: false, prerequisito: ['INF210'] },
        { nombre: 'Programación Ensamblador', sigla: 'INF221', electiva: false, prerequisito: ['INF211'] },
        { nombre: 'Probabilidades y Estadística I', sigla: 'MAT202', electiva: false, prerequisito: ['MAT101'] },
        { nombre: 'Métodos Numéricos', sigla: 'MAT205', electiva: false, prerequisito: ['MAT207'] }
      ]},
      { nivel: 5, materias: [
        { nombre: 'Probabilidades y Estadística II', sigla: 'MAT302', electiva: false, prerequisito: ['MAT202'] },
        { nombre: 'Estructuras de Datos II', sigla: 'INF310', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Base de Datos I', sigla: 'INF312', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Economía para la Gestión', sigla: 'ECO300', electiva: false, prerequisito: ['ADM200'] },
        { nombre: 'Organización y Métodos', sigla: 'ADM330', electiva: false, prerequisito: ['ADM200'] },
        { nombre: 'Administración de RRHH', sigla: 'ELC001', electiva: true },
        { nombre: 'Costos y Presupuestos', sigla: 'ELC002', electiva: true }
      ]},
      { nivel: 6, materias: [
        { nombre: 'Investigación Operativa I', sigla: 'MAT329', electiva: false, prerequisito: ['MAT302'] },
        { nombre: 'Sistemas Operativos I', sigla: 'INF323', electiva: false, prerequisito: ['INF310'] },
        { nombre: 'Base de Datos II', sigla: 'INF322', electiva: false, prerequisito: ['INF312'] },
        { nombre: 'Sistemas de Información I', sigla: 'INF342', electiva: false, prerequisito: ['INF312'] },
        { nombre: 'Finanzas para la Empresa', sigla: 'ADM320', electiva: false, prerequisito: ['ADM330'] },
        { nombre: 'Tópicos Avanzados de Programación', sigla: 'ELC103', electiva: true },
        { nombre: 'Programación en Tiempo Real', sigla: 'ELC104', electiva: true }
      ]},
      { nivel: 7, materias: [
        { nombre: 'Investigación Operativa II', sigla: 'MAT419', electiva: false, prerequisito: ['MAT329'] },
        { nombre: 'Sistemas Operativos II', sigla: 'INF413', electiva: false, prerequisito: ['INF323'] },
        { nombre: 'Inteligencia Artificial', sigla: 'INF418', electiva: false, prerequisito: ['INF310'] },
        { nombre: 'Redes I', sigla: 'INF433', electiva: false, prerequisito: ['INF323'] },
        { nombre: 'Sistemas de Información II', sigla: 'INF412', electiva: false, prerequisito: ['INF322', 'INF342'] },
        { nombre: 'Sistemas Distribuidos', sigla: 'ELC105', electiva: true },
        { nombre: 'Interacción Hombre-Computador', sigla: 'ELC106', electiva: true }
      ]},
      { nivel: 8, materias: [
        { nombre: 'Preparación y Evaluación de Proyectos', sigla: 'ECO449', electiva: false, prerequisito: ['MAT419'] },
        { nombre: 'Ingeniería de Software I', sigla: 'INF422', electiva: false, prerequisito: ['INF412'] },
        { nombre: 'Redes II', sigla: 'INF423', electiva: false, prerequisito: ['INF433'] },
        { nombre: 'Sistemas de Información Geográfica', sigla: 'INF442', electiva: false, prerequisito: ['INF412'] },
        { nombre: 'Auditoria Informatica', sigla: 'INF462', electiva: false, prerequisito: ['INF412', 'ADm320'] }, 
        { nombre: 'Criptografía y Seguridad', sigla: 'ELC107', electiva: true },
        { nombre: 'Control y Automatización', sigla: 'ELC108', electiva: true }
      ]},
      { nivel: 9, materias: [
        { nombre: 'Taller de Grado I', sigla: 'INF511', electiva: false, prerequisito: ['ECO449', 'INF422', 'INF442', 'INF423'] },
        { nombre: 'Ingeniería de Software II', sigla: 'INF512', electiva: false, prerequisito: ['INF422'] },
        { nombre: 'Tecnología Web', sigla: 'INF513', electiva: false, prerequisito: ['INF442'] },
        { nombre: 'Arquitectura de Software', sigla: 'INF552', electiva: false, prerequisito: ['INF423'] }
      ]}
    ]
  },

  // ==========================================
  // 3. INGENIERÍA INFORMÁTICA [187-3]
  // ==========================================
  {
    id: 'informatica',
    nombre: 'Ingeniería Informática [187-3]',
    director: 'MSc. Junior Villagómez Melgar',
    mallaCurricular: [
      { nivel: 1, materias: [
        { nombre: 'Física I', sigla: 'FIS100', electiva: false },
        { nombre: 'Introducción a la Informática', sigla: 'INF110', electiva: false },
        { nombre: 'Estructuras Discretas', sigla: 'INF119', electiva: false },
        { nombre: 'Inglés Técnico I', sigla: 'LIN100', electiva: false },
        { nombre: 'Cálculo I', sigla: 'MAT101', electiva: false }
      ]},
      { nivel: 2, materias: [
        { nombre: 'Física II', sigla: 'FIS102', electiva: false, prerequisito: ['FIS100'] },
        { nombre: 'Programación I', sigla: 'INF120', electiva: false, prerequisito: ['INF110'] },
        { nombre: 'Inglés Técnico II', sigla: 'LIN101', electiva: false, prerequisito: ['LIN100'] },
        { nombre: 'Cálculo II', sigla: 'MAT102', electiva: false, prerequisito: ['MAT101'] },
        { nombre: 'Álgebra Lineal', sigla: 'MAT103', electiva: false, prerequisito: ['INF119'] }
      ]},
      { nivel: 3, materias: [
        { nombre: 'Administración', sigla: 'ADM100', electiva: false },
        { nombre: 'Física III', sigla: 'FIS200', electiva: false, prerequisito: ['FIS102'] },
        { nombre: 'Programación II', sigla: 'INF210', electiva: false, prerequisito: ['MAT103', 'INF120'] },
        { nombre: 'Arquitectura de Computadoras', sigla: 'INF211', electiva: false, prerequisito: ['INF120', 'FIS102'] },
        { nombre: 'Ecuaciones Diferenciales', sigla: 'MAT207', electiva: false, prerequisito: ['MAT102'] }
      ]},
      { nivel: 4, materias: [
        { nombre: 'Contabilidad', sigla: 'ADM200', electiva: false, prerequisito: ['ADM100'] },
        { nombre: 'Estructura de Datos I', sigla: 'INF220', electiva: false, prerequisito: ['MAT101', 'INF210'] },
        { nombre: 'Programación Ensamblador', sigla: 'INF221', electiva: false, prerequisito: ['INF211'] },
        { nombre: 'Probabilidades y Estadística I', sigla: 'MAT202', electiva: false, prerequisito: ['MAT102'] },
        { nombre: 'Métodos Numéricos', sigla: 'MAT205', electiva: false, prerequisito: ['MAT207'] }
      ]},
      { nivel: 5, materias: [
        { nombre: 'Estructura de Datos II', sigla: 'INF310', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Base de Datos I', sigla: 'INF312', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Programación Lógica y Funcional', sigla: 'INF318', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Lenguajes Formales', sigla: 'INF319', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Probabilidades y Estadística II', sigla: 'MAT302', electiva: false, prerequisito: ['MAT202'] },
        { nombre: 'Modelado y Simulación de Sistemas', sigla: 'ELC101', electiva: true },
        { nombre: 'Programación Gráfica', sigla: 'ELC102', electiva: true }
      ]},
      { nivel: 6, materias: [
        { nombre: 'Base de Datos II', sigla: 'INF322', electiva: false, prerequisito: ['INF312'] },
        { nombre: 'Sistemas Operativos I', sigla: 'INF323', electiva: false, prerequisito: ['INF310'] },
        { nombre: 'Compiladores', sigla: 'INF329', electiva: false, prerequisito: ['INF319'] },
        { nombre: 'Sistemas de Información I', sigla: 'INF342', electiva: false, prerequisito: ['INF318'] },
        { nombre: 'Investigación Operativa I', sigla: 'MAT329', electiva: false, prerequisito: ['MAT302'] },
        { nombre: 'Tópicos Avanzados de Programación', sigla: 'ELC103', electiva: true },
        { nombre: 'Programación en Tiempo Real', sigla: 'ELC104', electiva: true }
      ]},
      { nivel: 7, materias: [
        { nombre: 'Sistemas de Información II', sigla: 'INF412', electiva: false, prerequisito: ['INF329'] },
        { nombre: 'Sistemas Operativos II', sigla: 'INF413', electiva: false, prerequisito: ['INF323'] },
        { nombre: 'Inteligencia Artificial', sigla: 'INF418', electiva: false, prerequisito: ['INF318', 'INF310'] },
        { nombre: 'Redes I', sigla: 'INF433', electiva: false, prerequisito: ['INF322'] },
        { nombre: 'Investigación Operativa II', sigla: 'MAT419', electiva: false, prerequisito: ['MAT329'] },
        { nombre: 'Sistemas Distribuidos', sigla: 'ELC105', electiva: true },
        { nombre: 'Interacción Hombre-Computador', sigla: 'ELC106', electiva: true }
      ]},
      { nivel: 8, materias: [
        { nombre: 'Preparación y Evaluación de Proyectos', sigla: 'ECO449', electiva: false, prerequisito: ['MAT419'] },
        { nombre: 'Ingeniería de Software I', sigla: 'INF422', electiva: false, prerequisito: ['INF412'] },
        { nombre: 'Sistemas Expertos', sigla: 'INF428', electiva: false, prerequisito: ['INF418', 'INF412'] },
        { nombre: 'Sistemas de Información Geográfica', sigla: 'INF442', electiva: false, prerequisito: ['INF413'] },
        { nombre: 'Redes II', sigla: 'INF423', electiva: false, prerequisito: ['INF433'] }, 
        { nombre: 'Criptografía y Seguridad', sigla: 'ELC107', electiva: true },
        { nombre: 'Control y Automatización', sigla: 'ELC108', electiva: true }
      ]},
      { nivel: 9, materias: [
        { nombre: 'Taller de Grado I', sigla: 'INF511', electiva: false, prerequisito: ['ECO449', 'INF422'] },
        { nombre: 'Ingeniería de Software II', sigla: 'INF512', electiva: false, prerequisito: ['INF428'] },
        { nombre: 'Tecnología Web', sigla: 'INF513', electiva: false, prerequisito: ['INF442'] },
        { nombre: 'Arquitectura de Software', sigla: 'INF552', electiva: false, prerequisito: ['INF423'] }
      ]}
    ]
  },

  // ==========================================
  // 4. INGENIERÍA EN ROBÓTICA [187-5]
  // ==========================================
  {
    id: 'robotica',
    nombre: 'Ingeniería en Robótica [187-5]',
    director: 'MSc. Junior Villagómez Melgar',
    mallaCurricular: [
      { nivel: 1, materias: [
        { nombre: 'Cálculo I', sigla: 'MAT101', electiva: false },
        { nombre: 'Física I', sigla: 'FIS100', electiva: false },
        { nombre: 'Introducción a la Programación', sigla: 'INF110', electiva: false },
        { nombre: 'Introducción a la Robótica', sigla: 'ROB101', electiva: false },
        { nombre: 'Dibujo Mecánico en CAD', sigla: 'ROB102', electiva: false },
        { nombre: 'Metodología de la Investigación', sigla: 'MET100', electiva: false }
      ]},
      { nivel: 2, materias: [
        { nombre: 'Cálculo II', sigla: 'MAT102', electiva: false, prerequisito: ['MAT101'] },
        { nombre: 'Física II', sigla: 'FIS120', electiva: false, prerequisito: ['FIS100'] },
        { nombre: 'Programación I', sigla: 'INF120', electiva: false, prerequisito: ['INF110'] },
        { nombre: 'Estática', sigla: 'ROB103', electiva: false, prerequisito: ['ROB101'] },
        { nombre: 'Probabilidades y Estadística I', sigla: 'MAT202', electiva: false, prerequisito: ['ROB102'] },
        { nombre: 'Pensamiento Crítico y Creativo', sigla: 'ROB104', electiva: false, prerequisito: ['MET100'] }
      ]},
      { nivel: 3, materias: [
        { nombre: 'Ecuaciones Diferenciales', sigla: 'MAT207', electiva: false, prerequisito: ['MAT102'] },
        { nombre: 'Electricidad y Magnetismo', sigla: 'ROB201', electiva: false, prerequisito: ['FIS120'] },
        { nombre: 'Análisis de Circuitos', sigla: 'RDS210', electiva: false, prerequisito: ['INF120'] },
        { nombre: 'Dinámica', sigla: 'ROB203', electiva: false, prerequisito: ['ROB103'] },
        { nombre: 'Tecnologías de la Manufactura', sigla: 'ROB202', electiva: false, prerequisito: ['MAT202'] },
        { nombre: 'Álgebra Lineal', sigla: 'MAT103', electiva: false, prerequisito: ['ROB104'] }
      ]},
      { nivel: 4, materias: [
        { nombre: 'Métodos Numéricos', sigla: 'MAT205', electiva: false, prerequisito: ['MAT207'] },
        { nombre: 'Circuitos Electrónicos I', sigla: 'ELT352', electiva: false, prerequisito: ['ROB201'] },
        { nombre: 'Estructura de Datos', sigla: 'INF220', electiva: false, prerequisito: ['RDS210'] },
        { nombre: 'Circuitos Digitales', sigla: 'ROB204', electiva: false, prerequisito: ['ROB203'] },
        { nombre: 'Redes I', sigla: 'INF433', electiva: false, prerequisito: ['ROB202'] },
        { nombre: 'Señales y Sistemas', sigla: 'ELT354', electiva: false, prerequisito: ['MAT103'] }
      ]},
      { nivel: 5, materias: [
        { nombre: 'Inteligencia Artificial', sigla: 'INF418', electiva: false, prerequisito: ['MAT205'] },
        { nombre: 'Circuitos Electrónicos II', sigla: 'ELT362', electiva: false, prerequisito: ['ELT352'] },
        { nombre: 'Sistemas Embebidos', sigla: 'ROB303', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Sistemas de Control I', sigla: 'ROB301', electiva: false, prerequisito: ['ROB204'] },
        { nombre: 'Actuadores y Sensores', sigla: 'ROB302', electiva: false, prerequisito: ['INF433'] },
        { nombre: 'Procesamiento Digital de Señales', sigla: 'RDS320', electiva: false, prerequisito: ['ELT354'] }
      ]},
      { nivel: 6, materias: [
        { nombre: 'Visión Computacional', sigla: 'ROB307', electiva: false, prerequisito: ['INF418'] },
        { nombre: 'Robótica Industrial', sigla: 'ROB304', electiva: false, prerequisito: ['ELT362'] },
        { nombre: 'Internet de las Cosas', sigla: 'ROB306', electiva: false, prerequisito: ['ROB303'] },
        { nombre: 'Taller de Control', sigla: 'ROB305', electiva: false, prerequisito: ['ROB301'] },
        { nombre: 'Instrumentación Industrial', sigla: 'ELEC202', electiva: false, prerequisito: ['ROB302'] },
        { nombre: 'Liderazgo, Emprendimiento y Startups', sigla: 'MET200', electiva: false, prerequisito: ['RDS320'] }
      ]},
      { nivel: 7, materias: [
        { nombre: 'Interacción Humano - Robot', sigla: 'ROB405', electiva: false, prerequisito: ['ROB307'] },
        { nombre: 'Robótica Avanzada', sigla: 'ROB401', electiva: false, prerequisito: ['ROB304'] },
        { nombre: 'Robot Operating System', sigla: 'ROB404', electiva: false, prerequisito: ['ROB306'] },
        { nombre: 'Sistemas de Control II', sigla: 'ROB403', electiva: false, prerequisito: ['ROB305'] },
        { nombre: 'Automatización y Control', sigla: 'ROB402', electiva: false, prerequisito: ['ELEC202'] },
        { nombre: 'Electiva', sigla: 'ELECTIVA', electiva: false }
      ]},
      { nivel: 8, materias: [
        { nombre: 'Taller de Grado I', sigla: 'INF511', electiva: false, prerequisito: ['ROB405', 'ROB401', 'ROB404', 'ROB403', 'ROB402'] },
        { nombre: 'Taller de Robótica y Sistemas Inteligentes', sigla: 'ROB406', electiva: false, prerequisito: ['ROB405', 'ROB401', 'ROB404', 'ROB403', 'ROB402'] },
        { nombre: 'Preparación y Evaluación de Proyectos', sigla: 'ECO449', electiva: false, prerequisito: ['ROB405', 'ROB401', 'ROB404', 'ROB403', 'ROB402'] },
        { nombre: 'Práctica Profesional', sigla: 'PRA001', electiva: false, prerequisito: ['ROB405', 'ROB401', 'ROB404', 'ROB403', 'ROB402'] },
        { nombre: 'Electiva', sigla: 'ELECTIVA', electiva: false }
      ]}
    ]
  },

  // ==========================================
  // 5. INFORMÁTICA - MENCIÓN DESARROLLO DE SOFTWARE [187-6]
  // ==========================================
  {
    id: 'software',
    nombre: 'Informática - Mención Desarrollo de Software [187-6]',
    director: 'MSc. Junior Villagómez Melgar',
    mallaCurricular: [
      { nivel: 1, materias: [
        { nombre: 'Cálculo I', sigla: 'MAT101', electiva: false },
        { nombre: 'Estructuras Discretas', sigla: 'INF119', electiva: false },
        { nombre: 'Física I', sigla: 'FIS100', electiva: false },
        { nombre: 'Introducción a la Programación', sigla: 'INF110', electiva: false },
        { nombre: 'Arquitectura de Computadoras', sigla: 'INF111', electiva: false },
        { nombre: 'Metodología de la Investigación', sigla: 'MET100', electiva: false }
      ]},
      { nivel: 2, materias: [
        { nombre: 'Cálculo II', sigla: 'MAT102', electiva: false, prerequisito: ['MAT101'] },
        { nombre: 'Álgebra Lineal', sigla: 'MAT103', electiva: false, prerequisito: ['INF119'] },
        { nombre: 'Física II', sigla: 'FIS102', electiva: false, prerequisito: ['FIS100'] },
        { nombre: 'Programación I', sigla: 'INF120', electiva: false, prerequisito: ['INF110'] },
        { nombre: 'Base de Datos I', sigla: 'INF112', electiva: false, prerequisito: ['INF111'] },
        { nombre: 'Sistemas Operativos I', sigla: 'INF123', electiva: false, prerequisito: ['MET100'] }
      ]},
      { nivel: 3, materias: [
        { nombre: 'Ecuaciones Diferenciales', sigla: 'MAT207', electiva: false, prerequisito: ['MAT102'] },
        { nombre: 'Ingeniería de Requisitos y Modelado', sigla: 'INF219', electiva: false, prerequisito: ['INF120'] },
        { nombre: 'Programación II', sigla: 'INF210', electiva: false, prerequisito: ['INF120'] },
        { nombre: 'Base de Datos II', sigla: 'INF212', electiva: false, prerequisito: ['INF112'] },
        { nombre: 'Redes I', sigla: 'INF225', electiva: false, prerequisito: ['INF123'] },
        { nombre: 'Sistemas Operativos II', sigla: 'INF223', electiva: false, prerequisito: ['INF123'] }
      ]},
      { nivel: 4, materias: [
        { nombre: 'Probabilidades y Estadística I', sigla: 'MAT202', electiva: false, prerequisito: ['MAT207'] },
        { nombre: 'Métodos Numéricos', sigla: 'MAT205', electiva: false, prerequisito: ['MAT207'] },
        { nombre: 'Arquitectura de Software', sigla: 'INF252', electiva: false, prerequisito: ['INF210'] },
        { nombre: 'Estructura de Datos I', sigla: 'INF220', electiva: false, prerequisito: ['INF210', 'INF212'] },
        { nombre: 'Programación Web I', sigla: 'INF240', electiva: false, prerequisito: ['INF210'] },
        { nombre: 'Redes II', sigla: 'INF226', electiva: false, prerequisito: ['INF225', 'INF223'] }
      ]},
      { nivel: 5, materias: [
        { nombre: 'Probabilidades y Estadística II', sigla: 'MAT302', electiva: false, prerequisito: ['MAT202'] },
        { nombre: 'Taller de Sistemas', sigla: 'INF342', electiva: false, prerequisito: ['MAT205'] },
        { nombre: 'Herramientas de Desarrollo de Software', sigla: 'INF311', electiva: false, prerequisito: ['INF252'] },
        { nombre: 'Programación Lógica y Funcional', sigla: 'INF318', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Programación Web II', sigla: 'INF340', electiva: false, prerequisito: ['INF240'] },
        { nombre: 'Criptografía', sigla: 'INF307', electiva: false, prerequisito: ['INF226'] },
        { nombre: 'Estructuras de Datos II', sigla: 'INF310', electiva: false, prerequisito: ['INF220'] }
      ]},
      { nivel: 6, materias: [
        { nombre: 'Investigación Operativa I', sigla: 'MAT329', electiva: false, prerequisito: ['MAT302'] },
        { nombre: 'Gestión de Configuración del Software', sigla: 'INF320', electiva: false, prerequisito: ['INF342'] },
        { nombre: 'Inteligencia Artificial', sigla: 'INF321', electiva: false, prerequisito: ['INF311'] },
        { nombre: 'Programación Móvil', sigla: 'INF341', electiva: false, prerequisito: ['INF318'] },
        { nombre: 'Seguridad en Redes', sigla: 'INF350', electiva: false, prerequisito: ['INF340'] },
        { nombre: 'Sistemas de Información Geográfica', sigla: 'INF351', electiva: false, prerequisito: ['INF310'] },
        { nombre: 'Legislación Informática y Ética', sigla: 'INF308', electiva: false, prerequisito: ['INF120'] }
      ]},
      { nivel: 7, materias: [
        { nombre: 'Investigación Operativa II', sigla: 'MAT419', electiva: false, prerequisito: ['MAT329'] },
        { nombre: 'Ingeniería de Software I', sigla: 'INF422', electiva: false, prerequisito: ['INF320', 'MAT419'] },
        { nombre: 'Optimización de Desarrollo de Aplicaciones', sigla: 'INF401', electiva: false, prerequisito: ['INF321'] },
        { nombre: 'Gestión de Infraestructura TI', sigla: 'INF432', electiva: false, prerequisito: ['INF341'] },
        { nombre: 'Machine Learning', sigla: 'INF461', electiva: false, prerequisito: ['INF350'] },
        { nombre: 'Computación en la Nube', sigla: 'INF404', electiva: false, prerequisito: ['INF351'] },
        { nombre: 'Liderazgo, Emprendimiento y Startup', sigla: 'INF406', electiva: false, prerequisito: ['INF308'] }
      ]},
      { nivel: 8, materias: [
        { nombre: 'Taller de Grado I', sigla: 'INF411', electiva: false, prerequisito: ['MAT419'] },
        { nombre: 'Ingeniería de Software II', sigla: 'INF423', electiva: false, prerequisito: ['INF422'] },
        { nombre: 'Testing y Calidad del Software', sigla: 'INF407', electiva: false, prerequisito: ['INF401'] },
        { nombre: 'Interacción Hombre-Computador', sigla: 'INF408', electiva: false, prerequisito: ['INF432'] },
        { nombre: 'Gestión de la Seguridad de la Información', sigla: 'INF452', electiva: false, prerequisito: ['INF461'] },
        { nombre: 'Preparación y Evaluación de Proyectos', sigla: 'ECO449', electiva: false, prerequisito: ['INF406'] }
      ]},
      { nivel: 9, materias: [
        { nombre: 'Prácticas Profesionales', sigla: 'INF512', electiva: false, prerequisito: ['INF411', 'INF423', 'INF407', 'INF408', 'INF452', 'ECO449'] }
      ]}
    ]
  },

  // ==========================================
  // 6. INFORMÁTICA - MENCIÓN CIENCIAS DE LA COMPUTACIÓN [187-6]
  // ==========================================
  {
    id: 'ciencias_computacion',
    nombre: 'Informática - Mención Ciencias de la Computación [187-6]',
    director: 'MSc. Junior Villagómez Melgar',
    mallaCurricular: [
      { nivel: 1, materias: [
        { nombre: 'Cálculo I', sigla: 'MAT101', electiva: false },
        { nombre: 'Estructuras Discretas', sigla: 'INF119', electiva: false },
        { nombre: 'Física I', sigla: 'FIS100', electiva: false },
        { nombre: 'Introducción a la Programación', sigla: 'INF110', electiva: false },
        { nombre: 'Arquitectura de Computadoras', sigla: 'INF111', electiva: false },
        { nombre: 'Metodología de la Investigación', sigla: 'MET100', electiva: false }
      ]},
      { nivel: 2, materias: [
        { nombre: 'Cálculo II', sigla: 'MAT102', electiva: false, prerequisito: ['MAT101'] },
        { nombre: 'Álgebra Lineal', sigla: 'MAT103', electiva: false, prerequisito: ['INF119'] },
        { nombre: 'Física II', sigla: 'FIS102', electiva: false, prerequisito: ['FIS100'] },
        { nombre: 'Programación I', sigla: 'INF120', electiva: false, prerequisito: ['INF110'] },
        { nombre: 'Base de Datos I', sigla: 'INF112', electiva: false, prerequisito: ['INF111'] },
        { nombre: 'Sistemas Operativos I', sigla: 'INF123', electiva: false, prerequisito: ['MET100'] }
      ]},
      { nivel: 3, materias: [
        { nombre: 'Ecuaciones Diferenciales', sigla: 'MAT207', electiva: false, prerequisito: ['MAT102'] },
        { nombre: 'Ingeniería de Requisitos y Modelado', sigla: 'INF219', electiva: false, prerequisito: ['INF120'] },
        { nombre: 'Programación II', sigla: 'INF210', electiva: false, prerequisito: ['INF120'] },
        { nombre: 'Base de Datos II', sigla: 'INF212', electiva: false, prerequisito: ['INF112'] },
        { nombre: 'Redes I', sigla: 'INF225', electiva: false, prerequisito: ['INF123'] },
        { nombre: 'Sistemas Operativos II', sigla: 'INF223', electiva: false, prerequisito: ['INF123'] }
      ]},
      { nivel: 4, materias: [
        { nombre: 'Probabilidades y Estadística I', sigla: 'MAT202', electiva: false, prerequisito: ['MAT207'] },
        { nombre: 'Métodos Numéricos', sigla: 'MAT205', electiva: false, prerequisito: ['MAT207'] },
        { nombre: 'Arquitectura de Software', sigla: 'INF252', electiva: false, prerequisito: ['INF210'] },
        { nombre: 'Estructura de Datos I', sigla: 'INF220', electiva: false, prerequisito: ['INF210', 'INF212'] },
        { nombre: 'Programación Web I', sigla: 'INF240', electiva: false, prerequisito: ['INF210'] },
        { nombre: 'Redes II', sigla: 'INF226', electiva: false, prerequisito: ['INF225', 'INF223'] }
      ]},
      { nivel: 5, materias: [
        { nombre: 'Probabilidades y Estadística II', sigla: 'MAT302', electiva: false, prerequisito: ['MAT202'] },
        { nombre: 'Taller de Sistemas', sigla: 'INF342', electiva: false, prerequisito: ['MAT205'] },
        { nombre: 'Programación Lógica y Funcional', sigla: 'INF318', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Programación Web II', sigla: 'INF340', electiva: false, prerequisito: ['INF240'] },
        { nombre: 'Criptografía', sigla: 'INF307', electiva: false, prerequisito: ['INF226'] },
        { nombre: 'Estructuras de Datos II', sigla: 'INF310', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Lenguajes Formales', sigla: 'INF319', electiva: false, prerequisito: ['INF210'] }
      ]},
      { nivel: 6, materias: [
        { nombre: 'Investigación Operativa I', sigla: 'MAT329', electiva: false, prerequisito: ['MAT302'] },
        { nombre: 'Inteligencia Artificial', sigla: 'INF321', electiva: false, prerequisito: ['INF318'] },
        { nombre: 'Programacion Movil', sigla: 'INF341', electiva: false, prerequisito: ['INF340'] },
        { nombre: 'Seguridad en Redes', sigla: 'INF350', electiva: false, prerequisito: ['INF340'] },
        { nombre: 'Compiladores', sigla: 'INF329', electiva: false, prerequisito: ['INF319'] },
        { nombre: 'Sistemas de Información Geográfica', sigla: 'INF351', electiva: false, prerequisito: ['INF310'] },
        { nombre: 'Legislación Informática y Ética', sigla: 'INF308', electiva: false, prerequisito: ['INF120'] }
      ]},
      { nivel: 7, materias: [
        { nombre: 'Investigación Operativa II', sigla: 'MAT419', electiva: false, prerequisito: ['MAT329'] },
        { nombre: 'Ingeniería de Software I', sigla: 'INF422', electiva: false, prerequisito: ['INF342', 'MAT419'] },
        { nombre: 'Gestión de Infraestructura TI', sigla: 'INF432', electiva: false, prerequisito: ['INF321'] },
        { nombre: 'Machine Learning', sigla: 'INF461', electiva: false, prerequisito: ['INF350'] },
        { nombre: 'Computación en la Nube', sigla: 'INF402', electiva: false, prerequisito: ['INF329'] },
        { nombre: 'Sistemas Distribuidos y Computación Paralela', sigla: 'INF403', electiva: false, prerequisito: ['INF351'] },
        { nombre: 'Liderazgo, Emprendimiento y Startup', sigla: 'INF406', electiva: false, prerequisito: ['INF308'] }
      ]},
      { nivel: 8, materias: [
        { nombre: 'Taller de Grado I', sigla: 'INF411', electiva: false, prerequisito: ['MAT419'] },
        { nombre: 'Ingeniería de Software II', sigla: 'INF423', electiva: false, prerequisito: ['INF422'] },
        { nombre: 'Interacción Hombre-Computador', sigla: 'INF408', electiva: false, prerequisito: ['INF432'] },
        { nombre: 'Gestión de la Seguridad de la Información', sigla: 'INF452', electiva: false, prerequisito: ['INF461'] },
        { nombre: 'Auditoría Informática', sigla: 'INF409', electiva: false, prerequisito: ['INF402'] },
        { nombre: 'Preparación y Evaluación de Proyectos', sigla: 'ECO449', electiva: false, prerequisito: ['INF406'] }
      ]},
      { nivel: 9, materias: [
        { nombre: 'Prácticas Profesionales', sigla: 'INF512', electiva: false, prerequisito: ['INF411', 'INF423', 'INF408', 'INF452', 'INF409', 'ECO449'] }
      ]}
    ]
  },

  // ==========================================
  // 7. INFORMÁTICA - MENCIÓN CIBERSEGURIDAD [187-6]
  // ==========================================
  {
    id: 'ciberseguridad',
    nombre: 'Informática - Mención Ciberseguridad [187-6]',
    director: 'MSc. Junior Villagómez Melgar',
    mallaCurricular: [
      { nivel: 1, materias: [
        { nombre: 'Cálculo I', sigla: 'MAT101', electiva: false },
        { nombre: 'Estructuras Discretas', sigla: 'INF119', electiva: false },
        { nombre: 'Física I', sigla: 'FIS100', electiva: false },
        { nombre: 'Introducción a la Programación', sigla: 'INF110', electiva: false },
        { nombre: 'Arquitectura de Computadoras', sigla: 'INF111', electiva: false },
        { nombre: 'Metodología de la Investigación', sigla: 'MET100', electiva: false }
      ]},
      { nivel: 2, materias: [
        { nombre: 'Cálculo II', sigla: 'MAT102', electiva: false, prerequisito: ['MAT101'] },
        { nombre: 'Álgebra Lineal', sigla: 'MAT103', electiva: false, prerequisito: ['INF119'] },
        { nombre: 'Física II', sigla: 'FIS102', electiva: false, prerequisito: ['FIS100'] },
        { nombre: 'Programación I', sigla: 'INF120', electiva: false, prerequisito: ['INF110'] },
        { nombre: 'Base de Datos I', sigla: 'INF112', electiva: false, prerequisito: ['INF111'] },
        { nombre: 'Sistemas Operativos I', sigla: 'INF123', electiva: false, prerequisito: ['MET100'] }
      ]},
      { nivel: 3, materias: [
        { nombre: 'Ecuaciones Diferenciales', sigla: 'MAT207', electiva: false, prerequisito: ['MAT102'] },
        { nombre: 'Ingeniería de Requisitos y Modelado', sigla: 'INF219', electiva: false, prerequisito: ['INF120'] },
        { nombre: 'Programación II', sigla: 'INF210', electiva: false, prerequisito: ['INF120'] },
        { nombre: 'Base de Datos II', sigla: 'INF212', electiva: false, prerequisito: ['INF112'] },
        { nombre: 'Redes I', sigla: 'INF225', electiva: false, prerequisito: ['INF123'] },
        { nombre: 'Sistemas Operativos II', sigla: 'INF223', electiva: false, prerequisito: ['INF123'] }
      ]},
      { nivel: 4, materias: [
        { nombre: 'Probabilidades y Estadística I', sigla: 'MAT202', electiva: false, prerequisito: ['MAT207'] },
        { nombre: 'Métodos Numéricos', sigla: 'MAT205', electiva: false, prerequisito: ['MAT207'] },
        { nombre: 'Arquitectura de Software', sigla: 'INF252', electiva: false, prerequisito: ['INF210'] },
        { nombre: 'Estructura de Datos I', sigla: 'INF220', electiva: false, prerequisito: ['INF210', 'INF212'] },
        { nombre: 'Programación Web I', sigla: 'INF240', electiva: false, prerequisito: ['INF210'] },
        { nombre: 'Redes II', sigla: 'INF226', electiva: false, prerequisito: ['INF225', 'INF223'] }
      ]},
      { nivel: 5, materias: [
        { nombre: 'Probabilidades y Estadística II', sigla: 'MAT302', electiva: false, prerequisito: ['MAT202'] },
        { nombre: 'Taller de Sistemas', sigla: 'INF342', electiva: false, prerequisito: ['MAT205'] },
        { nombre: 'Programación Lógica y Funcional', sigla: 'INF318', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Programación Web II', sigla: 'INF340', electiva: false, prerequisito: ['INF240'] },
        { nombre: 'Criptografía', sigla: 'INF307', electiva: false, prerequisito: ['INF226'] },
        { nombre: 'Estructuras de Datos II', sigla: 'INF310', electiva: false, prerequisito: ['INF220'] },
        { nombre: 'Seguridad en BD y S.O.', sigla: 'INF312', electiva: false, prerequisito: ['INF212', 'INF223'] }
      ]},
      { nivel: 6, materias: [
        { nombre: 'Investigación Operativa I', sigla: 'MAT329', electiva: false, prerequisito: ['MAT302'] },
        { nombre: 'Inteligencia Artificial', sigla: 'INF321', electiva: false, prerequisito: ['INF318'] },
        { nombre: 'Programacion Movil', sigla: 'INF341', electiva: false, prerequisito: ['INF340'] },
        { nombre: 'Seguridad en Redes', sigla: 'INF350', electiva: false, prerequisito: ['INF340'] },
        { nombre: 'Seguridad en Desarrollo de Aplicaciones', sigla: 'INF352', electiva: false, prerequisito: ['INF310'] },
        { nombre: 'Gestión de Riesgos de Ciberseguridad', sigla: 'INF322', electiva: false, prerequisito: ['INF312'] },
        { nombre: 'Legislación Informática y Ética', sigla: 'INF308', electiva: false, prerequisito: ['INF120'] }
      ]},
      { nivel: 7, materias: [
        { nombre: 'Investigación Operativa II', sigla: 'MAT419', electiva: false, prerequisito: ['MAT329'] },
        { nombre: 'Ingeniería de Software I', sigla: 'INF422', electiva: false, prerequisito: ['INF342', 'MAT419'] },
        { nombre: 'Gestión de Infraestructura TI', sigla: 'INF432', electiva: false, prerequisito: ['INF321'] },
        { nombre: 'Machine Learning', sigla: 'INF461', electiva: false, prerequisito: ['INF350'] },
        { nombre: 'Computación en la Nube', sigla: 'INF404', electiva: false, prerequisito: ['INF352'] },
        { nombre: 'Informática Forense', sigla: 'INF405', electiva: false, prerequisito: ['INF322'] },
        { nombre: 'Liderazgo, Emprendimiento y Startup', sigla: 'INF406', electiva: false, prerequisito: ['INF308'] }
      ]},
      { nivel: 8, materias: [
        { nombre: 'Taller de Grado I', sigla: 'INF411', electiva: false, prerequisito: ['MAT419'] },
        { nombre: 'Ingeniería de Software II', sigla: 'INF423', electiva: false, prerequisito: ['INF422'] },
        { nombre: 'Interacción Hombre-Computador', sigla: 'INF408', electiva: false, prerequisito: ['INF432'] },
        { nombre: 'Gestión de la Seguridad de la Información', sigla: 'INF452', electiva: false, prerequisito: ['INF461'] },
        { nombre: 'Seguridad Lógica y Física', sigla: 'INF410', electiva: false, prerequisito: ['INF405'] },
        { nombre: 'Preparación y Evaluación de Proyectos', sigla: 'ECO449', electiva: false, prerequisito: ['INF406'] }
      ]},
      { nivel: 9, materias: [
        { nombre: 'Prácticas Profesionales', sigla: 'INF512', electiva: false, prerequisito: ['INF411', 'INF423', 'INF408', 'INF452', 'INF410', 'ECO449'] }
      ]}
    ]
  }
];

const FACULTAD_DATA = {
  id: '0',
  nombre: 'Facultad de Ingeniería en Ciencias de la Computación, Redes y Telecomunicaciones',
  sigla: 'FICCT',
  carreras: CARRERAS_DATA
};