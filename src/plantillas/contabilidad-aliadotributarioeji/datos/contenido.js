 
export const servicios = [
  {
    nombre: "Contabilidad mensual",
    descripcion: "Registramos compras, ventas y bancos cada mes y mantenemos tus libros electrónicos al día en el PLE y el SIRE.",
    incluye: [
      "Registro de compras y de ventas",
      "Libro diario y libro mayor",
      "Conciliación bancaria"
    ],
    cuando: "Mensual",
    nota: "En todos los planes"
  },
  {
    nombre: "Impuestos",
    descripcion: "Calculamos y presentamos tus impuestos mensuales y la declaración anual, y te avisamos el monto antes de que pagues.",
    incluye: [
      "PDT 621: IGV y renta mensual",
      "Declaración jurada anual de renta",
      "Detracciones y percepciones"
    ],
    cuando: "Mensual y anual",
    nota: "En todos los planes"
  },
  {
    nombre: "Planilla",
    descripcion: "Calculamos sueldos y aportes, emitimos las boletas de pago y presentamos la PLAME de cada mes.",
    incluye: [
      "PLAME y T-Registro",
      "Boletas de pago",
      "CTS, gratificaciones y liquidaciones"
    ],
    cuando: "Mensual",
    nota: "Planes Pyme y Empresa"
  },
  {
    nombre: "Estados financieros",
    descripcion: "Balance, estado de resultados y flujo de efectivo listos para tu banco, una licitación o tus socios.",
    incluye: [
      "Estado de situación financiera",
      "Estado de resultados",
      "Estado de flujos de efectivo"
    ],
    cuando: "Trimestral o anual",
    nota: "Según tu plan"
  },
  {
    nombre: "Formalización",
    descripcion: "Te ayudamos a elegir el régimen que te conviene, obtener tu RUC y emitir comprobantes electrónicos desde el primer día.",
    incluye: [
      "Elección de régimen tributario",
      "Inscripción en el RUC",
      "Emisión electrónica de comprobantes"
    ],
    cuando: "Una vez",
    nota: "Se cotiza aparte"
  },
  {
    nombre: "Fiscalizaciones",
    descripcion: "Respondemos requerimientos y esquelas de SUNAT, preparamos los descargos y tramitamos fraccionamientos.",
    incluye: [
      "Atención de requerimientos",
      "Descargos y reclamaciones",
      "Fraccionamiento de deuda"
    ],
    cuando: "Cuando ocurre",
    nota: "Según tu plan"
  }
];

export const planes = [
  {
    nombre: "Emprendedor",
    nombreCorte: "Empren&shy;dedor",
    precio: 290,
    comprobantes: 50,
    trabajadores: 0
  },
  {
    nombre: "Pyme",
    precio: 690,
    comprobantes: 300,
    trabajadores: 10
  },
  {
    nombre: "Empresa",
    precio: 1490,
    comprobantes: 1000,
    trabajadores: 50
  }
];

export const comparacion = [
  {
    criterio: "Comprobantes al mes",
    valores: [
      "Hasta 50",
      "Hasta 300",
      "Hasta 1,000"
    ]
  },
  {
    criterio: "Trabajadores en planilla",
    valores: [
      "Ninguno",
      "Hasta 10",
      "Hasta 50"
    ]
  },
  {
    criterio: "Régimen tributario",
    valores: [
      "RER o MYPE",
      "MYPE o General",
      "MYPE o General"
    ]
  },
  {
    criterio: "Libros electrónicos (PLE y SIRE)",
    valores: [
      true,
      true,
      true
    ]
  },
  {
    criterio: "PDT 621 y renta anual",
    valores: [
      true,
      true,
      true
    ]
  },
  {
    criterio: "PLAME y boletas de pago",
    valores: [
      "No aplica",
      true,
      true
    ]
  },
  {
    criterio: "Estados financieros",
    valores: [
      "Anual",
      "Trimestral",
      "Mensual"
    ]
  },
  {
    criterio: "Reunión con tu contador",
    valores: [
      "Trimestral",
      "Mensual",
      "Quincenal"
    ]
  },
  {
    criterio: "Atención de fiscalizaciones",
    valores: [
      "Se cotiza",
      "1 al año",
      "Incluida"
    ]
  }
];

