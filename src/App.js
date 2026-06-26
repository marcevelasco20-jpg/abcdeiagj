import React, { useState, useEffect } from 'react';

// ============================================================================
// 1. BASE DE DATOS DE CASOS DE PRUEBA
// ============================================================================
const CASOS_DATA = {
  familia: [
    {
      id: 'fam_1',
      titulo: 'Alimentos y Régimen de Comunicación',
      ref: 'GÓMEZ C/ MARTÍNEZ',
      texto:
        'PROCESO: "GÓMEZ, María Laura C/ MARTÍNEZ, Carlos Alberto S/ ALIMENTOS Y RÉGIMEN DE COMUNICACIÓN"\nDOCUMENTO: Escrito de Demanda (SÍNTESIS)\n\nHECHOS: La Sra. María Laura Gómez, en representación de sus dos hijos menores de edad, Mateo (8) y Sofía (5), interpone demanda de alimentos y fijación de régimen de comunicación contra el progenitor, Carlos Alberto Martínez. Manifiesta que desde la separación de hecho (enero de 2025), el demandado ha aportado sumas esporádicas e insuficientes (aprox. $30.000 mensuales), aduciendo que carece de trabajo formal.\n\nPRUEBA APORTADA: 1) Partidas de nacimiento de los menores. 2) Constancias de gastos de escolaridad, obra social y alquiler del inmueble donde residen los niños. 3) Ofrecimiento de prueba informativa: Oficios a la AFIP para determinar la condición fiscal del demandado y requerimiento al banco local sobre movimientos de cuentas de billeteras virtuales (Mercado Pago).\nPRETENSÍON: Fijación de una cuota alimentaria equivalente al 35% de los ingresos totales del demandado, o en su defecto, un SMVM y medio, más un régimen de comunicación de fines de semana alternados.',
    },
    {
      id: 'fam_2',
      titulo: 'Violencia Familiar y Medida de Restricción',
      ref: 'BENÍTEZ S/ MEDIDAS PREVENTIVAS',
      texto:
        'PROCESO: "BENÍTEZ, Romina S/ MEDIDAS PREVENTIVAS DE URGENCIA (LEY DE VIOLENCIA FAMILIAR)"\nDOCUMENTO: Denuncia Policial e Informe Interdisciplinario\n\nHECHOS: Comparece la Sra. Romina Benítez ante la Comisaría de la Mujer. Denuncia a su expareja y progenitor de su hija, el Sr. Jorge Eduardo Díaz, por reiterados episodios de violencia psicológica, económica y física, el último ocurrido la noche anterior en la vía pública frente a la menor.\n\nINFORME DEL EQUIPO INTERDISCIPLINARIO: La psicóloga del juzgado detecta indicadores de riesgo alto, vulnerabilidad emocional en la denunciante y una dinámica de control y sumisión consolidada. El informe social destaca que el denunciado conoce los horarios de trabajo de la víctima y se presenta sin autorización en el domicilio.\nMEDIDAS SOLICITADAS: Exclusión del hogar (si correspondiera) y prohibición de acercamiento y contacto por cualquier medio (físico, telefónico, redes sociales) en un radio de 300 metros por el plazo de 180 días.',
    },
    {
      id: 'fam_3',
      titulo: 'Divorcio y Propuesta Controvertida',
      ref: 'SÁNCHEZ C/ LÓPEZ',
      texto:
        'PROCESO: "SÁNCHEZ, Ricardo Luis C/ LÓPEZ, Ana María S/ DIVORCIO VINCULAR"\nDOCUMENTO: Propuesta Reguladora Unilateral de Bienes\n\nHECHOS: El Sr. Ricardo Sánchez solicita de manera unilateral el divorcio vincular tras 15 años de matrimonio. Adjunta propuesta reguladora sobre los bienes de la sociedad conyugal. El único bien registrable es un inmueble adquirido mediante crédito hipotecario durante la unión, actualmente habitado por la Sra. López y la hija mayor de edad (estudiante universitaria).\n\nPROPUESTA DEL ACTOR: Venta inmediata del inmueble, cancelación del saldo remanente de la hipoteca y división del 50% para cada parte.\nCONTESTACIÓN DE LA DEMANDADA (SÍNTESIS): Se opone a la liquidación inmediata. Solicita la atribución de la vivienda familiar alegando falta de recursos para alquilar y compensación económica por haberse dedicado al cuidado del hogar durante la vigencia del matrimonio, postergando su desarrollo profesional.',
    },
  ],
  civil: [
    {
      id: 'civ_1',
      titulo: 'Daños y Perjuicios (Accidente de Tránsito)',
      ref: 'RODRÍGUEZ C/ SEGOVIA',
      texto:
        'PROCESO: "RODRÍGUEZ, Juan Carlos C/ SEGOVIA, Marcos S/ DAÑOS Y PERJUICIOS"\nDOCUMENTO: Demanda por Accidente de Tránsito\n\nHECHOS: El actor reclama la suma de $2.500.000 o lo que en más o en menos resulte de la prueba, por el accidente vial ocurrido el 14 de marzo de 2025 a las 18:30 hs en la intersección de Av. Belgrano y calle Lamadrid. Sostiene que conducía su automóvil Peugeot 208 cuando fue embestido en el lateral derecho por la camioneta Ford Ranger del demandado, quien circulaba a exceso de velocidad y violó la prioridad de paso de la derecha.\n\nPRUEBA: 1) Acta de choque policial. 2) Presupuesto de talleres mecánicos por destrucción de chapa y pintura. 3) Certificados médicos de guardia que constatan esguince cervical del actor. 4) Citación en garantía de la Aseguradora "El Norte Seguros".',
    },
    {
      id: 'civ_2',
      titulo: 'Desalojo por Vencimiento de Contrato',
      ref: 'INMOBILIARIA C/ PÉREZ',
      texto:
        'PROCESO: "INMOBILIARIA DEL NORTE S.A. C/ PÉREZ, Laura S/ DESALOJO"\nDOCUMENTO: Demanda de Desalojo\n\nHECHOS: La firma actora, en su carácter de administradora y apoderada del propietario, interpone demanda de desalojo por la causal de vencimiento de contrato contra la locataria Laura Pérez. El contrato de locación comercial respecto al local céntrico venció el 31 de diciembre de 2025. Se cursaron tres cartas documento notificando la voluntad de no renovar y exigiendo la restitución de las llaves, sin obtener respuesta.\n\nDEFENSA DE LA DEMANDADA: La locataria contesta alegando que existía un acuerdo verbal de prórroga por seis meses con el dueño directo y que realizó mejoras estructurales no reembolsadas en el local por un valor equivalente a tres meses de alquiler, invocando derecho de retención.',
    },
    {
      id: 'civ_3',
      titulo: 'Juicio Sucesorio (Conflicto de Partición)',
      ref: 'ALVAREZ S/ SUCESIÓN',
      texto:
        'PROCESO: "ALVAREZ, Pedro S/ SUCESIÓN AB-INTESTATO"\nDOCUMENTO: Incidente de Partición de Herencia\n\nHECHOS: Dictada la declaratoria de herederos, se instituye como únicos herederos a los tres hijos del causante: Carlos, Marta y Jorge Alvarez. El acervo hereditario se compone de dos automóviles y una casa quinta. Carlos y Marta presentan una propuesta de partición privada donde se adjudica la casa quinta a ambos en condominio, y los dos vehículos a Jorge, compensando la diferencia de valor en efectivo.\n\nOPOSICIÓN: Jorge Alvarez rechaza judicialmente la propuesta manifestando que el valor de mercado de los automóviles está severamente subestimado y que la valuación fiscal de la casa quinta no refleja su valor real de venta. Solicita la tasación pericial judicial de todos los bienes y posterior subasta pública si no hay acuerdo.',
    },
  ],
  laboral: [
    {
      id: 'lab_1',
      titulo: 'Despido Indirecto (Empleo No Registrado)',
      ref: 'MAMANÍ C/ DISTRIBUIDORA',
      texto:
        'PROCESO: "MAMANÍ, Cristian C/ DISTRIBUIDORA X S.R.L. S/ DESPIDO"\nDOCUMENTO: Telegramas de Intimación y Demanda\n\nHECHOS: El trabajador Cristian Mamaní se consideró despedido de forma indirecta (mayo de 2025) luego de que la empresa rechazara sus intimaciones por Ley 24.013 para que registraran correctamente su relación laboral. Afirma haber ingresado a trabajar en marzo de 2023 como repositor y chofer repartidor, cumpliendo una jornada de lunes a sábado de 08:00 a 20:00 hs, percibiendo su salario en negro y por debajo del Convenio Colectivo de Trabajo 130/75 (Comercio).\n\nCONTESTACIÓN DE LA DEMANDADA: La empresa niega rotundamente la existencia de una relación de dependencia. Sostiene que el Sr. Mamaní era un proveedor autónomo (fletista ocasional) que facturaba sus servicios mediante Monotributo de forma irregular y que no tenía exclusividad ni sujeción horaria.',
    },
    {
      id: 'lab_2',
      titulo: 'Accidente de Trabajo (Demanda a la ART)',
      ref: 'FERNÁNDEZ C/ PREVENCIÓN ART',
      texto:
        'PROCESO: "FERNÁNDEZ, Hugo C/ PREVENCIÓN ART S.A. S/ ACCIDENTE DE TRABAJO"\nDOCUMENTO: Demanda por Incapacidad Laboral\n\nHECHOS: El actor, operario de una planta metalúrgica, interpone demanda contra la Aseguradora de Riesgos del Trabajo solicitando el pago de la indemnización tarifada por la Ley 24.557. Manifiesta que sufrió un accidente in itinere al ser embestido en su motocicleta mientras regresaba a su hogar desde la fábrica. El siniestro le provocó una fractura expuesta de tibia y peroné izquierdo.\n\nDICTAMEN PREVIO COMISIÓN MÉDICA: La Comisión Médica Jurisdiccional determinó un 8% de incapacidad laboral permanente parcial. El actor apela judicialmente dicho porcentaje, adjuntando una pericia médica privada que establece que las secuelas físicas y la limitación funcional alcanzan un 22% de Incapacidad total.',
    },
    {
      id: 'lab_3',
      titulo: 'Despido con Causa (Pérdida de Confianza)',
      ref: 'SUPERMERCADOS C/ SOSA',
      texto:
        'PROCESO: "SUPERMERCADOS DEL PLATA S.A. C/ SOSA, Érica S/ EXCLUSIÓN / DESPIDO JUSTIFICADO"\nDOCUMENTO: Sumario Interno y Contestación de Demanda\n\nHECHOS: La empresa comunica el despido con justa causa a la cajera Érica Sosa, invocando "pérdida de confianza". La firma alega haber detectado mediante auditoría interna un faltante de caja recurrente durante tres sábados consecutivos en el mes de abril de 2026. Adjunta capturas de las cámaras de seguridad del salón donde se observa una manipulación sospechosa de cupones de descuento y efectivo.\n\nDEFENSA DE LA TRABAJADORA: La empleada impugna la causa de despido. Alega que las cámaras no muestran ningún ilícito, que las diferencias de caja se debieron a fallos en el software del sistema de facturación (ya reportados al supervisor) y que nunca se le permitió ejercer su derecho a descargo antes del despido, violando el principio de proporcionalidad y progresividad de las sanciones.',
    },
  ],
  penal: [
    {
      id: 'pen_1',
      titulo: 'Robo Calificado por el Uso de Arma',
      ref: 'LEGUIZAMÓN S/ ROBO',
      texto:
        'PROCESO: "LEGUIZAMÓN, Facundo S/ ROBO CALIFICADO POR EL USO DE ARMA"\nDOCUMENTO: Requerimiento de Citación a Juicio (Fiscalía)\n\nHECHOS: El Ministerio Público de la Acusación requiere la elevación a juicio de la causa contra Facundo Leguizamón. Se le imputa el hecho ocurrido el 10 de febrero de 2026, donde interceptó a la víctima en una parada de colectivos y, mediante la exhibición de un revólver calibre .32 que llevaba en la cintura, la despojó de su teléfono celular y mochila. El imputado fue aprehendido a las pocas cuadras por personal policial.\n\nPRUEBA CRUCIAL: Se secuestró el teléfono de la víctima en poder del imputado y un arma de fuego. El informe balístico preliminar determina que el revólver secuestrado carecía de percutor, por lo que no era apta para el disparo. La defensa solicita el cambio de calificación legal a "Robo simple" o "Robo con arma cuya aptitud para el disparo no puede tenerse por acreditada" (art. 166 inc 2, último párrafo del CP), lo que reduce drásticamente la escala penal.',
    },
    {
      id: 'pen_2',
      titulo: 'Flagrancia (Violación de Domicilio y Lesiones)',
      ref: 'TOLABA S/ LESIONES',
      texto:
        'PROCESO: "TOLABA, Walter S/ VIOLACIÓN DE DOMICILIO Y LESIONES LEVES EN CONCURSO REAL"\nDOCUMENTO: Acta de Procedimiento de Flagrancia\n\nHECHOS: Personal policial acude al llamado del sistema de emergencias por un disturbio en un barrio residencial. Al llegar, observan al imputado Walter Tolaba saliendo del patio delantero de una vivienda tras haber saltado una verja de dos metros de altura. En el interior del inmueble se encontraba el propietario con un corte sangrante en el arco superciliar izquierdo.\n\nTESTIMONIOS: El propietario manifiesta que el imputado ingresó por la fuerza reclamando una deuda de dinero y lo agredió físicamente con un golpe de puño. La defensa del imputado declara en el acta de flagrancia que la puerta de la verja estaba abierta, que ingresó a buscar una herramienta de su propiedad y que reaccionó en legítima defensa tras ser atacado primero por el dueño de casa con un palo.',
    },
    {
      id: 'pen_3',
      titulo: 'Estafa Mediante Manipulación Informática',
      ref: 'JUÁREZ S/ INVESTIGACIÓN ESTAFA',
      texto:
        'PROCESO: "INVESTIGACIÓN S/ ESTAFA INFORMÁTICA (DENUNCIANTE: JUÁREZ, Silvia)"\nDOCUMENTO: Denuncia Penal e Informe de la Unidad de Ciberdelitos\n\nHECHOS: La Sra. Silvia Juárez denuncia que el día 5 de mayo de 2026 constató el vaciamiento de su cuenta sueldo del banco local a través de cuatro transferencias consecutivas no autorizadas hacia una cuenta de una fintech (Ualá), por un monto total de $950.000. Refiere no haber compartido sus claves ni haber perdido su tarjeta de débito.\n\nINFORME TÉCNICO INFORMÁTICO: La unidad especializada detecta que la víctima fue objeto de un ataque de Phishing mediante un correo electrónico falso que simulaba ser del banco, donde se le solicitaba "actualizar datos de seguridad por movimientos sospechosos". El informe identifica las direcciones IP de origen de las transferencias localizadas en otra provincia y los datos del titular de la cuenta "mula" donde impactaron los fondos.',
    },
  ],
};

