/* contenido.js — todo el contenido del portal Timboteca.
 *
 * Cómo editar:
 *  - Cada módulo (un sistema) tiene secciones, y cada sección tiene guías (en el código se llaman "lecciones").
 *  - Cada guía es una lista de "bloques". Tipos de bloque:
 *      {t:'p', x:'texto'}                     párrafo
 *      {t:'requisitos', x:['...','...']}      "Antes de empezar, necesitás"
 *      {t:'pasos', x:['...','...']}           pasos numerados
 *      {t:'conceptos', x:[['Término','Explicación'], ...]}
 *      {t:'aviso', x:'...'}                   advertencia (rosa)
 *      {t:'info', x:'...'}                    consejo (lavanda)
 *      {t:'practica', x:'...'}                ejemplo bien / mal hecho (durazno)
 *  - Dentro del texto: **negrita** y [[Menú → Opción]] para marcar una ruta del sistema.
 *  - Un módulo con tipo 'pagina' (Introducción) se muestra como una sola página, por secciones.
 *  - Los módulos con estado 'proximo' se muestran como "Próximamente"; al completarlos, cambiar estado a 'activo'.
 */
window.CENTRO = {
  "nombre": "Timboteca",
  "organismo": "Ministerio de Salud",
  "provincia": "Provincia de Santa Fe",
  "version": "Contenido actualizado: 30 de noviembre de 2026",
  "temas": [
    {
      "slug": "introduccion",
      "icono": "🧭",
      "numero": 0,
      "estado": "activo",
      "tipo": "pagina",
      "nombre": "Introducción",
      "descripcion": "Lo básico para empezar: qué es TIMBÓ, cómo se ingresa, qué se ve en pantalla y qué hacer si algo no funciona.",
      "actualizado": "Noviembre 2026",
      "sinonimos": {
        "mandar": "pase enviar",
        "derivar": "pase",
        "remitir": "pase",
        "girar": "pase",
        "crear": "abrir nuevo",
        "iniciar": "abrir nuevo",
        "empezar": "abrir nuevo",
        "adjuntar": "subir archivo",
        "cargar": "subir incorporar",
        "agregar": "incorporar vincular",
        "borrar": "subsanar eliminar",
        "eliminar": "subsanar",
        "corregir": "subsanar",
        "error": "subsanar problema",
        "clave": "contraseña",
        "password": "contraseña",
        "entrar": "ingresar ingreso",
        "entro": "ingresar ingreso",
        "ingreso": "ingresar",
        "loguear": "ingresar",
        "nota": "documento oficial",
        "informe": "documento oficial",
        "memo": "documento oficial",
        "encontrar": "buscar",
        "ubicar": "buscar",
        "donde": "buscar consulta",
        "ciudadano": "atencion virtual",
        "vecino": "atencion virtual",
        "paciente": "atencion virtual",
        "archivar": "archivo guarda",
        "esperar": "guarda temporal",
        "unir": "fusionar vincular",
        "resolucion": "resolucion aar",
        "decreto": "aar resolucion"
      },
      "secciones": [
        {
          "id": "que-es",
          "titulo": "¿Qué es TIMBÓ?",
          "claves": "que es timbo ecosistema plataforma digital organismos centralizados descentralizados administracion publica provincial",
          "bloques": [
            {
              "t": "definicion",
              "icono": "tablero",
              "x": "TIMBÓ es un **ecosistema digital de aplicaciones** mediante el cual el Gobierno de la Provincia de Santa Fe lleva adelante la digitalización de todas sus tramitaciones administrativas. Es utilizado tanto por organismos centralizados como descentralizados, y constituye una única plataforma para la gestión de trámites de toda la Administración Pública Provincial."
            }
          ]
        },
        {
          "id": "ingreso",
          "titulo": "Ingreso a la plataforma",
          "claves": "ingresar ingreso entrar entro login usuario contraseña clave intranet cuil iup correo crear cuenta aula virtual normativa recibo de sueldo alta baja permisos oficina juan malano candela tognotti id ciudadana aula virtual video tutorial youtube permisos alta baja usuario",
          "bloques": [
            {
              "t": "linea",
              "x": [
                [
                  "Ingresá al sitio de TIMBÓ",
                  "En [www.santafe.gob.ar/ms/timbo](https://www.santafe.gob.ar/ms/timbo), hacé clic en **Ingresa acá**."
                ],
                [
                  "Iniciá sesión",
                  "Completá tu usuario y tu contraseña."
                ]
              ]
            },
            {
              "t": "comparar",
              "x": [
                {
                  "icono": "usuario",
                  "titulo": "Usuario",
                  "x": "El mismo usuario de **Intranet** (CUIL, IUP o correo electrónico)."
                },
                {
                  "icono": "reservado",
                  "titulo": "Contraseña",
                  "x": "La misma contraseña que usás para el **recibo de sueldo**."
                },
                {
                  "icono": "lapiz",
                  "titulo": "Sin cuenta",
                  "x": "Si aún no contás con una cuenta, creala con la opción **Crear cuenta**."
                }
              ]
            },
            {
              "t": "aviso",
              "x": [
                "**Importante:** previamente, el usuario debe estar asignado a una oficina y contar con los permisos correspondientes. De lo contrario, no podrá visualizar los módulos habilitados.",
                "Las solicitudes de **altas, bajas y permisos** se recepcionan ante la Dirección Provincial de Control de Procesos y Planificación Estratégica, dependiente del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano o Candela Tognotti."
              ]
            }
          ]
        },
        {
          "id": "tablero",
          "titulo": "Tablero de Inicio",
          "claves": "tablero inicio pantalla principal procesos en curso demora expedientes bandejas gestion visualizacion documentos comunicaciones licitaciones permanencia",
          "bloques": [
            {
              "t": "p",
              "x": "Al ingresar, el **Tablero de Inicio** muestra tus bandejas con **procesos en curso**:",
              "clase": "lead-timbo"
            },
            {
              "t": "comparar",
              "x": [
                {
                  "icono": "documento",
                  "titulo": "Expedientes en Gestión",
                  "x": "Los expedientes que estás tramitando."
                },
                {
                  "icono": "ojo",
                  "titulo": "Gestión de visualización",
                  "x": "Los expedientes en vista."
                },
                {
                  "icono": "lapiz",
                  "titulo": "Documentos oficiales",
                  "x": "Los documentos oficiales en curso."
                },
                {
                  "icono": "comunicable",
                  "titulo": "Comunicaciones oficiales",
                  "x": "Las comunicaciones recibidas."
                },
                {
                  "icono": "carrito",
                  "titulo": "Licitaciones y concursos",
                  "x": "Los procesos de contratación abiertos."
                }
              ]
            },
            {
              "t": "p",
              "x": "Al seleccionar una bandeja, vas a ver cada proceso con su número, fecha de arribo, estado y **permanencia en días**, y podés acceder directamente a él."
            }
          ]
        },
        {
          "id": "modulos",
          "titulo": "Módulos",
          "claves": "modulos menu margen izquierdo expedientes documentos oficiales comunicaciones lista de destinatarios oficinas organigrama codigo tres puntos actos administrativos registrables resoluciones digitales biblioteca de procedimientos usuarios atencion virtual licitaciones concursos agentes ciudadanos poder ejecutivo legislativo descentralizados buscar usuario cuil nombre apellido reparticion contratacion pliego pbycp observaciones biblioteca procedimientos guias tipo de tramite palabras clave",
          "bloques": [
            {
              "t": "p",
              "x": "En el margen izquierdo de la pantalla se encuentra el acceso a los distintos módulos que componen la plataforma. Con el ícono ☰ se despliegan todos los módulos."
            },
            {
              "t": "p",
              "x": "Hacé clic en cada módulo para ver de qué se trata.",
              "clase": "texto-tenue"
            },
            {
              "t": "modulos",
              "x": [
                {
                  "titulo": "Expedientes",
                  "texto": [
                    "Los expedientes electrónicos reemplazan a los expedientes en papel y permiten realizar toda la tramitación de forma completamente digital. Incluye: Solicitud de caratulación, Gestión, Consulta, Visibilidad y Gestión de visualización."
                  ],
                  "destino": "expediente-electronico",
                  "icono": "📂"
                },
                {
                  "titulo": "Documentos Oficiales",
                  "texto": [
                    "Permite generar documentos que pueden utilizarse de forma independiente o incorporarse posteriormente a un expediente electrónico. Entre sus principales características se encuentran la utilización de firma electrónica, la firma conjunta y la posibilidad de vincularse con otros módulos de TIMBÓ."
                  ],
                  "destino": "documentos-oficiales",
                  "mostrarProximo": true,
                  "icono": "📄"
                },
                {
                  "titulo": "Comunicaciones Oficiales",
                  "texto": [
                    "Este módulo permite enviar y recibir comunicaciones entre las distintas oficinas de ministerios, direcciones, secretarías, registros provinciales y demás organismos incorporados al sistema TIMBÓ. Las comunicaciones oficiales se generan desde la solapa **Documentos Oficiales**."
                  ],
                  "icono": "📨",
                  "destino": "comunicaciones-oficiales"
                },
                {
                  "titulo": "Lista de destinatarios",
                  "texto": [
                    "Este módulo presenta dos categorías: **Agentes** y **Ciudadanos**. Allí se registra a quiénes fueron enviados expedientes electrónicos, documentos oficiales y comunicaciones oficiales a través de la plataforma."
                  ],
                  "icono": "👥"
                },
                {
                  "titulo": "Actos administrativos registrables",
                  "texto": [
                    "Incluye las **Resoluciones Digitales**."
                  ],
                  "icono": "📜"
                },
                {
                  "titulo": "Biblioteca de Procedimientos Administrativos",
                  "texto": [
                    "Permite buscar, por **Tipo de Trámite** y **Palabras clave**, guías sobre los diversos trámites que pueden gestionarse en la plataforma."
                  ],
                  "icono": "📚"
                },
                {
                  "titulo": "Oficinas y Usuarios",
                  "texto": [
                    "### Oficinas",
                    "Al ingresar a Oficinas, se visualiza el organigrama de la Administración Pública de la Provincia de Santa Fe, con la estructura correspondiente a:",
                    "* Poder Ejecutivo.",
                    "* Poder Legislativo.",
                    "* Organismos Descentralizados.",
                    "Al seleccionar cada uno de estos apartados, se muestra su organigrama interno, junto con las secretarías, direcciones, áreas y demás dependencias.",
                    "### Usuarios",
                    "Al ingresar a Usuarios, podrás consultar los usuarios de TIMBÓ que forman parte de la Administración Pública Provincial. La búsqueda puede filtrarse por:",
                    "* Nombre y apellido.",
                    "* CUIL.",
                    "* Repartición de nivel superior a la que pertenece."
                  ],
                  "icono": "🏢"
                },
                {
                  "titulo": "Atención Virtual",
                  "texto": [
                    "En la bandeja de Atención Virtual se reciben las solicitudes de trámites realizadas por la ciudadanía, junto con la documentación adjunta, para su correspondiente gestión y respuesta.",
                    "! Solo los usuarios habilitados con los roles y permisos correspondientes pueden gestionar en este módulo."
                  ],
                  "destino": "atencion-virtual",
                  "icono": "💻"
                },
                {
                  "titulo": "Licitaciones y Concursos",
                  "texto": [
                    "Es el módulo de gestión de procesos de contratación en TIMBÓ. Integra concursos y licitaciones públicos y privados, y proyectos de observaciones al Pliego de Bases y Condiciones Particulares (PByCP).",
                    "! Solo los usuarios habilitados con los roles y permisos correspondientes pueden gestionar en este módulo."
                  ],
                  "destino": "compras",
                  "icono": "🛒"
                }
              ],
              "estilo": "acordeon"
            }
          ]
        },
        {
          "id": "reglas",
          "titulo": "Reglas básicas",
          "claves": "reglas seguridad contraseña clave personal intransferible phishing datos personales",
          "bloques": [
            {
              "t": "reglas",
              "x": [
                "Tu usuario y tu clave son personales: todo lo que se hace con ellos queda a tu nombre.",
                "Una vez digital, siempre digital: un trámite iniciado en TIMBÓ no vuelve al papel."
              ]
            }
          ]
        },
        {
          "id": "video",
          "titulo": "Video",
          "claves": "video tutorial youtube que es timbo ingresar plataforma",
          "bloques": [
            {
              "t": "p",
              "x": "Te dejamos un video inicial para entrar a la plataforma."
            },
            {
              "t": "video",
              "titulo": "Video inicial para entrar a la plataforma",
              "url": "https://youtu.be/alWHBV5ScQ4",
              "imagen": "assets/video-ingreso.jpg"
            }
          ]
        }
      ],
      "etiqueta": "Lo básico",
      "glosario": [],
      "problemas": [
        {
          "grupo": "Ingreso",
          "titulo": "No sé con qué datos iniciar sesión en TIMBÓ",
          "solucion": [
            "**Usuario:** el mismo usuario de Intranet (CUIL, IUP o correo electrónico).",
            "**Contraseña:** la misma contraseña utilizada para el recibo de sueldo.",
            "Si aún no contás con una cuenta, deberás crearla seleccionando la opción **Crear cuenta**."
          ],
          "ok": true
        },
        {
          "grupo": "Ingreso",
          "titulo": "Olvidé mi contraseña",
          "causa": "La contraseña de TIMBÓ es la misma que utilizás para el recibo de sueldo.",
          "solucion": [
            "En la pantalla de ingreso, hacé clic en **¿Olvidaste tu contraseña?**"
          ],
          "ok": true
        },
        {
          "grupo": "Ingreso",
          "titulo": "El menú aparece vacío o con pocas opciones",
          "causa": "El usuario no está asignado a una oficina o no tiene los permisos correspondientes.",
          "solucion": "Solicitá el alta y los permisos ante la Dirección Provincial de Control de Procesos y Planificación Estratégica, dependiente del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano o Candela Tognotti. Solo con el alta y los permisos asignados se puede gestionar dentro de los módulos.",
          "ok": true
        }
      ]
    },
    {
      "slug": "expediente-electronico",
      "icono": "📂",
      "numero": 1,
      "estado": "activo",
      "nombre": "TIMBÓ Expediente Electrónico",
      "descripcion": "Los expedientes electrónicos reemplazan a los expedientes en papel y permiten realizar toda la tramitación de forma completamente digital.",
      "actualizado": "Noviembre 2026",
      "reglas": [],
      "secciones": [
        {
          "slug": "iniciar",
          "nombre": "Solicitud de caratulación",
          "descripcion": "Pedir la carátula y seguir su aprobación.",
          "lecciones": [
            {
              "slug": "abrir-expediente",
              "titulo": "Solicitar la carátula",
              "pregunta": "¿Cómo inicio un expediente electrónico?",
              "nivel": "basico",
              "min": 5,
              "claves": "abrir crear iniciar nuevo expediente caratula caratulacion solicitud motivo codigo tramite urgente oficina caratuladora mesa de movimientos iniciador renuncia visibilidad gestiones categorias urgente autoridad competente reservado publica agente jubilacion suplemento pedir solicitar caratular",
              "bloques": [
                {
                  "t": "p",
                  "x": "Para iniciar un expediente electrónico:"
                },
                {
                  "t": "pasos",
                  "x": [
                    "Ingresá a [[Expedientes → Solicitud de caratulación]] y seleccioná {{boton:Nuevo Trámite}}.",
                    "Completá el formulario, indicando:"
                  ]
                },
                {
                  "t": "campos",
                  "x": [
                    {
                      "c": "La solicitud es para",
                      "t": [
                        "Seleccioná **Interna**."
                      ]
                    },
                    {
                      "c": "Urgencia",
                      "t": [
                        "Indicá si el trámite es urgente o no. Solo debe marcarse como urgente cuando realmente se requiera y una autoridad competente así lo indique. En cualquier otro caso, seleccioná que no es urgente."
                      ]
                    },
                    {
                      "c": "Código del Trámite",
                      "t": [
                        "El correspondiente a la gestión. [Ver códigos de trámite habilitados →](#/t/expediente-electronico/l/codigos-tramite)"
                      ]
                    },
                    {
                      "c": "Oficina caratuladora",
                      "t": [
                        "En el Ministerio de Salud se utiliza:",
                        "* Oficina de Nivel Superior: **MS - Ministerio de Salud - 00.01.19**.",
                        "* Oficina de Nivel Inferior: **MS-DGD-ME - Mesa de Movimientos - 00.01.19.07.01.01.01**."
                      ]
                    },
                    {
                      "c": "Información del Iniciador",
                      "t": [
                        "Por defecto, el sistema completa los datos del usuario que opera la plataforma. Estos datos deben reemplazarse por los de la oficina que solicita la caratulación.",
                        "* **Nombre y Apellido/Oficina:** corresponde a la oficina que solicita la carátula.",
                        "* **Email:** el de la oficina; si no dispusiera de uno, el correo personal de quien solicita la carátula.",
                        "* **Teléfono:** el de la oficina; en su defecto, un teléfono de contacto directo, de forma que quien continúe la tramitación pueda comunicarse ante cualquier duda.",
                        "! **Importante:** cuando el trámite se refiere a un agente distinto de quien lo inicia (por ejemplo, una renuncia, una jubilación o una solicitud de suplemento), debe completarse el nombre y apellido de ese agente."
                      ]
                    },
                    {
                      "c": "Motivo",
                      "t": [
                        "Resumen conciso del tema o gestión, que sirve como referencia rápida para identificar el expediente. Se recomienda incluir datos identificatorios —nombre y apellido, DNI, CUIL o el número de un expediente anterior— evitando abreviaturas.",
                        "! **Importante:** para el caso de renuncia de un agente, debe consignarse: “Renuncia”, nombre y apellido, DNI, cargo del agente renunciante y lugar de desempeño. El mismo criterio se aplica a cualquier gestión referida a un agente en particular."
                      ]
                    },
                    {
                      "c": "Visibilidad del expediente",
                      "t": [
                        "**Pública.** Es la opción predeterminada y debe mantenerse así.",
                        "! **Importante:** si el expediente se marca como reservado, no se pueden realizar pases."
                      ]
                    }
                  ]
                },
                {
                  "t": "p",
                  "x": "Una vez completados todos los datos, presioná **Guardar**."
                },
                {
                  "t": "p",
                  "x": "La solicitud queda visible en la pestaña **En curso**, a la espera de que la oficina caratuladora la apruebe o la rechace. [Ver evaluación de la solicitud →](#/t/expediente-electronico/l/estado-solicitud)"
                }
              ]
            },
            {
              "slug": "estado-solicitud",
              "titulo": "Evaluación de la solicitud",
              "pregunta": "¿Cómo sé si aprobaron o rechazaron mi carátula?",
              "nivel": "basico",
              "min": 3,
              "claves": "evaluacion solicitud caratula aprobada rechazada rechazo motivo historial caratuladas rechazadas en curso denominacion numero expediente ee appsf pe prefijo año numeracion sigla organismo leer rechazada no se retoma nueva solicitud",
              "bloques": [
                {
                  "t": "p",
                  "x": "La oficina caratuladora visualiza las solicitudes pendientes y verifica que el **código de trámite** y el **motivo** sean coherentes."
                },
                {
                  "t": "p",
                  "x": "En [[Expedientes → Solicitud de caratulación]] hay tres pestañas:"
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "En curso",
                      "x": "La solicitud está esperando que la oficina caratuladora la revise.",
                      "icono": "reloj"
                    },
                    {
                      "titulo": "Caratuladas",
                      "x": "Aprobada: el expediente queda caratulado y recibe su número identificatorio, por ejemplo EE-2026-00000000-APPSF-PE.",
                      "icono": "check",
                      "tono": "ok"
                    },
                    {
                      "titulo": "Rechazadas",
                      "x": "No fue aprobada. Revisá el motivo del rechazo en ⋮ → **Historial** y generá una nueva solicitud, corrigiendo los datos que fueron observados.",
                      "icono": "rechazo",
                      "tono": "alerta"
                    }
                  ]
                },
                {
                  "t": "aviso",
                  "x": "**Importante:** una solicitud rechazada no puede retomarse ni modificarse. Para continuar con la gestión, es necesario generar una **nueva solicitud de caratulación**."
                },
                {
                  "t": "h3",
                  "x": "Denominación de los expedientes"
                },
                {
                  "t": "p",
                  "x": "Los expedientes electrónicos poseen una identificación compuesta por:"
                },
                {
                  "t": "cadena",
                  "x": [
                    [
                      "EE",
                      "Expediente Electrónico"
                    ],
                    [
                      "2026",
                      "Año de creación"
                    ],
                    [
                      "00000000",
                      "Número correlativo de 8 dígitos"
                    ],
                    [
                      "APPSF",
                      "Administración Pública de Santa Fe"
                    ],
                    [
                      "PE",
                      "Organismo emisor: generado en un ministerio"
                    ]
                  ]
                },
                {
                  "t": "info",
                  "x": "Ejemplo: **EE-2026-00000000-APPSF-PE**."
                }
              ]
            },
            {
              "slug": "codigos-tramite",
              "titulo": "Códigos de trámite habilitados",
              "pregunta": "¿Qué código de trámite elijo?",
              "nivel": "basico",
              "min": 3,
              "claves": "codigos codigo tramite tema gestiones habilitadas lista categorias",
              "bloques": [
                {
                  "t": "p",
                  "x": "Este listado es una **guía orientativa** para que conozcas qué tipo de gestiones podés iniciar mediante la solicitud de caratulación. Escribí una palabra para filtrar la lista."
                },
                {
                  "t": "aviso",
                  "x": "**Importante:** los códigos de trámite se actualizan constantemente. Al momento de solicitar la carátula, buscá siempre el código correspondiente directamente en TIMBÓ, donde podés encontrar más opciones que las que figuran en este listado."
                },
                {
                  "t": "filtrable",
                  "x": [
                    "Aceptación de Donaciones",
                    "Aceptación/Ejecución de póliza",
                    "Actualización normativa",
                    "Adecuación de estructura orgánica",
                    "Adicional por título",
                    "Adscripción de personal",
                    "Alta/Baja Bienes Inmuebles",
                    "Alta/Baja Bienes Muebles",
                    "Asesoramiento e interpretación normativa",
                    "Asignación de mayores funciones",
                    "Asignación de partidas especiales",
                    "Asignación de partidas para programas y proyectos",
                    "Asignación de tareas acordes",
                    "Asignación Fondos Nacionales",
                    "Autorización de gastos por habilitación",
                    "Autorización gastos de funcionamiento - Resolución Conjunta",
                    "Autorización para reparaciones",
                    "Baja de garantías por adjudicación",
                    "Balance de movimientos",
                    "Cambio de agrupamiento",
                    "Cambio de Partidas Presupuestarias - Por Decreto del Poder Ejecutivo",
                    "Cambio de Partidas Presupuestarias - Por resolución conjunta de Ministro, Secretario de Estado o Titular de Organismo o Entidad",
                    "Cambio de Partidas Presupuestarias - Por resolución conjunta entre Ministro/s, Secretario/s de Estado y el Fiscal de Estado; y el Ministro de Economía",
                    "Cambio de Partidas Presupuestarias - Por Resolución de Secretario o Subsecretario Ministerial",
                    "Certificación de pagos",
                    "Certificación de Pagos Mensualizados/Periódicos - Gestión Única",
                    "Certificación de Pagos Múltiples - Gestión Única",
                    "Certificación de Registro de Inventario Provincial - Bienes Inmuebles",
                    "Certificación Técnica de Bienes y/o Servicios",
                    "Cese de pasantes",
                    "Comisión de Servicios",
                    "Compensaciones por desarraigo o traslado",
                    "Compromiso preventivo de fondos",
                    "Concursos y quiebras",
                    "Constitución y registro de fianzas y otras garantías",
                    "Consumos de Internet y Comunicación - Dec. 2157/24",
                    "Contratación por convenio marco",
                    "Contrato de cesión",
                    "Contrato de comodato",
                    "Contratos - Ampliaciones y adicionales",
                    "Contratos: prórroga de plazos",
                    "Convenio de pasantías",
                    "Convocatoria a audiencia o asamblea",
                    "Creación de nuevo programa y/o proyecto",
                    "Cuenta bancaria - Creación o administración",
                    "Cuenta bancaria - Designación o cese de responsable",
                    "Cumplimientos de sentencias y acuerdos",
                    "Declaración de Interés",
                    "Delegación de facultades / Firmas",
                    "Descuento de haberes",
                    "Designación de personal",
                    "Designación/Renovación de pasantes",
                    "Designaciones especiales",
                    "Desistimiento",
                    "Devolución de fondos",
                    "Efectores de Salud - Recupero de fondos",
                    "Expropiación / Constitución de servidumbre administrativa",
                    "Fondo para la Reparación de Efectores de Salud (FONRES) - solicitud",
                    "Fondos Internos: Asignación, rendición, reposición y devolución",
                    "Gastos de representación jerárquica - Manutención",
                    "Gestión de inventarios y almacenes",
                    "Gestión de permisos o autorizaciones",
                    "Gestión Directa - Entre Organismos Oficiales del Sector Público",
                    "Gestión Directa - Exclusividad",
                    "Gestión Directa - In Situ",
                    "Gestión Directa - Ley 14241 Estado de Emergencia Social, Educativa y Sanitaria",
                    "Gestión Directa - Licitación/Concurso desierto o fracasado",
                    "Gestión Directa - Por Especialización",
                    "Gestión Directa - Por Monto Menor al Tope",
                    "Gestión Directa - Por Reparación de Maquinaria",
                    "Gestión Directa - Por urgencias o emergencias",
                    "Gestiones contables y financieras",
                    "Gestiones impositivas varias",
                    "Guardias Técnicas Pasivas - Sectoriales Informáticas",
                    "Haberes indebidamente percibidos - Recupero",
                    "Habilitación de Profesionales y Establecimientos",
                    "Inasistencia injustificada",
                    "Incapacidad laboral temporal",
                    "Incorporación Saldos no Invertidos",
                    "Indemnizaciones por fallecimiento",
                    "Indemnizaciones por incapacidad",
                    "Índices y valores de referencia",
                    "Información de Bienes Inmuebles - Destino y Ocupación",
                    "Informe de auditoría",
                    "Intervención y Asesoramiento Técnico de Obras",
                    "Licencia con goce de haberes",
                    "Licencia deportiva",
                    "Licencia sin goce de haberes",
                    "Licitación acelerada",
                    "Licitación/Concurso Privado",
                    "Licitación/Concurso Público",
                    "Liquidación de gastos de funcionamiento",
                    "Liquidaciones y pagos",
                    "Locación de inmuebles - Nuevo Alquiler",
                    "Locación de Inmuebles - Renovación de alquileres",
                    "Mantenimiento y Obras Menores - Proyectos",
                    "Mecanismo de Elementos Traumatológicos",
                    "Modificación de padrón de inmuebles para la compensación de Servicios Básicos",
                    "Neutralización de obras",
                    "Notas - Presentaciones ciudadanas",
                    "Notificación de decisión judicial (cautelar/sentencia/sentencia firme)",
                    "Obras - Plan de Trabajo",
                    "Obras: adicionales",
                    "Obras: ejecución",
                    "Obras: recepción provisoria/definitiva",
                    "Obras: trabajos complementarios",
                    "Oficio Judicial",
                    "Pago de licencias no gozadas",
                    "Pago mensual de pasantías",
                    "Partidas especiales",
                    "Partidas Presupuestarias Varias",
                    "Permuta de personal",
                    "Personal de Asistencia Técnica y Autoridades Superiores - Cese o renuncia",
                    "Personal de Asistencia Técnica y Autoridades Superiores - Nombramiento",
                    "Personal Interino - Reemplazante - Decreto 3202/05 - Cese o Renuncia",
                    "Personal Permanente de la Administración Pública - Cese o renuncia",
                    "Presentación de Informe",
                    "Procedimiento sancionatorio",
                    "Proceso de trabajo interno",
                    "Programa Federal Incluir Salud - Solicitud de prestaciones",
                    "Programas de becas",
                    "Promoción Automática",
                    "Pronto Despacho",
                    "Prórroga de Licencia Anual Ordinaria (LAO)",
                    "Reconocimiento de Antigüedad - Personal de Asistencia Técnica y Autoridades Superiores - Para pago",
                    "Reconocimiento de Antigüedad - Personal de Planta - Para LAO",
                    "Reconocimiento de Antigüedad - Personal de Planta - Para pago",
                    "Reconocimiento de horas compensatorias",
                    "Reconocimiento de Servicios",
                    "Reconocimiento y pago de intereses a proveedores",
                    "Recursos, impugnaciones y reclamos administrativos",
                    "Redeterminación de precios",
                    "Régimen Disciplinario - Actuaciones Administrativas",
                    "Registro de asistencia y horarios",
                    "Regulación de nuevo procedimiento administrativo",
                    "Reintegro de gastos de sepelio",
                    "Rendición de gastos de funcionamiento",
                    "Rendiciones: presentación por lotes",
                    "Solicitud de acogimiento al régimen de regularización dominial",
                    "Solicitud de cómputo diferenciado",
                    "Solicitud de descarte documental",
                    "Solicitud de Informe Técnico Económico Financiero",
                    "Solicitud de informes",
                    "Solicitud de Licencia",
                    "Solicitud de reintegro de Combustible",
                    "Suplementos - Cese",
                    "Suplementos - Otorgamiento",
                    "Suscripción de Convenio",
                    "Tramitaciones Varias",
                    "Transferencia de Cargos Vacantes",
                    "Traslado de personal",
                    "YPF Ruta - Adhesión y registro",
                    "YPF Ruta - Rendición de Gastos"
                  ]
                }
              ]
            }
          ],
          "icono": "📋"
        },
        {
          "slug": "gestion",
          "nombre": "Gestión",
          "descripcion": "Agregar documentación y realizar pases de los expedientes recibidos.",
          "lecciones": [
            {
              "slug": "tomar-expediente",
              "titulo": "Asignar y desasignar expedientes",
              "pregunta": "¿Cómo me asigno o desasigno un expediente?",
              "nivel": "basico",
              "min": 3,
              "claves": "tomar asignar asignarme desasignar todos azul asignados gestion gestor de expediente asignar a mi mismo cuil asignar a otra persona bandeja gestion",
              "bloques": [
                {
                  "t": "p",
                  "x": "Cuando llega un expediente a tu oficina, lo recibís en [[Expedientes → Gestión]], en la bandeja **Gestión**."
                },
                {
                  "t": "info",
                  "x": "Para poder trabajar con el expediente, tenés que asignártelo a vos mismo. Solo así pasa a tu bandeja **Asignados**."
                },
                {
                  "t": "h3",
                  "x": "Asignarte un expediente"
                },
                {
                  "t": "pasos",
                  "x": [
                    "En la bandeja **Gestión**, hacé clic en el ícono de persona en azul con la leyenda **Todos**.",
                    "Seleccioná **Asignar a mí mismo**."
                  ]
                },
                {
                  "t": "p",
                  "x": "El expediente pasa a tu bandeja **Asignados** y ya podés trabajar sobre él. Los expedientes cuya carátula solicitaste vos aparecen, por defecto, en esa bandeja."
                },
                {
                  "t": "h3",
                  "x": "Desasignar un expediente"
                },
                {
                  "t": "p",
                  "x": "Si otro integrante de la oficina debe continuar la tramitación, el usuario que tiene asignado el expediente debe hacer clic en el ícono de persona en azul donde figura su nombre y apellido. Ahí tiene dos opciones:"
                },
                {
                  "t": "lista",
                  "x": [
                    "**Desasignar expediente**, para que lo tome otra persona. El expediente vuelve a la bandeja **Gestión** con el ícono de persona en azul y la leyenda **Todos**.",
                    "**Asignarlo directamente** a otra persona, ingresando su número de CUIL. En el ícono figura el nombre de la persona a la que se lo asignaste."
                  ]
                },
                {
                  "t": "info",
                  "x": "Para trabajar sobre el expediente, ingresá desde el menú de tres puntos ( ⋮ ) a **Gestor de expediente**."
                }
              ]
            },
            {
              "slug": "contenido-expediente",
              "titulo": "Contenido del expediente",
              "pregunta": "¿Qué partes tiene un expediente?",
              "nivel": "basico",
              "min": 3,
              "claves": "contenido datos documentos incorporados informativos pendientes orden fojas previsualizacion",
              "bloques": [
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Datos del expediente",
                      "x": "Información general del expediente.",
                      "icono": "documento"
                    },
                    {
                      "titulo": "Documentos incorporados",
                      "x": "Poseen un número de orden (equivalente a las fojas del expediente en papel). Siempre deben estar en formato **PDF**.",
                      "icono": "documento"
                    },
                    {
                      "titulo": "Documentos informativos",
                      "x": "Viajan junto con el expediente, pero no ocupan número de orden. Otro usuario, en otra oficina, podrá incorporarlos, eliminarlos o mantenerlos. Admiten otros formatos, por ejemplo **.docx**.",
                      "icono": "documento"
                    },
                    {
                      "titulo": "Documentos pendientes",
                      "x": "Funcionan como una bandeja temporal, previa a su incorporación definitiva.",
                      "icono": "reloj"
                    }
                  ]
                },
                {
                  "t": "info",
                  "x": "**Previsualización de documentos:** para visualizar cada orden o foja del expediente, ingresá a [[Expedientes → Gestión]], localizá el expediente en la bandeja de Gestión o Asignados y, desde el menú de tres puntos, ingresá a la vista de la documentación. Desde **Previsualización de documentos** podés recorrer todos los documentos incorporados con las teclas de dirección o haciendo clic."
                }
              ]
            },
            {
              "slug": "subir-archivo",
              "titulo": "Incorporar documentación externa",
              "pregunta": "¿Cómo subo e incorporo un archivo al expediente?",
              "nivel": "basico",
              "min": 3,
              "claves": "subir archivo adjuntar incorporar documento pdf 50 mb nombre referencia previsualizar orden firma electronica gestor del expediente tres puntos final de la pagina acciones subir nuevo archivo",
              "bloques": [
                {
                  "t": "requisitos",
                  "x": [
                    "Ingresar desde el menú ( ☰ ) a [[Expedientes → Gestión]] y abrir la bandeja **Asignados**.",
                    "**Importante:** tener el expediente en tu bandeja **Asignados**, porque es la única forma de trabajar sobre él. Si está en **Gestión**, primero [asignátelo](#/t/expediente-electronico/l/tomar-expediente).",
                    "Trabajar siempre desde el menú de tres puntos ( ⋮ ) del expediente."
                  ]
                },
                {
                  "t": "pasos",
                  "x": [
                    "En el expediente, abrí el menú de tres puntos ( ⋮ ) y seleccioná **Gestor de expediente**.",
                    "Bajá hasta el final de la página y seleccioná [[Acciones → Subir nuevo archivo]].",
                    "Si el documento debe incorporarse al expediente como parte de su orden documental, debe estar en formato **PDF**. Si solo acompaña como documento informativo, puede cargarse en otros formatos, por ejemplo **.docx**. Tamaño máximo: **50 MB** por archivo.",
                    "Completá los campos **Nombre** (título del archivo) y **Referencia** (descripción clara que facilite su identificación; ambos campos pueden coincidir, siempre que el contenido sea identificable).",
                    "Hacé clic en **Subir**: el archivo queda disponible en Documentos pendientes.",
                    "Antes de incorporarlo definitivamente, se recomienda usar **Previsualizar** para verificar que sea el documento correcto.",
                    "Si es correcto, tildá la casilla a la izquierda de su nombre y hacé clic en **Incorporar documento**. El sistema indicará el número de orden asignado (por ejemplo, \"Orden 3\"); hacé clic en **Continuar**.",
                    "El sistema solicitará la firma del documento con [firma electrónica](#/t/expediente-electronico/l/tipos-firma)."
                  ]
                }
              ]
            },
            {
              "slug": "tipos-firma",
              "titulo": "Firma electrónica",
              "pregunta": "¿Cómo firmo los documentos que incorporo a un expediente?",
              "nivel": "basico",
              "min": 3,
              "claves": "firma electronica firmar documento incorporar firmador digital inhabilitado moorea signer token barra no funciona no puedo firmar",
              "bloques": [
                {
                  "t": "p",
                  "x": "Cada vez que incorporás un documento a TIMBÓ, el sistema te pide que lo firmes electrónicamente. Si el documento no está firmado por otra persona (por ejemplo, con el Firmador Digital Web u otro medio de firma electrónica), lo tiene que firmar el usuario que lo está subiendo."
                },
                {
                  "t": "info",
                  "x": "Es una regla general de TIMBÓ y no se puede cambiar."
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Firma electrónica",
                      "x": "Es la de uso diario. En TIMBÓ se realiza con tu propio usuario: si el documento que incorporás no tiene firma electrónica, el sistema te pide que lo firmes. Fuera de TIMBÓ, podés firmar con el Firmador Digital Web, al que se accede con tu ID Ciudadana.",
                      "icono": "usuario"
                    },
                    {
                      "titulo": "Firma digital",
                      "x": "Se realiza con token y está reservada para el gobernador, los ministros y ciertos secretarios.",
                      "icono": "token"
                    }
                  ],
                  "vs": true
                },
                {
                  "t": "h3",
                  "x": "Cómo firmar al incorporar un documento"
                },
                {
                  "t": "p",
                  "x": "Al incorporar el documento, vas a ver el cartel **Firmador digital inhabilitado**. **No es un error**: aparece porque el sistema muestra primero la firma digital, que requiere token."
                },
                {
                  "t": "pasos",
                  "x": [
                    "Con la **barra gris** de la derecha de la ventana, bajá hasta el final.",
                    "En **Seleccione el sistema de firma que quiere utilizar**, seleccioná **Firma electrónica**."
                  ]
                },
                {
                  "t": "imagen",
                  "src": "assets/firma-electronica-1.jpg",
                  "alt": "Ventana Incorporar Documentos con el cartel Firmador digital inhabilitado y la barra gris marcada",
                  "x": "**1.** Ignorá el cartel y bajá con la barra gris."
                },
                {
                  "t": "imagen",
                  "src": "assets/firma-electronica-2.jpg",
                  "alt": "Opciones Firma electrónica y Firma digital, con Firma electrónica marcada",
                  "x": "**2.** Seleccioná **Firma electrónica**."
                }
              ]
            },
            {
              "slug": "vincular-documento",
              "titulo": "Vincular documentos oficiales",
              "pregunta": "¿Cómo vinculo un documento oficial a un expediente electrónico?",
              "nivel": "basico",
              "min": 3,
              "claves": "vincular documento oficial numero incorporar nota firmada vincular documentos oficiales ya creado expediente creado",
              "bloques": [
                {
                  "t": "requisitos",
                  "x": [
                    "Ingresar desde el menú ( ☰ ) a [[Expedientes → Gestión]] y abrir la bandeja **Asignados**.",
                    "**Importante:** tener el expediente en tu bandeja **Asignados**, porque es la única forma de trabajar sobre él. Si está en **Gestión**, primero [asignátelo](#/t/expediente-electronico/l/tomar-expediente).",
                    "Trabajar siempre desde el menú de tres puntos ( ⋮ ) del expediente."
                  ]
                },
                {
                  "t": "p",
                  "x": "Permite vincular un **documento oficial ya creado en TIMBÓ** a un **expediente electrónico** que también se encuentra creado en TIMBÓ."
                },
                {
                  "t": "pasos",
                  "x": [
                    "En el expediente, abrí el menú de tres puntos ( ⋮ ) y seleccioná **Gestor de expediente**.",
                    "Bajá hasta el final de la página y seleccioná [[Acciones → Vincular documento oficial]].",
                    "Ingresá el número de documento oficial correspondiente y corroborá que la referencia mostrada sea la correcta.",
                    "Hacé clic en **Vincular**.",
                    "Si es correcto, tildá la casilla a la izquierda de su nombre y hacé clic en **Incorporar documento**. El sistema indicará el número de orden asignado; hacé clic en **Continuar**.",
                    "En este caso no es necesario volver a firmarlo, ya que conserva la firma con la que fue emitido."
                  ]
                }
              ]
            },
            {
              "slug": "enviar-pase",
              "titulo": "Envío del expediente (pase)",
              "pregunta": "¿Cómo envío un expediente a otra oficina?",
              "nivel": "basico",
              "min": 3,
              "claves": "pase enviar remitir derivar mandar oficina providencia comentario codigo destinataria oficina primaria secundaria otro ministerio organismo descentralizado dependencia desaparece bandeja",
              "bloques": [
                {
                  "t": "requisitos",
                  "x": [
                    "Ingresar desde el menú ( ☰ ) a [[Expedientes → Gestión]] y abrir la bandeja **Asignados**.",
                    "**Importante:** tener el expediente en tu bandeja **Asignados**, porque es la única forma de trabajar sobre él. Si está en **Gestión**, primero [asignátelo](#/t/expediente-electronico/l/tomar-expediente).",
                    "Trabajar siempre desde el menú de tres puntos ( ⋮ ) del expediente."
                  ]
                },
                {
                  "t": "p",
                  "x": "Una vez incorporada toda la documentación necesaria, el expediente puede enviarse a otra oficina de dos maneras: desde **Enviar expediente** (al final de la pantalla), seleccionando **Realizar pase**, o desde el menú de tres puntos ( ⋮ ), seleccionando [[Acciones → Realizar pase]]. Luego:"
                },
                {
                  "t": "pasos",
                  "x": [
                    [
                      "Seleccioná la oficina destinataria:",
                      "* **Oficina primaria:** seleccioná **MS - Ministerio de Salud - 00.01.19**.",
                      "* **Oficina secundaria:** buscá la oficina dependiente del Ministerio a la cual querés enviar el expediente (por palabra clave o código identificatorio).",
                      "! **Importante:** si el expediente debe enviarse a otro ministerio u organismo descentralizado, en **Oficina primaria** buscá la dependencia correspondiente y luego, en **Oficina secundaria**, la oficina de esa dependencia a la cual querés enviarlo."
                    ],
                    "Completá el comentario obligatorio o **providencia**, indicando el motivo del pase y la acción que deberá realizar la oficina receptora (por ejemplo, elaborar un informe, incorporar documentación faltante o continuar el trámite). No corresponde identificar la oficina destinataria en el comentario, ya que ese dato se indicó en el paso anterior.",
                    "Confirmá la operación."
                  ]
                },
                {
                  "t": "p",
                  "x": "Cuando el expediente llega a la nueva oficina, aparece en la bandeja **Gestión** de esa oficina, donde cualquier usuario autorizado puede asignárselo y continuar la tramitación."
                },
                {
                  "t": "aviso",
                  "x": "**Importante:** una vez realizado el pase, el expediente deja de estar en tus bandejas y en tu oficina. No vas a poder verlo hasta que vuelva a ser enviado a tu oficina. Si necesitás saber dónde se encuentra, buscalo en [[Expedientes → Consulta]]."
                }
              ]
            },
            {
              "slug": "guarda-temporal",
              "titulo": "Guarda temporal",
              "pregunta": "¿Cómo envío un expediente a guarda temporal?",
              "nivel": "basico",
              "min": 3,
              "claves": "guarda temporal espera detenido informe dictamen mesa de movimientos permiso retomar reactivar volver a carga de documentacion mesa de movimientos pase solicitar guarda finalizado tramite permiso",
              "bloques": [
                {
                  "t": "requisitos",
                  "x": [
                    "Ingresar desde el menú ( ☰ ) a [[Expedientes → Gestión]] y abrir la bandeja **Asignados**.",
                    "**Importante:** tener el expediente en tu bandeja **Asignados**, porque es la única forma de trabajar sobre él. Si está en **Gestión**, primero [asignátelo](#/t/expediente-electronico/l/tomar-expediente).",
                    "Trabajar siempre desde el menú de tres puntos ( ⋮ ) del expediente."
                  ]
                },
                {
                  "t": "p",
                  "x": "Una vez incorporada toda la documentación necesaria y finalizado el trámite correspondiente, podés enviar el expediente a **Guarda temporal** realizando un pase, como cualquier otro, con destino a la **Mesa de Movimientos**:"
                },
                {
                  "t": "pasos",
                  "x": [
                    "En el expediente, abrí el menú de tres puntos ( ⋮ ) y seleccioná [[Acciones → Realizar pase]].",
                    [
                      "Seleccioná la oficina destinataria:",
                      "* **Oficina primaria:** seleccioná **MS - Ministerio de Salud - 00.01.19**.",
                      "* **Oficina secundaria:** seleccioná **MS-DGD-ME - Mesa de Movimientos - 00.01.19.07.01.01.01**."
                    ],
                    "Completá el comentario obligatorio o **providencia**, solicitando la guarda temporal del expediente e indicando los motivos que justifican el pedido.",
                    "Confirmá la operación."
                  ]
                },
                {
                  "t": "info",
                  "x": "La **Mesa de Movimientos** es la única oficina habilitada en el Ministerio de Salud para enviar expedientes a Guarda temporal."
                },
                {
                  "t": "h3",
                  "x": "Diferencia entre Archivo y Guarda temporal"
                },
                {
                  "t": "opciones",
                  "separador": "vs",
                  "x": [
                    {
                      "titulo": "Archivo",
                      "etiqueta": "Irreversible",
                      "bloques": [
                        {
                          "t": "p",
                          "x": "Es **irreversible**: el expediente no puede volver a trabajarse y solo queda disponible para consulta."
                        }
                      ],
                      "icono": "reservado",
                      "tono": "alerta"
                    },
                    {
                      "titulo": "Guarda temporal",
                      "etiqueta": "Se puede retomar",
                      "bloques": [
                        {
                          "t": "p",
                          "x": "El expediente queda resguardado temporalmente por la **Mesa de Movimientos**. Si necesitás volver a trabajarlo, podés solicitarle que lo retire de la guarda y lo devuelva a tu oficina (bandeja de expedientes)."
                        }
                      ],
                      "icono": "reloj",
                      "tono": "ok"
                    }
                  ]
                },
                {
                  "t": "h3",
                  "x": "Usuarios con permiso de Guarda temporal"
                },
                {
                  "t": "aviso",
                  "x": "**Atención:** esta opción está disponible únicamente para los usuarios que cuentan con el permiso correspondiente, que se otorga de manera excepcional. Si no lo tenés, seguí el procedimiento anterior."
                },
                {
                  "t": "p",
                  "x": "Los usuarios con este permiso pueden enviar el expediente a **Guarda temporal** mediante **Enviar expediente**. Resulta útil cuando una tramitación queda momentáneamente detenida a la espera de documentación, informes o dictámenes; luego puede reactivarse y continuar su recorrido normal."
                },
                {
                  "t": "p",
                  "x": "Para retomarlo, ingresá a la bandeja **Guarda temporal**, abrí el menú de tres puntos ( ⋮ ) y seleccioná **Volver a carga de documentación**. El expediente vuelve a la bandeja **Gestión**."
                }
              ]
            },
            {
              "slug": "archivo",
              "titulo": "Archivo",
              "pregunta": "¿Cómo archivo un expediente?",
              "nivel": "basico",
              "min": 3,
              "claves": "archivo archivar cerrar terminar finalizar irreversible archivar archivo irreversible sin efecto actuaciones separadas otro expediente diferencia guarda temporal como archivo",
              "bloques": [
                {
                  "t": "requisitos",
                  "x": [
                    "Ingresar desde el menú ( ☰ ) a [[Expedientes → Gestión]] y abrir la bandeja **Asignados**.",
                    "**Importante:** tener el expediente en tu bandeja **Asignados**, porque es la única forma de trabajar sobre él. Si está en **Gestión**, primero [asignátelo](#/t/expediente-electronico/l/tomar-expediente).",
                    "Trabajar siempre desde el menú de tres puntos ( ⋮ ) del expediente."
                  ]
                },
                {
                  "t": "p",
                  "x": "El **Archivo** es el último paso en la vida de un expediente. Podés usar esta opción cuando el trámite quedó sin efecto, ya sea porque esa gestión no se va a continuar o porque se tramita por actuaciones separadas, es decir, en otro expediente electrónico."
                },
                {
                  "t": "aviso",
                  "x": "Es irreversible: una vez archivado, el expediente ya no puede volver a trabajarse y solo queda disponible para consulta."
                },
                {
                  "t": "info",
                  "x": "**Recomendación:** antes de archivar, te sugerimos enviar el expediente a **Guarda temporal**. [Ver cómo enviar un expediente a guarda temporal →](#/t/expediente-electronico/l/guarda-temporal)"
                },
                {
                  "t": "p",
                  "x": "Para archivar un expediente, realizá un pase, como cualquier otro, con destino a la **Mesa de Movimientos**:"
                },
                {
                  "t": "pasos",
                  "x": [
                    "En el expediente, abrí el menú de tres puntos ( ⋮ ) y seleccioná [[Acciones → Realizar pase]].",
                    [
                      "Seleccioná la oficina destinataria:",
                      "* **Oficina primaria:** seleccioná **MS - Ministerio de Salud - 00.01.19**.",
                      "* **Oficina secundaria:** seleccioná **MS-DGD-ME - Mesa de Movimientos - 00.01.19.07.01.01.01**."
                    ],
                    "Completá el comentario obligatorio o **providencia**, solicitando el archivo del expediente y justificando el motivo.",
                    "Confirmá la operación."
                  ]
                },
                {
                  "t": "info",
                  "x": "La **Mesa de Movimientos** es la única oficina habilitada en el Ministerio de Salud para archivar expedientes."
                },
                {
                  "t": "h3",
                  "x": "Diferencia entre Archivo y Guarda temporal"
                },
                {
                  "t": "opciones",
                  "separador": "vs",
                  "x": [
                    {
                      "titulo": "Archivo",
                      "etiqueta": "Irreversible",
                      "bloques": [
                        {
                          "t": "p",
                          "x": "Es **irreversible**: el expediente no puede volver a trabajarse y solo queda disponible para consulta."
                        }
                      ],
                      "icono": "reservado",
                      "tono": "alerta"
                    },
                    {
                      "titulo": "Guarda temporal",
                      "etiqueta": "Se puede retomar",
                      "bloques": [
                        {
                          "t": "p",
                          "x": "El expediente queda resguardado temporalmente por la **Mesa de Movimientos**. Si necesitás volver a trabajarlo, podés solicitarle que lo retire de la guarda y lo devuelva a tu oficina (bandeja de expedientes)."
                        }
                      ],
                      "icono": "reloj",
                      "tono": "ok"
                    }
                  ]
                },
                {
                  "t": "h3",
                  "x": "Usuarios con permiso de Archivo"
                },
                {
                  "t": "aviso",
                  "x": "**Atención:** esta opción está disponible únicamente para los usuarios que cuentan con el permiso correspondiente, que se otorga de manera excepcional. Si no lo tenés, seguí el procedimiento anterior."
                },
                {
                  "t": "p",
                  "x": "Los usuarios con este permiso pueden archivar el expediente directamente mediante **Enviar expediente**."
                }
              ]
            },
            {
              "slug": "vincular-fusionar",
              "titulo": "Vincular y fusionar expedientes",
              "pregunta": "¿Qué diferencia hay entre vincular y fusionar?",
              "nivel": "basico",
              "min": 3,
              "claves": "vincular fusionar desvincular relacionar unir agregar cuerda floja expedientes permiso especial mesa de movimientos irreversible",
              "bloques": [
                {
                  "t": "requisitos",
                  "x": [
                    "Ingresar desde el menú ( ☰ ) a [[Expedientes → Gestión]] y abrir la bandeja **Asignados**.",
                    "**Importante:** tener el expediente en tu bandeja **Asignados**, porque es la única forma de trabajar sobre él. Si está en **Gestión**, primero [asignátelo](#/t/expediente-electronico/l/tomar-expediente).",
                    "Trabajar siempre desde el menú de tres puntos ( ⋮ ) del expediente."
                  ]
                },
                {
                  "t": "p",
                  "x": "**Vincular** y **fusionar** sirven para relacionar dos o más expedientes. Para hacerlo, los expedientes tienen que estar **a tu cargo** en ese momento."
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "icono": "enlace",
                      "tono": "ok",
                      "titulo": "Vincular",
                      "x": "Los expedientes se agregan y quedan juntos, como el agregado «cuerda floja» del soporte papel. Puede hacerlo cualquier usuario. **Se puede revertir:** si hace falta, se desvinculan."
                    },
                    {
                      "icono": "fusion",
                      "tono": "alerta",
                      "titulo": "Fusionar",
                      "x": "Los expedientes se unen y **ya no se pueden separar**. Requiere un **permiso especial**, que no todos los usuarios tienen."
                    }
                  ],
                  "vs": true
                },
                {
                  "t": "aviso",
                  "x": "Fusionar es irreversible: antes de hacerlo, confirmalo con tu jefatura."
                },
                {
                  "t": "h3",
                  "x": "Cómo vincular"
                },
                {
                  "t": "pasos",
                  "x": [
                    "En el expediente, abrí el menú de tres puntos ( ⋮ ) y hacé clic en **Vincular / Fusionar expedientes**.",
                    "Indicá los expedientes que querés vincular."
                  ]
                },
                {
                  "t": "h3",
                  "x": "Cómo fusionar"
                },
                {
                  "t": "aviso",
                  "x": "Solo pueden fusionar las personas que tienen el **rol asignado** para tal efecto."
                },
                {
                  "t": "p",
                  "x": "Si no tenés ese rol, realizá un pase, como cualquier otro, con destino a la **Mesa de Movimientos**:"
                },
                {
                  "t": "pasos",
                  "x": [
                    "En el expediente, abrí el menú de tres puntos ( ⋮ ) y seleccioná [[Acciones → Realizar pase]].",
                    [
                      "Seleccioná la oficina destinataria:",
                      "* **Oficina primaria:** seleccioná **MS - Ministerio de Salud - 00.01.19**.",
                      "* **Oficina secundaria:** seleccioná **MS-DGD-ME - Mesa de Movimientos - 00.01.19.07.01.01.01**."
                    ],
                    "Completá el comentario obligatorio o **providencia**, solicitando la fusión y justificando el motivo.",
                    "Confirmá la operación."
                  ]
                },
                {
                  "t": "info",
                  "x": "Si tenés el rol asignado, fusioná directamente desde el menú de tres puntos ( ⋮ ), con la opción **Vincular / Fusionar expedientes**."
                }
              ]
            },
            {
              "slug": "subsanar",
              "titulo": "Subsanar documentos",
              "pregunta": "¿Cómo corrijo un documento incorporado?",
              "nivel": "basico",
              "min": 3,
              "claves": "subsanar corregir error equivocado documento incorporado punto naranja",
              "bloques": [
                {
                  "t": "requisitos",
                  "x": [
                    "Ingresar desde el menú ( ☰ ) a [[Expedientes → Gestión]] y abrir la bandeja **Asignados**.",
                    "**Importante:** tener el expediente en tu bandeja **Asignados**, porque es la única forma de trabajar sobre él. Si está en **Gestión**, primero [asignátelo](#/t/expediente-electronico/l/tomar-expediente).",
                    "Trabajar siempre desde el menú de tres puntos ( ⋮ ) del expediente."
                  ]
                },
                {
                  "t": "p",
                  "x": "Los documentos incorporados a un expediente electrónico no pueden eliminarse; sin embargo, es posible corregirlos mediante la herramienta de subsanación, para lo cual es necesario contar previamente con el **Documento Oficial** que se utilizará."
                },
                {
                  "t": "pasos",
                  "x": [
                    "En el expediente, abrí el menú de tres puntos ( ⋮ ) y seleccioná **Gestor de expediente**.",
                    "En [[Documentos del expediente → Documentos incorporados]], hacé clic en **Subsanar documentos**.",
                    "Seleccioná el documento a subsanar y presioná **Continuar**.",
                    "Ingresá el número del Documento Oficial que utilizarás para la corrección, verificá que sea el correcto y hacé clic en **Confirmar**.",
                    [
                      "El documento subsanado queda identificado con un punto de color naranja, y el Documento Oficial correspondiente aparece en Documentos pendientes. Seleccioná ese documento y hacé clic en **Incorporar documentos**."
                    ],
                    "Presioná **Continuar** y luego **Confirmar**."
                  ]
                },
                {
                  "t": "p",
                  "x": "El Documento Oficial queda incorporado al expediente con un nuevo número de orden, indicando que subsana al documento original (que permanece identificado con el punto naranja). Desde el menú de tres puntos, **Ver documento de subsanación** permite visualizar el Documento Oficial incorporado y el número de orden que subsana."
                },
                {
                  "t": "h3",
                  "x": "Video"
                },
                {
                  "t": "video",
                  "titulo": "Cómo subsanar documentos",
                  "url": "https://www.youtube.com/watch?v=LW7dfhIkwmQ",
                  "desc": "Tutorial",
                  "imagen": "assets/yt/LW7dfhIkwmQ.webp"
                }
              ]
            }
          ],
          "icono": "🗂️",
          "intro": [
            {
              "t": "p",
              "x": "Para ingresar, andá a [[Expedientes → Gestión]]. Vas a encontrar las siguientes bandejas: **Asignados**, **Gestión**, **Guarda temporal**, **Archivo** y **Gestión por jerarquía**."
            },
            {
              "t": "p",
              "x": "Las que más vas a usar son **Gestión** y **Asignados**:"
            },
            {
              "t": "opciones",
              "separador": "vs",
              "x": [
                {
                  "titulo": "Gestión",
                  "bloques": [
                    {
                      "t": "p",
                      "x": "Son todos los expedientes que forman parte de tu oficina. En analogía con el papel, son todos los expedientes que llegan o nos traen a la oficina."
                    },
                    {
                      "t": "p",
                      "x": "Podés ver el expediente, pero **no podés trabajar sobre él ni realizar pases**."
                    },
                    {
                      "t": "p",
                      "x": "Para consultarlo, abrí el menú de tres puntos ( ⋮ ) y seleccioná **Ver documentación del expediente**. Vas a ver los **Datos del expediente** y los **Documentos del expediente** (incorporados y pendientes), que solo podés previsualizar."
                    }
                  ],
                  "icono": "ojo"
                },
                {
                  "titulo": "Asignados",
                  "bloques": [
                    {
                      "t": "p",
                      "x": "Son los expedientes que vos vas a poder trabajar. En analogía con el papel, son los expedientes que tenés arriba de tu escritorio."
                    },
                    {
                      "t": "p",
                      "x": "Solo cuando el expediente está en tu bandeja de Asignados podés ver su [contenido completo](#/t/expediente-electronico/l/contenido-expediente), **agregar documentación y realizar pases**."
                    }
                  ],
                  "icono": "usuario",
                  "tono": "ok"
                }
              ]
            },
            {
              "t": "info",
              "x": "Casi todas las acciones están en los tres puntos (⋮) a la derecha de cada expediente o documento. Si no encontrás una opción, buscala ahí."
            }
          ],
          "alFinal": {
            "titulo": "Reglas básicas",
            "bloques": [
              {
                "t": "reglas",
                "x": [
                  "Lo que incorporás a un expediente no se borra.",
                  "Previsualizá siempre los documentos pendientes antes de incorporarlos a un expediente."
                ]
              }
            ]
          }
        },
        {
          "slug": "consulta",
          "nombre": "Consulta",
          "icono": "🔍",
          "descripcion": "Localizar expedientes mediante distintos criterios de búsqueda.",
          "lecciones": [
            {
              "slug": "buscar-expediente",
              "titulo": "Consulta",
              "pregunta": "¿Cómo busco un expediente por número u otros datos?",
              "nivel": "basico",
              "min": 3,
              "claves": "buscar encontrar consulta numero expediente iniciados tramitados caratulados reparticion jerarquia donde se encuentra ubicacion oficina actual usuario actual fecha ultima actualizacion mas informacion historial de pases iniciador tramite motivo tres puntos lupa criterio numero completo buscar por numero no encuentro",
              "bloques": [
                {
                  "t": "p",
                  "x": "Para consultar un expediente, ingresá a [[Expedientes → Consulta]]."
                },
                {
                  "t": "pasos",
                  "x": [
                    [
                      "Seleccioná el criterio de búsqueda:",
                      "* Número de expediente (criterio recomendado)",
                      "* Expedientes iniciados por mí",
                      "* Expedientes tramitados por mí",
                      "* Expedientes caratulados por mí",
                      "* Expedientes caratulados en mi repartición",
                      "* Expedientes caratulados en mi jerarquía"
                    ],
                    "Completá el dato solicitado. Si buscás por número, ingresalo completo (por ejemplo, **EE-2026-00000000-APPSF-PE**) y hacé clic en la lupa.",
                    "Una vez localizado, el sistema muestra el **Nro. de EE**, el **Iniciador**, el **Trámite** y el **Motivo**.",
                    "Hacé clic en los tres puntos ( ⋮ ) y seleccioná **Más información**.",
                    [
                      "Se despliega la información correspondiente a:",
                      "* **Oficina actual**",
                      "* **Usuario actual**",
                      "* **Fecha de última actualización**"
                    ],
                    "Debajo podés consultar el **Historial de pases** del expediente: fecha de cada pase, oficina destino y usuario que lo realizó."
                  ]
                }
              ]
            }
          ]
        },
        {
          "slug": "visibilidad",
          "nombre": "Visibilidad",
          "icono": "👁️",
          "descripcion": "Ver el iniciador, el solicitante y el motivo del expediente, y si es público o reservado.",
          "lecciones": [
            {
              "slug": "visibilidad",
              "titulo": "Visibilidad",
              "pregunta": "¿Cómo consulto el tipo de visibilidad otorgado a un expediente?",
              "nivel": "basico",
              "min": 3,
              "claves": "visibilidad publico reservado responsable solicitante habilitar usuarios tipo de visibilidad publico reservado otorgado buscar expediente numero filtro no se encontro iniciador quien inicio motivo",
              "bloques": [
                {
                  "t": "pasos",
                  "x": [
                    "Ingresá a [[Expedientes → Visibilidad]].",
                    "En el campo **Buscar Expediente**, ingresá el número de expediente completo (por ejemplo, **EE-2026-00000000-APPSF-PE**) y hacé clic en la lupa.",
                    "Se muestra la **Información del Expediente**: el iniciador, el solicitante y el motivo del expediente, e indica si es **público** o **reservado**."
                  ]
                },
                {
                  "t": "aviso",
                  "x": "**Importante:** para consultar la visibilidad es necesario conocer el número de expediente, ya que es el único filtro de búsqueda disponible."
                }
              ]
            }
          ]
        },
        {
          "slug": "gestion-visualizacion",
          "nombre": "Gestión de visualización",
          "icono": "🔗",
          "descripcion": "Compartir la vista de un expediente y consultar los que te compartieron.",
          "lecciones": [
            {
              "slug": "vistas",
              "titulo": "Compartir la vista de un expediente",
              "pregunta": "¿Cómo comparto la vista de un expediente?",
              "nivel": "basico",
              "min": 3,
              "claves": "vista compartir gestion de visualizacion destinatarios periodo otra oficina",
              "bloques": [
                {
                  "t": "p",
                  "x": "**Gestión de visualización** permite compartir la vista de un expediente con otros usuarios y consultar expedientes cuya vista fue compartida."
                },
                {
                  "t": "pasos",
                  "x": [
                    "Ingresá a [[Expedientes → Gestión de visualización]]. En la pestaña **En curso** se visualizan tanto las vistas otorgadas como las recibidas.",
                    "Hacé clic en **Nuevo trámite** y seleccioná **Compartir vista de expediente**.",
                    "Buscá los expedientes a compartir mediante los filtros de búsqueda y presioná **Buscar**.",
                    "Seleccioná los expedientes individualmente o elegí todos los resultados; podés revisarlos y quitar los que no correspondan.",
                    "Seleccioná los destinatarios: usuarios individuales, una lista predefinida o todos los usuarios de una oficina (indicando jurisdicción y oficina, y presionando **Agregar**).",
                    "Revisá la lista de destinatarios y, de ser necesario, eliminá alguno.",
                    "Definí el período de disponibilidad de la vista (fecha de inicio y de finalización) y presioná **Guardar**."
                  ]
                },
                {
                  "t": "info",
                  "x": "Según la cantidad de expedientes y destinatarios seleccionados, el otorgamiento de la vista puede demorar algunos minutos. Las vistas compartidas quedan disponibles en la pestaña **En curso**, y el detalle completo puede consultarse en **Vistas compartidas**."
                }
              ]
            },
            {
              "slug": "vista-compartida",
              "titulo": "Consultar un expediente compartido",
              "pregunta": "¿Cómo veo un expediente que me compartieron?",
              "nivel": "basico",
              "min": 3,
              "claves": "vista recibida compartido consultar gestor de tramite informe generar informe",
              "bloques": [
                {
                  "t": "p",
                  "x": "Ingresá a [[Expedientes → Gestión de visualización]]. Las vistas recibidas están en la pestaña **En curso**. Para acceder al expediente, hacé clic en los tres puntos (⋮) y seleccioná **Gestor de trámite**, desde donde podés consultar toda su documentación."
                },
                {
                  "t": "h3",
                  "x": "Generar un informe"
                },
                {
                  "t": "p",
                  "x": "Si fuera necesario, podés adjuntar un informe para quien compartió la vista: [[Enviar trámite → Generar informe]]. El informe puede redactarse en el campo de texto o adjuntarse mediante un Documento Oficial o un PDF. Luego, seleccioná **Guardar**, hacé clic en **Informe realizado**, luego en **Continuar** y, finalmente, en **Confirmar**. Quien otorgó la vista y quien elaboró el informe reciben una notificación por correo electrónico."
                },
                {
                  "t": "p",
                  "x": "Para consultar un informe generado a partir de una vista compartida, utilizá el número de solicitud recibido por correo: ingresá a [[Expedientes → Gestión de visualización]], pegá el número en el buscador de **En curso**, seleccioná la vista, hacé clic en los tres puntos y elegí **Previsualizar**."
                }
              ]
            }
          ],
          "alFinal": {
            "titulo": "Video",
            "bloques": [
              {
                "t": "video",
                "titulo": "¿Cómo gestionar la visualización de un expediente? Gestión de Vista",
                "url": "https://www.youtube.com/watch?v=cIxZoNUAbHc",
                "desc": "Tutorial",
                "imagen": "assets/yt/cIxZoNUAbHc.webp"
              }
            ]
          }
        }
      ],
      "problemas": [
        {
          "grupo": "Expedientes",
          "titulo": "Aparece \"Firmador digital inhabilitado\" y no puedo firmar",
          "causa": "No es un error. El sistema muestra primero la firma digital, que requiere token y solo usan el gobernador, los ministros y ciertos secretarios.",
          "solucion": "Con la barra gris de la derecha de la ventana, bajá hasta el final y seleccioná **Firma electrónica**.",
          "leccion": "tipos-firma",
          "ok": true,
          "imagen": "assets/firma-electronica-2.jpg"
        },
        {
          "grupo": "Expedientes",
          "titulo": "No veo la opción Guarda temporal",
          "causa": "Requiere un permiso especial.",
          "solucion": "Hacé un pase a la **Mesa de Movimientos** solicitando la guarda temporal.",
          "leccion": "guarda-temporal",
          "ok": true
        },
        {
          "grupo": "Expedientes",
          "titulo": "No puedo cargar nada en un expediente que me llegó",
          "causa": "El expediente está en la bandeja **Gestión** y sigue asignado a **Todos**.",
          "solucion": [
            "En la bandeja **Gestión**, hacé clic en **Todos** y seleccioná **Asignar a mí mismo**.",
            "El expediente pasa a tu bandeja **Asignados** y ya podés trabajar sobre él."
          ],
          "leccion": "tomar-expediente",
          "ok": true
        },
        {
          "grupo": "Expedientes",
          "titulo": "Me rechazaron la carátula",
          "causa": "El código de trámite y el motivo no coinciden, el motivo es poco claro, o hay algún dato erróneo o insuficiente para que la Mesa de Movimientos apruebe la carátula.",
          "solucion": [
            "Ingresá desde el menú ( ☰ ) a [[Expedientes → Solicitud de caratulación]] y abrí la pestaña **Rechazadas**.",
            "En el menú de tres puntos ( ⋮ ) de la solicitud, seleccioná **Historial** y leé el motivo del rechazo.",
            "Con esa información, solicitá una nueva carátula corrigiendo lo indicado."
          ],
          "leccion": "abrir-expediente",
          "ok": true
        },
        {
          "grupo": "Expedientes",
          "titulo": "No me deja incorporar un archivo",
          "causa": "Solo se incorporan PDF de hasta 50 MB.",
          "solucion": "Convertilo a PDF o subilo como informativo.",
          "leccion": "subir-archivo",
          "ok": true
        },
        {
          "grupo": "Expedientes",
          "titulo": "Incorporé un documento equivocado en mi expediente",
          "causa": "Lo incorporado no se borra.",
          "solucion": [
            "Tenés dos opciones:",
            "* **Subsanarlo** con un documento oficial que lo corrija.",
            "* Incorporar el documento correcto en el siguiente número de orden y, a continuación, incorporar una nota aclaratoria. Por ejemplo: \"Se deja constancia de que el documento válido es el obrante en orden N.º 4, habiéndose incorporado por error el documento obrante en orden N.º 3.\""
          ],
          "leccion": "subsanar",
          "ok": true
        },
        {
          "grupo": "Expedientes",
          "titulo": "Pasé el expediente y ya no puedo verlo",
          "causa": "Una vez que lo enviás, el expediente pasa a la bandeja de la oficina a la que lo mandaste y deja de formar parte de la tuya. No es un error.",
          "solucion": [
            "Si necesitás saber dónde se encuentra, buscalo en [[Expedientes → Consulta]] con el número completo, por ejemplo **EE-2026-00000000-APPSF-PE**, y hacé clic en la lupa."
          ],
          "leccion": "buscar-expediente",
          "ok": true
        },
        {
          "grupo": "Expedientes",
          "titulo": "Mandé el expediente a la oficina equivocada",
          "causa": "Una vez realizado el pase, no se puede volver atrás: el expediente ya está en la otra oficina.",
          "solucion": "Pedile a esa oficina que te lo devuelva mediante un pase.",
          "leccion": "enviar-pase",
          "ok": true
        },
        {
          "grupo": "Expedientes",
          "titulo": "No encuentro un expediente por número",
          "causa": "El número está incompleto.",
          "solucion": [
            "Escribilo completo, desde **EE** hasta el final. Por ejemplo: **EE-2026-00000000-APPSF-PE**.",
            "Después, hacé clic en la lupa."
          ],
          "leccion": "buscar-expediente",
          "ok": true
        },
        {
          "grupo": "Expedientes",
          "titulo": "Una bandeja aparece vacía",
          "causa": "No hay expedientes en esa bandeja. Por ejemplo, la bandeja **Gestión** o la bandeja **Asignados** aparecen vacías cuando no tienen elementos.",
          "solucion": [
            "Verificá que estés buscando el expediente en la bandeja donde realmente se encuentra.",
            "Si no sabés dónde está, consultalo en [[Expedientes → Consulta]] con el número completo."
          ],
          "leccion": "buscar-expediente",
          "ok": true
        }
      ],
      "glosario": [],
      "sinonimos": {
        "mandar": "pase enviar",
        "derivar": "pase",
        "remitir": "pase",
        "girar": "pase",
        "crear": "abrir nuevo",
        "iniciar": "abrir nuevo",
        "empezar": "abrir nuevo",
        "adjuntar": "subir archivo",
        "cargar": "subir incorporar",
        "agregar": "incorporar vincular",
        "borrar": "subsanar eliminar",
        "eliminar": "subsanar",
        "corregir": "subsanar",
        "error": "subsanar problema",
        "clave": "contraseña",
        "password": "contraseña",
        "entrar": "ingresar",
        "loguear": "ingresar",
        "nota": "documento oficial",
        "informe": "documento oficial",
        "memo": "documento oficial",
        "encontrar": "buscar",
        "ubicar": "buscar",
        "donde": "buscar consulta",
        "ciudadano": "atencion virtual",
        "vecino": "atencion virtual",
        "paciente": "atencion virtual",
        "archivar": "archivo guarda",
        "esperar": "guarda temporal",
        "unir": "fusionar vincular",
        "resolucion": "resolucion aar",
        "decreto": "aar resolucion",
        "word": "docx informativo documento",
        "equivoque": "equivocado error subsanar",
        "equivoco": "equivocado error",
        "decisorio": "norma acto administrativo",
        "numero": "numero"
      },
      "consejo": "Para acceder a este módulo, abrí el menú ( ☰ ) y seleccioná **Expedientes**. Allí vas a encontrar los siguientes submódulos:",
      "submodulos": true,
      "alFinal": {
        "titulo": "Video",
        "bloques": [
          {
            "t": "video",
            "titulo": "Capacitación en Gestión de Expedientes Electrónicos",
            "imagen": "assets/poster-expediente-electronico.jpg",
            "desc": "Duración: 22 min · Al terminar la parte 1, continúa automáticamente con la parte 2.",
            "partes": [
              "assets/video-expediente-electronico-1-v2.mp4",
              "assets/video-expediente-electronico-2-v2.mp4"
            ]
          }
        ]
      }
    },
    {
      "slug": "documentos-oficiales",
      "icono": "📄",
      "numero": 2,
      "estado": "activo",
      "nombre": "TIMBÓ Documentos Oficiales",
      "descripcion": "Permite generar documentos que pueden utilizarse de forma independiente o incorporarse posteriormente a un expediente electrónico.",
      "reglas": [],
      "secciones": [
        {
          "slug": "crear",
          "nombre": "Gestión",
          "descripcion": "Crear, producir y firmar documentos oficiales.",
          "lecciones": [
            {
              "slug": "crear-do",
              "titulo": "Crear un documento oficial",
              "pregunta": "¿Cómo creo un documento oficial?",
              "nivel": "basico",
              "min": 3,
              "claves": "crear nuevo documento oficial usuario productor tipo libre importado formulario caracteristicas embeber comunicable reservado aviso de firma token firma conjunta yo mismo NOLFC DIFC CD01 guardar mensaje para el productor archivos de trabajo nota hacer redactar memo informe providencia",
              "bloques": [
                {
                  "t": "p",
                  "x": "Para crear un documento oficial, ingresá a [[Documentos Oficiales → Gestión]] y seleccioná {{boton:Nuevo Documento Oficial}}. En el formulario debe indicarse:"
                },
                {
                  "t": "campos",
                  "x": [
                    {
                      "c": "Usuario productor",
                      "t": [
                        "Quien confecciona el documento: **Yo mismo** u otro usuario de la plataforma. Por regla general, se selecciona **Yo mismo**."
                      ]
                    },
                    {
                      "c": "Tipo de documento",
                      "t": [
                        "* **Documento libre:** redactado directamente en la plataforma, con una producción similar a la de un procesador de texto. Por ejemplo, **NOLFC - Nota Libre Firma Conjunta**.",
                        "* **Documento importado:** se crea al importar un archivo **PDF** desde la computadora. Por ejemplo, **DIFC - Doc. Importado Firma Conjunta**.",
                        "* **Documento tipo formulario:** compuesto por campos predefinidos que se completan con la información solicitada. Por ejemplo, **CD01 - Solicitud de contratación directa**."
                      ],
                      "bloques": [
                        {
                          "t": "p",
                          "x": "Según el tipo de documento, puede tener las siguientes características especiales, que la plataforma identifica con estos íconos:"
                        },
                        {
                          "t": "iconos",
                          "x": [
                            [
                              "token",
                              "Firma con token",
                              "El documento debe firmarse mediante un dispositivo criptográfico."
                            ],
                            [
                              "conjunta",
                              "Firma conjunta",
                              "El documento debe ser firmado por más de un usuario."
                            ],
                            [
                              "aviso",
                              "Aviso de firma",
                              "Los usuarios intervinientes son notificados por correo electrónico cuando se firma el documento."
                            ],
                            [
                              "comunicable",
                              "Comunicable interno",
                              "El destinatario podrá visualizar el documento, una vez firmado, en Comunicaciones Oficiales, bandeja **Recibidas**."
                            ],
                            [
                              "embeber",
                              "Embeber archivo",
                              "Incorpora documentos adjuntos dentro del PDF generado, respetando su formato original; solo pueden visualizarse al descargar el archivo y abrirlo con un lector de PDF."
                            ]
                          ]
                        },
                        {
                          "t": "p",
                          "x": "Además, un documento puede ser **reservado**: solo puede ser elaborado y visualizado por usuarios autorizados."
                        }
                      ]
                    },
                    {
                      "c": "Mensaje para el Productor del Documento",
                      "t": [
                        "Campo opcional. Se recomienda **no completarlo**."
                      ]
                    },
                    {
                      "c": "Archivos de trabajo",
                      "t": [
                        "Los archivos de trabajo **no forman parte del documento oficial**, por lo que se recomienda **no utilizar** este apartado."
                      ]
                    }
                  ]
                },
                {
                  "t": "p",
                  "x": "Una vez completados el usuario productor y el tipo de documento, presioná **Guardar**. El documento oficial queda creado y pendiente de producción."
                },
                {
                  "t": "aviso",
                  "x": "**Importante:** una vez firmado, un documento oficial no puede eliminarse ni modificarse."
                }
              ]
            },
            {
              "slug": "produccion-do",
              "titulo": "Producción y firma del documento",
              "pregunta": "¿Cómo redacto, envío a firmar y firmo un documento oficial?",
              "nivel": "basico",
              "min": 3,
              "claves": "produccion referencia firmantes orden enviar a firmar revisar rechazar pendientes aprobar firmar numero descargar plantilla guardar plantilla referencia ejemplo iconos token conjunta campanita aviso de firma sobre comunicable embeber reservado",
              "bloques": [
                {
                  "t": "p",
                  "x": "Una vez creado, el documento oficial queda pendiente de producción. En la bandeja **Pendientes**, abrí el menú de tres puntos ( ⋮ ) y seleccioná **Documento oficial**."
                },
                {
                  "t": "lista",
                  "x": [
                    "Si es un documento importado, debe cargarse en formato **PDF**, con un tamaño máximo de **50 MB**.",
                    "Debe completarse el campo **Referencia**, que funciona como título identificatorio: debe detallar el tipo de documento y la gestión correspondiente.",
                    "Cuando el documento requiera firma conjunta, deben incorporarse todos los firmantes y establecerse el orden en que firmarán."
                  ]
                },
                {
                  "t": "practica",
                  "x": "Referencia bien escrita: \"EE-2026-00000027-APPSF-PE — Adquisición de mobiliario para Farmacia\". Evitá referencias genéricas como \"Nota\" o \"Rectificación\": la referencia es lo que permite encontrar el documento después."
                },
                {
                  "t": "h3",
                  "x": "Acciones"
                },
                {
                  "t": "p",
                  "x": "Luego, hacé clic en **Acciones**. Sobre un documento oficial pueden realizarse las siguientes acciones:"
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Enviar a firmar",
                      "x": "Inicia el circuito de firmas establecido.",
                      "icono": "enviar"
                    },
                    {
                      "titulo": "Enviar a revisar",
                      "x": "A los firmantes designados o a otro usuario de la plataforma.",
                      "icono": "ojo"
                    },
                    {
                      "titulo": "Rechazar",
                      "x": "El documento no prospera y debe incorporarse un comentario indicando el motivo del rechazo.",
                      "icono": "rechazo"
                    }
                  ]
                },
                {
                  "t": "h3",
                  "x": "Firma"
                },
                {
                  "t": "p",
                  "x": "Cada firmante accede al documento desde la bandeja **Pendientes**, lo selecciona y hace clic en **Evaluar**. Ahí puede:"
                },
                {
                  "t": "lista",
                  "x": [
                    "Aprobar y firmar.",
                    "Enviar a revisar.",
                    "Rechazar."
                  ]
                },
                {
                  "t": "info",
                  "x": "Antes de decidir, leé el documento y abrí sus archivos adjuntos. Si hay más firmantes, el documento pasa automáticamente al siguiente apenas confirmás tu firma."
                },
                {
                  "t": "p",
                  "x": "Una vez firmado por todos los integrantes de la cadena de firmas, el documento queda aprobado, aparece en la bandeja **Aprobados** y recibe su **número de Documento Oficial**. Desde el menú de tres puntos es posible previsualizarlo o descargarlo. A partir de ese momento, convertido en un PDF con firma electrónica, puede:"
                },
                {
                  "t": "lista",
                  "x": [
                    "Vincularse a un expediente electrónico.",
                    "Descargarse en formato PDF.",
                    "Compartirse por medios digitales."
                  ]
                },
                {
                  "t": "h3",
                  "x": "Consideraciones generales"
                },
                {
                  "t": "lista",
                  "x": [
                    "Puede incorporarse o no a un expediente.",
                    "Puede ser revisado por otros usuarios, pero solo aprobado o rechazado por las personas indicadas a tal efecto.",
                    "Queda efectivamente generado cuando el último firmante realiza la acción de firmar."
                  ]
                }
              ]
            }
          ],
          "icono": "✏️",
          "intro": [
            {
              "t": "aviso",
              "x": "**Importante:** una vez firmado, un documento oficial no puede eliminarse ni modificarse."
            }
          ]
        },
        {
          "slug": "consulta-do",
          "nombre": "Consulta",
          "icono": "🔍",
          "descripcion": "Localizar documentos oficiales mediante distintos filtros de búsqueda.",
          "lecciones": [
            {
              "slug": "buscar-do",
              "titulo": "Consulta",
              "pregunta": "¿Cómo consulto un documento oficial?",
              "nivel": "basico",
              "min": 3,
              "claves": "buscar documento oficial consulta numero firmados por mi reparticion referencia titulo consulta buscar documento oficial numero DOC tipo de busqueda lupa previsualizar firmantes referencia",
              "bloques": [
                {
                  "t": "p",
                  "x": "Para consultar un documento oficial, ingresá a [[Documentos Oficiales → Consulta]]."
                },
                {
                  "t": "pasos",
                  "x": [
                    [
                      "Seleccioná el **Tipo de búsqueda**:",
                      "* Número de Documento Oficial (criterio recomendado)",
                      "* Documentos firmados por mí",
                      "* Documentos firmados por mi Repartición",
                      "* Referencia o título del documento"
                    ],
                    "Completá el dato solicitado. Si buscás por número, ingresalo completo en **Nro de Documento** (por ejemplo, **DOC-2026-00000000-APPSF-PE#MS**) y hacé clic en la lupa.",
                    "Una vez localizado, el sistema muestra el **Nro. de DO**, el **Nro. de Proceso**, el **Usuario Protocolizador**, la **Referencia**, la **Fecha**, los **Firmantes** y los **Responsables**.",
                    "Hacé clic en los tres puntos ( ⋮ ) y seleccioná **Previsualizar** para ver el documento."
                  ]
                }
              ]
            }
          ]
        },
        {
          "slug": "visibilidad-do",
          "nombre": "Visibilidad",
          "icono": "👁️",
          "descripcion": "Ver si un documento oficial fue creado como reservado.",
          "lecciones": [
            {
              "slug": "visibilidad-do",
              "titulo": "Visibilidad",
              "pregunta": "¿Cómo consulto si un documento oficial es reservado?",
              "nivel": "basico",
              "min": 3,
              "claves": "visibilidad documento oficial usuarios acceso reservado no es reservado buscar documento oficial numero lupa",
              "bloques": [
                {
                  "t": "pasos",
                  "x": [
                    "Ingresá a [[Documentos Oficiales → Visibilidad]].",
                    "En el campo **Buscar Documento Oficial**, ingresá el número de documento oficial completo (por ejemplo, **DOC-2026-00000000-APPSF-PE#MS**) y hacé clic en la lupa.",
                    "El sistema indica si el documento oficial fue creado como **reservado** o no."
                  ]
                },
                {
                  "t": "aviso",
                  "x": "**Importante:** para consultar la visibilidad es necesario conocer el número de documento oficial, ya que es el único filtro de búsqueda disponible."
                }
              ]
            }
          ]
        },
        {
          "slug": "comunicable-externo",
          "nombre": "Documento Oficial Comunicable Externo",
          "icono": "📤",
          "descripcion": "Notificar a la ciudadanía en su domicilio digital.",
          "lecciones": [
            {
              "slug": "notificar-ciudadano",
              "titulo": "Documento Oficial Comunicable Externo",
              "pregunta": "¿Cómo envío una comunicación oficial a un ciudadano?",
              "nivel": "basico",
              "min": 3,
              "claves": "notificar ciudadano externo comunicable domicilio digital aviso notificacion id ciudadana comunicable externo nota libre importada aviso notificacion",
              "bloques": [
                {
                  "t": "p",
                  "x": "Podés generar y enviar una comunicación oficial a un ciudadano desde TIMBÓ."
                },
                {
                  "t": "pasos",
                  "estilo": "tarjetas",
                  "titulos": [
                    "Acceso y creación del documento",
                    "Completar el formulario del documento",
                    "Referencia, adjuntos y aprobadores",
                    "Configurar la notificación",
                    "Envío a firma",
                    "Firma y aprobación"
                  ],
                  "x": [
                    [
                      "* Ingresá a [[Documentos Oficiales → Gestión]] y seleccioná {{boton:Nuevo Documento Oficial}}.",
                      "* Completá **Usuario productor** y **Tipo de documento**, seleccionando **Nota Libre Comunicable Externa** o **Nota Importada Comunicable Externa**, según corresponda.",
                      "* Presioná **Guardar**."
                    ],
                    [
                      "* Dirigite a la bandeja **Pendientes**, donde vas a encontrar el documento que acabás de crear.",
                      "* Abrí el menú de tres puntos ( ⋮ ) y seleccioná **Documento oficial**.",
                      "* Completá el formulario que aparece en pantalla."
                    ],
                    [
                      "* Completá la **Referencia**.",
                      "* Adjuntá documentos si fuera necesario.",
                      "* Seleccioná los usuarios que realizarán la aprobación del documento.",
                      "* Completá las características correspondientes."
                    ],
                    [
                      "* Elegí el tipo de notificación: **Aviso** o **Notificación**.",
                      "* Completá el campo **Mensaje**.",
                      "* Definí la fecha y el horario en que el destinatario será considerado notificado.",
                      "* Seleccioná los usuarios externos, que deberán estar registrados en **ID Ciudadana** para recibir la comunicación."
                    ],
                    [
                      "* Hacé clic en **Acciones**.",
                      "* Enviá el documento a la firma."
                    ],
                    [
                      "* El documento vuelve a aparecer en la bandeja **Pendientes**.",
                      "* Seleccionalo y hacé clic en **Evaluar** para visualizarlo.",
                      "* Firmalo.",
                      "* Una vez aprobado, queda disponible en la bandeja **Aprobados**."
                    ]
                  ]
                },
                {
                  "t": "info",
                  "x": "**Importante:** el ciudadano podrá acceder a esta comunicación ingresando a Atención Virtual. Desde la pestaña **Domicilio Digital**, podrá descargar la notificación."
                },
                {
                  "t": "h3",
                  "x": "Video"
                },
                {
                  "t": "video",
                  "titulo": "Cómo generar un Documento Comunicable Externo",
                  "url": "https://youtu.be/6BtJX1bhwbg",
                  "desc": "Tutorial",
                  "imagen": "assets/yt/6BtJX1bhwbg.webp"
                }
              ]
            }
          ],
          "destacado": true,
          "etiqueta": "Tipo de documento oficial"
        },
        {
          "slug": "difc",
          "nombre": "Documento Importado Firma Conjunta",
          "icono": "📑",
          "etiqueta": "Tipo de documento oficial",
          "destacado": true,
          "descripcion": "Importá un archivo PDF para que lo firmen varios usuarios.",
          "lecciones": [
            {
              "slug": "difc",
              "titulo": "Documento Importado Firma Conjunta",
              "pregunta": "¿Cómo genero un Documento Importado Firma Conjunta (DIFC)?",
              "nivel": "basico",
              "min": 3,
              "claves": "DIFC documento importado firma conjunta pdf varios firmantes",
              "bloques": [
                {
                  "t": "p",
                  "x": "Podés generar un documento oficial y hacerlo firmar por varias personas, que deben ser agentes de la Administración Pública Provincial con usuario en TIMBÓ."
                },
                {
                  "t": "pasos",
                  "estilo": "tarjetas",
                  "titulos": [
                    "Acceso y creación del documento",
                    "Completá el documento",
                    "Referencia, adjuntos y firmantes",
                    "Envío a firma",
                    "Firma y aprobación"
                  ],
                  "x": [
                    [
                      "* Ingresá a [[Documentos Oficiales → Gestión]] y seleccioná {{boton:Nuevo Documento Oficial}}.",
                      "* Completá **Usuario productor** y **Tipo de documento**, seleccionando **DIFC - Documento importado firma conjunta**.",
                      "* Presioná **Guardar**."
                    ],
                    [
                      "* Dirigite a la bandeja **Pendientes**, donde vas a encontrar el documento que acabás de crear.",
                      "* Abrí el menú de tres puntos ( ⋮ ) y seleccioná **Documento oficial**.",
                      "* Hacé clic en **Agregar nuevo archivo** y seleccioná desde tu computadora el archivo **PDF** que querés subir."
                    ],
                    [
                      "* Completá la **Referencia**: una descripción que detalle el tipo de documento y la gestión correspondiente.",
                      "* Adjuntá documentos si fuera necesario.",
                      "* Seleccioná los usuarios que firmarán el documento. Podés buscarlos por apellido o CUIL.",
                      "! El orden en que cargás a los firmantes es el orden de prelación en que van a firmar: el documento le aparece a cada uno en su bandeja **Pendientes** cuando llega su turno. La plataforma permite modificar ese orden."
                    ],
                    [
                      "* Hacé clic en **Acciones**.",
                      "* Enviá el documento a la firma."
                    ],
                    [
                      "* El primer firmante encuentra el documento en su bandeja **Pendientes**.",
                      "* Abre el menú de tres puntos ( ⋮ ), selecciona **Evaluar** y, desde **Acciones**, lo firma.",
                      "* Cada firmante repite este procedimiento, en el orden establecido.",
                      "* Una vez que firman todos, el documento queda aprobado, aparece en la bandeja **Aprobados** y recibe su **número de Documento Oficial**."
                    ]
                  ]
                }
              ]
            }
          ]
        }
      ],
      "problemas": [
        {
          "grupo": "Firma y documentos",
          "titulo": "Mi documento oficial no tiene número",
          "causa": "El número se genera al firmar la última persona.",
          "solucion": "Esperá a que firme toda la cadena.",
          "leccion": "produccion-do",
          "ok": true
        },
        {
          "grupo": "Firma y documentos",
          "titulo": "Un documento oficial quedó mal y ya está firmado",
          "causa": "Un documento firmado queda cerrado tal como está.",
          "solucion": "No lo vincules ni lo uses; hacé uno nuevo correcto.",
          "leccion": "produccion-do",
          "ok": true
        }
      ],
      "glosario": [],
      "sinonimos": {
        "mandar": "pase enviar",
        "derivar": "pase",
        "remitir": "pase",
        "girar": "pase",
        "crear": "abrir nuevo",
        "iniciar": "abrir nuevo",
        "empezar": "abrir nuevo",
        "adjuntar": "subir archivo",
        "cargar": "subir incorporar",
        "agregar": "incorporar vincular",
        "borrar": "subsanar eliminar",
        "eliminar": "subsanar",
        "corregir": "subsanar",
        "error": "subsanar problema",
        "clave": "contraseña",
        "password": "contraseña",
        "entrar": "ingresar",
        "loguear": "ingresar",
        "nota": "documento oficial",
        "informe": "documento oficial",
        "memo": "documento oficial",
        "encontrar": "buscar",
        "ubicar": "buscar",
        "donde": "buscar consulta",
        "ciudadano": "atencion virtual",
        "vecino": "atencion virtual",
        "paciente": "atencion virtual",
        "archivar": "archivo guarda",
        "esperar": "guarda temporal",
        "unir": "fusionar vincular",
        "resolucion": "resolucion aar",
        "decreto": "aar resolucion"
      },
      "actualizado": "Noviembre 2026",
      "submodulos": true,
      "alFinal": {
        "titulo": "Video",
        "bloques": [
          {
            "t": "video",
            "titulo": "Documentos Oficiales en TIMBÓ",
            "archivo": "assets/video-documentos-oficiales-v2.mp4",
            "imagen": "assets/poster-documentos-oficiales.jpg",
            "desc": "Duración: 10 min"
          }
        ]
      },
      "consejo": "Para acceder a este módulo, abrí el menú ( ☰ ) y seleccioná **Documentos Oficiales**. Allí vas a encontrar los siguientes submódulos:"
    },
    {
      "slug": "comunicaciones-oficiales",
      "icono": "📨",
      "numero": "",
      "estado": "activo",
      "nombre": "TIMBÓ Comunicaciones Oficiales",
      "descripcion": "Permite enviar y recibir comunicaciones entre las distintas oficinas de la Administración Pública Provincial incorporadas a TIMBÓ.",
      "consejo": "Para acceder a este módulo, abrí el menú ( ☰ ) y seleccioná **Comunicaciones Oficiales**. Allí vas a encontrar los siguientes submódulos:",
      "submodulos": true,
      "actualizado": "Noviembre 2026",
      "reglas": [],
      "problemas": [],
      "glosario": [],
      "sinonimos": [
        "comunicacion",
        "comunicaciones",
        "notificar",
        "notificacion",
        "bandeja",
        "comunicable"
      ],
      "secciones": [
        {
          "slug": "internas",
          "nombre": "Internas",
          "icono": "🏢",
          "descripcion": "Comunicaciones entre las oficinas de la Administración Pública Provincial.",
          "lecciones": [
            {
              "slug": "comunicaciones",
              "titulo": "Internas",
              "pregunta": "¿Dónde veo las comunicaciones oficiales internas?",
              "nivel": "basico",
              "min": 3,
              "claves": "comunicaciones oficiales recibidas enviadas eliminadas leidos restaurar bandeja comunicable internas mandar enviar nueva comunicacion oficial",
              "bloques": [
                {
                  "t": "p",
                  "x": "Cuando se firma un documento oficial **comunicable interno** dirigido a tu oficina, llega a la bandeja **Recibidas**. Al ingresar a **Internas**, vas a encontrar tres bandejas:"
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Recibidas",
                      "x": "Las comunicaciones que recibió tu oficina. Desde el menú de tres puntos ( ⋮ ) podés responder (con un documento oficial), reenviar o previsualizar. Usá el filtro **No leídos** para no perderte ninguna.",
                      "icono": "comunicable"
                    },
                    {
                      "titulo": "Enviadas",
                      "x": "Las comunicaciones que enviaste. El color indica si fue leída: verde, por todos los destinatarios; amarillo, por algunos; naranja, por ninguno.",
                      "icono": "enviar"
                    },
                    {
                      "titulo": "Eliminadas",
                      "x": "Las comunicaciones que eliminaste. Pueden restaurarse.",
                      "icono": "rechazo"
                    }
                  ]
                },
                {
                  "t": "info",
                  "x": "Eliminar una comunicación solo la saca de tu bandeja: los demás destinatarios la siguen teniendo."
                }
              ]
            }
          ]
        },
        {
          "slug": "externas",
          "nombre": "Externas",
          "icono": "🌐",
          "descripcion": "Comunicaciones enviadas a la ciudadanía.",
          "lecciones": [
            {
              "slug": "comunicaciones-externas",
              "titulo": "Externas",
              "pregunta": "¿Dónde veo las comunicaciones oficiales externas?",
              "nivel": "basico",
              "min": 3,
              "claves": "externas enviadas no entregadas archivadas ciudadano ciudadania comunicable externo",
              "bloques": [
                {
                  "t": "p",
                  "x": "Al ingresar a **Externas**, vas a encontrar tres bandejas:"
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Enviadas",
                      "x": "Las comunicaciones que enviaste a la ciudadanía.",
                      "icono": "enviar"
                    },
                    {
                      "titulo": "No entregadas",
                      "x": "Las comunicaciones que no pudieron entregarse al destinatario.",
                      "icono": "alerta"
                    },
                    {
                      "titulo": "Archivadas",
                      "x": "Las comunicaciones que archivaste.",
                      "icono": "documento"
                    }
                  ]
                },
                {
                  "t": "info",
                  "x": "Las comunicaciones externas se generan mediante un **Documento Oficial Comunicable Externo**. [Ver cómo generarlo →](#/t/documentos-oficiales/l/notificar-ciudadano)"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "slug": "compras",
      "icono": "🛒",
      "numero": 3,
      "nombre": "TIMBÓ Compras",
      "descripcion": "Gestión de Compras y Contrataciones en TIMBÓ. Integra concursos y licitaciones públicos y privados, y proyectos de observaciones al PByCP.",
      "estado": "proximo",
      "reglas": [],
      "secciones": [],
      "problemas": [],
      "glosario": [],
      "sinonimos": {}
    },
    {
      "slug": "atencion-virtual",
      "icono": "💻",
      "numero": 4,
      "estado": "proximo",
      "nombre": "TIMBÓ Atención Virtual",
      "descripcion": "Trámites que la ciudadanía inicia en línea.",
      "reglas": [],
      "secciones": [
        {
          "slug": "av",
          "nombre": "Atención Virtual",
          "descripcion": "",
          "lecciones": [
            {
              "slug": "revisar-av",
              "titulo": "Revisar solicitudes",
              "pregunta": "¿Cómo reviso un trámite que inició un ciudadano?",
              "nivel": "intermedio",
              "min": 5,
              "claves": "atencion virtual av ciudadano revisar solicitud pendientes documentos naranja chat",
              "bloques": [
                {
                  "t": "pasos",
                  "x": [
                    "En **Pendientes de Revisión**: **Todos** → **Asignar a mí mismo**.",
                    "En **Asignadas**: ⋮ → **Chat de Atención** para ver lo enviado.",
                    "Cada documento con ícono naranja: ⋮ → **Revisar** → Aprobar o Rechazar con motivo."
                  ]
                },
                {
                  "t": "aviso",
                  "x": "Si rechazás, es obligatorio escribir al ciudadano qué falta y tocar **Enviar al ciudadano**. Hasta que responda, no podés enviarle otro mensaje ni avanzar."
                }
              ]
            },
            {
              "slug": "resolver-av",
              "titulo": "Finalizar, generar expediente o derivar",
              "pregunta": "¿Qué hago con un trámite de Atención Virtual ya revisado?",
              "nivel": "intermedio",
              "min": 4,
              "claves": "finalizar generar expediente derivar pase atencion virtual operador",
              "bloques": [
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Finalizar trámite",
                      "x": "Termina sin expediente: no corresponde o se resuelve en el acto.",
                      "icono": "check"
                    },
                    {
                      "titulo": "Generar expediente",
                      "x": "Tu comentario pasa a ser el motivo. Luego se trabaja como cualquier expediente.",
                      "icono": "documento"
                    },
                    {
                      "titulo": "Pase a otra oficina",
                      "x": "Sin expediente. La oficina destino necesita al menos un operador de Atención Virtual.",
                      "icono": "enviar"
                    }
                  ]
                },
                {
                  "t": "info",
                  "x": "Para generar el expediente, todos los documentos del ciudadano tienen que estar revisados."
                }
              ]
            },
            {
              "slug": "trabajar-expediente-av",
              "titulo": "Trabajar el expediente generado",
              "pregunta": "¿Cómo pido más información al ciudadano o le aviso que terminó?",
              "nivel": "intermedio",
              "min": 4,
              "claves": "solicitar informacion aviso ciudadano expediente atencion virtual datos de salud",
              "bloques": [
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Solicitar información",
                      "x": "Pedís documentos con un comentario. Queda a la espera de la respuesta.",
                      "icono": "consulta"
                    },
                    {
                      "titulo": "Enviar aviso",
                      "x": "Notifica el cierre adjuntando un documento ya incorporado, por ejemplo un certificado.",
                      "icono": "comunicable"
                    }
                  ]
                },
                {
                  "t": "aviso",
                  "x": "Todo lo escrito en el chat queda registrado. Pedí solo los datos imprescindibles y evitá solicitar información de salud que no sea necesaria para el trámite."
                }
              ]
            }
          ]
        }
      ],
      "problemas": [
        {
          "grupo": "Atención Virtual",
          "titulo": "No puedo generar el expediente",
          "causa": "Hay documentos del ciudadano sin revisar (ícono naranja).",
          "solucion": "Revisá cada uno y aprobalo o rechazalo.",
          "leccion": "revisar-av",
          "ok": true
        },
        {
          "grupo": "Atención Virtual",
          "titulo": "No puedo volver a escribirle al ciudadano",
          "causa": "El trámite espera su respuesta.",
          "solucion": "Esperá: cuando conteste, vuelve a Pendientes de revisión.",
          "leccion": "revisar-av",
          "ok": true
        },
        {
          "grupo": "Atención Virtual",
          "titulo": "No me deja hacer el pase a otra oficina",
          "causa": "La oficina destino no tiene operador de Atención Virtual.",
          "solucion": "Avisale a esa oficina para que gestione el permiso.",
          "leccion": "resolver-av",
          "ok": true
        },
        {
          "grupo": "Atención Virtual",
          "titulo": "Hice un autorregistro y no tengo respuesta",
          "causa": "El procedimiento no está documentado en el material oficial.",
          "solucion": "Derivá la consulta a soporte de TIMBÓ.",
          "leccion": null,
          "ok": false
        }
      ],
      "glosario": [],
      "sinonimos": {
        "mandar": "pase enviar",
        "derivar": "pase",
        "remitir": "pase",
        "girar": "pase",
        "crear": "abrir nuevo",
        "iniciar": "abrir nuevo",
        "empezar": "abrir nuevo",
        "adjuntar": "subir archivo",
        "cargar": "subir incorporar",
        "agregar": "incorporar vincular",
        "borrar": "subsanar eliminar",
        "eliminar": "subsanar",
        "corregir": "subsanar",
        "error": "subsanar problema",
        "clave": "contraseña",
        "password": "contraseña",
        "entrar": "ingresar",
        "loguear": "ingresar",
        "nota": "documento oficial",
        "informe": "documento oficial",
        "memo": "documento oficial",
        "encontrar": "buscar",
        "ubicar": "buscar",
        "donde": "buscar consulta",
        "ciudadano": "atencion virtual",
        "vecino": "atencion virtual",
        "paciente": "atencion virtual",
        "archivar": "archivo guarda",
        "esperar": "guarda temporal",
        "unir": "fusionar vincular",
        "resolucion": "resolucion aar",
        "decreto": "aar resolucion"
      }
    },
    {
      "slug": "firmador-digital",
      "icono": "✍️",
      "numero": 6,
      "estado": "activo",
      "tipo": "pagina",
      "etiqueta": "Plataforma externa a TIMBÓ",
      "nombre": "Firmador Digital Web",
      "descripcion": "Podés subir y compartir documentos para que vos y otras personas los firmen electrónicamente.",
      "actualizado": "Noviembre 2026",
      "sinonimos": {
        "mandar": "pase enviar",
        "derivar": "pase",
        "remitir": "pase",
        "girar": "pase",
        "crear": "abrir nuevo",
        "iniciar": "abrir nuevo",
        "empezar": "abrir nuevo",
        "adjuntar": "subir archivo",
        "cargar": "subir incorporar",
        "agregar": "incorporar vincular",
        "borrar": "subsanar eliminar",
        "eliminar": "subsanar",
        "corregir": "subsanar",
        "error": "subsanar problema",
        "clave": "contraseña",
        "password": "contraseña",
        "entrar": "ingresar",
        "loguear": "ingresar",
        "nota": "documento oficial",
        "informe": "documento oficial",
        "memo": "documento oficial",
        "encontrar": "buscar",
        "ubicar": "buscar",
        "donde": "buscar consulta",
        "ciudadano": "atencion virtual",
        "vecino": "atencion virtual",
        "paciente": "atencion virtual",
        "archivar": "archivo guarda",
        "esperar": "guarda temporal",
        "unir": "fusionar vincular",
        "resolucion": "resolucion aar",
        "decreto": "aar resolucion"
      },
      "secciones": [
        {
          "id": "que-es-firma",
          "titulo": "¿Qué es la firma electrónica?",
          "claves": "firma electronica digital token gratuita validez manuscrita firmador",
          "bloques": [
            {
              "t": "p",
              "x": "La **firma electrónica** es una herramienta gratuita que permite suscribir documentos de manera digital. Su validez rige únicamente en el entorno digital y, en el ámbito de la Administración Pública Provincial, posee la misma eficacia y valor probatorio que la firma manuscrita."
            },
            {
              "t": "p",
              "x": "Es importante no confundirla con la firma digital:"
            },
            {
              "t": "comparar",
              "x": [
                {
                  "titulo": "Firma electrónica",
                  "x": "Es la de uso diario. En TIMBÓ se realiza con tu propio usuario: si el documento que incorporás no tiene firma electrónica, el sistema te pide que lo firmes. Fuera de TIMBÓ, podés firmar con el Firmador Digital Web, al que se accede con tu ID Ciudadana.",
                  "icono": "usuario"
                },
                {
                  "titulo": "Firma digital",
                  "x": "Se realiza con Token y está reservada para el gobernador, los ministros y ciertos secretarios.",
                  "icono": "token"
                }
              ],
              "vs": true
            }
          ]
        },
        {
          "id": "paso-1",
          "titulo": "Acceso a la plataforma",
          "claves": "acceso ingresar firmador id ciudadana bandeja de documentos santafe.gob.ar/firma firmador digital web firmar",
          "bloques": [
            {
              "t": "p",
              "x": "Para comenzar, ingresá a [www.santafe.gob.ar/firma](https://www.santafe.gob.ar/firma) e iniciá sesión con tu **ID Ciudadana**."
            }
          ]
        },
        {
          "id": "gestiones",
          "titulo": "",
          "claves": "",
          "bloques": [
            {
              "t": "tarjetas",
              "x": [
                "firmador-gestion",
                "firmador-validacion"
              ]
            }
          ]
        },
        {
          "id": "video-firmador",
          "titulo": "Video",
          "claves": "video tutorial youtube firmador",
          "bloques": [
            {
              "t": "video",
              "titulo": "Cómo firmar con el Firmador Digital Web",
              "url": "https://www.youtube.com/watch?v=ETjXfXTyaBg",
              "imagen": "assets/video-firmador.jpg"
            }
          ]
        }
      ],
      "externo": true,
      "glosario": [],
      "problemas": [
        {
          "grupo": "Firmador Digital Web",
          "titulo": "TIMBÓ no acepta el PDF que firmé",
          "causa": "El nombre del archivo tiene caracteres especiales. TIMBÓ no admite nombres de archivo con caracteres especiales.",
          "solucion": [
            "Renombrá el archivo usando solo letras (mayúsculas y minúsculas) y espacios, sin números, y volvé a subirlo a TIMBÓ.",
            "Para evitarlo, nombrá el archivo así desde el principio, antes de cargarlo en el Firmador."
          ],
          "ok": true
        }
      ]
    },
    {
      "slug": "firmador-gestion",
      "icono": "📝",
      "nombre": "Gestioná la firma de un documento",
      "descripcion": "Cargá un documento, firmalo o compartilo con otros firmantes y descargalo una vez firmado.",
      "secciones": [
        {
          "id": "inicio-gestion",
          "titulo": "",
          "claves": "bandeja de documentos firmador",
          "bloques": [
            {
              "t": "p",
              "x": "Una vez dentro de la plataforma, accedé a la **Bandeja de documentos**."
            }
          ]
        },
        {
          "id": "carga",
          "titulo": "Paso 1: Carga de un documento nuevo",
          "claves": "cargar subir documento nuevo pdf nombre caracteres especiales tipo descripcion firmador digital web firmar firmar pdf fuera de timbo",
          "bloques": [
            {
              "t": "p",
              "x": "Para cargar un documento nuevo que necesites firmar:"
            },
            {
              "t": "pasos",
              "x": [
                "Hacé clic en [[Nuevo → Subir]].",
                [
                  "Adjuntá el archivo en formato **PDF**.",
                  "! **Importante:** el nombre del archivo no debe contener caracteres especiales. Únicamente se admiten letras (mayúsculas y minúsculas) y espacios, sin números, ya que si el documento debe subirse posteriormente a TIMBÓ, el sistema no admite nombres de archivos con caracteres especiales."
                ],
                "Seleccioná el tipo de documento.",
                "Completá su descripción.",
                "Presioná **Guardar**."
              ]
            }
          ]
        },
        {
          "id": "firma",
          "titulo": "Paso 2: Firma del documento",
          "claves": "firmar firma propia conjunta compartir firmantes cuil 17 notificacion correo firmador digital web firmar firmar pdf fuera de timbo",
          "bloques": [
            {
              "t": "p",
              "x": "Podés firmar vos y/o compartir el documento para que otra persona lo vea o lo firme."
            },
            {
              "t": "opciones",
              "x": [
                {
                  "titulo": "Firma propia",
                  "bloques": [
                    {
                      "t": "pasos",
                      "x": [
                        "Ingresá al menú **Acciones** y seleccioná **Firma electrónica**.",
                        "El documento queda firmado."
                      ]
                    }
                  ],
                  "icono": "usuario"
                },
                {
                  "titulo": "Firma conjunta (múltiples firmantes)",
                  "sub": "Cada firmante debe contar con su ID Ciudadana.",
                  "bloques": [
                    {
                      "t": "pasos",
                      "x": [
                        "Seleccioná **Compartir**.",
                        "Ingresá el nombre, apellido o CUIL de la persona firmante y hacé clic en **Buscar**.",
                        "Cuando la persona aparezca en la lista de usuarios, seleccionala y presioná la flecha para asignarle el documento.",
                        "Repetí este procedimiento con cada persona que deba intervenir en la firma.",
                        "Presioná **Guardar**."
                      ]
                    }
                  ],
                  "icono": "conjunta"
                }
              ]
            },
            {
              "t": "aviso",
              "x": "**Límite del sistema:** hasta 17 firmantes por documento (cantidad máxima que admite una hoja)."
            },
            {
              "t": "p",
              "x": "Una vez compartido el documento, cada firmante recibirá una notificación de firma pendiente en el correo electrónico asociado a su cuenta de ID Ciudadana."
            }
          ]
        },
        {
          "id": "descarga",
          "titulo": "Paso 3: Descarga del documento firmado",
          "claves": "descargar documento firmado ver acciones firmas firmador digital web firmar",
          "bloques": [
            {
              "t": "p",
              "x": "Una vez que hayas firmado tu documento, o que todos los firmantes hayan completado el circuito de firma, podrás descargar el documento firmado."
            },
            {
              "t": "p",
              "x": "Para hacerlo, desplegá el menú **Acciones** y seleccioná **Ver**. Desde allí tenés dos opciones:"
            },
            {
              "t": "opciones",
              "separador": "y",
              "x": [
                {
                  "titulo": "Visualizar el documento",
                  "bloques": [
                    {
                      "t": "p",
                      "x": "Al final del documento se visualizan todas las firmas electrónicas incorporadas."
                    }
                  ],
                  "icono": "ojo"
                },
                {
                  "titulo": "Descargar el archivo",
                  "bloques": [
                    {
                      "t": "p",
                      "x": "Podés guardarlo para utilizarlo, enviarlo o incorporarlo a un expediente en TIMBÓ."
                    }
                  ],
                  "icono": "documento"
                }
              ]
            }
          ]
        }
      ],
      "estado": "activo",
      "tipo": "pagina",
      "etiqueta": "Firmador Digital Web",
      "padre": "firmador-digital",
      "actualizado": "Noviembre 2026",
      "sinonimos": {
        "mandar": "pase enviar",
        "derivar": "pase",
        "remitir": "pase",
        "girar": "pase",
        "crear": "abrir nuevo",
        "iniciar": "abrir nuevo",
        "empezar": "abrir nuevo",
        "adjuntar": "subir archivo",
        "cargar": "subir incorporar",
        "agregar": "incorporar vincular",
        "borrar": "subsanar eliminar",
        "eliminar": "subsanar",
        "corregir": "subsanar",
        "error": "subsanar problema",
        "clave": "contraseña",
        "password": "contraseña",
        "entrar": "ingresar",
        "loguear": "ingresar",
        "nota": "documento oficial",
        "informe": "documento oficial",
        "memo": "documento oficial",
        "encontrar": "buscar",
        "ubicar": "buscar",
        "donde": "buscar consulta",
        "ciudadano": "atencion virtual",
        "vecino": "atencion virtual",
        "paciente": "atencion virtual",
        "archivar": "archivo guarda",
        "esperar": "guarda temporal",
        "unir": "fusionar vincular",
        "resolucion": "resolucion aar",
        "decreto": "aar resolucion"
      },
      "glosario": []
    },
    {
      "slug": "firmador-validacion",
      "icono": "✅",
      "nombre": "Validación de firmas",
      "descripcion": "Comprobá la autenticidad de un documento firmado electrónicamente, sin importar por qué vía lo recibiste.",
      "secciones": [
        {
          "id": "validar",
          "titulo": "¿Cómo validar un documento firmado?",
          "claves": "validar validacion verificar autenticidad firma documento firmado recibido correo modificado firmador digital web",
          "bloques": [
            {
              "t": "p",
              "x": "Podés validar cualquier documento firmado electrónicamente: tanto uno firmado desde el Firmador Digital Web como uno que te hayan enviado por otro medio (por ejemplo, por correo electrónico o a través de TIMBÓ)."
            },
            {
              "t": "pasos",
              "x": [
                "Desde la pantalla de inicio, seleccioná la opción **Validación de firmas**.",
                "Cargá el documento que querés verificar."
              ]
            },
            {
              "t": "info",
              "x": "Esta funcionalidad permite comprobar que el documento no haya sido modificado con posterioridad a la firma."
            }
          ]
        }
      ],
      "estado": "activo",
      "tipo": "pagina",
      "etiqueta": "Firmador Digital Web",
      "padre": "firmador-digital",
      "actualizado": "Noviembre 2026",
      "sinonimos": {
        "mandar": "pase enviar",
        "derivar": "pase",
        "remitir": "pase",
        "girar": "pase",
        "crear": "abrir nuevo",
        "iniciar": "abrir nuevo",
        "empezar": "abrir nuevo",
        "adjuntar": "subir archivo",
        "cargar": "subir incorporar",
        "agregar": "incorporar vincular",
        "borrar": "subsanar eliminar",
        "eliminar": "subsanar",
        "corregir": "subsanar",
        "error": "subsanar problema",
        "clave": "contraseña",
        "password": "contraseña",
        "entrar": "ingresar",
        "loguear": "ingresar",
        "nota": "documento oficial",
        "informe": "documento oficial",
        "memo": "documento oficial",
        "encontrar": "buscar",
        "ubicar": "buscar",
        "donde": "buscar consulta",
        "ciudadano": "atencion virtual",
        "vecino": "atencion virtual",
        "paciente": "atencion virtual",
        "archivar": "archivo guarda",
        "esperar": "guarda temporal",
        "unir": "fusionar vincular",
        "resolucion": "resolucion aar",
        "decreto": "aar resolucion"
      },
      "glosario": []
    },
    {
      "slug": "normativas",
      "icono": "⚖️",
      "numero": "",
      "estado": "activo",
      "tipo": "pagina",
      "etiqueta": "Otras herramientas",
      "nombre": "Normativas asociadas",
      "descripcion": "Circulares de la Unidad de Gestión TIMBÓ, leyes y decretos que regulan la gestión digital en la Provincia de Santa Fe.",
      "actualizado": "noviembre 2026",
      "sinonimos": [
        "circular",
        "circulares",
        "normativa",
        "normas",
        "ley",
        "decreto",
        "unidad de gestion"
      ],
      "secciones": [
        {
          "id": "circulares-2026",
          "titulo": "Circulares de la Unidad de Gestión TIMBÓ (2026)",
          "claves": "circular circulares unidad de gestion timbo 2026 descargar pdf",
          "bloques": [
            {
              "t": "vigencia"
            },
            {
              "t": "p",
              "x": "Hacé clic en **Ver circular** para leerla acá mismo, o **Descargar PDF** para guardarla."
            },
            {
              "t": "circulares",
              "x": [
                {
                  "archivo": "circular-11-2026",
                  "titulo": "Circular N° 11/2026",
                  "fecha": "18 de agosto de 2026",
                  "paginas": 7,
                  "texto": [
                    "Notificación de actos administrativos al **Tribunal de Cuentas** mediante el Sistema de Información Normativa (SIN) y aprobación de los procedimientos internos para gestionar sus comunicaciones."
                  ]
                },
                {
                  "archivo": "circular-10-2026",
                  "titulo": "Circular N° 10/2026",
                  "fecha": "30 de julio de 2026",
                  "paginas": 3,
                  "texto": [
                    "Prórroga hasta el 18/08/2026 de la implementación de la Circular N° 9/2026."
                  ]
                },
                {
                  "archivo": "circular-09-2026",
                  "titulo": "Circular N° 9/2026",
                  "fecha": "17 de mayo de 2026",
                  "paginas": 5,
                  "texto": [
                    "Procedimiento único para la vinculación digital entre la Administración Pública Provincial y el **Tribunal de Cuentas** (control de legalidad y rendiciones de cuentas)."
                  ]
                },
                {
                  "archivo": "circular-08-2026",
                  "titulo": "Circular N° 8/2026",
                  "fecha": "Julio de 2026",
                  "paginas": 4,
                  "texto": [
                    "**TIMBÓ COMPRAS**: contrataciones directas de excepción (urgencia o emergencia, desierto o fracasado) y régimen transitorio para procedimientos de etapa múltiple."
                  ]
                },
                {
                  "archivo": "circular-07-2026",
                  "titulo": "Circular N° 7/2026",
                  "fecha": "Mayo de 2026",
                  "paginas": 7,
                  "texto": [
                    "Términos y condiciones de uso de **TIMBÓ COMPRAS**."
                  ]
                },
                {
                  "archivo": "circular-06-2026",
                  "titulo": "Circular N° 6/2026",
                  "fecha": "21 de abril de 2026",
                  "paginas": 3,
                  "texto": [
                    "Canales digitales para **notificaciones y comunicaciones oficiales** en el Ecosistema TIMBÓ. Define ciudadanía digital, ID Ciudadana y domicilio digital."
                  ]
                },
                {
                  "archivo": "circular-05-2026",
                  "titulo": "Circular N° 5/2026",
                  "fecha": "21 de abril de 2026",
                  "paginas": 3,
                  "texto": [
                    "Obligatoriedad del Ecosistema TIMBÓ en el Ministerio de Gobierno e Innovación Pública: cese de expedientes en papel y uso exclusivo de documentos nativos digitales."
                  ]
                },
                {
                  "archivo": "circular-03-2026",
                  "titulo": "Circular N° 3/2026",
                  "fecha": "Marzo de 2026",
                  "paginas": 4,
                  "texto": [
                    "Amplía el uso obligatorio de **TIMBÓ COMPRAS** a los restantes ministerios, incluido el **Ministerio de Salud**."
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "leyes-decretos",
          "titulo": "Leyes y decretos",
          "claves": "ley decreto 12491 14256 191 399 400 2518 firma digital territorio 5.0 despapelizacion normativa ley expediente electronico",
          "bloques": [
            {
              "t": "normas",
              "x": [
                [
                  "Ley N° 12.491",
                  "Adhesión provincial a la Ley Nacional N° 25.506 de Firma Digital.",
                  "https://www.santafe.gob.ar/normativa/item.php?id=108960&cod=9dcf25c3c6a83800fea6d2aff5a83aec"
                ],
                [
                  "Ley N° 14.256",
                  "Gobernanza de datos y acceso a la información pública.",
                  "https://www.santafe.gob.ar/normativa/item.php?id=270748&cod=3efa5f3bd9d5118bba72c4d11cd2e986"
                ],
                [
                  "Decreto N° 191/2024",
                  "Crea el Programa Territorio 5.0.",
                  "https://www.santafe.gob.ar/normativa/item.php?id=268930&cod=f09a40577ad4909a3d3cf13727af1489"
                ],
                [
                  "Decreto N° 399/2024",
                  "Implementación de la firma digital en los decretos.",
                  "https://www.santafe.gob.ar/normativa/item.php?id=269666&cod=ff25a70a287a8d088879ca163a657046"
                ],
                [
                  "Decreto N° 400/2024",
                  "Programa de despapelización y simplificación administrativa.",
                  "https://www.santafe.gob.ar/normativa/item.php?id=269667&cod=9840d443a780b79a4bca7ce74215f8ce"
                ],
                [
                  "Decreto N° 2518/2025",
                  "Fecha límite para la digitalización total de las actuaciones administrativas.",
                  "https://www.santafe.gob.ar/normativa/item.php?id=313390&cod=0a86bd88090ff4d55623878b81a0a8a3"
                ]
              ]
            }
          ]
        },
        {
          "id": "otras-circulares",
          "titulo": "Otras circulares",
          "claves": "circulares anteriores 2024 2025 2026",
          "bloques": [
            {
              "t": "p",
              "x": "Se abren en el sitio oficial de TIMBÓ."
            },
            {
              "t": "normas",
              "x": [
                [
                  "Circular N° 4/2026",
                  "Incorpora gestiones del módulo Atención Virtual al EGD TIMBÓ.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2026/03/Circular-4-Nueva-gestion-digital.pdf"
                ],
                [
                  "Circular N° 2/2026",
                  "Procedimiento digital para la gestión de aptitud en el RUPC.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2026/03/Circular-02-26.pdf"
                ],
                [
                  "Circular N° 1/2026",
                  "Uso obligatorio de TIMBÓ COMPRAS en seis jurisdicciones.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2026/01/Circular-01-2026-Implementacion-TIMBO-COMPRAS.pdf"
                ],
                [
                  "Circular N° 8/2025",
                  "Nuevo protocolo de publicación de leyes y decretos en el Boletín Oficial.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2025/12/Circular-N8-2025-UG-timbo-1.pdf"
                ],
                [
                  "Circular N° 7/2025",
                  "Prohibición de solicitar documentación que ya obra en el RPJEC.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2026/03/Circular-7_2025-Prohibicion-de-solicitar-documentacion.pdf"
                ],
                [
                  "Circular N° 6/2025",
                  "Comunicación y tramitación de expedientes sujetos a control de legalidad del Tribunal de Cuentas.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2025/11/Circular-6-TCP-control-de-legalidad-3.pdf"
                ],
                [
                  "Circular N° 5/2025",
                  "Registro digital de tratados, convenios y contratos interjurisdiccionales.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2025/10/Circular-5_2025-Registro-Digital-Convenios.docx.pdf"
                ],
                [
                  "Circular N° 4/2025",
                  "Clasificación y denominación de los actos administrativos.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2025/08/4_2025-Circular-Actos-administrativos.pdf"
                ],
                [
                  "Circular N° 3/2025",
                  "Pautas generales para la gestión digital en TIMBÓ.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2025/08/3_2025-Circular-Pautas-Generales-para-la-Gestion-Digital-TIMBO.pdf"
                ],
                [
                  "Circular N° 2/2025",
                  "Nuevos trámites nativos digitales.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2025/07/Circular-Nro-2-2025.pdf"
                ],
                [
                  "Circular N° 1/2025",
                  "Gobernanza de datos e interoperabilidad.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2025/03/CIRCULAR-N1-25-UG-1.pdf"
                ],
                [
                  "Circular N° 5/2024",
                  "Validación de firma digital.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2024/11/Circular-05-Validacion-Firma-Digital-3.pdf"
                ],
                [
                  "Circular N° 4/2024",
                  "Eliminación de requisitos.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2024/11/Circular-04-Eliminacion-de-requisitos.pdf"
                ],
                [
                  "Circular N° 3/2024",
                  "Nuevos trámites nativos digitales.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2024/11/Circular-03-Tramites-digitales-18_11_2024.docx.pdf"
                ],
                [
                  "Circular N° 2/2024",
                  "Procedimiento de firma de resoluciones ministeriales.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2024/09/Circular-2-UG.pdf"
                ],
                [
                  "Circular N° 1/2024",
                  "Finalización de los servicios postales y logísticos contratados con el Correo Oficial.",
                  "https://www.santafe.gob.ar/ms/timbo/wp-content/uploads/sites/68/2026/05/Circular-1-2024-Unidad-de-Gestion-Timbo.docx.pdf"
                ]
              ]
            }
          ]
        },
        {
          "id": "mas-info",
          "titulo": "Más información",
          "claves": "normativas sitio oficial",
          "bloques": [
            {
              "t": "info",
              "x": "Ante cualquier duda o para consultar normativa adicional, ingresá a [www.santafe.gob.ar/ms/timbo/normativas](https://www.santafe.gob.ar/ms/timbo/normativas/)."
            }
          ]
        }
      ],
      "glosario": [],
      "externo": true,
      "destacado": true
    },
    {
      "slug": "glosario",
      "icono": "📖",
      "numero": "",
      "estado": "activo",
      "tipo": "glosario",
      "externo": true,
      "destacado": true,
      "nombre": "Glosario",
      "descripcion": "Consultá los términos clave de TIMBÓ.",
      "actualizado": "noviembre 2026",
      "secciones": [],
      "problemas": [],
      "glosario": [
        [
          "Expediente electrónico (EE)",
          "Conjunto de documentos electrónicos ordenados cronológicamente, con firma digital o electrónica, que constituye el soporte formal de las actuaciones administrativas tramitadas en TIMBÓ.",
          "Expediente Electrónico"
        ],
        [
          "Firma digital",
          "Se realiza con token y está reservada para el gobernador, los ministros y ciertos secretarios.",
          "Expediente Electrónico"
        ],
        [
          "Firma electrónica",
          "Es la de uso diario. En TIMBÓ se realiza con tu propio usuario: si el documento que incorporás no tiene firma electrónica, el sistema te pide que lo firmes. Fuera de TIMBÓ, podés firmar con el Firmador Digital Web, al que se accede con tu ID Ciudadana.",
          "Expediente Electrónico"
        ],
        [
          "ID Ciudadana",
          "Es el atributo esencial que permite identificar unívocamente a una persona humana en el mundo digital. Se constituye a través de credenciales digitales, conformadas por el número de usuario (CUIL) y una contraseña, otorgadas a la persona humana para acceder a las plataformas provinciales en el mundo digital, tras haber validado biométricamente su identidad. La ID Ciudadana es el equivalente al documento de identidad en el mundo físico y es única para todo el ecosistema digital de la provincia de Santa Fe.",
          "Expediente Electrónico"
        ],
        [
          "Archivo",
          "Estado final e irreversible de un expediente.",
          "Expediente Electrónico"
        ],
        [
          "Código de trámite",
          "Clasificación del expediente, elegida al pedir la carátula.",
          "Expediente Electrónico"
        ],
        [
          "Documento incorporado",
          "Documento con número de orden fijo dentro del expediente. No se elimina; se subsana.",
          "Expediente Electrónico"
        ],
        [
          "Documento informativo",
          "Documento de trabajo que acompaña al expediente sin formar parte integrante de él. No tiene número de orden y se puede eliminar.",
          "Expediente Electrónico"
        ],
        [
          "Documento pendiente",
          "Archivo subido que todavía no se definió como incorporado o informativo. Hay que definirlo como uno u otro.",
          "Expediente Electrónico"
        ],
        [
          "Guarda temporal",
          "Expediente que se encuentra resguardado temporalmente hasta tanto se decida continuar con su tramitación.",
          "Expediente Electrónico"
        ],
        [
          "Motivo",
          "Descripción del trámite. Debe ser clara y específica.",
          "Expediente Electrónico"
        ],
        [
          "Providencia",
          "Comentario obligatorio del pase, donde se indica el motivo y la acción que debe realizar la oficina receptora.",
          "Expediente Electrónico"
        ],
        [
          "Subsanar",
          "Corregir un documento incorporado mediante un documento oficial nuevo.",
          "Expediente Electrónico"
        ],
        [
          "Vincular / Fusionar",
          "Vincular relaciona para consulta (reversible); fusionar agrupa en uno (irreversible).",
          "Expediente Electrónico"
        ],
        [
          "TIMBÓ",
          "Sistema de Gestión Documental Electrónica de la Provincia de Santa Fe. Comprende el expediente electrónico y los distintos módulos que lo integran.",
          "Expediente Electrónico"
        ],
        [
          "Ciudadanía Digital",
          "Es la aptitud que tiene una persona, humana o jurídica, para ejercer sus derechos, deberes, competencias y prácticas en entornos digitales (internet, plataformas, servicios electrónicos del Estado, redes sociales, etc.) del mismo modo que lo hace en el ámbito físico.",
          "Expediente Electrónico"
        ],
        [
          "Domicilio digital",
          "Es un atributo vinculado inescindiblemente a la Identidad Digital Ciudadana (ID Ciudadana) de una persona humana, consistente en una bandeja de notificaciones electrónicas de configuración obligatoria, a través de la cual las personas humanas o jurídicas reciben notificaciones de manera fehaciente. El sistema registra cada notificación y genera automáticamente una constancia que acredita su existencia y materialidad, constituyendo prueba suficiente de la notificación a todos los efectos legales, conforme lo establecido en los artículos 19, 20 y 21 de la Ley 14.256.",
          "Expediente Electrónico"
        ],
        [
          "Documento oficial (DO)",
          "Documento generado y firmado en TIMBÓ: libre, importado o tipo formulario. Puede usarse solo o incorporarse a un expediente.",
          "Documentos Oficiales"
        ],
        [
          "Referencia",
          "Título identificatorio del documento: indica el tipo y la gestión correspondiente.",
          "Documentos Oficiales"
        ],
        [
          "Firma conjunta",
          "Documento que debe ser firmado por más de un usuario, en el orden establecido.",
          "Documentos Oficiales"
        ],
        [
          "Comunicable",
          "Característica que permite al destinatario ver el documento firmado en Comunicaciones Oficiales, bandeja Recibidas.",
          "Documentos Oficiales"
        ],
        [
          "Embeber archivo",
          "Incorpora adjuntos dentro del PDF generado, respetando su formato original.",
          "Documentos Oficiales"
        ],
        [
          "Bandeja Asignados",
          "Expedientes que tenés asignados y sobre los que podés trabajar: agregar documentos y realizar pases.",
          "Expediente Electrónico"
        ],
        [
          "Bandeja Gestión",
          "Todos los expedientes que llegan a tu oficina. Se pueden consultar, pero para trabajarlos primero hay que asignárselos.",
          "Expediente Electrónico"
        ],
        [
          "Mesa de Movimientos",
          "Oficina caratuladora del Ministerio de Salud: MS-DGD-ME - Mesa de Movimientos - 00.01.19.07.01.01.01.",
          "Expediente Electrónico"
        ],
        [
          "Número de orden",
          "Número que recibe cada documento incorporado a un expediente. Equivale a la foja del expediente en papel.",
          "Expediente Electrónico"
        ],
        [
          "Oficina primaria / secundaria",
          "Datos para indicar el destino de un pase: la primaria es el ministerio u organismo (por ejemplo, MS - Ministerio de Salud) y la secundaria, la oficina dentro de él.",
          "Expediente Electrónico"
        ],
        [
          "Gestión de visualización",
          "Permite compartir la vista de un expediente con otros usuarios y/u oficinas, y consultar los expedientes que te compartieron.",
          "Expediente Electrónico"
        ]
      ],
      "sinonimos": [
        "glosario",
        "definicion",
        "significado",
        "termino",
        "que es"
      ]
    }
  ],
  "vigencia": "noviembre de 2026",
  "portada": {
    "consultados": [
      [
        "Solicitar una carátula",
        "#/t/expediente-electronico/l/abrir-expediente"
      ],
      [
        "Códigos de trámite para la carátula",
        "#/t/expediente-electronico/l/codigos-tramite"
      ],
      [
        "Asignarme un expediente",
        "#/t/expediente-electronico/l/tomar-expediente"
      ],
      [
        "Incorporar documentación externa",
        "#/t/expediente-electronico/l/subir-archivo"
      ],
      [
        "Hacer un pase",
        "#/t/expediente-electronico/l/enviar-pase"
      ],
      [
        "Subsanar un documento",
        "#/t/expediente-electronico/l/subsanar"
      ],
      [
        "Firmador digital inhabilitado",
        "#/t/expediente-electronico/problemas/0"
      ]
    ],
    "primeraVez": [
      [
        "Introducción",
        "Qué es TIMBÓ y cómo se ingresa.",
        "#/t/introduccion"
      ],
      [
        "Expediente Electrónico",
        "Cómo se tramita un expediente.",
        "#/t/expediente-electronico"
      ],
      [
        "Documentos Oficiales",
        "Cómo se crea y firma un documento.",
        "#/t/documentos-oficiales"
      ]
    ],
    "novedades": [
      [
        "30/11/2026",
        "Nueva guía: vincular y fusionar expedientes."
      ],
      [
        "29/11/2026",
        "Nueva sección: normativas asociadas, vigentes a noviembre de 2026."
      ]
    ],
    "contacto": "Si tenés alguna consulta o sugerencia, estamos a disposición. Podés comunicarte con la **Dirección Provincial de Control de Procesos y Planificación Estratégica**, dependiente del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano y Candela Tognotti.\n\nAllí también se recepcionan las solicitudes de **altas, bajas y permisos** de TIMBÓ."
  }
};
