// ==========================================================================
// Inducción Call Center — Jardines del Renacer (App Interactiva)
// ==========================================================================

const STORAGE_KEY = 'jdr_capacitacion_state_v1';
const CONTENT_STORAGE_KEY = 'jdr_capacitacion_content_v2';
const RESOURCES_STORAGE_KEY = 'jdr_capacitacion_resources_v1';
const AUTH_SESSION_KEY = 'jdr_trainer_auth_v1';
const TRAINER_PASSWORD = 'Formacion2026+';

const DEFAULT_QUICK_RESOURCES = [
  {
    icon: '🌐',
    title: 'Site Jardines del Renacer',
    subtitle: 'Tarifas, sedes, glosario y cláusulas',
    url: 'https://sites.google.com/view/jardines-cartera/inicio'
  },
  {
    icon: '🎡',
    title: 'Ruleta Wordwall',
    subtitle: 'Dinámica de repaso Día 2',
    url: 'https://wordwall.net/es/resource/105125932/ruleta-jardines-del-renacer'
  },
  {
    icon: '🏆',
    title: 'Kahoot Evaluativo',
    subtitle: 'Actualiza, Transforma y Conecta 2.0',
    url: 'https://create.kahoot.it/details/actualiza-transforma-y-conecta-2-0/47604274-2041-440f-9f47-d65e6ec96d6d?drawer='
  }
];

const CAMPAIGN_TIPS = {
  todas: '',
  ventas: 'Campaña Ventas: En el Día 2, el agente puede digitar su propio Plan Empleados en el aplicativo como práctica. En Día 4, enfatizar venta nueva y anexos en SFUN.',
  consolidacion: 'Campaña Consolidación: En Día 3 reforzar script de consolidación y matriz de calidad. En Día 5 realizar OJT Pasivo en piso con asesores de Consolidación.',
  cartera: 'Campaña Cartera: En Día 3 enfatizar Medios de Pago, Sedes y Rutas Cobradores en el Site. En Día 4 reforzar módulo de Pagos en Pisco y SFUN.',
  venta_cruzada: 'Campaña Venta Cruzada: Reforzar productos adicionales (Mascotas, Auxilio Económico, Repatriación) y manejo de objeciones en el Día 3.',
  recordacion: 'Campaña Recordación: Enfatizar estructura de llamada ágil, etiqueta telefónica y correcta tipificación de motivos y novedades.',
  fidelizacion: 'Campaña Fidelización: Enfatizar beneficios del contrato, servicios básicos/adicionales y escucha activa en Role Play.',
  retencion: 'Campaña Retención: Enfatizar habilidades de retención en Día 3, dominio de cláusulas/carencias y reliquidación de planes.'
};