export const situaciones = [
  {
    pestana: "Me llegó una esquela o un requerimiento de SUNAT",
    titulo: "Esquela o requerimiento de SUNAT",
    plazo: "Plazo: el que fija la carta",
    filas: [
      {
        rotulo: "Qué hacemos",
        texto: "Leemos el requerimiento contigo, reunimos los comprobantes que sustentan tus operaciones y preparamos el descargo dentro del plazo."
      },
      {
        rotulo: "Qué recibes",
        texto: "El escrito presentado con su constancia y una explicación en palabras simples de lo que observó SUNAT."
      },
      {
        rotulo: "Qué necesitamos",
        texto: "La carta o esquela y acceso a tus comprobantes del periodo observado."
      }
    ]
  },
  {
    pestana: "Dejé de declarar varios meses",
    titulo: "Declaraciones atrasadas",
    plazo: "Plazo: 1 a 2 semanas",
    filas: [
      {
        rotulo: "Qué hacemos",
        texto: "Regularizamos las declaraciones pendientes, calculamos multas e intereses aplicando la gradualidad cuando corresponde y evaluamos un fraccionamiento."
      },
      {
        rotulo: "Qué recibes",
        texto: "El monto exacto a pagar por cada periodo y un plan de pagos que puedas cumplir."
      },
      {
        rotulo: "Qué necesitamos",
        texto: "Tus comprobantes de compras y ventas de los meses sin declarar."
      }
    ]
  },
  {
    pestana: "Mi negocio creció y no sé si cambiar de régimen",
    titulo: "Cambio de régimen tributario",
    plazo: "Plazo: 3 días hábiles",
    filas: [
      {
        rotulo: "Qué hacemos",
        texto: "Con tus ventas y gastos reales calculamos cuánto pagarías en el RER, el MYPE Tributario y el Régimen General."
      },
      {
        rotulo: "Qué recibes",
        texto: "Un cuadro comparativo del impuesto anual en cada régimen y desde qué mes conviene cambiar."
      },
      {
        rotulo: "Qué necesitamos",
        texto: "Tus ventas y compras de los últimos 12 meses."
      }
    ]
  },
  {
    pestana: "Voy a contratar a mi primer trabajador",
    titulo: "Primer trabajador en planilla",
    plazo: "Plazo: antes de su primer día",
    filas: [
      {
        rotulo: "Qué hacemos",
        texto: "Lo damos de alta en el T-Registro, revisamos su contrato, calculamos aportes y presentamos su primera PLAME."
      },
      {
        rotulo: "Qué recibes",
        texto: "El costo laboral mensual total (sueldo, EsSalud y beneficios) y sus boletas de pago listas."
      },
      {
        rotulo: "Qué necesitamos",
        texto: "DNI del trabajador, fecha de ingreso, sueldo acordado y su elección de ONP o AFP."
      }
    ]
  }
];

export const preguntas = [
  {
    pregunta: "¿Puedo cambiarme de contador a mitad de año?",
    respuesta: "Sí. Pedimos a tu contador anterior los libros y el último cierre. Si no los entrega, reconstruimos la información con lo que figura en SUNAT: el SIRE y las declaraciones presentadas."
  },
  {
    pregunta: "¿Qué necesito para empezar?",
    respuesta: "Tu número de RUC, un usuario secundario de Clave SOL para tu contador y los comprobantes del último mes. En el diagnóstico te decimos si falta algo más."
  },
  {
    pregunta: "¿Atienden empresas fuera de Lima?",
    respuesta: "Sí. Trabajamos de forma remota con clientes de todo el Perú: las reuniones son por videollamada y los documentos se comparten en una carpeta privada."
  },
  {
    pregunta: "¿Qué pasa si SUNAT me multa por un error de ustedes?",
    respuesta: "Si la multa se origina en un error nuestro, la asumimos nosotros. Esa cláusula figura en el contrato."
  },
  {
    pregunta: "¿El precio sube si un mes tengo más comprobantes?",
    respuesta: "No por un mes puntual. Si durante tres meses seguidos superas el rango de tu plan, te proponemos el siguiente y tú decides."
  }
];