const NOTEBOOK_PROMPT = `Actúa como un experto analista jurídico y asesor de despacho judicial. Basándote única y exclusivamente en el documento de origen provisto en esta fuente, realiza un análisis riguroso y extrae la siguiente información estructurada de manera clara y precisa:

1. CARÁTULA Y FUERO: Identifica las partes involucradas (Actor/Demandado/Imputado) y el fuero correspondiente.
2. NÚCLEO DEL CONFLICTO: Describe en un párrafo breve cuál es el problema central o hecho fáctico que originó el litigio.
3. PLATAFORMA FÁCTICA DE CADA PARTE: Arg y pretensiones de Actora/Fiscalía y defensas de Demandada.
4. MAPA DE EVIDENCIAS: Detalla los elementos de prueba mencionados.
5. PUNTOS CONTROVERTIDOS CRUCIALES: Identifica las discrepancias exactas.
6. ALERTA DE COMPLEJIDAD: Vulnerabilidades o tecnicismos especiales.`;

// ============================================================================
// 2. COMPONENTE PRINCIPAL DE LA APLICACIÓN
// ============================================================================
export default function App() {
  // Carga automática de estilos Tailwind sin errores
  React.useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.tailwindcss.com';
    document.head.appendChild(script);
  }, []);
  // Estados de Sesión y Seguimiento
  const [usuario, setUsuario] = useState(null);
  const [inputNombre, setInputNombre] = useState('');
  const [inputApellido, setInputApellido] = useState('');
  const [historialProgreso, setHistorialProgreso] = useState({
    login: false,
    fueroSeleccionado: null,
    casoSeleccionado: null,
    notebookCopiado: false,
    devolucionPegada: false,
    productoElegido: null,
    productoFinalPegado: false,
  });

  // Estados de Navegación y Flujo de Trabajo
  const [pasoActual, setPasoActual] = useState('instancia1');
  const [fueroActivo, setFueroActivo] = useState('familia');
  const [casoActivo, setCasoActivo] = useState(null);
  const [textoCasoPropio, setTextoCasoPropio] = useState('');
  const [devolucionNotebook, setDevolucionNotebook] = useState('');
  const [tipoProductoFinal, setTipoProductoFinal] = useState(null);
  const [productoRedactadoFinal, setProductoRedactadoFinal] = useState('');

  // Estados de Respuestas de las IA (Simuladas en Frontend)
  const [respuestasIA, setRespuestasIA] = useState({
    chatgpt: '',
    claude: '',
    gemini: '',
  });
  const [procesandoIAs, setProcesandoIAs] = useState(false);

  // Estado del Chatbot "Marce"
  const [marceOpen, setMarceOpen] = useState(false);
  const [marceMensajes, setMarceMensajes] = useState([
    {
      emisor: 'marce',
      texto:
        '¡Hola! Soy Marce, tu tutor de IA. Ingresa tus datos a la izquierda para empezar nuestro entrenamiento en el despacho judicial.',
    },
  ]);
  const [inputMarce, setInputMarce] = useState('');

  // Manejo del Login de Alumnos
  const handleLogin = (e) => {
    e.preventDefault();
    if (!inputNombre.trim() || !inputApellido.trim()) return;
    const datosUser = {
      nombre: inputNombre,
      apellido: inputApellido,
      loginTime: new Date().toLocaleTimeString(),
    };
    setUsuario(datosUser);

    const nuevoProgreso = { ...historialProgreso, login: true };
    setHistorialProgreso(nuevoProgreso);
    localStorage.setItem(
      `progreso_${inputNombre}_${inputApellido}`,
      JSON.stringify(nuevoProgreso)
    );

    enviarMensajeMarce(
      `¡Espectacular tenerte acá, ${inputNombre}! Ya estás registrado en el sistema de seguimiento judicial. Elige una modalidad de trabajo en la pantalla central para arrancar.`
    );
  };

  // Guardado de Progreso Centralizado
  const actualizarProgreso = (campo, valor) => {
    const nuevoProgreso = { ...historialProgreso, [campo]: valor };
    setHistorialProgreso(nuevoProgreso);
    if (usuario) {
      localStorage.setItem(
        `progreso_${usuario.nombre}_${usuario.apellido}`,
        JSON.stringify(nuevoProgreso)
      );
    }
  };

  // Lógica del Tutor Virtual "Marce"
  const enviarMensajeMarce = (textoTutor) => {
    setMarceMensajes((prev) => [
      ...prev,
      { emisor: 'marce', texto: textoTutor },
    ]);
  };

  const handleMandarMensajeAlumno = (e) => {
    e.preventDefault();
    if (!inputMarce.trim()) return;
    const msg = inputMarce;
    setMarceMensajes((prev) => [...prev, { emisor: 'alumno', texto: msg }]);
    setInputMarce('');

    // Respuestas inteligentes y contextuales de Marce
    setTimeout(() => {
      let respuestaMarce =
        'Entendido. Recuerda seguir el orden de las pestañas superiores para completar el taller de IA.';
      if (msg.toLowerCase().includes('notebooklm')) {
        respuestaMarce =
          'NotebookLM es clave. Asegúrate de copiar el prompt profesional que te diseñé, pegarlo en la libreta web de Google con tu caso descargado y luego traerme su análisis.';
      } else if (
        msg.toLowerCase().includes('sentencia') ||
        msg.toLowerCase().includes('demanda')
      ) {
        respuestaMarce =
          'Para redactar esos productos interactivos, primero necesito que pegues la devolución de NotebookLM en la pestaña correspondiente.';
      } else if (usuario) {
        respuestaMarce = `¡Vamos bien, ${usuario.nombre}! Podés ver qué pasos te faltan completando los bloques de color en el panel izquierdo de 'Tu Rendimiento'.`;
      }
      enviarMensajeMarce(respuestaMarce);
    }, 800);
  };

  // Simulación del Procesamiento de Respuestas de Modelos Competidores (ChatGPT, Claude, Gemini)
  const ejecutarProcesamientoModelos = (tipo) => {
    setProcesandoIAs(true);
    setTipoProductoFinal(tipo);
    actualizarProgreso('productoElegido', tipo);

    setTimeout(() => {
      let plantillaRespuesta = { chatgpt: '', claude: '', gemini: '' };
      const tituloCaso = casoActivo
        ? casoActivo.titulo
        : 'Caso Propio Anonimizado';

      if (tipo === 'contestacion') {
        plantillaRespuesta = {
          chatgpt: `[ChatGPT - ESTRUCTURADO Y DIRECTO]\n\nCONTESTA DEMANDA RESPECTO A: ${tituloCaso}\n\nSeñor Juez:\n1. Niego formalmente cada hecho de la demanda que no sea expresamente reconocido.\n2. La realidad fáctica difiere sustancialmente de la acción promovida...\n3. Ofrece prueba informativa y documental en base a tablas estructuradas de plazos legales.`,
          claude: `[Claude 3.5 Sonnet - FORMALISMO Y RIGOR FILOLÓGICO JURÍDICO]\n\nEXORDIO: CONTESTA ACCIÓN LEGAL EN TIEMPO Y FORMA\n\nExcelentísimo Tribunal:\nQue vengo por la presente a ejercer el derecho constitucional de defensa, solicitando el rechazo absoluto de las pretensiones de la contraparte por carecer de sustento normativo sustancial...\nDesarrollo analítico pormenorizado del estándar dogmático aplicable...`,
          gemini: `[Gemini - ANALÍTICO Y EXPANSIVO]\n\nCONTESTACIÓN COMPLETA DE TRÁMITE JUDICIAL\n\nSe responde demanda analizando la trazabilidad integral de los hechos. Se destaca inconsistencia en los puntos de prueba presentados originalmente. Se adjunta diseño metodológico de la contra-prueba informativa a librarse de forma inmediata.`,
        };
      } else if (tipo === 'sentencia') {
        plantillaRespuesta = {
          chatgpt: `[ChatGPT]\n\nSENTENCIA DEFINITIVA\n\nVISTOS: Los autos del caso...\nCONSIDERANDOS: Evaluados los hechos bajo las reglas de la sana crítica, se encuentra probada la materialidad del reclamo...\nFALLO: Haciendo lugar a la demanda interpuesta, con costas a la vencida.`,
          claude: `[Claude 3.5 Sonnet]\n\nAUTOS Y VISTOS: Para resolver estos obrados...\nCONSIDERANDO: Que adentrándonos en el nudo gordiano del litigio, corresponde meritar si la conducta se encuadra en los presupuestos procesales objetivos. La hermenéutica jurisprudencial pacífica determina...\nFALLO: Administrando justicia en nombre del Poder Judicial, Resuelvo...`,
          gemini: `[Gemini]\n\nRESOLUCIÓN JUDICIAL DEFINITIVA\n\nAnalizados los elementos con conectores contextuales masivos. Se dictamina la resolución del caso ponderando de manera equitativa cada prueba e informe del equipo interdisciplinario. Fállase confirmando las medidas protectoras solicitadas.`,
        };
      } else {
        plantillaRespuesta = {
          chatgpt: `[ChatGPT]\n\nPROYECTO DE REFORMA PROCESAL REGLAMENTARIA\n\nArtículo 1.- Objeto. Optimizar los plazos del fuero...\nArtículo 2.- Implementación de audiencias simplificadas interconectadas.`,
          claude: `[Claude 3.5 Sonnet]\n\nPROYECTO DE NORMATIVA REGULATORIA INTEGRAL\n\nEXPOSICIÓN DE MOTIVOS: Atendiendo a la imperiosa necesidad de adecuar los resortes adjetivos a la tutela judicial efectiva...\nARTICULADO: Establécese el nuevo régimen procedimental aplicable a las controversias de gestión interna...`,
          gemini: `[Gemini]\n\nLEY MARCO DE MODERNIZACIÓN DE PROCESOS\n\nEstructura normativa para la digitalización y gestión de contingencias en audiencias complejas. Disposiciones transitorias y operativas inmediatas.`,
        };
      }

      setRespuestasIA(plantillaRespuesta);
      setProcesandoIAs(false);
      enviarMensajeMarce(
        `¡Listo! Las tres Inteligencias Artificiales terminaron la tarea. Mira las diferencias en el panel de columnas de abajo. Copia la que mejor se adapte a tu criterio y pégala en la entrega final.`
      );
    }, 1500);
  };

  // Login de seguridad inicial bloqueante
  if (!usuario) {
    return (
      <div
        className="min-h-screen bg-slate-900 flex items-center justify-center p-4"
        style={{ fontFamily: 'sans-serif' }}
      >
        <div className="bg-slate-800 p-8 rounded-xl shadow-2xl border border-slate-700 w-full max-w-md">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg text-2xl">
              ⚖️
            </div>
            <h1 className="text-2xl font-bold text-white">
              ABC de IA en la Gestión Judicial
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Plataforma Avanzada de Capacitación Práctica
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                Nombre del Alumno
              </label>
              <input
                type="text"
                required
                value={inputNombre}
                onChange={(e) => setInputNombre(e.target.value)}
                placeholder="Ej: Marcelo Luis"
                className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                Apellido del Alumno
              </label>
              <input
                type="text"
                required
                value={inputApellido}
                onChange={(e) => setInputApellido(e.target.value)}
                placeholder="Ej: Ramón Velasco"
                className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold p-3 rounded transition-colors mt-2 shadow-md"
            >
              Ingresar al Entorno de Trabajo →
            </button>
          </form>
          <div className="text-center mt-6 pt-4 border-t border-slate-700/50">
            <p className="text-xs text-slate-500">
              Despacho Digital Protegido • Entorno Local para Netlify
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-slate-950 text-slate-100 flex flex-col"
      style={{ fontFamily: 'sans-serif' }}
    >
      {/* HEADER DE LA PLATAFORMA */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 flex flex-wrap justify-between items-center gap-4 shadow-md">
        <div className="flex items-center gap-3">
          <span className="text-xl">🗃️</span>
          <div>
            <h1 className="font-bold text-lg text-white">
              ABC de IA en la Gestión Judicial
            </h1>
            <p className="text-xs text-slate-400">
              Capacitación Activa y Laboratorio Comparado de Modelos
            </p>
          </div>
        </div>

        {/* Identificador del Alumno Logeado */}
        <div className="flex items-center gap-2 bg-slate-950 px-4 py-1.5 rounded-full border border-blue-900/50">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-xs text-slate-300 font-medium">
            Alumno:{' '}
            <strong className="text-white">
              {usuario.apellido}, {usuario.nombre}
            </strong>
          </span>
        </div>
      </header>

      {/* CUERPO CENTRAL DE LA APP (Doble Columna: Rendimiento + Entorno Operativo) */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* PANEL IZQUIERDO: SEGUIMIENTO EN TIEMPO REAL DEL RENDIMIENTO */}
        <aside className="w-full md:w-64 bg-slate-900/60 p-4 border-r border-slate-800/80 flex flex-col gap-4">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              📊 Tu Rendimiento Real
            </h2>
            <div className="space-y-2 text-xs">
              <div
                className={`p-2.5 rounded border ${
                  historialProgreso.login
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex justify-between font-medium">
                  <span>✓ Acceso Seguro</span>
                  <span className="text-[10px]">OK</span>
                </div>
                <p className="text-[10px] text-slate-400/80 mt-0.5">
                  Ingreso: {usuario.loginTime}
                </p>
              </div>

              <div
                className={`p-2.5 rounded border ${
                  historialProgreso.casoSeleccionado
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex justify-between font-medium">
                  <span>📂 Selección de Caso</span>
                  <span>
                    {historialProgreso.casoSeleccionado ? 'Listo' : 'Falta'}
                  </span>
                </div>
                {historialProgreso.fueroSeleccionado && (
                  <p className="text-[10px] text-slate-400/80 mt-0.5">
                    Fuero: {historialProgreso.fueroSeleccionado.toUpperCase()}
                  </p>
                )}
              </div>

              <div
                className={`p-2.5 rounded border ${
                  historialProgreso.notebookCopiado
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex justify-between font-medium">
                  <span>📋 Extracción NotebookLM</span>
                  <span>
                    {historialProgreso.notebookCopiado ? 'Copiado' : 'Falta'}
                  </span>
                </div>
              </div>

              <div
                className={`p-2.5 rounded border ${
                  historialProgreso.devolucionPegada
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex justify-between font-medium">
                  <span>📥 Análisis Incorporado</span>
                  <span>
                    {historialProgreso.devolucionPegada ? 'Cargado' : 'Falta'}
                  </span>
                </div>
              </div>

              <div
                className={`p-2.5 rounded border ${
                  historialProgreso.productoFinalPegado
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex justify-between font-medium">
                  <span>🏆 Entrega de Producto</span>
                  <span>
                    {historialProgreso.productoFinalPegado
                      ? 'Entregado'
                      : 'Falta'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Banner de Ayuda Directa */}
          <div className="mt-auto bg-blue-950/30 border border-blue-900/50 rounded-lg p-3 text-xs">
            <p className="text-blue-300 font-semibold mb-1">
              💡 Tips de Simulación
            </p>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Esta app emula de forma segura el comportamiento de los modelos.
              Al avanzar, tu progreso se registra localmente bajo tu identidad.
            </p>
          </div>
        </aside>

        {/* CONTENEDOR DE ESPACIO DE TRABAJO DINÁMICO */}
        <main className="flex-1 p-6 flex flex-col gap-6">
          {/* BARRA DE NAVEGACIÓN INTERNA POR ETAPAS */}
          <nav className="flex flex-wrap border-b border-slate-800 gap-1 text-sm">
            <button
              onClick={() => setPasoActual('instancia1')}
              className={`px-4 py-2.5 font-medium border-b-2 transition-colors ${
                pasoActual === 'instancia1'
                  ? 'border-blue-500 text-white bg-slate-900'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Paso 1: Elección de Caso
            </button>
            <button
              disabled={!historialProgreso.casoSeleccionado}
              onClick={() => setPasoActual('instancia2_notebook')}
              className={`px-4 py-2.5 font-medium border-b-2 transition-colors ${
                pasoActual === 'instancia2_notebook'
                  ? 'border-blue-500 text-white bg-slate-900'
                  : 'border-transparent text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed'
              }`}
            >
              Paso 2: Laboratorio NotebookLM
            </button>
            <button
              disabled={!historialProgreso.devolucionPegada}
              onClick={() => setPasoActual('instancia3_redaccion')}
              className={`px-4 py-2.5 font-medium border-b-2 transition-colors ${
                pasoActual === 'instancia3_redaccion'
                  ? 'border-blue-500 text-white bg-slate-900'
                  : 'border-transparent text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed'
              }`}
            >
              Paso 3: Redacción Competitiva (IAs)
            </button>
            <button
              disabled={!tipoProductoFinal}
              onClick={() => setPasoActual('instancia4_entrega')}
              className={`px-4 py-2.5 font-medium border-b-2 transition-colors ${
                pasoActual === 'instancia4_entrega'
                  ? 'border-blue-500 text-white bg-slate-900'
                  : 'border-transparent text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed'
              }`}
            >
              Paso 4: Entrega Final
            </button>
          </nav>

          {/* CONTENIDO OPERATIVO DE CADA ETAPA */}
          <div className="flex-1">
            {/* INSTANCIA 1: ELECCIÓN DE CASO */}
            {pasoActual === 'instancia1' && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-white">
                  ¿Con qué material vas a trabajar en este módulo?
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Tarjeta 1: Caso Propio */}
                  <div className="bg-slate-900 p-5 rounded-lg border border-slate-800 hover:border-blue-900 transition-all flex flex-col justify-between">
                    <div>
                      <div className="text-xl mb-2">🗂️</div>
                      <h3 className="font-bold text-white mb-1">
                        Traigo mi propio caso
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed mb-4">
                        Trabajás con tu material real de tu juzgado. Acuérdate
                        de quitar datos filiatorios sensibles.
                      </p>
                      <textarea
                        placeholder="Pegá los hechos crudos de tu expediente acá..."
                        value={textoCasoPropio}
                        onChange={(e) => {
                          setTextoCasoPropio(e.target.value);
                          setCasoActivo(null);
                        }}
                        className="w-full bg-slate-950 border border-slate-800 text-xs p-2 rounded h-28 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    {textoCasoPropio.trim().length > 20 && (
                      <button
                        onClick={() => {
                          actualizarProgreso('casoSeleccionado', 'Caso Propio');
                          actualizarProgreso('fueroSeleccionado', 'Propio');
                          setPasoActual('instancia2_notebook');
                          enviarMensajeMarce(
                            'Excelente, cargaste tu caso propio. Ahora pasemos a la pestaña de NotebookLM para destilar la información de forma limpia.'
                          );
                        }}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-xs font-bold p-2 rounded mt-3 text-white transition-colors"
                      >
                        Confirmar Mi Caso e Ir al Paso 2 →
                      </button>
                    )}
                  </div>

                  {/* Tarjeta 2: Caso de Ejemplo Ficticio */}
                  <div className="bg-slate-900 p-5 rounded-lg border border-blue-900/40 bg-gradient-to-b from-slate-900 to-slate-900/40 shadow-lg col-span-1 md:col-span-2">
                    <div className="text-xl mb-2">📁</div>
                    <h3 className="font-bold text-white mb-1">
                      Usar un caso de ejemplo listo
                    </h3>
                    <p className="text-xs text-slate-400 mb-4">
                      Selecciona el fuero de interés y haz clic en cualquiera de
                      los expedientes simulados.
                    </p>

                    {/* Selectores de Fuero */}
                    <div className="flex bg-slate-950 p-1 rounded border border-slate-800 text-xs gap-1 mb-4">
                      {['familia', 'civil', 'laboral', 'pen'].map((f) => (
                        <button
                          key={f}
                          onClick={() => setFueroActivo(f)}
                          className={`flex-1 py-1.5 font-bold rounded capitalize transition-all ${
                            fueroActivo === f
                              ? 'bg-blue-600 text-white'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {f === 'pen' ? 'Penal' : f}
                        </button>
                      ))}
                    </div>

                    {/* Lista de Casos según Fuero seleccionado */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {CASOS_DATA[fueroActivo]?.map((caso) => (
                        <div
                          key={caso.id}
                          onClick={() => {
                            setCasoActivo(caso);
                            setTextoCasoPropio('');
                            actualizarProgreso('casoSeleccionado', caso.titulo);
                            actualizarProgreso(
                              'fueroSeleccionado',
                              fueroActivo
                            );
                            setPasoActual('instancia2_notebook');
                            enviarMensajeMarce(
                              `Elegiste el caso: "${caso.titulo}". Fijate que abajo ya tenés habilitado el Paso 2 para mandarlo a análisis estructurado.`
                            );
                          }}
                          className={`p-3 rounded border text-left cursor-pointer transition-all ${
                            casoActivo?.id === caso.id
                              ? 'bg-blue-950/40 border-blue-500'
                              : 'bg-slate-950 border-slate-800 hover:bg-slate-900'
                          }`}
                        >
                          <div className="text-[10px] uppercase font-bold text-blue-400 mb-1">
                            {caso.ref}
                          </div>
                          <h4 className="text-xs font-bold text-white line-clamp-2">
                            {caso.titulo}
                          </h4>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Opción 3: Verificar una cita */}
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">🔍</span>
                    <h3 className="font-bold text-xs uppercase tracking-wider text-slate-300">
                      Ejercicio Corto: Verificar una cita alucinada
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    ¿Una IA te dio un fallo jurisprudencial en un borrador? No
                    te fíes. Copia la cita, contrástala con el motor del Sistema
                    Argentino de Informática Jurídica (SAIJ) o el buscador de la
                    Corte de tu provincia antes de convalidar el proveído.
                  </p>
                </div>
              </div>
            )}

            {/* INSTANCIA 2: LABORATORIO NOTEBOOKLM */}
            {pasoActual === 'instancia2_notebook' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
                  <h2 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
                    <span>⚡</span> Destilación en Contexto Cerrado con
                    NotebookLM
                  </h2>
                  <p className="text-xs text-slate-400">
                    Evitaremos alucinaciones procesales extrayendo la plataforma
                    fáctica limpia del caso antes de redactar.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Bloque Izquierdo: El Texto Elegido + Botón de descarga */}
                  <div className="bg-slate-900 p-4 rounded border border-slate-800 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Texto del Caso de Trabajo
                      </h3>
                      <div className="bg-slate-950 p-3 rounded text-xs h-64 overflow-y-auto font-mono text-slate-300 whitespace-pre-wrap border border-slate-800">
                        {casoActivo ? casoActivo.texto : textoCasoPropio}
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-slate-400 bg-slate-950 p-2 rounded flex justify-between items-center">
                      <span>
                        Paso 1: Guarda este texto en un archivo local.
                      </span>
                      <button
                        onClick={() => {
                          const element = document.createElement('a');
                          const file = new Blob(
                            [casoActivo ? casoActivo.texto : textoCasoPropio],
                            { type: 'text/plain' }
                          );
                          element.href = URL.createObjectURL(file);
                          element.download = 'caso-ejercicio-judicial.txt';
                          document.body.appendChild(element);
                          element.click();
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-2 py-1 rounded font-bold transition-colors"
                      >
                        📥 Descargar .TXT
                      </button>
                    </div>
                  </div>

                  {/* Bloque Derecho: Instrucciones e inyección de Prompt */}
                  <div className="bg-slate-900 p-4 rounded border border-slate-800 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">
                        Paso 2: Prompt Profesional de Extracción
                      </h3>
                      <p className="text-xs text-slate-400 mb-2 leading-relaxed">
                        Copia este prompt estructurado, abre{' '}
                        <a
                          href="https://notebooklm.google.com/"
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-400 underline font-bold"
                        >
                          NotebookLM
                        </a>
                        , sube el archivo anterior como fuente y pégalo en el
                        chat de la libreta.
                      </p>
                      <div className="bg-slate-950 p-3 rounded text-xs h-48 overflow-y-auto font-mono text-slate-400 border border-slate-800 select-all">
                        {NOTEBOOK_PROMPT}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(NOTEBOOK_PROMPT);
                        actualizarProgreso('notebookCopiado', true);
                        enviarMensajeMarce(
                          '¡Prompt copiado al portapapeles! Pegalo en el chat de NotebookLM. Una vez que te dé el esquema, copialo, volvé para acá y pegalo en la caja que apareció abajo de todo.'
                        );
                      }}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs p-2.5 rounded mt-3 transition-colors"
                    >
                      📋 Copiar Prompt Profesional
                    </button>
                  </div>
                </div>

                {/* VENTANA DE RETORNO: Pegar la devolución de NotebookLM */}
                {historialProgreso.notebookCopiado && (
                  <div className="bg-slate-900 p-4 rounded-lg border border-blue-900/60 shadow-lg mt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-2 flex items-center gap-1.5">
                      <span>📥</span> Ventana de Devolución: Volcar Análisis de
                      NotebookLM
                    </h3>
                    <textarea
                      placeholder="Pegá de forma íntegra el resultado estructurado que te arrojó el chat de NotebookLM aquí..."
                      value={devolucionNotebook}
                      onChange={(e) => {
                        setDevolucionNotebook(e.target.value);
                        if (e.target.value.trim().length > 30) {
                          actualizarProgreso('devolucionPegada', true);
                        }
                      }}
                      className="w-full bg-slate-950 border border-slate-800 text-xs p-3 rounded h-32 text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
                    />
                    {historialProgreso.devolucionPegada && (
                      <div className="flex justify-end mt-2">
                        <button
                          onClick={() => setPasoActual('instancia3_redaccion')}
                          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded transition-colors shadow"
                        >
                          Avanzar a Redacción Competitiva (Paso 3) →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* INSTANCIA 3: REDACCIÓN COMPETITIVA (IAs COMPARTIENDO TRABAJO) */}
            {pasoActual === 'instancia3_redaccion' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
                  <h2 className="text-lg font-bold text-white mb-1">
                    Paso 3: Matriz de Redacción en Paralelo
                  </h2>
                  <p className="text-xs text-slate-400">
                    Inyectaremos el análisis refinado de NotebookLM a los tres
                    motores principales del mercado para comparar la calidad
                    jurídica del resultado.
                  </p>
                </div>

                {/* Botones de Selección de Destino del Documento */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => ejecutarProcesamientoModelos('contestacion')}
                    className={`p-3 rounded font-bold text-xs border text-center transition-all ${
                      tipoProductoFinal === 'contestacion'
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    ✍️ Redactar Contestación de Demanda
                  </button>
                  <button
                    onClick={() => ejecutarProcesamientoModelos('sentencia')}
                    className={`p-3 rounded font-bold text-xs border text-center transition-all ${
                      tipoProductoFinal === 'sentencia'
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    ⚖️ Redactar Proyecto de Sentencia
                  </button>
                  <button
                    onClick={() => ejecutarProcesamientoModelos('proyecto_ley')}
                    className={`p-3 rounded font-bold text-xs border text-center transition-all ${
                      tipoProductoFinal === 'proyecto_ley'
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    📜 Redactar Proyecto de Ley / Reglamento
                  </button>
                </div>

                {/* MATRIZ DE TRES COLUMNAS EN PARALELO */}
                {procesandoIAs ? (
                  <div className="p-12 text-center text-slate-400 text-xs bg-slate-900 rounded border border-slate-800 animate-pulse">
                    ⚖️ Procesando prompts simultáneamente en ChatGPT, Claude y
                    Gemini... Por favor espere.
                  </div>
                ) : (
                  tipoProductoFinal && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Columna ChatGPT */}
                        <div className="bg-slate-900 rounded border border-slate-800 flex flex-col">
                          <div className="bg-slate-950 p-2 border-b border-slate-800 flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-300">
                              🤖 ChatGPT (OpenAI)
                            </span>
                            <span className="text-[10px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded">
                              Rápido
                            </span>
                          </div>
                          <textarea
                            readOnly
                            value={respuestasIA.chatgpt}
                            className="w-full p-3 bg-slate-900/40 text-slate-300 text-xs font-mono h-72 focus:outline-none resize-none"
                          />
                        </div>

                        {/* Columna Claude */}
                        <div className="bg-slate-900 rounded border border-slate-800 flex flex-col">
                          <div className="bg-slate-950 p-2 border-b border-slate-800 flex items-center justify-between text-xs">
                            <span className="font-bold text-orange-300">
                              🎭 Claude (Anthropic)
                            </span>
                            <span className="text-[10px] bg-blue-950 text-blue-400 px-1.5 py-0.5 rounded">
                              Formal
                            </span>
                          </div>
                          <textarea
                            readOnly
                            value={respuestasIA.claude}
                            className="w-full p-3 bg-slate-900/40 text-slate-300 text-xs font-mono h-72 focus:outline-none resize-none"
                          />
                        </div>

                        {/* Columna Gemini */}
                        <div className="bg-slate-900 rounded border border-slate-800 flex flex-col">
                          <div className="bg-slate-950 p-2 border-b border-slate-800 flex items-center justify-between text-xs">
                            <span className="font-bold text-blue-300">
                              ✨ Gemini (Google)
                            </span>
                            <span className="text-[10px] bg-purple-950 text-purple-400 px-1.5 py-0.5 rounded">
                              Contexto Amplio
                            </span>
                          </div>
                          <textarea
                            readOnly
                            value={respuestasIA.gemini}
                            className="w-full p-3 bg-slate-900/40 text-slate-300 text-xs font-mono h-72 focus:outline-none resize-none"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button
                          onClick={() => setPasoActual('instancia4_entrega')}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-2.5 rounded transition-colors"
                        >
                          Pasar a la Ventana de Entrega Final →
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}

            {/* INSTANCIA 4: ENTREGA Y CORRECCIÓN FINAL HUMANA */}
            {pasoActual === 'instancia4_entrega' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
                  <h2 className="text-lg font-bold text-white mb-1">
                    Paso 4: Consolidación del Criterio Humano
                  </h2>
                  <p className="text-xs text-slate-400">
                    Elige la respuesta de la IA que consideres mejor redactada,
                    aplícale las modificaciones de tu propio análisis crítico y
                    pégala para finalizar el módulo de capacitación.
                  </p>
                </div>

                <div className="bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    📥 Producto Final Pulido (Filtro Humano Obligatorio)
                  </label>
                  <textarea
                    placeholder="Pegá acá la versión definitiva con tus propios cambios y correcciones de estilo o de derecho local..."
                    value={productoRedactadoFinal}
                    onChange={(e) => {
                      setProductoRedactadoFinal(e.target.value);
                      if (e.target.value.trim().length > 40) {
                        actualizarProgreso('productoFinalPegado', true);
                      }
                    }}
                    className="w-full bg-slate-950 border border-slate-800 text-xs p-4 rounded h-64 text-slate-100 font-mono focus:outline-none focus:border-emerald-500"
                  />

                  {historialProgreso.productoFinalPegado && (
                    <div className="bg-emerald-950/30 border border-emerald-800 p-4 rounded text-center text-xs text-emerald-400 font-medium">
                      🎉 ¡Felicidades, {usuario.nombre}! El producto procesado
                      fue guardado en tu panel de rendimiento. El taller
                      práctico concluyó con éxito en forma real.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* ============================================================================
          3. TUTOR VIRTUAL FLOATING CHAT: "MARCE"
         ============================================================================ */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
        {/* Ventana Desplegable del Chat */}
        {marceOpen && (
          <div className="w-80 h-96 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl mb-2 flex flex-col overflow-hidden animate-slideUp">
            {/* Header del Chat */}
            <div className="bg-gradient-to-r from-blue-700 to-slate-900 p-3 flex items-center gap-2 border-b border-slate-800">
              <div className="w-7 h-7 rounded-full bg-slate-900 border border-blue-400 flex items-center justify-center text-sm shadow">
                🤖
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Tutor Marce</h4>
                <p className="text-[10px] text-blue-300">
                  Asistente Técnico Judicial
                </p>
              </div>
              <button
                onClick={() => setMarceOpen(false)}
                className="ml-auto text-xs text-slate-400 hover:text-white px-1"
              >
                ✕
              </button>
            </div>

            {/* Caja de Mensajes del Historial */}
            <div className="flex-1 p-3 overflow-y-auto space-y-2 text-xs flex flex-col">
              {marceMensajes.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] p-2.5 rounded-lg text-xs leading-normal ${
                    m.emisor === 'marce'
                      ? 'bg-slate-800 text-slate-200 self-start border border-slate-700/60'
                      : 'bg-blue-600 text-white self-end'
                  }`}
                >
                  {m.texto}
                </div>
              ))}
            </div>

            {/* Formulario de Entrada */}
            <form
              onSubmit={handleMandarMensajeAlumno}
              className="p-2 border-t border-slate-800 bg-slate-950 flex gap-1.5"
            >
              <input
                type="text"
                value={inputMarce}
                onChange={(e) => setInputMarce(e.target.value)}
                placeholder="Pregúntale algo a Marce..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white font-bold text-xs px-3 py-1 rounded hover:bg-blue-500 transition-colors"
              >
                Enviar
              </button>
            </form>
          </div>
        )}

        {/* Botón Circular Gatillo (Trigger) */}
        <button
          onClick={() => setMarceOpen(!marceOpen)}
          className="w-12 h-12 bg-blue-600 hover:bg-blue-500 text-white rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-105 border border-blue-400/30 text-xl font-bold"
        >
          {marceOpen ? '✕' : '🤖'}
        </button>
      </div>
    </div>
  );
}