const DAYS_DATA = [
  {
    id: 1,
    shortTitle: 'Bienvenida y Contrato',
    modality: 'Virtual',
    heroTitle: 'Día 1: Bienvenida y Bases del Producto',
    heroDesc: 'Normalización del aula, socialización participativa del contrato de prestación de servicios exequiales y asignación de cursos iniciales.',
    modules: [
      {
        id: 'd1-m1',
        icon: '👋',
        title: 'Bienvenida y Normalización del Aula',
        type: 'Relatoría Inicial',
        desc: 'Introducción a la inducción dejando claros los acuerdos, tiempos y reglas de evaluación desde el primer momento.',
        checklist: [
          { id: 'd1-c1', label: 'Presentación del formador y grupo' },
          { id: 'd1-c2', label: 'Duración total de la inducción (6 días)' },
          { id: 'd1-c3', label: 'Horarios de conexión y recesos' },
          { id: 'd1-c4', label: 'Metodología a implementar' },
          { id: 'd1-c5', label: 'Evaluaciones y ponderaciones' }
        ],
        trainerNote: 'Asegúrate de confirmar que todos los participantes tienen audio/cámara funcionales y acceso al documento del contrato.'
      },
      {
        id: 'd1-m2',
        icon: '📜',
        title: 'Contrato y Clausulado de Servicios Exequiales',
        type: 'Lectura Participativa',
        desc: 'Relatoría explicando cada término del contrato de prestación de servicios exequiales de Jardines del Renacer, apoyándose en el documento físico y el cargado en el Site.',
        checklist: [
          { id: 'd1-c6', label: 'Socialización del clausulado (Términos y condiciones)' },
          { id: 'd1-c7', label: 'Lectura participativa punto por punto con los asistentes' },
          { id: 'd1-c8', label: 'Resolución de dudas en vivo durante la lectura' }
        ],
        links: [
          { label: 'Abrir Site Jardines del Renacer', url: 'https://sites.google.com/view/jardines-cartera/inicio', primary: true }
        ],
        trainerNote: 'Invita a distintos participantes a leer cada cláusula en voz alta y pídeles que expliquen con sus propias palabras qué entendieron.'
      },
      {
        id: 'd1-m3',
        icon: '🎓',
        title: 'Asignación de Cursos Complementarios',
        type: 'Autoformación',
        desc: 'En este mismo espacio se indican los dos cursos obligatorios que deben realizar los participantes.',
        checklist: [
          { id: 'd1-c9', label: 'Curso asignado: Renacer Mascotas' },
          { id: 'd1-c10', label: 'Curso asignado: Sfun JR' }
        ]
      }
    ]
  },
  {
    id: 2,
    shortTitle: 'Reglas, Repaso y Tarifas',
    modality: 'Presencial',
    heroTitle: 'Día 2: Cultura, Reglas y Simulador de Tarifas',
    heroDesc: 'Integración presencial, normas del Call Center, documentación, evaluación dinámica de cláusulas y ejercicios prácticos de liquidación.',
    modules: [
      {
        id: 'd2-m1',
        icon: '🤝',
        title: 'Bienvenida Presencial y Metodología',
        type: 'Integración',
        desc: 'Primer encuentro presencial en sede para alinear expectativas y completar información administrativa.',
        checklist: [
          { id: 'd2-c1', label: 'Bienvenida a los asistentes' },
          { id: 'd2-c2', label: 'Presentación de los participantes' },
          { id: 'd2-c3', label: 'Revisión del Cronograma de Inducción' },
          { id: 'd2-c4', label: 'Toma de datos demográficos' }
        ]
      },
      {
        id: 'd2-m2',
        icon: '📋',
        title: 'Reglas del Call Center',
        type: 'Normativa Interna',
        desc: 'Normas que rigen dentro del Call Center para garantizar un entorno profesional y una excelente gestión.',
        rules: [
          { emoji: '⏰', title: 'Puntualidad', desc: 'Cumplimiento estricto de horarios de ingreso y breaks.' },
          { emoji: '👔', title: 'Presentación Personal', desc: 'Imagen acorde a la cultura corporativa.' },
          { emoji: '👕', title: 'Código de Vestimenta', desc: 'Uso adecuado de prendas permitidas en sede.' },
          { emoji: '🧹', title: 'Aseo del Puesto', desc: 'Mantener el puesto de trabajo limpio y organizado.' },
          { emoji: '✨', title: 'Aseo del Call', desc: 'Cuidado de áreas comunes cuando se requiera.' }
        ]
      },
      {
        id: 'd2-m3',
        icon: '📁',
        title: 'Documentos y Plan Empleados',
        type: 'Administrativo / Práctica',
        desc: 'Cierre documental de contratación y creación del plan exequial empresarial.',
        checklist: [
          { id: 'd2-c5', label: 'Recepción de certificados y documentos de contratación' },
          { id: 'd2-c6', label: 'Creación del Plan Empleados (plan exequial empresarial)' }
        ],
        trainerNote: 'Tip Ventas: Si el agente es de la campaña de Ventas, puedes programar la digitación de su Plan Empleados en el día de práctica de aplicativos, ya que se usa la misma plataforma de ventas.'
      },
      {
        id: 'd2-m4',
        icon: '🎮',
        title: 'Retroalimentación Evaluativa y Flashcards',
        type: 'Evaluación Lúdica',
        desc: 'Repaso dinámico de los términos y condiciones vistos en el Día 1 para potenciar la memoria y resolver dudas. Haz clic en cada tarjeta para repasar.',
        links: [
          { label: '🎡 Abrir Ruleta Wordwall', url: 'https://wordwall.net/es/resource/105125932/ruleta-jardines-del-renacer', primary: true },
          { label: '🏆 Abrir Kahoot 2.0', url: 'https://create.kahoot.it/details/actualiza-transforma-y-conecta-2-0/47604274-2041-440f-9f47-d65e6ec96d6d?drawer=', primary: false }
        ],
        flashcards: [
          { q: '¿Qué son los servicios básicos?', a: 'Son las coberturas esenciales incluidas en el plan exequial base (traslado, preparación, sala de velación, cofre, exequias según contrato).' },
          { q: '¿Qué son los servicios adicionales?', a: 'Coberturas opcionales que complementan el plan base, como Auxilio Económico, Repatriación, Mascotas o mejoras específicas.' },
          { q: '¿Qué es un periodo de carencia?', a: 'Tiempo de espera que debe transcurrir desde el inicio o inclusión en el plan para poder hacer uso de determinados servicios.' },
          { q: '¿Qué son los postfinales?', a: 'Servicios posteriores al destino final (como exhumación, osario, cenizario o trámites asociados según las condiciones del plan).' },
          { q: '¿Qué es una preexistencia?', a: 'Condición médica o enfermedad diagnosticada antes de la afiliación que puede afectar los tiempos de carencia o cobertura.' },
          { q: 'Tiempos de carencia clave', a: 'Verificar en el clausulado los días/meses vigentes para: Auxilio Económico, Repatriación, Mascotas y Muerte Natural.' }
        ]
      },
      {
        id: 'd2-m5',
        icon: '🧮',
        title: 'Explicación de Plan, Tarifas y Liquidación',
        type: 'Taller Práctico',
        desc: 'Manejo del simulador de tarifas teniendo en cuenta: Servicios, Cantidad de personas y Precio. Ejercicios de liquidación con y sin simulador.',
        checklist: [
          { id: 'd2-c7', label: 'Valor por persona según edad' },
          { id: 'd2-c8', label: 'Destino final' },
          { id: 'd2-c9', label: 'Servicios adicionales' },
          { id: 'd2-c10', label: 'Valor de mascotas según cantidad de beneficiarios' },
          { id: 'd2-c11', label: 'Auxilio económico y Repatriación' },
          { id: 'd2-c12', label: 'Ejercicios de liquidación con y sin simulador' }
        ],
        cases: [
          {
            title: 'Caso Práctico 1 — Liquidación Familiar + Mascota',
            prompt: 'Titular (38 años) + 3 beneficiarios (cónyuge 36, hijo 10, madre 64) + 1 mascota. Solicitan cotización con destino final estándar.',
            solution: 'Guía para validar: 1) Verificar rango de edad de cada integrante (especialmente adulto mayor de 64 años). 2) Sumar tarifa base + adicional por edad si aplica. 3) Calcular tarifa de mascota según cantidad de beneficiarios. 4) Confirmar total mensual con y sin simulador.'
          },
          {
            title: 'Caso Práctico 2 — Adicionales (Auxilio + Repatriación)',
            prompt: 'Cliente solicita plan individual con Auxilio Económico y cobertura de Repatriación.',
            solution: 'Guía para validar: 1) Tarifa base según edad del titular. 2) Sumar valor de Auxilio Económico. 3) Sumar valor de Repatriación. 4) Recordar al cliente los tiempos de carencia específicos de cada adicional.'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    shortTitle: 'Sites, Scripts y Role Play',
    modality: 'Presencial',
    heroTitle: 'Día 3: Conocimiento Comercial, Scripts y Calidad',
    heroDesc: 'Repaso de reliquidación, navegación guiada por los Sites corporativos, habilidades comerciales, scripts por campaña, matriz de calidad y Role Play.',
    modules: [
      {
        id: 'd3-m1',
        icon: '🔄',
        title: 'Retroalimentación del Proceso Anterior',
        type: 'Repaso Activo',
        desc: 'Refuerzo de conceptos críticos del Día 2 antes de avanzar a herramientas comerciales.',
        checklist: [
          { id: 'd3-c1', label: 'Ejercicios de memoria sobre Términos y Condiciones' },
          { id: 'd3-c2', label: 'Ejemplos de casos de plan para reliquidar' }
        ]
      },
      {
        id: 'd3-m2',
        icon: '🌐',
        title: 'Navegación: Site Jardines del Renacer y Renacer Mascotas',
        type: 'Tour Guiado',
        desc: 'Identificación de rutas de información y conceptos principales del producto. Marca cada pestaña a medida que el grupo navega en vivo.',
        links: [
          { label: '🌐 Abrir Site Jardines del Renacer', url: 'https://sites.google.com/view/jardines-cartera/inicio', primary: true }
        ],
        checklist: [
          { id: 'd3-s1', label: 'Inicio (Pestañas generales)' },
          { id: 'd3-s2', label: 'Servicios Funerarios' },
          { id: 'd3-s3', label: 'Servicios Exequial Mascotas' },
          { id: 'd3-s4', label: 'Repatriación' },
          { id: 'd3-s5', label: 'Cláusulas y parágrafos' },
          { id: 'd3-s6', label: 'Tarifas' },
          { id: 'd3-s7', label: 'Medios de Pago' },
          { id: 'd3-s8', label: 'Sedes a Nivel Nacional' },
          { id: 'd3-s9', label: 'Rutas Cobradores' },
          { id: 'd3-s10', label: 'Tiempos de Carencia' },
          { id: 'd3-s11', label: 'Destinos Finales' },
          { id: 'd3-s12', label: 'Glosario' },
          { id: 'd3-s13', label: 'Navegación Site Renacer Mascotas' }
        ],
        trainerNote: 'Haz preguntas relámpago de búsqueda (ej: "¿Dónde consulto las rutas de cobradores?" o "¿Cuál es la sede en X ciudad?") para validar que dominan la ruta.'
      },
      {
        id: 'd3-m3',
        icon: '📞',
        title: 'Habilidades Comerciales y Scripts por Campaña',
        type: 'Práctica Comercial',
        desc: 'Espacio de práctica de etiqueta telefónica, estructura de la llamada y entrega de scripts según campaña.',
        checklist: [
          { id: 'd3-c3', label: 'Etiqueta telefónica (saludo, tono, empatía, despedida)' },
          { id: 'd3-c4', label: 'Estructura de la llamada' },
          { id: 'd3-c5', label: 'Ejercicios de servicio al cliente, retención y comerciales' }
        ],
        tabs: [
          {
            id: 'consolidacion',
            label: 'Consolidación',
            content: '<strong>Campaña Consolidación:</strong> Entrega y lectura guiada del script de consolidación. Explicar objetivo de la campaña, puntos obligatorios de validación y resolución de dudas frecuentes.<div class="btn-row"><a class="btn-primary btn-sm" href="https://sites.google.com/view/jardines-cartera/consolidaci%C3%B3n" target="_blank" rel="noopener">📄 Abrir Script Consolidación ↗</a></div>'
          },
          {
            id: 'ventas',
            label: 'Ventas',
            content: '<strong>Campaña Ventas:</strong> Entrega del script comercial. Enfocarse en perfilamiento del cliente, presentación de beneficios, manejo de tarifas y cierre efectivo.<div class="btn-row"><a class="btn-primary btn-sm" href="https://sites.google.com/view/jardines-cartera/ventas/scrpt-ventas" target="_blank" rel="noopener">📄 Abrir Script Ventas ↗</a></div>'
          },
          {
            id: 'venta_cruzada',
            label: 'Venta Cruzada',
            content: '<strong>Campaña Venta Cruzada:</strong> Script orientado a ofrecer coberturas adicionales (Mascotas, Auxilio Económico, Repatriación) a clientes actuales.'
          },
          {
            id: 'recordacion',
            label: 'Recordación',
            content: '<strong>Campaña Recordación:</strong> Script enfocado en recordatorios oportunos, verificación de medios de pago y acompañamiento preventivo.<div class="btn-row"><a class="btn-primary btn-sm" href="https://sites.google.com/view/jardines-cartera/recordaci%C3%B3n" target="_blank" rel="noopener">📄 Abrir Script Recordación ↗</a></div>'
          },
          {
            id: 'fidelizacion',
            label: 'Fidelización',
            content: '<strong>Campaña Fidelización:</strong> Script centrado en reforzar el valor del plan, actualizar datos y fortalecer la relación con el afiliado.<div class="btn-row"><a class="btn-primary btn-sm" href="https://sites.google.com/view/jardines-cartera/fidelizaci%C3%B3n" target="_blank" rel="noopener">📄 Abrir Script Fidelización ↗</a></div>'
          },
          {
            id: 'fidelizacion_posventa',
            label: 'Fidelización Posventa',
            content: '<strong>Campaña Fidelización Posventa:</strong> Seguimiento posterior a la venta o servicio, validación de satisfacción y acompañamiento continuo al afiliado.<div class="btn-row"><a class="btn-primary btn-sm" href="https://sites.google.com/view/jardines-cartera/fidelizaci%C3%B3n-posventa" target="_blank" rel="noopener">📄 Abrir Script Fidelización Posventa ↗</a></div>'
          },
          {
            id: 'retencion',
            label: 'Retención',
            content: '<strong>Campaña Retención:</strong> Script especializado en escucha activa, sondeo de motivos de retiro, argumentos de valor y alternativas de permanencia.<div class="btn-row"><a class="btn-primary btn-sm" href="https://sites.google.com/view/jardines-cartera/fidelizaci%C3%B3n/script-retenci%C3%B3n" target="_blank" rel="noopener">📄 Abrir Script Retención ↗</a></div>'
          }
        ]
      },
      {
        id: 'd3-m4',
        icon: '🎧',
        title: 'Matriz de Calidad y Role Play',
        type: 'Simulación',
        desc: 'Revisión de criterios evaluativos de calidad, escucha de llamadas reales y primera práctica completa de llamada.',
        checklist: [
          { id: 'd3-c6', label: 'Explicación de la Matriz de Calidad por campaña' },
          { id: 'd3-c7', label: 'Escucha de llamadas reales (identificar aciertos y oportunidades de mejora)' },
          { id: 'd3-c8', label: 'Práctica Role Play: llamada completa con etiqueta telefónica y script' }
        ],
        trainerNote: 'Usa el Cronómetro Role Play de la barra lateral (3 o 5 min) para mantener las simulaciones ágiles y dar feedback inmediato.'
      }
    ]
  },
  {
    id: 4,
    shortTitle: 'Tipificación y Aplicativos',
    modality: 'Presencial',
    heroTitle: 'Día 4: Tipificación, Aplicativos y Role Play Integral',
    heroDesc: 'Dominio de novedades y tipificación, manejo práctico de Dyalogo, Pisco y SFUN, y simulación completa integrando guion + aplicativo.',
    modules: [
      {
        id: 'd4-m1',
        icon: '🏷️',
        title: 'Novedades y Tipificación',
        type: 'Casuística',
        desc: 'Explicación de la tabla de tipificación según campaña, diferenciando claramente Motivo, Gestión y Novedad (anotación).',
        checklist: [
          { id: 'd4-c1', label: 'Explicación de la tabla de tipificación por campaña' },
          { id: 'd4-c2', label: 'Diferencia entre Motivo, Tipo de Gestión y Novedad (anotación)' },
          { id: 'd4-c3', label: 'Ejercicios casuísticos de tipificación según llamada' }
        ],
        cases: [
          {
            title: 'Caso de Tipificación 1 — Cliente solicita cambio de medio de pago',
            prompt: 'El titular llama para informar que desea cambiar su recaudo de cobrador a débito/PSE y deja nuevo número de celular.',
            solution: 'Validar en tabla de campaña: 1) Motivo: Actualización / Cambio medio de pago. 2) Gestión: Actualización exitosa / Solicitud radicada. 3) Novedad (anotación): Redactar de forma clara el medio anterior, el nuevo medio y el teléfono actualizado.'
          },
          {
            title: 'Caso de Tipificación 2 — Cliente no contesta / Buzón',
            prompt: 'Se realiza llamada saliente de campaña y entra directamente a buzón de voz.',
            solution: 'Validar en tabla de campaña: 1) Motivo: Contacto fallido / No contesta. 2) Gestión: Buzón de voz / Reprogramar llamada. 3) Novedad: Registrar fecha, hora y número marcado.'
          }
        ]
      },
      {
        id: 'd4-m2',
        icon: '💻',
        title: 'Aplicativos Operativos: Dyalogo, Pisco y SFUN',
        type: 'Práctica en Sistema',
        desc: 'Capacitación teórica y práctica asociando cada funcionalidad del sistema con la atención real al cliente.',
        tabs: [
          {
            id: 'dyalogo',
            label: 'Dyalogo',
            content: '<strong>Dyalogo:</strong> Explicación desde el ingreso a la aplicación y revisión de todas las opciones de gestión de llamadas, estados de agente y controles.'
          },
          {
            id: 'pisco',
            label: 'Pisco (Campos Clave)',
            content: '<strong>Pisco — Página principal y campos requeridos:</strong><br/>• Criterios de búsqueda<br/>• Datos del contratante<br/>• Información de la llamada<br/>• Novedad — Motivo y gestión<br/>• Información Contacto<br/>• Pagos y Designados<br/><br/><em>Evaluación:</em> Evaluación visual/física de Pisco seleccionando campos requeridos + práctica junto con tipificaciones.'
          },
          {
            id: 'sfun',
            label: 'SFUN (Teoría + Práctica)',
            content: '<strong>SFUN — Módulos clave (según campaña):</strong><br/>• Contrato inicial y Previsión<br/>• Fases y Visualización del contrato<br/>• Anotaciones y Pagos<br/>• Venta nueva, Reingresos y Anexos<br/><br/><em>Práctica:</em> Cada agente realiza digitación y ejemplos con las funciones de su campaña.'
          }
        ],
        checklist: [
          { id: 'd4-c4', label: 'Recorrido y práctica en Dyalogo' },
          { id: 'd4-c5', label: 'Evaluación de campos y práctica en Pisco' },
          { id: 'd4-c6', label: 'Teoría y digitación práctica en SFUN' }
        ]
      },
      {
        id: 'd4-m3',
        icon: '🎭',
        title: 'Role Play Integral con Aplicativos',
        type: 'Simulación Completa',
        desc: 'Juego de roles con el grupo completo simulando una llamada real de inicio a fin: etiqueta telefónica + script + uso correcto del aplicativo y tipificación.',
        checklist: [
          { id: 'd4-c7', label: 'Simulación de llamada completa aplicando guion y etiqueta' },
          { id: 'd4-c8', label: 'Registro correcto en aplicativo durante/después de la llamada' },
          { id: 'd4-c9', label: 'Refuerzo de puntos clave y cierre de brechas detectadas' }
        ]
      }
    ]
  },
  {
    id: 5,
    shortTitle: 'OJT Pasivo',
    modality: 'Presencial',
    heroTitle: 'Día 5: Inmersión en Operación (OJT Pasivo)',
    heroDesc: 'Acercamiento real a la operación mediante acompañamiento lado a lado con asesores antiguos y sesión de feedback para cerrar brechas.',
    modules: [
      {
        id: 'd5-m1',
        icon: '🏢',
        title: 'Presentación al Área y OJT Pasivo (4 Horas)',
        type: 'En Piso',
        desc: 'Presentación al área correspondiente y acompañamiento lado a lado a asesores antiguos en las tres campañas principales para familiarizarse con la gestión.',
        checklist: [
          { id: 'd5-c1', label: 'Presentación oficial al área del Call Center' },
          { id: 'd5-c2', label: 'Acompañamiento lado a lado — Consolidación' },
          { id: 'd5-c3', label: 'Acompañamiento lado a lado — Ventas' },
          { id: 'd5-c4', label: 'Acompañamiento lado a lado — Cartera' },
          { id: 'd5-c5', label: 'Llamada de prueba guiada con apoyo de compañero antiguo (opcional)' }
        ]
      },
      {
        id: 'd5-m2',
        icon: '💬',
        title: 'Sesión de Feedback Intermedio',
        type: 'Retroalimentación',
        desc: 'Espacio para aclarar dudas surgidas en piso y reforzar conceptos donde se hayan identificado brechas.',
        checklist: [
          { id: 'd5-c6', label: 'Verificación de brechas presentadas durante el acompañamiento' },
          { id: 'd5-c7', label: 'Aclaración de dudas y refuerzo de procesos' }
        ],
        trainerNote: 'Usa el cuadro "Notas de Brechas" en la barra lateral derecha para registrar puntos que debas vigilar mañana en el OJT Activo.'
      },
      {
        id: 'd5-m3',
        icon: '👥',
        title: 'OJT Pasivo — Resto de la Jornada',
        type: 'En Piso',
        desc: 'Continuación del acompañamiento en el puesto de trabajo con asesores antiguos hasta finalizar la jornada.',
        checklist: [
          { id: 'd5-c8', label: 'Cierre de acompañamiento en piso (resto de jornada)' }
        ]
      }
    ]
  },
  {
    id: 6,
    shortTitle: 'OJT Activo y Entrega',
    modality: 'Presencial',
    heroTitle: 'Día 6: Conexión Real (OJT Activo) y Entrega',
    heroDesc: 'Entrenamiento individual en el puesto de trabajo con acompañamiento total, monitoreo sombra, feedback final y entrega oficial al coordinador.',
    modules: [
      {
        id: 'd6-m1',
        icon: '🚀',
        title: 'OJT Activo — Conexión Individual (4 Horas)',
        type: 'Operación Guiada',
        desc: 'Los asesores se conectan de forma individual en su campaña correspondiente con acompañamiento total de la formadora.',
        checklist: [
          { id: 'd6-c1', label: 'Proceso de conexión individual por campaña' },
          { id: 'd6-c2', label: 'Soporte en piso resolviendo dudas en tiempo real' },
          { id: 'd6-c3', label: 'Monitoreos sombra para detectar y corregir errores de inmediato' }
        ]
      },
      {
        id: 'd6-m2',
        icon: '🎯',
        title: 'Feedback Final de Gestión',
        type: 'Retroalimentación',
        desc: 'Revisión de la gestión realizada por los agentes durante su primera conexión real y refuerzo de oportunidades de mejora.',
        checklist: [
          { id: 'd6-c4', label: 'Revisión de brechas detectadas en monitoreo sombra' },
          { id: 'd6-c5', label: 'Plan de refuerzo y aclaración de últimas dudas' }
        ]
      },
      {
        id: 'd6-m3',
        icon: '🏅',
        title: 'Entrega Oficial al Coordinador',
        type: 'Cierre de Inducción',
        desc: 'Culminación formal del proceso de capacitación y transición del asesor a la operación.',
        checklist: [
          { id: 'd6-c6', label: 'Entrega del asesor al Coordinador del Call Center o campaña designada' },
          { id: 'd6-c7', label: 'Confirmación de inicio oficial de labores' }
        ]
      }
    ]
  }
];

// ==========================================================================
// State & Content Management
// ==========================================================================
const DEFAULT_DAYS_DATA = JSON.parse(JSON.stringify(DAYS_DATA));
let daysData = loadContent();
let quickResources = loadQuickResources();
let state = loadState();
let isTrainer = sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
let editMode = false;

function loadQuickResources() {
  try {
    const raw = localStorage.getItem(RESOURCES_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return JSON.parse(JSON.stringify(DEFAULT_QUICK_RESOURCES));
}

function saveQuickResources() {
  try {
    localStorage.setItem(RESOURCES_STORAGE_KEY, JSON.stringify(quickResources));
  } catch (e) { /* ignore */ }
}

function renderQuickResources() {
  const list = document.getElementById('quickResourcesList');
  if (!list) return;
  list.innerHTML = quickResources.map((res, idx) => `
    <div class="resource-item-wrap">
      <a class="resource-btn" href="${res.url}" target="_blank" rel="noopener">
        <span class="res-icon">${res.icon || '🔗'}</span>
        <div>
          <strong>${res.title}</strong>
          <small>${res.subtitle || ''}</small>
        </div>
      </a>
      <button type="button" class="btn-edit-tiny edit-only" data-edit-res="${idx}" title="Editar enlace">✏️</button>
      <button type="button" class="btn-del-tiny edit-only" data-del-res="${idx}" title="Eliminar enlace">✕</button>
    </div>
  `).join('');

  if (editMode) {
    list.querySelectorAll('[data-edit-res]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.editRes);
        const r = quickResources[idx];
        const title = prompt('Nombre del acceso directo:', r.title);
        if (title === null) return;
        const url = prompt('URL del enlace (https://...):', r.url);
        if (url === null) return;
        const subtitle = prompt('Descripción corta (opcional):', r.subtitle || '');
        if (subtitle === null) return;
        const icon = prompt('Ícono / Emoji (opcional):', r.icon || '🔗');
        r.title = title.trim() || r.title;
        r.url = url.trim() || r.url;
        r.subtitle = subtitle.trim();
        if (icon !== null && icon.trim()) r.icon = icon.trim();
        saveQuickResources();
        renderQuickResources();
      });
    });

    list.querySelectorAll('[data-del-res]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.delRes);
        if (confirm(`¿Eliminar el acceso directo "${quickResources[idx].title}"?`)) {
          quickResources.splice(idx, 1);
          saveQuickResources();
          renderQuickResources();
        }
      });
    });
  }
}

function loadContent() {
  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return JSON.parse(JSON.stringify(DEFAULT_DAYS_DATA));
}

function saveContent() {
  try {
    localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(daysData));
  } catch (e) { /* ignore */ }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return {
    activeDay: 1,
    checked: {},
    campaign: 'todas',
    notes: ''
  };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) { /* ignore */ }
}

function applyAuthUI() {
  document.body.classList.toggle('advisor-mode', !isTrainer);
  if (!isTrainer) {
    editMode = false;
    document.body.classList.remove('edit-mode');
    const editToggle = document.getElementById('editModeToggle');
    if (editToggle) editToggle.checked = false;
  }
  const authBtn = document.getElementById('trainerAuthBtn');
  if (authBtn) {
    authBtn.classList.toggle('unlocked', isTrainer);
    authBtn.textContent = isTrainer ? '🔓 Formadora (Bloquear)' : '🔒 Acceso Formadora';
  }
}

// ==========================================================================
// Progress Calculations
// ==========================================================================
function getAllCheckIds() {
  const ids = [];
  daysData.forEach(day => {
    day.modules.forEach(m => {
      if (m.checklist) m.checklist.forEach(c => ids.push(c.id));
    });
  });
  return ids;
}

function getDayProgress(day) {
  const ids = [];
  day.modules.forEach(m => {
    if (m.checklist) m.checklist.forEach(c => ids.push(c.id));
  });
  if (!ids.length) return 0;
  const done = ids.filter(id => state.checked[id]).length;
  return Math.round((done / ids.length) * 100);
}

function updateGlobalProgress() {
  const allIds = getAllCheckIds();
  const done = allIds.filter(id => state.checked[id]).length;
  const pct = allIds.length ? Math.round((done / allIds.length) * 100) : 0;
  document.getElementById('globalProgressText').textContent = `${pct}%`;
  document.getElementById('globalProgressBar').style.width = `${pct}%`;
}

// ==========================================================================
// Rendering
// ==========================================================================
function reindexDays() {
  daysData.forEach((d, idx) => {
    d.id = idx + 1;
  });
  if (state.activeDay > daysData.length) {
    state.activeDay = daysData.length;
  }
  if (state.activeDay < 1) {
    state.activeDay = 1;
  }
}

function renderTimeline() {
  const subtitleEl = document.querySelector('.brand .subtitle');
  if (subtitleEl) {
    subtitleEl.textContent = `Ruta Interactiva de Capacitación — Call Center (${daysData.length} ${daysData.length === 1 ? 'Día' : 'Días'})`;
  }

  const grid = document.getElementById('timelineGrid');
  const cardsHtml = daysData.map(day => {
    const pct = getDayProgress(day);
    const isActive = day.id === state.activeDay;
    const badgeClass = day.modality === 'Virtual' ? 'badge-virtual' : 'badge-presencial';
    const delBtn = editMode && daysData.length > 1
      ? `<span class="day-del-btn" data-del-day="${day.id}" title="Eliminar Día ${day.id}">✕</span>`
      : '';
    return `
      <button class="day-pill ${isActive ? 'active' : ''}" data-day="${day.id}">
        <div class="day-pill-top">
          <span class="day-num">Día ${day.id}</span>
          <div style="display:flex; align-items:center; gap:5px;">
            <span class="badge ${badgeClass}">${day.modality}</span>
            ${delBtn}
          </div>
        </div>
        <div class="day-pill-title">${day.shortTitle}</div>
        <div class="day-mini-bar" title="${pct}% completado">
          <div class="day-mini-fill" style="width: ${pct}%"></div>
        </div>
      </button>
    `;
  }).join('');

  const addDayBtnHtml = editMode
    ? `<button type="button" class="day-pill-add" id="addDayBtn"><span style="font-size:1.3rem;">＋</span><span>Agregar Día</span></button>`
    : '';

  grid.innerHTML = cardsHtml + addDayBtnHtml;

  grid.querySelectorAll('.day-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeDay = Number(btn.dataset.day);
      saveState();
      renderTimeline();
      renderDayContent();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  grid.querySelectorAll('[data-del-day]').forEach(del => {
    del.addEventListener('click', e => {
      e.stopPropagation();
      const dayId = Number(del.dataset.delDay);
      if (daysData.length <= 1) return;
      if (confirm(`¿Eliminar el Día ${dayId} y todos sus módulos?`)) {
        daysData = daysData.filter(d => d.id !== dayId);
        reindexDays();
        saveContent();
        saveState();
        updateGlobalProgress();
        renderTimeline();
        renderDayContent();
      }
    });
  });

  const addDayBtn = document.getElementById('addDayBtn');
  if (addDayBtn) {
    addDayBtn.addEventListener('click', () => {
      const nextNum = daysData.length + 1;
      daysData.push({
        id: nextNum,
        shortTitle: `Nuevo Día ${nextNum}`,
        modality: 'Presencial',
        heroTitle: `Día ${nextNum}: Título del día (clic para editar)`,
        heroDesc: 'Describe aquí el objetivo principal y las actividades de esta jornada.',
        modules: [
          {
            id: `d${nextNum}-m-${Date.now()}`,
            icon: '📌',
            title: 'Primer Módulo del Día',
            type: 'Actividad',
            desc: 'Agrega aquí la descripción del bloque.',
            checklist: [
              { id: `d${nextNum}-c-${Date.now()}`, label: 'Actividad inicial' }
            ],
            trainerNote: ''
          }
        ]
      });
      state.activeDay = nextNum;
      saveContent();
      saveState();
      updateGlobalProgress();
      renderTimeline();
      renderDayContent();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

function renderDayContent() {
  const container = document.getElementById('dayContent');
  const day = daysData.find(d => d.id === state.activeDay);
  if (!day) return;

  const editableAttr = editMode ? 'contenteditable="true"' : '';

  const modulesHtml = day.modules.map((mod, modIdx) => {
    let bodyHtml = '';

    // Rules Grid
    if (mod.rules) {
      bodyHtml += `
        <div class="rules-grid">
          ${mod.rules.map(r => `
            <div class="rule-card">
              <span class="rule-emoji">${r.emoji}</span>
              <strong>${r.title}</strong>
              <span>${r.desc}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    // Links
    if ((mod.links && mod.links.length) || editMode) {
      const links = mod.links || [];
      bodyHtml += `
        <div class="btn-row">
          ${links.map((l, lIdx) => `
            <span class="link-pill-wrap">
              <a class="${l.primary ? 'btn-primary' : 'btn-outline'}" href="${l.url}" target="_blank" rel="noopener">
                ${l.label} ↗
              </a>
              <button type="button" class="btn-edit-tiny edit-only" data-edit-mod-link="${modIdx}:${lIdx}" title="Editar enlace">✏️</button>
              <button type="button" class="btn-del-tiny edit-only" data-del-mod-link="${modIdx}:${lIdx}" title="Eliminar enlace">✕</button>
            </span>
          `).join('')}
          <button type="button" class="btn-outline btn-sm edit-only" data-add-mod-link="${modIdx}">+ Agregar enlace</button>
        </div>
      `;
    }

    // Flashcards
    if (mod.flashcards) {
      bodyHtml += `
        <div class="flashcards-grid">
          ${mod.flashcards.map(fc => `
            <div class="flashcard" tabindex="0" role="button" aria-label="Voltear tarjeta">
              <div class="flashcard-inner">
                <div class="flashcard-front">
                  <strong>${fc.q}</strong>
                  <small>Haz clic para ver respuesta</small>
                </div>
                <div class="flashcard-back">
                  <p>${fc.a}</p>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    // Interactive Tabs
    if (mod.tabs) {
      bodyHtml += `
        <div class="tabs-wrapper" data-module="${mod.id}" data-mod-idx="${modIdx}">
          <div class="tabs-bar">
            ${mod.tabs.map((t, idx) => `
              <button class="tab-btn ${idx === 0 ? 'active' : ''}" data-tab-idx="${idx}">${t.label}</button>
            `).join('')}
          </div>
          <div class="tab-panel">${mod.tabs[0].content}</div>
          <div class="edit-block-only" style="margin-top:8px;">
            <button type="button" class="btn-edit-tiny edit-tab-link-btn" data-mod-idx="${modIdx}">✏️ Editar / Agregar enlace de esta pestaña</button>
          </div>
        </div>
      `;
    }

    // Checklist
    if (mod.checklist || editMode) {
      const items = mod.checklist || [];
      bodyHtml += `
        <div class="checklist">
          ${items.map((item, itemIdx) => {
            const isChecked = !!state.checked[item.id];
            return `
              <label class="check-item ${isChecked ? 'checked' : ''}">
                <input type="checkbox" data-check-id="${item.id}" ${isChecked ? 'checked' : ''} />
                <span ${editableAttr} data-edit="check" data-mod-idx="${modIdx}" data-item-idx="${itemIdx}">${item.label}</span>
                <button type="button" class="btn-del-tiny edit-only" data-del-check="${modIdx}:${itemIdx}" title="Eliminar ítem">✕</button>
              </label>
            `;
          }).join('')}
        </div>
        <div class="add-inline-row edit-block-only">
          <input type="text" class="add-inline-input" placeholder="Nuevo punto del checklist..." data-add-check-input="${modIdx}" />
          <button type="button" class="btn-outline btn-sm" data-add-check-btn="${modIdx}">+ Agregar ítem</button>
        </div>
      `;
    }

    // Interactive Cases
    if (mod.cases) {
      bodyHtml += `
        <div class="cases-list">
          ${mod.cases.map((c, cIdx) => `
            <div class="case-card">
              <div class="case-header">
                <strong ${editableAttr} data-edit="caseTitle" data-mod-idx="${modIdx}" data-case-idx="${cIdx}">${c.title}</strong>
                <button class="btn-outline btn-sm toggle-case-btn">Ver guía de solución</button>
              </div>
              <p style="margin-top:8px; font-size:0.88rem; color: var(--text-muted);" ${editableAttr} data-edit="casePrompt" data-mod-idx="${modIdx}" data-case-idx="${cIdx}">${c.prompt}</p>
              <div class="case-solution" ${editableAttr} data-edit="caseSolution" data-mod-idx="${modIdx}" data-case-idx="${cIdx}">${c.solution}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    // Trainer Note
    if (mod.trainerNote || editMode) {
      bodyHtml += `
        <div class="trainer-note trainer-only">
          <strong>💡 Nota para la Formadora:</strong>
          <span ${editableAttr} data-edit="trainerNote" data-mod-idx="${modIdx}">${mod.trainerNote || 'Haz clic aquí para agregar una nota interna...'}</span>
        </div>
      `;
    }

    return `
      <section class="module-card">
        <div class="module-header">
          <div class="module-title-group">
            <div class="module-icon">${mod.icon}</div>
            <h3 ${editableAttr} data-edit="modTitle" data-mod-idx="${modIdx}">${mod.title}</h3>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="module-type">${mod.type}</span>
            <button type="button" class="btn-del-tiny edit-only" data-del-mod="${modIdx}" title="Eliminar módulo">🗑️</button>
          </div>
        </div>
        <p class="module-desc" ${editableAttr} data-edit="modDesc" data-mod-idx="${modIdx}">${mod.desc}</p>
        ${bodyHtml}
      </section>
    `;
  }).join('');

  container.innerHTML = `
    <div class="edit-banner edit-block-only">
      <span>✏️ <strong>Modo Edición activo:</strong> Edita textos haciendo clic, agrega o elimina días arriba, o suma nuevos módulos abajo. Todo se guarda automáticamente.</span>
    </div>
    <div class="day-hero">
      <div>
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
          <span class="hero-badge">Día ${day.id} de ${daysData.length} • Modalidad ${day.modality}</span>
          <button type="button" class="btn-modality-toggle edit-only" id="toggleModalityBtn">⇄ Cambiar a ${day.modality === 'Virtual' ? 'Presencial' : 'Virtual'}</button>
        </div>
        <h2 ${editableAttr} data-edit="heroTitle">${day.heroTitle}</h2>
        <p ${editableAttr} data-edit="heroDesc">${day.heroDesc}</p>
        <p class="edit-block-only" style="margin-top:8px; font-size:0.8rem; opacity:0.9; align-items:center; gap:6px;">
          <span>Título corto en pestaña:</span>
          <strong ${editableAttr} data-edit="shortTitle">${day.shortTitle}</strong>
        </p>
      </div>
      <div class="day-nav-btns">
        <button class="btn-hero" id="prevDayBtn" ${day.id === 1 ? 'disabled' : ''}>← Anterior</button>
        <button class="btn-hero" id="nextDayBtn" ${day.id === daysData.length ? 'disabled' : ''}>Siguiente →</button>
      </div>
    </div>
    ${modulesHtml}
    <div class="edit-block-only" style="justify-content:center; margin-top: 12px;">
      <button type="button" class="btn-primary" id="addModuleBtn">+ Agregar nuevo módulo al Día ${day.id}</button>
    </div>
  `;

  bindDayInteractions(day);
}

function bindDayInteractions(day) {
  // Prev / Next day
  const prevBtn = document.getElementById('prevDayBtn');
  const nextBtn = document.getElementById('nextDayBtn');
  if (prevBtn) prevBtn.addEventListener('click', () => {
    if (state.activeDay > 1) {
      state.activeDay--;
      saveState();
      renderTimeline();
      renderDayContent();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    if (state.activeDay < daysData.length) {
      state.activeDay++;
      saveState();
      renderTimeline();
      renderDayContent();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Checklists
  document.querySelectorAll('input[data-check-id]').forEach(input => {
    input.addEventListener('change', () => {
      const id = input.dataset.checkId;
      state.checked[id] = input.checked;
      input.closest('.check-item').classList.toggle('checked', input.checked);
      saveState();
      updateGlobalProgress();
      renderTimeline();
    });
  });

  // Flashcards
  document.querySelectorAll('.flashcard').forEach(card => {
    const toggle = () => card.classList.toggle('flipped');
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  // Case reveal
  document.querySelectorAll('.toggle-case-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.case-card');
      const isOpen = card.classList.toggle('open');
      btn.textContent = isOpen ? 'Ocultar guía' : 'Ver guía de solución';
    });
  });

  // Tabs
  document.querySelectorAll('.tabs-wrapper').forEach(wrapper => {
    const modId = wrapper.dataset.module;
    const mod = day.modules.find(m => m.id === modId);
    if (!mod || !mod.tabs) return;
    const panel = wrapper.querySelector('.tab-panel');
    let activeIdx = 0;

    wrapper.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeIdx = Number(btn.dataset.tabIdx);
        wrapper.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        panel.innerHTML = mod.tabs[activeIdx].content;
      });
    });

    const editTabLinkBtn = wrapper.querySelector('.edit-tab-link-btn');
    if (editTabLinkBtn) {
      editTabLinkBtn.addEventListener('click', () => {
        const tab = mod.tabs[activeIdx];
        const temp = document.createElement('div');
        temp.innerHTML = tab.content;
        const existingLink = temp.querySelector('a');
        const currentLabel = existingLink ? existingLink.textContent.replace(/\s*↗\s*$/, '').trim() : `📄 Abrir Script ${tab.label}`;
        const currentUrl = existingLink ? existingLink.getAttribute('href') : 'https://';

        const newLabel = prompt(`Texto del botón para "${tab.label}":`, currentLabel);
        if (newLabel === null) return;
        const newUrl = prompt(`URL del enlace para "${tab.label}" (https://...):`, currentUrl);
        if (newUrl === null) return;

        if (existingLink) {
          existingLink.setAttribute('href', newUrl.trim() || currentUrl);
          existingLink.textContent = `${newLabel.trim() || currentLabel} ↗`;
        } else if (newUrl.trim()) {
          const row = document.createElement('div');
          row.className = 'btn-row';
          row.innerHTML = `<a class="btn-primary btn-sm" href="${newUrl.trim()}" target="_blank" rel="noopener">${newLabel.trim() || currentLabel} ↗</a>`;
          temp.appendChild(row);
        }

        tab.content = temp.innerHTML;
        panel.innerHTML = tab.content;
        saveContent();
      });
    }
  });

  // Inline Editing Saves
  if (editMode) {
    document.querySelectorAll('[contenteditable="true"]').forEach(el => {
      el.addEventListener('click', e => e.stopPropagation());
      el.addEventListener('blur', () => {
        const type = el.dataset.edit;
        const val = el.textContent.trim();
        const modIdx = Number(el.dataset.modIdx);
        if (type === 'heroTitle') day.heroTitle = val;
        else if (type === 'heroDesc') day.heroDesc = val;
        else if (type === 'shortTitle') {
          day.shortTitle = val || `Día ${day.id}`;
          renderTimeline();
        }
        else if (type === 'modTitle') day.modules[modIdx].title = val;
        else if (type === 'modDesc') day.modules[modIdx].desc = val;
        else if (type === 'trainerNote') day.modules[modIdx].trainerNote = val;
        else if (type === 'check') {
          const itemIdx = Number(el.dataset.itemIdx);
          day.modules[modIdx].checklist[itemIdx].label = val;
        } else if (type === 'caseTitle') {
          day.modules[modIdx].cases[Number(el.dataset.caseIdx)].title = val;
        } else if (type === 'casePrompt') {
          day.modules[modIdx].cases[Number(el.dataset.caseIdx)].prompt = val;
        } else if (type === 'caseSolution') {
          day.modules[modIdx].cases[Number(el.dataset.caseIdx)].solution = val;
        }
        saveContent();
      });
    });

    // Add checklist item
    document.querySelectorAll('[data-add-check-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modIdx = Number(btn.dataset.addCheckBtn);
        const input = document.querySelector(`[data-add-check-input="${modIdx}"]`);
        const text = input.value.trim();
        if (!text) return;
        if (!day.modules[modIdx].checklist) day.modules[modIdx].checklist = [];
        day.modules[modIdx].checklist.push({
          id: `custom-${Date.now()}`,
          label: text
        });
        saveContent();
        updateGlobalProgress();
        renderTimeline();
        renderDayContent();
      });
    });

    // Delete checklist item
    document.querySelectorAll('[data-del-check]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        const [modIdx, itemIdx] = btn.dataset.delCheck.split(':').map(Number);
        day.modules[modIdx].checklist.splice(itemIdx, 1);
        saveContent();
        updateGlobalProgress();
        renderTimeline();
        renderDayContent();
      });
    });

    // Delete module
    document.querySelectorAll('[data-del-mod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modIdx = Number(btn.dataset.delMod);
        if (confirm(`¿Eliminar el módulo "${day.modules[modIdx].title}"?`)) {
          day.modules.splice(modIdx, 1);
          saveContent();
          updateGlobalProgress();
          renderTimeline();
          renderDayContent();
        }
      });
    });

    // Edit / Delete / Add module links
    document.querySelectorAll('[data-edit-mod-link]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [modIdx, lIdx] = btn.dataset.editModLink.split(':').map(Number);
        const link = day.modules[modIdx].links[lIdx];
        const label = prompt('Texto del botón:', link.label);
        if (label === null) return;
        const url = prompt('URL del enlace (https://...):', link.url);
        if (url === null) return;
        link.label = label.trim() || link.label;
        link.url = url.trim() || link.url;
        saveContent();
        renderDayContent();
      });
    });

    document.querySelectorAll('[data-del-mod-link]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [modIdx, lIdx] = btn.dataset.delModLink.split(':').map(Number);
        if (confirm(`¿Eliminar el enlace "${day.modules[modIdx].links[lIdx].label}"?`)) {
          day.modules[modIdx].links.splice(lIdx, 1);
          saveContent();
          renderDayContent();
        }
      });
    });

    document.querySelectorAll('[data-add-mod-link]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modIdx = Number(btn.dataset.addModLink);
        const label = prompt('Nombre del botón / enlace:');
        if (!label || !label.trim()) return;
        const url = prompt('URL del enlace (https://...):', 'https://');
        if (!url || !url.trim()) return;
        if (!day.modules[modIdx].links) day.modules[modIdx].links = [];
        day.modules[modIdx].links.push({ label: label.trim(), url: url.trim(), primary: false });
        saveContent();
        renderDayContent();
      });
    });

    // Toggle modality
    const modToggleBtn = document.getElementById('toggleModalityBtn');
    if (modToggleBtn) {
      modToggleBtn.addEventListener('click', () => {
        day.modality = day.modality === 'Virtual' ? 'Presencial' : 'Virtual';
        saveContent();
        renderTimeline();
        renderDayContent();
      });
    }

    // Add module
    const addModBtn = document.getElementById('addModuleBtn');
    if (addModBtn) {
      addModBtn.addEventListener('click', () => {
        day.modules.push({
          id: `mod-${Date.now()}`,
          icon: '📌',
          title: 'Nuevo Módulo (clic para editar)',
          type: 'Actividad',
          desc: 'Describe aquí el objetivo o contenido de este bloque...',
          checklist: [{ id: `chk-${Date.now()}`, label: 'Primer punto del módulo' }],
          trainerNote: ''
        });
        saveContent();
        updateGlobalProgress();
        renderTimeline();
        renderDayContent();
      });
    }
  }
}

// ==========================================================================
// Sidebar, Topbar & Auth Controls
// ==========================================================================
function initControls() {
  const authModal = document.getElementById('authModal');
  const authForm = document.getElementById('authForm');
  const authInput = document.getElementById('authPasswordInput');
  const authError = document.getElementById('authError');
  const authBtn = document.getElementById('trainerAuthBtn');
  const editToggle = document.getElementById('editModeToggle');

  const openModal = () => {
    authError.textContent = '';
    authInput.value = '';
    authModal.classList.add('open');
    authModal.setAttribute('aria-hidden', 'false');
    setTimeout(() => authInput.focus(), 50);
  };

  const closeModal = () => {
    authModal.classList.remove('open');
    authModal.setAttribute('aria-hidden', 'true');
  };

  authBtn.addEventListener('click', () => {
    if (isTrainer) {
      isTrainer = false;
      sessionStorage.removeItem(AUTH_SESSION_KEY);
      applyAuthUI();
      renderQuickResources();
      renderTimeline();
      renderDayContent();
    } else {
      openModal();
    }
  });

  document.getElementById('closeAuthModal').addEventListener('click', closeModal);
  document.getElementById('cancelAuthBtn').addEventListener('click', closeModal);
  authModal.addEventListener('click', e => {
    if (e.target === authModal) closeModal();
  });

  authForm.addEventListener('submit', e => {
    e.preventDefault();
    if (authInput.value === TRAINER_PASSWORD) {
      isTrainer = true;
      sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
      closeModal();
      applyAuthUI();
      renderDayContent();
    } else {
      authError.textContent = 'Contraseña incorrecta. Intenta de nuevo.';
      authInput.select();
    }
  });

  // Edit Mode Toggle
  editToggle.addEventListener('change', () => {
    if (!isTrainer) return;
    editMode = editToggle.checked;
    document.body.classList.toggle('edit-mode', editMode);
    renderQuickResources();
    renderTimeline();
    renderDayContent();
  });

  // Add Quick Resource
  const addQuickResBtn = document.getElementById('addQuickResourceBtn');
  if (addQuickResBtn) {
    addQuickResBtn.addEventListener('click', () => {
      const title = prompt('Nombre del nuevo acceso directo:');
      if (!title || !title.trim()) return;
      const url = prompt('URL del enlace (https://...):', 'https://');
      if (!url || !url.trim()) return;
      const subtitle = prompt('Descripción corta (opcional):', '') || '';
      const icon = prompt('Ícono / Emoji (opcional):', '🔗') || '🔗';
      quickResources.push({
        icon: icon.trim() || '🔗',
        title: title.trim(),
        subtitle: subtitle.trim(),
        url: url.trim()
      });
      saveQuickResources();
      renderQuickResources();
    });
  }

  // Reset Progress
  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (confirm('¿Reiniciar todo el progreso de los checklists?')) {
      state.checked = {};
      saveState();
      updateGlobalProgress();
      renderTimeline();
      renderDayContent();
    }
  });

  // Export JSON
  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const payload = { daysData, quickResources };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'capacitacion-jdr-contenido.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  // Import JSON
  document.getElementById('importDataInput').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed) && parsed.length) {
          daysData = parsed;
          saveContent();
        } else if (parsed && Array.isArray(parsed.daysData) && parsed.daysData.length) {
          daysData = parsed.daysData;
          saveContent();
          if (Array.isArray(parsed.quickResources)) {
            quickResources = parsed.quickResources;
            saveQuickResources();
          }
        } else {
          alert('El archivo no tiene el formato esperado.');
          return;
        }
        reindexDays();
        updateGlobalProgress();
        renderQuickResources();
        renderTimeline();
        renderDayContent();
        alert('Contenido importado correctamente.');
      } catch {
        alert('No se pudo leer el archivo JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Restore Defaults
  document.getElementById('restoreDefaultsBtn').addEventListener('click', () => {
    if (confirm('¿Restaurar todo el contenido y enlaces al brief original? Se perderán las ediciones locales.')) {
      daysData = JSON.parse(JSON.stringify(DEFAULT_DAYS_DATA));
      quickResources = JSON.parse(JSON.stringify(DEFAULT_QUICK_RESOURCES));
      localStorage.removeItem(CONTENT_STORAGE_KEY);
      localStorage.removeItem(RESOURCES_STORAGE_KEY);
      reindexDays();
      updateGlobalProgress();
      renderQuickResources();
      renderTimeline();
      renderDayContent();
    }
  });

  // Campaign Filter
  const campSelect = document.getElementById('campaignSelect');
  const campTip = document.getElementById('campaignTip');
  const updateCampTip = () => {
    const val = campSelect.value;
    state.campaign = val;
    saveState();
    if (CAMPAIGN_TIPS[val]) {
      campTip.textContent = CAMPAIGN_TIPS[val];
      campTip.classList.add('visible');
    } else {
      campTip.classList.remove('visible');
    }
  };
  campSelect.value = state.campaign || 'todas';
  updateCampTip();
  campSelect.addEventListener('change', updateCampTip);

  // Trainer Notes
  const notesEl = document.getElementById('trainerNotes');
  notesEl.value = state.notes || '';
  notesEl.addEventListener('input', () => {
    state.notes = notesEl.value;
    saveState();
  });

  // Role Play Timer
  let timerSeconds = 300;
  let timerDefault = 300;
  let timerInterval = null;
  const display = document.getElementById('timerDisplay');
  const startBtn = document.getElementById('timerStartBtn');
  const resetBtn = document.getElementById('timerResetBtn');

  const renderTimer = () => {
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const s = String(timerSeconds % 60).padStart(2, '0');
    display.textContent = `${m}:${s}`;
  };

  document.querySelectorAll('.chip-btn[data-seconds]').forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(timerInterval);
      timerInterval = null;
      startBtn.textContent = 'Iniciar';
      timerDefault = Number(btn.dataset.seconds);
      timerSeconds = timerDefault;
      renderTimer();
    });
  });

  startBtn.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      startBtn.textContent = 'Continuar';
      return;
    }
    startBtn.textContent = 'Pausar';
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        renderTimer();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        startBtn.textContent = 'Iniciar';
        display.textContent = '00:00';
      }
    }, 1000);
  });

  resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    startBtn.textContent = 'Iniciar';
    timerSeconds = timerDefault;
    renderTimer();
  });
}

// ==========================================================================
// Init
// ==========================================================================
applyAuthUI();
initControls();
renderQuickResources();
updateGlobalProgress();
renderTimeline();
renderDayContent();
