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
  "version": "Contenido actualizado: 18 de diciembre de 2026",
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
                  "x": "El mismo usuario de **Intranet** (CUIL, IUP o correo electrónico).",
                  "tono": "fuerte"
                },
                {
                  "icono": "reservado",
                  "titulo": "Contraseña",
                  "x": "La misma contraseña que usás para el **recibo de sueldo**.",
                  "tono": "ok"
                },
                {
                  "icono": "lapiz",
                  "titulo": "Sin cuenta",
                  "x": "Si aún no contás con una cuenta, creala con la opción **Crear cuenta**.",
                  "tono": "alerta"
                }
              ]
            },
            {
              "t": "aviso",
              "x": [
                "**Importante:** previamente, el usuario debe estar asignado a una oficina y contar con los permisos correspondientes. De lo contrario, no podrá visualizar los módulos habilitados.",
                "Las solicitudes de **altas, bajas y permisos** se recepcionan ante la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano o Candela Tognotti."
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
              "t": "imagen",
              "src": "assets/tablero-inicio.webp",
              "alt": "Tablero de Inicio de TIMBÓ con la franja de módulos, las bandejas y el detalle de procesos en curso",
              "x": "**1.** Módulos: la franja lateral izquierda. [Ver qué es cada módulo ↓](#/t/introduccion/s/modulos) · **2.** Bandejas con procesos en curso · **3.** Detalle de la bandeja seleccionada"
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
              "x": "En el margen izquierdo de la pantalla (la franja marcada con el **1** en la imagen del Tablero de Inicio) se encuentra el acceso a los distintos módulos que componen la plataforma. Con el ícono ☰ se despliegan todos los módulos."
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
          "solucion": "Solicitá el alta y los permisos ante la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano o Candela Tognotti. Solo con el alta y los permisos asignados se puede gestionar dentro de los módulos.",
          "ok": true
        }
      ],
      "grupo": "timbo"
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
                    "En la bandeja **Gestión**, hacé clic en el ícono de persona en azul con la leyenda **Todos**."
                  ]
                },
                {
                  "t": "imagen",
                  "src": "assets/ee-asignar-todos.webp",
                  "alt": "Expediente en la bandeja Gestión con el ícono de persona y la leyenda Todos",
                  "x": "**1.** Ícono de persona con la leyenda **Todos**."
                },
                {
                  "t": "pasos",
                  "inicio": 2,
                  "x": [
                    [
                      "En la pestaña **Asignar a Expediente**, elegí la opción que corresponda:",
                      "* **Asignar a mí mismo**, si te lo querés asignar a vos.",
                      "* **Buscar** al usuario por su número de CUIL, si se lo querés asignar a otra persona. Al seleccionarlo se habilita el botón **Asignar**: hacé clic ahí."
                    ]
                  ]
                },
                {
                  "t": "imagen",
                  "src": "assets/ee-asignar-ventana.webp",
                  "alt": "Pestaña Asignar a Expediente con las opciones Asignar a mí mismo, Buscar y Asignar",
                  "x": "**2.** Asignar a mí mismo · **3.** Buscar al usuario · **4.** Asignar",
                  "ancho": "32rem"
                },
                {
                  "t": "p",
                  "x": "El expediente pasa a tu bandeja **Asignados** si te lo asignaste a vos, o a la bandeja **Asignados** de la otra persona si se lo asignaste a ella. Los expedientes cuya carátula solicitaste vos aparecen, por defecto, en tu bandeja **Asignados**."
                },
                {
                  "t": "imagen",
                  "src": "assets/ee-expediente-asignado.webp",
                  "alt": "Expediente en la bandeja Gestión con el nombre y apellido de la persona asignada en lugar de Todos",
                  "x": "Cuando el expediente está asignado a otra persona, en lugar de **Todos** figura su nombre y apellido."
                },
                {
                  "t": "h3",
                  "x": "Desasignar un expediente"
                },
                {
                  "t": "p",
                  "x": "Si otro integrante de la oficina debe continuar la tramitación, el usuario que tiene asignado el expediente debe:"
                },
                {
                  "t": "pasos",
                  "x": [
                    "Hacer clic en el ícono de persona en azul donde figura su nombre y apellido."
                  ]
                },
                {
                  "t": "imagen",
                  "src": "assets/ee-desasignar-nombre.webp",
                  "alt": "Expediente asignado con el ícono de persona y el nombre y apellido del usuario",
                  "x": "**1.** Ícono de persona con el nombre y apellido de quien tiene asignado el expediente."
                },
                {
                  "t": "pasos",
                  "inicio": 2,
                  "x": [
                    [
                      "En la pestaña **Asignar a Expediente**, elegir la opción que corresponda:",
                      "* **Desasignar expediente**, para que lo tome otra persona. El expediente vuelve a la bandeja **Gestión** con el ícono de persona en azul y la leyenda **Todos**.",
                      "* **Asignarlo directamente** a otra persona: buscarla por su número de CUIL, seleccionarla y hacer clic en **Asignar**. El expediente pasa a la bandeja **Asignados** de esa persona y en el ícono figura su nombre y apellido."
                    ]
                  ]
                },
                {
                  "t": "imagen",
                  "src": "assets/ee-desasignar-ventana.webp",
                  "alt": "Pestaña Asignar a Expediente con las opciones Desasignar Expediente, Buscar y Asignar",
                  "x": "**2.** Desasignar expediente · **3.** Buscar al usuario · **4.** Asignar",
                  "ancho": "32rem"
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
                  "t": "imagen",
                  "src": "assets/ee-gestor-expediente.webp",
                  "alt": "Gestor de expediente con los datos y los documentos incorporados",
                  "x": "**1.** Datos del expediente · **2.** Documentos incorporados · **3.** Previsualizar documentos · **4.** Subsanar documentos ([ver cómo](#/t/expediente-electronico/l/subsanar))"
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
              "claves": "subir archivo adjuntar incorporar documento pdf 50 mb nombre referencia previsualizar orden firma electronica gestor del expediente tres puntos final de la pagina acciones subir nuevo archivo pdf editable formulario rellenable completable campos vacio vacios no se ve no se visualiza previsualizar previsualizacion marca de agua imprimir guardar como pdf ctrl p renuncia solicitud",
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
                  "t": "imagen",
                  "src": "assets/ee-menu-tres-puntos.webp",
                  "alt": "Bandeja de Gestión de expedientes con el menú de tres puntos desplegado",
                  "x": "**1.** Bandejas de Gestión · **2.** Menú de tres puntos ( ⋮ ) del expediente · **3.** Gestor de expediente, desde donde se trabaja el expediente"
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
                },
                {
                  "t": "imagen",
                  "src": "assets/ee-incorporar-documentos.webp",
                  "alt": "Documentos pendientes con un documento tildado y los botones Incorporar documentos y Enviar expediente",
                  "x": "**1.** [[Acciones → Subir nuevo archivo]] · **2.** Casilla del documento pendiente · **3.** Incorporar documentos · **4.** Enviar expediente, para hacer el [pase](#/t/expediente-electronico/l/enviar-pase) cuando terminás"
                },
                {
                  "t": "corte",
                  "x": "Incorporar formularios PDF editables",
                  "id": "pdf-editable"
                },
                {
                  "t": "p",
                  "x": "Podés incorporar a TIMBÓ un formulario PDF editable (por ejemplo, una solicitud de renuncia) y que se vea con todos sus datos."
                },
                {
                  "t": "info",
                  "x": "**¿Por qué?** Desde la última actualización de TIMBÓ, que incorporó la marca de agua, la previsualización no muestra los campos completados de un PDF editable: el formulario se ve vacío. **Solución:** imprimirlo como PDF, así los datos quedan fijos en el documento y se ven correctamente."
                },
                {
                  "t": "aviso",
                  "x": "**Importante:** después de completar el formulario, no lo guardes ni lo descargues. Siempre imprimilo como PDF, como se explica a continuación."
                },
                {
                  "t": "h3",
                  "x": "Paso 1: completar el formulario"
                },
                {
                  "t": "pasos",
                  "x": [
                    "Abrí el formulario PDF editable.",
                    "Completá todos los campos."
                  ]
                },
                {
                  "t": "h3",
                  "x": "Paso 2: abrir la ventana de impresión"
                },
                {
                  "t": "pasos",
                  "x": [
                    "Hacé clic en el ícono de la impresora, arriba a la derecha. También podés presionar **Ctrl + P**."
                  ]
                },
                {
                  "t": "imagen",
                  "src": "assets/pdf-editable-imprimir.webp",
                  "alt": "Formulario PDF editable con el ícono de impresión marcado",
                  "x": "**1.** Ícono de impresión"
                },
                {
                  "t": "h3",
                  "x": "Paso 3: guardar como PDF"
                },
                {
                  "t": "pasos",
                  "x": [
                    "En **Destino**, elegí **Guardar como PDF**.",
                    "En **Páginas**, dejá **Todas**.",
                    "Revisá en la vista previa que se vean tus datos.",
                    "Hacé clic en **Guardar**."
                  ]
                },
                {
                  "t": "imagen",
                  "src": "assets/pdf-editable-guardar.webp",
                  "alt": "Ventana de impresión con Destino Guardar como PDF, Páginas Todas y botón Guardar",
                  "x": "**1.** Destino · **2.** Páginas · **3.** Guardar"
                },
                {
                  "t": "info",
                  "x": "¡Listo! Ya podés incorporar el formulario al expediente con los pasos de arriba y se va a visualizar su contenido correctamente."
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
                  "x": "Una vez incorporada toda la documentación necesaria, podés enviar el expediente a otra oficina de dos maneras:"
                },
                {
                  "t": "h3",
                  "x": "Opción 1: desde Enviar expediente"
                },
                {
                  "t": "p",
                  "x": "En el **Gestor de expediente**, bajá hasta el final de la pantalla, hacé clic en **Enviar expediente** y seleccioná **Realizar pase**."
                },
                {
                  "t": "imagen",
                  "src": "assets/ee-enviar-expediente.webp",
                  "alt": "Gestor de expediente con el botón Enviar expediente al final de la pantalla",
                  "x": "El botón **Enviar expediente** está al final de la pantalla del Gestor de expediente."
                },
                {
                  "t": "h3",
                  "x": "Opción 2: desde el menú de tres puntos"
                },
                {
                  "t": "p",
                  "x": "En la bandeja **Asignados**, abrí el menú de tres puntos ( ⋮ ) del expediente y seleccioná [[Acciones → Realizar pase]]."
                },
                {
                  "t": "imagen",
                  "src": "assets/ee-realizar-pase.webp",
                  "alt": "Ventana Acciones con la opción Realizar pase y los campos Oficina primaria y Oficina secundaria",
                  "x": "**1.** Realizar pase · **2.** Oficina primaria · **3.** Oficina secundaria"
                },
                {
                  "t": "h3",
                  "x": "En cualquiera de los dos casos"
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
                  "t": "imagen",
                  "src": "assets/ee-providencia.webp",
                  "alt": "Ventana para ingresar el comentario obligatorio del pase",
                  "x": "Comentario obligatorio (**providencia**): sin él no se habilita **Continuar**.",
                  "ancho": "28rem"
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
            },
            {
              "t": "imagen",
              "src": "assets/ee-menu-tres-puntos.webp",
              "alt": "Bandeja de Gestión de expedientes con el menú de tres puntos desplegado",
              "x": "**1.** Bandejas de Gestión · **2.** Menú de tres puntos ( ⋮ ) del expediente · **3.** Gestor de expediente, desde donde se trabaja el expediente"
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
        },
        {
          "grupo": "Expedientes",
          "titulo": "No puedo previsualizar el contenido de un PDF editable",
          "causa": "Desde la última actualización de TIMBÓ, que incorporó la marca de agua, la previsualización no muestra los campos completados de un PDF editable: el formulario se ve vacío.",
          "solucion": [
            "Completá el formulario y, en lugar de guardarlo o descargarlo, imprimilo como PDF (**Ctrl + P** → Destino: **Guardar como PDF** → **Guardar**). Después incorporá ese nuevo PDF al expediente."
          ],
          "leccion": "subir-archivo",
          "ok": true
        },
        {
          "grupo": "Expedientes",
          "titulo": "La bandeja Gestión se llena de expedientes finalizados",
          "causa": "Los expedientes terminados siguen en Gestión hasta que se los mueve.",
          "solucion": "Pasalos a **Guarda temporal**: hacé un pase a la **Mesa de Movimientos** solicitando la guarda temporal. Para seguir el avance de los que están en curso, usá **etiquetas**: te permiten filtrarlos.",
          "leccion": "guarda-temporal"
        },
        {
          "grupo": "Expedientes",
          "titulo": "TIMBÓ no acepta el PDF que firmé",
          "causa": "El nombre del archivo tiene caracteres especiales. TIMBÓ no admite nombres de archivo con caracteres especiales.",
          "solucion": [
            "Renombrá el archivo usando solo letras (mayúsculas y minúsculas) y espacios, sin números, y volvé a subirlo a TIMBÓ.",
            "Para evitarlo, nombrá el archivo así desde el principio, antes de cargarlo en el Firmador."
          ],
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
      },
      "grupo": "timbo"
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
                              "Comunicable",
                              "El destinatario podrá visualizar el documento, una vez firmado, en Comunicaciones Oficiales."
                            ],
                            [
                              "embeber",
                              "Embeber archivo",
                              "Incorpora documentos adjuntos dentro del PDF generado, respetando su formato original."
                            ],
                            [
                              "reservado",
                              "Reservado",
                              "Solo pueden elaborarlo y visualizarlo los usuarios autorizados."
                            ]
                          ]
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
                  "t": "imagen",
                  "src": "assets/do-crear.webp",
                  "alt": "Formulario de creación de un documento oficial",
                  "x": "**1.** Usuario productor (por regla general, **Yo mismo**) · **2.** Tipo de documento · **3.** Guardar"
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
                  "t": "corte",
                  "x": "Producción del documento"
                },
                {
                  "t": "p",
                  "x": "Una vez creado, el documento oficial queda pendiente de producción. En la bandeja **Pendientes**, abrí el menú de tres puntos ( ⋮ ) y seleccioná **Documento oficial**. En el panel lateral debe completarse:"
                },
                {
                  "t": "campos",
                  "x": [
                    {
                      "c": "Documento",
                      "t": [
                        "Si es un documento importado, debe cargarse en formato **PDF**, con un tamaño máximo de **50 MB**."
                      ]
                    },
                    {
                      "c": "Referencia",
                      "t": [
                        "Funciona como título identificatorio: debe detallar el tipo de documento y la gestión correspondiente."
                      ]
                    },
                    {
                      "c": "Adjuntar documentos",
                      "t": [
                        "Según el tipo de documento elegido, podés adjuntar archivos que quedan embebidos dentro del documento oficial."
                      ]
                    },
                    {
                      "c": "Firma conjunta",
                      "t": [
                        "Cuando el documento requiera firma conjunta, incorporá a todos los firmantes y establecé el orden en que firmarán. Para cambiar el orden, mantené presionado el clic sobre el nombre de la persona y arrastralo hacia arriba o hacia abajo."
                      ]
                    }
                  ]
                },
                {
                  "t": "imagen",
                  "src": "assets/do-panel-lateral.webp",
                  "alt": "Panel lateral del documento oficial: Referencia, Adjuntar documentos y Firma conjunta",
                  "x": "Panel lateral del documento: **1.** Referencia · **2.** Adjuntar documentos · **3.** Firma conjunta (definí los firmantes y arrastralos para cambiar el orden de firma)"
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
                      "icono": "enviar",
                      "tono": "fuerte"
                    },
                    {
                      "titulo": "Enviar a revisar",
                      "x": "A los firmantes designados o a otro usuario de la plataforma.",
                      "icono": "ojo",
                      "tono": "ok"
                    },
                    {
                      "titulo": "Rechazar",
                      "x": "El documento no prospera y debe incorporarse un comentario indicando el motivo del rechazo.",
                      "icono": "rechazo",
                      "tono": "alerta"
                    }
                  ]
                },
                {
                  "t": "imagen",
                  "src": "assets/do-acciones.webp",
                  "alt": "Ventana Acciones con las opciones Enviar a firmar, Enviar a revisar y Rechazar documento oficial",
                  "x": "Cuando el documento está listo, desde **Acciones** seleccioná **Enviar a firmar**.",
                  "ancho": "30rem"
                },
                {
                  "t": "corte",
                  "x": "Firma del documento"
                },
                {
                  "t": "p",
                  "x": "El documento llega a la bandeja **Pendientes** de cada firmante con el estado **Firmar documento oficial**. Para firmarlo:"
                },
                {
                  "t": "pasos",
                  "x": [
                    "Abrí el menú de tres puntos ( ⋮ ) del documento y seleccioná **Evaluar**.",
                    "Leé el documento y sus archivos adjuntos.",
                    "Hacé clic en **Acciones** y seleccioná **Firmar**."
                  ]
                },
                {
                  "t": "imagen",
                  "src": "assets/do-evaluar-firmar.webp",
                  "alt": "Menú de tres puntos con la opción Evaluar y ventana Acciones con la opción Firmar",
                  "x": "**1.** Menú de tres puntos ( ⋮ ) · **2.** Evaluar · **3.** Acciones → Firmar"
                },
                {
                  "t": "p",
                  "x": "Desde **Acciones** también podés **enviar a revisar** o **rechazar** el documento."
                },
                {
                  "t": "info",
                  "x": "Si hay más firmantes, el documento pasa automáticamente al siguiente apenas confirmás tu firma. Cuando firma el último (o el único) firmante, el documento queda aprobado."
                },
                {
                  "t": "p",
                  "x": "El documento aprobado aparece en la bandeja **Aprobados** y recibe su **número de Documento Oficial**. Desde el menú de tres puntos podés previsualizarlo o descargarlo. A partir de ese momento, convertido en un PDF con firma electrónica, puede:"
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Vincularse",
                      "x": "A un expediente electrónico.",
                      "icono": "enlace"
                    },
                    {
                      "titulo": "Descargarse",
                      "x": "En formato PDF.",
                      "icono": "documento"
                    },
                    {
                      "titulo": "Compartirse",
                      "x": "Por medios digitales.",
                      "icono": "enviar"
                    }
                  ]
                },
                {
                  "t": "h3",
                  "x": "Consideraciones generales"
                },
                {
                  "t": "reglas",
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
      "consejo": "Para acceder a este módulo, abrí el menú ( ☰ ) y seleccioná **Documentos Oficiales**. Allí vas a encontrar los siguientes submódulos:",
      "grupo": "timbo"
    },
    {
      "slug": "comunicaciones-oficiales",
      "icono": "📨",
      "numero": "",
      "estado": "activo",
      "nombre": "TIMBÓ Comunicaciones Oficiales",
      "descripcion": "Permite consultar las comunicaciones oficiales que tu oficina recibió y envió.",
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
                  "x": "Cuando se firma un documento oficial **comunicable** dirigido a tu oficina, llega a la bandeja **Recibidas**. Al ingresar a **Internas**, vas a encontrar tres bandejas:"
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Recibidas",
                      "x": "Las comunicaciones que recibió tu oficina. Desde el menú de tres puntos ( ⋮ ) podés responder (con un documento oficial), reenviar o previsualizar. Usá el filtro **No leídos** para no perderte ninguna.",
                      "icono": "comunicable",
                      "tono": "fuerte"
                    },
                    {
                      "titulo": "Enviadas",
                      "x": "Las comunicaciones que enviaste. El color indica si fue leída: verde, por todos los destinatarios; amarillo, por algunos; naranja, por ninguno.",
                      "icono": "enviar",
                      "tono": "ok"
                    },
                    {
                      "titulo": "Eliminadas",
                      "x": "Las comunicaciones que eliminaste. Pueden restaurarse.",
                      "icono": "rechazo",
                      "tono": "alerta"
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
                      "icono": "enviar",
                      "tono": "fuerte"
                    },
                    {
                      "titulo": "No entregadas",
                      "x": "Las comunicaciones que no pudieron entregarse al destinatario.",
                      "icono": "alerta",
                      "tono": "alerta"
                    },
                    {
                      "titulo": "Archivadas",
                      "x": "Las comunicaciones que archivaste.",
                      "icono": "documento",
                      "tono": "ok"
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
      ],
      "alcance": {
        "etiqueta": "Antes de comenzar",
        "sub": "",
        "pregunta": "Las comunicaciones oficiales nacen de los documentos oficiales",
        "opciones": [
          {
            "modulo": "documentos-oficiales",
            "lista": [
              "Documento oficial **comunicable interno**: dirigido a agentes de la Administración Pública Provincial"
            ],
            "en": "Al firmarse, llega a",
            "chip": "Comunicaciones internas"
          },
          {
            "modulo": "documentos-oficiales",
            "lista": [
              "Documento oficial **comunicable externo**: dirigido a la ciudadanía"
            ],
            "en": "Al firmarse, se registra en",
            "chip": "Comunicaciones externas"
          }
        ],
        "nota": "[¿Cómo genero un documento oficial? Ir a TIMBÓ Documentos Oficiales →](#/t/documentos-oficiales)",
        "texto": "No se crean desde este módulo: se generan cuando se firma un documento oficial **comunicable** en TIMBÓ Documentos Oficiales."
      },
      "grupo": "timbo"
    },
    {
      "slug": "compras",
      "icono": "🛒",
      "numero": 3,
      "estado": "activo",
      "nombre": "TIMBÓ Compras",
      "descripcion": "Gestión de Compras y Contrataciones en TIMBÓ. Integra concursos y licitaciones públicos y privados, y proyectos de observaciones al PByCP.",
      "reglas": [],
      "secciones": [
        {
          "slug": "que-es-compras",
          "nombre": "Qué es TIMBÓ Compras",
          "descripcion": "Alcance, requisitos, roles y circuito general.",
          "lecciones": [
            {
              "slug": "que-es-compras",
              "titulo": "¿De qué se trata TIMBÓ Compras?",
              "pregunta": "¿Qué es TIMBÓ Compras y qué beneficios tiene?",
              "nivel": "basico",
              "min": 3,
              "claves": "que es timbo compras modulo contratacion licitaciones concursos beneficios pbycp",
              "bloques": [
                {
                  "t": "p",
                  "x": "Es el módulo de gestión de procesos de contratación públicos y privados en TIMBÓ. Integra **concursos y licitaciones públicos y privados** y proyectos de observaciones al Pliego de Bases y Condiciones Particulares (PByCP)."
                },
                {
                  "t": "h3",
                  "x": "Beneficios"
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Gestión 100% digital",
                      "x": "Todo el proceso se tramita sin papel.",
                      "icono": "check"
                    },
                    {
                      "titulo": "Vinculación automática",
                      "x": "Cada documento generado en TIMBÓ Compras se integra automáticamente en el Expediente Electrónico de TIMBÓ.",
                      "icono": "enlace"
                    },
                    {
                      "titulo": "Mayor celeridad",
                      "x": "Reduce los tiempos de tramitación.",
                      "icono": "rayo"
                    },
                    {
                      "titulo": "Transparencia y trazabilidad",
                      "x": "Todas las gestiones quedan registradas y son consultables.",
                      "icono": "ojo"
                    },
                    {
                      "titulo": "Comunicaciones fehacientes",
                      "x": "Notificaciones a través del Domicilio Digital, con validez legal.",
                      "icono": "comunicable"
                    }
                  ]
                }
              ]
            },
            {
              "slug": "requisitos-compras",
              "titulo": "Requisitos previos",
              "pregunta": "¿Qué necesito para usar TIMBÓ Compras?",
              "nivel": "basico",
              "min": 3,
              "claves": "requisitos previos id ciudadana roles expediente electronico nota de pedido diagnose",
              "bloques": [
                {
                  "t": "lista",
                  "x": [
                    "Contar con un usuario de **ID Ciudadana**.",
                    "Estar dado de alta en **TIMBÓ** y asignado a una oficina. Recién entonces se pueden asignar los roles de TIMBÓ Compras.",
                    "Tener asignados los roles correspondientes (Gestor, Supervisor, Evaluador y/o Jurisdicción Comitente).",
                    "Contar con un **expediente electrónico** que dé origen a la contratación (con la nota de pedido, la solicitud de contratación, los formularios correspondientes y las autorizaciones u otra documentación necesaria)."
                  ]
                },
                {
                  "t": "reglas",
                  "x": [
                    "**Recordá:** el alta en TIMBÓ, la asignación a una oficina y los roles de TIMBÓ Compras se solicitan ante la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano o Candela Tognotti."
                  ]
                },
                {
                  "t": "aviso",
                  "x": "**Importante:** el expediente electrónico tiene su tramitación propia y no afecta el proceso de contratación."
                }
              ]
            },
            {
              "slug": "roles-compras",
              "titulo": "Roles y permisos",
              "pregunta": "¿Qué hace cada rol en TIMBÓ Compras?",
              "nivel": "basico",
              "min": 3,
              "claves": "roles permisos gestor supervisor evaluador jurisdiccion comitente",
              "bloques": [
                {
                  "t": "p",
                  "x": "Cada rol puede visualizar el proceso en diferentes momentos:"
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Gestor",
                      "x": "Crea el proceso de contratación, completa los formularios del PByCP y gestiona las circulares aclaratorias o modificatorias.",
                      "icono": "usuario"
                    },
                    {
                      "titulo": "Supervisor",
                      "x": "Aprueba o rechaza el PByCP, confecciona el cronograma de fechas y la nómina de proveedores, y carga los actos administrativos que aprueban el pliego y autorizan el llamado, los sin efecto y la adjudicación.",
                      "icono": "check"
                    },
                    {
                      "titulo": "Evaluador",
                      "x": "Evalúa las ofertas, genera subtrámites como mejoras de ofertas, preselecciona renglones y oferentes a preadjudicar, organiza la Comisión de Evaluación, redacta y firma el Informe de Preadjudicación, carga el cronograma de impugnaciones y recibe las impugnaciones de oferta y preadjudicación.",
                      "icono": "ojo"
                    },
                    {
                      "titulo": "Jurisdicción Comitente",
                      "x": "Revisa el proyecto de PByCP.",
                      "icono": "conjunta"
                    }
                  ]
                },
                {
                  "t": "info",
                  "x": "Los roles de **Gestor** y **Supervisor** intervienen en las etapas de confección del PByCP y de publicidad. El rol de **Evaluador** interviene a partir de la apertura de ofertas."
                },
                {
                  "t": "aviso",
                  "x": "**Importante:** a cada usuario se le puede asignar más de un rol. La asignación de roles y permisos requiere que se soliciten previamente los permisos correspondientes a nuestro equipo."
                }
              ]
            },
            {
              "slug": "circuito-compras",
              "titulo": "Circuito general y publicidad",
              "pregunta": "¿Cómo se reparte el proceso entre Expediente y Compras?",
              "nivel": "basico",
              "min": 3,
              "claves": "circuito general etapas expediente compras adjudicacion publicidad difusion diarios boletin oficial portal",
              "bloques": [
                {
                  "t": "p",
                  "x": "El proceso se reparte entre dos módulos de TIMBÓ que trabajan de forma integrada:"
                },
                {
                  "t": "linea",
                  "x": [
                    [
                      "TIMBÓ Expediente Electrónico",
                      "Etapa preparatoria (solicitud de caratulación, notas de pedido, autorizaciones especiales, imputaciones presupuestarias)."
                    ],
                    [
                      "TIMBÓ Compras",
                      "Confección del proyecto de PByCP, elaboración del PByCP definitivo, parte de la publicidad, recepción y apertura de ofertas, evaluación de ofertas y preadjudicación."
                    ],
                    [
                      "TIMBÓ Expediente Electrónico",
                      "Adjudicación, ejecución contractual y pago."
                    ]
                  ]
                },
                {
                  "t": "info",
                  "x": "**Importante:** todas las comunicaciones interadministrativas y externas con proveedores también las resuelve la plataforma."
                },
                {
                  "t": "h3",
                  "x": "Publicidad y difusión"
                },
                {
                  "t": "p",
                  "x": "La plataforma no reemplaza todos los mecanismos de publicidad."
                },
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Procesos públicos",
                      "x": "Diarios y Boletín Oficial (según normativa); Cartelera del Portal de Compras; Nómina de oferentes confeccionada para cada proceso de contratación.",
                      "icono": "comunicable"
                    },
                    {
                      "titulo": "Procesos privados",
                      "x": "Portal de Compras de la Provincia; Nómina de oferentes confeccionada para cada proceso de contratación.",
                      "icono": "enviar"
                    }
                  ],
                  "vs": true
                },
                {
                  "t": "aviso",
                  "x": "**Importante:** la publicidad se gestiona de forma manual, como hasta ahora, pero deben cargarse las constancias de las publicaciones en el Expediente Electrónico."
                }
              ]
            }
          ],
          "icono": "💡"
        },
        {
          "slug": "instructivo",
          "nombre": "Instructivo TIMBÓ Compras",
          "descripcion": "Paso a paso de cada instancia, con capturas de pantalla.",
          "icono": "📘",
          "lecciones": [
            {
              "slug": "instructivo-compras",
              "titulo": "Instructivo TIMBÓ Compras",
              "pregunta": "¿Cómo se gestiona cada instancia en TIMBÓ Compras?",
              "nivel": "basico",
              "min": 5,
              "claves": "instructivo compras paso a paso instancias pliego pbycp publicacion apertura evaluacion preadjudicacion adjudicacion tribunal de cuentas tcp vista gestor supervisor evaluador",
              "bloques": [
                {
                  "t": "drive",
                  "id": "1xGb9Jab63XgaPMp4kb36z-Ju6o9PaY5JYOxQqSZ--nI",
                  "titulo": "Instructivo TIMBÓ Compras"
                }
              ],
              "oculta": true
            },
            {
              "slug": "formulario-3-requisitos",
              "titulo": "Formulario N.º 3: requisitos de participación",
              "pregunta": "¿Qué requisitos de participación se pueden incluir en el Formulario N.º 3 del pliego?",
              "nivel": "basico",
              "min": 3,
              "claves": "formulario 3 n 3 requisitos de participacion pliego checklist check list garantia mantenimiento oferta marca modelo anmat ficha tecnica 522/a arca api rdam rupc antecedentes penales anexo ddjj ficha limpia 14451 12510 registro de proveedores",
              "bloques": [
                {
                  "t": "vigencia",
                  "corto": true
                },
                {
                  "t": "p",
                  "x": "El **Formulario N.º 3** del pliego reúne los **requisitos de participación** que se solicitan a los proveedores. Usá este listado como ayuda memoria al confeccionar el pliego."
                },
                {
                  "t": "info",
                  "x": "El listado es flexible: puede modificarse según nuevas solicitudes de información o según el objeto de la licitación."
                },
                {
                  "t": "h3",
                  "x": "Requisitos económicos y financieros"
                },
                {
                  "t": "lista",
                  "x": [
                    "**Garantía de mantenimiento de oferta:** 1 % del total de la oferta (o sobre el mayor valor, si hay alternativas)."
                  ]
                },
                {
                  "t": "h3",
                  "x": "Requisitos técnicos"
                },
                {
                  "t": "lista",
                  "x": [
                    "**Marca y modelo/código:** especificar la marca y el código/modelo de la oferta básica y de las alternativas.",
                    "**Descripción técnica** e inscripción/certificados **ANMAT**.",
                    "**Ficha técnica** del equipo o equipamiento.",
                    "**Ficha técnica** con el detalle y los requisitos del servicio.",
                    "Cumplimiento de la **normativa propia** en la materia."
                  ]
                },
                {
                  "t": "p",
                  "x": "Según el objeto de la contratación, podés incorporar un punto con los **antecedentes técnicos del proveedor**."
                },
                {
                  "t": "h3",
                  "x": "Requisitos administrativos"
                },
                {
                  "t": "lista",
                  "x": [
                    "**Formulario 522/A** - ARCA (Ley 17.250).",
                    "**Constancia de Cumplimiento Fiscal** API (RG 019/2011).",
                    "**Certificado Negativo RDAM** (Registro de Deudores Alimentarios Morosos).",
                    "**Constancia de inscripción vigente en el RUPC** de la Provincia.",
                    "**Certificado de Antecedentes Penales** vigente del titular y/o de las personas que integran el órgano de administración y fiscalización (en caso de persona jurídica).",
                    "**Anexo I - DDJJ Persona Jurídica:** inexistencia de impedimentos para contratar con la Administración Pública y Ley 14.451 (Ficha Limpia).",
                    "**Anexo II - Declaración Jurada Individuo:** inexistencia de impedimentos para contratar con la Administración Pública por parte de las personas humanas que se presenten o de los integrantes de los órganos de administración y fiscalización. Ley 14.451 (Ficha Limpia).",
                    "**Anexo General:** párrafo complementario al PUBCP sobre el cumplimiento de los arts. 130 y 139 de la Ley 12.510. Reemplaza al punto \"Revocación del procedimiento\" del pliego en papel (punto 5.5 del nuevo PBCG, Decreto 287/2026)."
                  ]
                },
                {
                  "t": "info",
                  "x": "Los cuatro primeros requisitos administrativos (Formulario 522/A, Constancia de Cumplimiento Fiscal, Certificado Negativo RDAM e inscripción en el RUPC) se incorporan al pliego y se consideran cumplidos si están **vigentes en el Registro de Proveedores**."
                }
              ]
            }
          ],
          "intro": [
            {
              "t": "drive",
              "id": "1xGb9Jab63XgaPMp4kb36z-Ju6o9PaY5JYOxQqSZ--nI",
              "titulo": "Instructivo TIMBÓ Compras"
            }
          ]
        },
        {
          "slug": "escuelita",
          "nombre": "Escuelita de Compras",
          "icono": "🎓",
          "descripcion": "Tipos de trámite, montos y encuadre de cada compra.",
          "lecciones": [
            {
              "slug": "que-procedimiento",
              "titulo": "¿Qué procedimiento me corresponde?",
              "pregunta": "¿Cómo sé qué procedimiento de compra tengo que usar?",
              "nivel": "basico",
              "min": 3,
              "claves": "que procedimiento corresponde encuadre elegir tipo de tramite compra licitacion gestion directa emergencia monto causal",
              "bloques": [
                {
                  "t": "p",
                  "x": "Para encuadrar una compra respondé estas tres preguntas **en orden**. La primera respuesta que coincida te indica el procedimiento."
                },
                {
                  "t": "decision",
                  "pregunta": "**1.** ¿La compra se encuadra en la **emergencia declarada**?",
                  "x": [
                    [
                      "Sí",
                      "Corresponde el **régimen de emergencia** (Leyes N.º 14.237 y 14.241): licitación acelerada o, si no es posible, contratación directa. Ver [Régimen de emergencia](#/t/compras/l/regimen-emergencia)."
                    ],
                    [
                      "No",
                      "Seguí con la pregunta 2."
                    ]
                  ]
                },
                {
                  "t": "decision",
                  "pregunta": "**2.** ¿Se configura una **causal de excepción** del art. 116 inc. c?",
                  "x": [
                    [
                      "Sí",
                      "Corresponde una **gestión directa** por esa causal, sin importar el monto: urgencia, licitación desierta o fracasada, especialización, exclusividad, organismos oficiales, reparación con desarme o compra in situ. Ver [Gestiones directas](#/t/compras/l/gestiones-directas)."
                    ],
                    [
                      "No",
                      "El procedimiento se define por el **monto**. Seguí con la pregunta 3."
                    ]
                  ]
                },
                {
                  "t": "decision",
                  "pregunta": "**3.** ¿Cuál es el **monto total** estimado?",
                  "x": [
                    [
                      "Hasta $1.170.000",
                      "**Autorización de gastos por habilitación.**"
                    ],
                    [
                      "Hasta $5.850.000",
                      "**Gestión directa por monto menor al tope.**"
                    ],
                    [
                      "Hasta $58.500.000",
                      "**Licitación o concurso privado.**"
                    ],
                    [
                      "Más de $58.500.000",
                      "**Licitación o concurso público.**"
                    ]
                  ]
                },
                {
                  "t": "aviso",
                  "x": "Los montos son los vigentes en 2026 y se actualizan cada año con la Ley de Presupuesto. Ver [Montos 2026](#/t/compras/l/montos-2026)."
                }
              ]
            },
            {
              "slug": "montos-2026",
              "titulo": "Montos 2026",
              "pregunta": "¿Cuáles son los montos vigentes para cada procedimiento?",
              "nivel": "basico",
              "min": 3,
              "claves": "montos topes 2026 circular 01/2026 1/2026 ley de presupuesto 14424 cuanto limite tope licitacion privada publica",
              "bloques": [
                {
                  "t": "vigencia",
                  "corto": true
                },
                {
                  "t": "p",
                  "x": "Los montos vigentes surgen de la **Circular Particular N.º 01/2026** de la Subsecretaría de Contrataciones y Gestión de Bienes (SCyGB), según la Ley de Presupuesto N.º 14.424 (art. 36). Se actualizan cada año."
                },
                {
                  "t": "html",
                  "css": ".flujo-original:has(.mt){min-width:0}\n.mt{display:flex;flex-wrap:wrap;gap:1rem;font-family:inherit}\n.mt__panel{flex:2 1 30rem;background:#fff;border:1px solid #e7e1ee;border-radius:14px;padding:1rem 1.1rem .9rem}\n.mt__panel--em{flex:1 1 17rem;background:#F6F2FB}\n.mt__tit{font-weight:700;font-size:.92rem;color:#2B2A5A;margin:0 0 .2rem;padding-bottom:.55rem;border-bottom:1px solid #e2d9ee}\n.mt__barras{display:flex;align-items:flex-end;gap:1rem;height:15rem;border-bottom:3px solid #2B2A5A;padding-top:1rem}\n.mt__col{flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%;min-width:0}\n.mt__monto{font-weight:700;font-size:.8rem;line-height:1.25;margin:0 0 .35rem}.mt__barra{max-height:calc(100% - 2.8rem)}\n.mt__barra{border-radius:8px 8px 0 0;display:flex;align-items:center;justify-content:center;text-align:center;padding:.4rem;font-size:.72rem;line-height:1.3;color:#fff}\n.mt__barra--libre{background:repeating-linear-gradient(0deg,transparent 0 0);border:2px dashed #ED692C;border-bottom:none;color:#B5541F}\n.mt__nombres{display:flex;gap:1rem;padding-top:.5rem}\n.mt__nombres span{flex:1;min-width:0;font-weight:600;font-size:.8rem;line-height:1.3;color:#2B2A5A}\n.mt__fuente{flex-basis:100%;margin:0;font-size:.75rem;font-style:italic;color:#7a7385}\n@media(max-width:640px){.mt__panel,.mt__panel--em{flex-basis:100%;padding:.8rem .7rem}.mt__barras{height:17rem;gap:.4rem}.mt__barra{max-height:none}.mt__panel:not(.mt__panel--em) .mt__col:nth-child(1) .mt__barra{height:18%!important}.mt__panel:not(.mt__panel--em) .mt__col:nth-child(2) .mt__barra{height:34%!important}.mt__panel:not(.mt__panel--em) .mt__col:nth-child(3) .mt__barra{height:50%!important}.mt__panel:not(.mt__panel--em) .mt__col:nth-child(4) .mt__barra{height:64%!important}.mt__panel--em .mt__col:nth-child(1) .mt__barra{height:50%!important}.mt__panel--em .mt__col:nth-child(2) .mt__barra{height:64%!important}.mt__nombres{gap:.5rem}.mt__monto,.mt__nombres span{font-size:.66rem}.mt__panel:not(.mt__panel--em) .mt__monto{font-size:.6rem;letter-spacing:-.02em}.mt__panel:not(.mt__panel--em){padding:.8rem .5rem}.mt__panel:not(.mt__panel--em) .mt__barras,.mt__panel:not(.mt__panel--em) .mt__nombres{gap:.3rem}.mt__barra{font-size:.62rem}}",
                  "x": "<div class=\"mt\">\n<div class=\"mt__panel\"><p class=\"mt__tit\">Régimen general · Ley N.º 12.510</p>\n<div class=\"mt__barras\"><div class=\"mt__col\"><p class=\"mt__monto\" style=\"color:#D2385A\">Hasta $1.170.000</p><div class=\"mt__barra\" style=\"height:22%;background:#D2385A\"></div></div><div class=\"mt__col\"><p class=\"mt__monto\" style=\"color:#6A4C90\">Más de $1.170.000 y hasta $5.850.000</p><div class=\"mt__barra\" style=\"height:45%;background:#6A4C90\"></div></div><div class=\"mt__col\"><p class=\"mt__monto\" style=\"color:#E8A27C\">Más de $5.850.000 y hasta $58.500.000</p><div class=\"mt__barra\" style=\"height:68%;background:#E8A27C\"></div></div><div class=\"mt__col\"><p class=\"mt__monto\" style=\"color:#ED692C\">Más de $58.500.000</p><div class=\"mt__barra\" style=\"height:88%;background:#ED692C\"></div></div></div>\n<div class=\"mt__nombres\"><span>Autorización de gastos por habilitación</span><span>Gestión directa por monto menor al tope</span><span>Licitación o concurso privado</span><span>Licitación o concurso público</span></div></div>\n<div class=\"mt__panel mt__panel--em\"><p class=\"mt__tit\">Régimen de emergencia · Leyes N.º 14.237 y 14.241</p>\n<div class=\"mt__barras\"><div class=\"mt__col\"><p class=\"mt__monto\" style=\"color:#9478C6\">Hasta $58.500.000</p><div class=\"mt__barra\" style=\"height:68%;background:#9478C6\">Excepcionalmente sin tope, por suma urgencia, especificidad técnica o falta de oferentes.</div></div><div class=\"mt__col\"><p class=\"mt__monto\" style=\"color:#ED692C\">Sin tope de monto</p><div class=\"mt__barra mt__barra--libre\" style=\"height:88%;\">No se encuadra por monto: procede por la emergencia declarada.</div></div></div>\n<div class=\"mt__nombres\"><span>Contratación directa (Ley de emergencia)</span><span>Licitación acelerada (Ley de emergencia)</span></div></div>\n<p class=\"mt__fuente\">Barras ilustrativas, no a escala. Fuente: Circular N.º 01/2026 de la Subsecretaría de Contrataciones y Gestión de Bienes, DMM N.º 2149/2020 y Decreto N.º 219/24.</p>\n</div>"
                },
                {
                  "t": "info",
                  "x": "**Intervención previa de la SCyGB:** en las gestiones directas por urgencia, por licitación desierta o fracasada y por reparación de maquinaria, si el monto supera **$29.250.000** (50% del tope de licitación privada), la intervención previa es obligatoria antes de pedir cotizaciones."
                }
              ]
            },
            {
              "slug": "gestiones-directas",
              "titulo": "Gestiones directas (art. 116 inc. c)",
              "pregunta": "¿Qué gestiones directas existen y qué requiere cada una?",
              "nivel": "intermedio",
              "min": 5,
              "claves": "gestion directa compra directa contratacion directa art 116 inc c ley 12510 causal excepcion monto menor tope urgencia emergencia desierta fracasada especializacion exclusividad organismos oficiales reparacion maquinaria in situ",
              "bloques": [
                {
                  "t": "vigencia",
                  "corto": true
                },
                {
                  "t": "p",
                  "x": "Son las excepciones a la licitación previstas en el **art. 116 inc. c de la Ley N.º 12.510**. Salvo la de monto menor al tope, proceden por la **causal**, no por el monto. Se tramitan por **Expediente Electrónico** y **Documentos Oficiales**."
                },
                {
                  "t": "fichas",
                  "x": [
                    {
                      "titulo": "Ap. 1 · Por monto menor al tope",
                      "x": "Cuando el valor total estimado no supera el 10% del tope de la licitación privada.",
                      "datos": [
                        [
                          "Monto",
                          "Más de $1.170.000 y hasta $5.850.000."
                        ],
                        [
                          "Requisitos",
                          "Al menos **3 cotizaciones** de firmas del rubro, por medios ágiles o electrónicos. Exenta de garantía de mantenimiento de oferta; puede prescindirse del acto formal de apertura. Adjudica el Subsecretario por acto administrativo. Se aplica el Manual de Procedimiento del Decreto N.º 1247/08."
                        ],
                        [
                          "Intervención previa de la SCyGB",
                          "No requiere."
                        ],
                        [
                          "Carátula en TIMBÓ",
                          "Gestión Directa - Por Monto Menor al Tope - Compras y Contrataciones"
                        ]
                      ]
                    },
                    {
                      "titulo": "Ap. 2 · Por urgencias o emergencias",
                      "x": "Circunstancias objetivas, concretas, inmediatas, imprevistas y probadas que impiden usar otro procedimiento.",
                      "datos": [
                        [
                          "Monto",
                          "Sin tope de monto."
                        ],
                        [
                          "Requisitos",
                          "Justificación fundada con **informes técnicos y legales**. Al menos 3 proveedores invitados, con plazos reducidos y garantías optativas."
                        ],
                        [
                          "Intervención previa de la SCyGB",
                          "Obligatoria antes de pedir cotizaciones si supera **$29.250.000**."
                        ],
                        [
                          "Carátula en TIMBÓ",
                          "Gestión Directa - Por urgencias o emergencias - Compras y contrataciones"
                        ]
                      ]
                    },
                    {
                      "titulo": "Ap. 3 · Por licitación o concurso desierto o fracasado",
                      "x": "Cuando no hubo ofertas ajustadas al pliego en el llamado original.",
                      "datos": [
                        [
                          "Monto",
                          "Sin tope de monto (vinculado al llamado fracasado)."
                        ],
                        [
                          "Requisitos",
                          "Mismas condiciones y cláusulas del llamado original. Copia del acto que lo declaró desierto o fracasado e **informe de necesidad inmediata**. Al menos 3 proveedores invitados."
                        ],
                        [
                          "Intervención previa de la SCyGB",
                          "Obligatoria antes de cotizar si supera **$29.250.000**."
                        ],
                        [
                          "Carátula en TIMBÓ",
                          "Gestión Directa - Licitación/Concurso desierto o fracasado - Compras y contrataciones"
                        ]
                      ]
                    },
                    {
                      "titulo": "Ap. 4 · Por especialización",
                      "x": "Contratación de obras de arte, científicas o especializadas.",
                      "datos": [
                        [
                          "Monto",
                          "Sin tope de monto, si se configura la causal."
                        ],
                        [
                          "Requisitos",
                          "**Informe técnico** que acredite la necesidad de especialización y la notoria capacidad artística, técnica o científica del contratado. Exenta de garantías para artistas o profesionales."
                        ],
                        [
                          "Intervención previa de la SCyGB",
                          "Obligatoria antes de autorizar la gestión (Disposición N.º 282/16)."
                        ],
                        [
                          "Carátula en TIMBÓ",
                          "Gestión Directa - Por Especialización - Compras y Contrataciones"
                        ]
                      ]
                    },
                    {
                      "titulo": "Ap. 5 · Por exclusividad",
                      "x": "Bienes o servicios de exclusividad comprobada.",
                      "datos": [
                        [
                          "Monto",
                          "Sin tope de monto, si se configura la causal."
                        ],
                        [
                          "Requisitos",
                          "**Prueba documental** (certificado de fabricante único, patente o licencia exclusiva) e informe técnico sobre la inexistencia de sustitutos convenientes. La marca, por sí sola, no justifica la excepción."
                        ],
                        [
                          "Intervención previa de la SCyGB",
                          "Obligatoria antes de autorizar la gestión (Disposición N.º 282/16)."
                        ],
                        [
                          "Carátula en TIMBÓ",
                          "Gestión Directa - Exclusividad - Compras y Contrataciones"
                        ]
                      ]
                    },
                    {
                      "titulo": "Ap. 6 · Entre organismos oficiales",
                      "x": "Contrataciones con el Estado nacional, provincial o municipal, universidades o empresas con participación estatal mayoritaria.",
                      "datos": [
                        [
                          "Monto",
                          "Sin tope de monto, si se configura la causal."
                        ],
                        [
                          "Requisitos",
                          "Informe de la SCyGB sobre la **media del mercado** que pruebe la conveniencia económica. Prohibida la subcontratación del objeto principal. Exenta de garantías."
                        ],
                        [
                          "Intervención previa de la SCyGB",
                          "Requiere el informe de media de mercado de la SCyGB."
                        ],
                        [
                          "Carátula en TIMBÓ",
                          "Gestión Directa - Entre Organismos Oficiales del Sector Público - Compras y Contrataciones"
                        ]
                      ]
                    },
                    {
                      "titulo": "Ap. 7 · Por reparación de maquinaria",
                      "x": "Reparación de equipos o motores cuando el desarme, traslado o examen previo es imprescindible para presupuestar. No incluye el mantenimiento preventivo.",
                      "datos": [
                        [
                          "Monto",
                          "Sin tope de monto."
                        ],
                        [
                          "Requisitos",
                          "**Informe técnico** que lo avale y acredite que otro procedimiento sería más oneroso. Repuestos originales o legítimos."
                        ],
                        [
                          "Intervención previa de la SCyGB",
                          "Obligatoria antes de pedir cotizaciones si supera **$29.250.000**."
                        ],
                        [
                          "Carátula en TIMBÓ",
                          "Gestión Directa - Por Reparación de Maquinaria - Compras y Contrataciones"
                        ]
                      ]
                    },
                    {
                      "titulo": "Ap. 8 · In situ",
                      "x": "Bienes que deben adquirirse o elegirse en el lugar de producción, distante del asiento de las autoridades, o entregarse sin intermediarios por los productores.",
                      "datos": [
                        [
                          "Monto",
                          "Sin tope de monto, si se configura la causal."
                        ],
                        [
                          "Requisitos",
                          "Informe técnico que justifique la compra directa al productor. No se utiliza en hospitales."
                        ],
                        [
                          "Intervención previa de la SCyGB",
                          "Obligatoria antes de autorizar la gestión (Disposición N.º 282/16)."
                        ],
                        [
                          "Carátula en TIMBÓ",
                          "Gestión Directa - In Situ - Compras y Contrataciones"
                        ]
                      ]
                    }
                  ]
                },
                {
                  "t": "aviso",
                  "x": "La **Circular TIMBÓ N.º 8/2026** prevé que las gestiones directas por urgencia y por licitación desierta o fracasada se tramiten en TIMBÓ Compras. Por ahora, en el Ministerio de Salud siguen por Expediente Electrónico."
                }
              ]
            },
            {
              "slug": "licitaciones-concursos",
              "titulo": "Licitaciones y concursos",
              "pregunta": "¿En qué se diferencian la licitación pública y la privada?",
              "nivel": "intermedio",
              "min": 3,
              "claves": "licitacion publica privada concurso diferencias publicidad boletin oficial invitaciones pliego gratuito plazos 58500000",
              "bloques": [
                {
                  "t": "vigencia",
                  "corto": true
                },
                {
                  "t": "p",
                  "x": "Se tramitan por **Expediente Electrónico más TIMBÓ Compras**: el pedido, la autorización y la adjudicación van por EE y Documentos Oficiales; el pliego, las ofertas, la apertura y la preadjudicación, por TIMBÓ Compras."
                },
                {
                  "t": "comparar",
                  "vs": true,
                  "x": [
                    {
                      "titulo": "Licitación o concurso público",
                      "icono": "megafono",
                      "tono": "fuerte",
                      "x": "Proceso abierto: **cualquier proveedor** puede ofertar. Para compras de mayor importe.",
                      "lista": [
                        "**Monto:** más de $58.500.000.",
                        "**Publicidad:** 2 días en el Boletín Oficial, 1 día en 2 diarios provinciales y en el Portal Web Oficial.",
                        "**Plazo:** al menos 10 días corridos antes de la apertura.",
                        "**Pliego:** gratuito."
                      ],
                      "nota": "Ley N.º 12.510, arts. 116 y 118 a 125."
                    },
                    {
                      "titulo": "Licitación o concurso privado",
                      "icono": "enviar",
                      "tono": "ok",
                      "x": "Se **invita** a un grupo de proveedores. Para importes intermedios.",
                      "lista": [
                        "**Monto:** más de $5.850.000 y hasta $58.500.000.",
                        "**Invitaciones:** al menos 5 firmas del rubro.",
                        "**Publicidad:** 5 días corridos en el Portal Web Oficial, sin Boletín Oficial ni diarios.",
                        "**Pliego:** gratuito."
                      ],
                      "nota": "Ley N.º 12.510, arts. 116 inc. a y 121."
                    }
                  ]
                },
                {
                  "t": "info",
                  "x": "**Etapa múltiple:** si la licitación es de etapa múltiple, se tramita completa por Expediente Electrónico y Documentos Oficiales, con sobres físicos (Circular TIMBÓ N.º 8/2026)."
                }
              ]
            },
            {
              "slug": "regimen-emergencia",
              "titulo": "Régimen de emergencia",
              "pregunta": "¿Qué procedimientos prevé la Ley de emergencia?",
              "nivel": "intermedio",
              "min": 3,
              "claves": "emergencia ley 14241 14237 decreto 219/24 licitacion acelerada contratacion directa acelerada rupc rbpcme portal web 24 horas",
              "bloques": [
                {
                  "t": "vigencia",
                  "corto": true
                },
                {
                  "t": "p",
                  "x": "Las **Leyes N.º 14.237 y 14.241** y el **Decreto N.º 219/24** habilitan dos procedimientos con plazos reducidos. Ninguno requiere intervención previa de la SCyGB (art. 25, Decreto N.º 219/24). La Ley N.º 12.510 se aplica en forma subsidiaria."
                },
                {
                  "t": "comparar",
                  "vs": true,
                  "x": [
                    {
                      "titulo": "Licitación acelerada",
                      "icono": "rayo",
                      "tono": "fuerte",
                      "x": "Es el procedimiento principal del régimen. Se tramita por **EE más TIMBÓ Compras**.",
                      "lista": [
                        "**Monto:** sin tope.",
                        "**Publicidad:** Portal Web Oficial, al menos 5 días corridos (10 si es internacional), sin Boletín Oficial ni diarios.",
                        "**Apertura y adjudicación:** en acto público dentro de los 5 días hábiles del cierre; se notifica en un máximo de 5 días hábiles.",
                        "**Garantías:** de mantenimiento de oferta y de cumplimiento (se recomienda eximir la de impugnación).",
                        "**Registro:** inscripción vigente en el RUPC antes de adjudicar."
                      ],
                      "nota": "Decreto N.º 219/24, arts. 4, 5, 8 y 10."
                    },
                    {
                      "titulo": "Contratación directa",
                      "icono": "reloj",
                      "tono": "ok",
                      "x": "Procede cuando **no es posible** hacer una licitación acelerada. Se tramita por **Expediente Electrónico**.",
                      "lista": [
                        "**Monto:** hasta $58.500.000; excepcionalmente sin tope, por suma urgencia, especificidad técnica o falta de oferentes.",
                        "**Fundamento:** informe técnico aprobado por la autoridad competente que justifique la emergencia y esa imposibilidad, con evidencia (correos, cotizaciones preliminares, informes de campo o especificaciones).",
                        "**Publicidad:** Portal Web Oficial, al menos 24 horas antes de la presentación de ofertas; pueden enviarse solicitudes de cotización.",
                        "**Garantías:** se recomienda exigir solo la de cumplimiento de contrato.",
                        "**Registro:** inscripción en el RUPC o en el RBPCME antes de adjudicar."
                      ],
                      "nota": "Decreto N.º 219/24, arts. 4, 5, 8 y 17."
                    }
                  ]
                }
              ]
            },
            {
              "slug": "otros-tramites",
              "titulo": "Otros trámites de compra",
              "pregunta": "¿Qué son la autorización de gastos, el convenio marco y las partidas especiales?",
              "nivel": "basico",
              "min": 2,
              "claves": "autorizacion de gastos habilitacion convenio marco partidas especiales dmm 2149/2020 1170000 fondos",
              "bloques": [
                {
                  "t": "comparar",
                  "x": [
                    {
                      "titulo": "Autorización de gastos por habilitación",
                      "icono": "carrito",
                      "x": "Compras de menor importe que se pagan con los fondos que administra la **habilitación** del propio efector u oficina.",
                      "lista": [
                        "**Monto:** hasta $1.170.000 (20% del límite de la gestión directa por monto).",
                        "**Norma:** DMM N.º 2149/2020."
                      ]
                    },
                    {
                      "titulo": "Contratación por convenio marco",
                      "icono": "conjunta",
                      "x": "Compra a proveedores y precios que el Estado **ya acordó** en un convenio general."
                    },
                    {
                      "titulo": "Partidas especiales",
                      "icono": "tablero",
                      "x": "Gastos que se financian con fondos asignados para un **fin específico**."
                    }
                  ]
                }
              ]
            },
            {
              "slug": "carril-digital",
              "titulo": "¿TIMBÓ Compras o Expediente Electrónico?",
              "pregunta": "¿Qué procedimientos se tramitan en TIMBÓ Compras y cuáles solo por Expediente Electrónico?",
              "nivel": "basico",
              "min": 2,
              "claves": "carril digital timbo compras expediente electronico ee documentos oficiales do donde se tramita que modulo",
              "bloques": [
                {
                  "t": "comparar",
                  "vs": "o",
                  "x": [
                    {
                      "titulo": "Expediente Electrónico + TIMBÓ Compras",
                      "icono": "enlace",
                      "tono": "fuerte",
                      "lista": [
                        "Licitación o concurso público.",
                        "Licitación o concurso privado.",
                        "Licitación acelerada (Ley de emergencia)."
                      ],
                      "nota": "Por EE y Documentos Oficiales van el pedido, la autorización, la adjudicación y la orden de provisión; por TIMBÓ Compras, el pliego, las ofertas, la apertura, el cuadro comparativo y la preadjudicación."
                    },
                    {
                      "titulo": "Solo Expediente Electrónico",
                      "icono": "documento",
                      "tono": "ok",
                      "lista": [
                        "Gestiones directas (art. 116 inc. c). Ver [Compra directa por monto menor al tope](#/t/compras/l/instructivo-compra-directa).",
                        "Contratación directa (Ley de emergencia).",
                        "Licitaciones de etapa múltiple."
                      ],
                      "nota": "Todo el trámite se sustancia con Expediente Electrónico y Documentos Oficiales."
                    }
                  ]
                },
                {
                  "t": "aviso",
                  "x": "Antes de iniciar, verificá siempre el **encuadre normativo**, la **carátula** correspondiente y las **intervenciones previas** exigidas."
                }
              ]
            },
            {
              "slug": "instructivo-compra-directa",
              "titulo": "Compra directa por monto menor al tope",
              "pregunta": "¿Cómo gestiono una compra directa por monto menor al tope en TIMBÓ?",
              "nivel": "basico",
              "min": 5,
              "claves": "compra directa gestion directa monto menor al tope art 116 inc c punto 1 diagnose pedido autorizacion cd 01 cd 02 cd 04 solicitud de contratacion directa presupuesto acta de apertura comparativa preadjudicacion decision orden de provision opic difc instructivo",
              "bloques": [
                {
                  "t": "drive",
                  "id": "1UiabQ5giJzwrmiT63D792PP35esf9rIjBjAPHWqIdp8",
                  "titulo": "Instructivo Compra directa por monto menor al tope"
                },
                {
                  "t": "corte",
                  "x": "Video"
                },
                {
                  "t": "video",
                  "titulo": "CD 01: Gestión directa por monto menor al tope",
                  "url": "https://www.youtube.com/watch?v=b76RDFmcV3c"
                }
              ]
            },
            {
              "slug": "caratulas-compras",
              "titulo": "Carátulas en TIMBÓ",
              "pregunta": "¿Con qué carátula inicio cada tipo de compra en TIMBÓ?",
              "nivel": "basico",
              "min": 2,
              "claves": "caratula caratular tipo de tramite sigla gestion timbo compras y contrataciones expediente nombre",
              "bloques": [
                {
                  "t": "p",
                  "x": "Al solicitar la carátula del expediente, elegí el tipo de trámite que corresponde a tu compra:"
                },
                {
                  "t": "tabla",
                  "cabecera": [
                    "Procedimiento",
                    "Carátula en TIMBÓ"
                  ],
                  "filas": [
                    [
                      "Gestión directa por monto menor al tope",
                      "Gestión Directa - Por Monto Menor al Tope - Compras y Contrataciones"
                    ],
                    [
                      "Gestión directa por urgencias o emergencias",
                      "Gestión Directa - Por urgencias o emergencias - Compras y contrataciones"
                    ],
                    [
                      "Gestión directa por licitación o concurso desierto o fracasado",
                      "Gestión Directa - Licitación/Concurso desierto o fracasado - Compras y contrataciones"
                    ],
                    [
                      "Gestión directa por especialización",
                      "Gestión Directa - Por Especialización - Compras y Contrataciones"
                    ],
                    [
                      "Gestión directa por exclusividad",
                      "Gestión Directa - Exclusividad - Compras y Contrataciones"
                    ],
                    [
                      "Gestión directa entre organismos oficiales",
                      "Gestión Directa - Entre Organismos Oficiales del Sector Público - Compras y Contrataciones"
                    ],
                    [
                      "Gestión directa por reparación de maquinaria",
                      "Gestión Directa - Por Reparación de Maquinaria - Compras y Contrataciones"
                    ],
                    [
                      "Gestión directa in situ",
                      "Gestión Directa - In Situ - Compras y Contrataciones"
                    ],
                    [
                      "Licitación o concurso público",
                      "Licitación/Concurso Público - Compras y Contrataciones"
                    ],
                    [
                      "Licitación o concurso privado",
                      "Licitación/Concurso Privado - Compras y Contrataciones"
                    ],
                    [
                      "Licitación acelerada (Ley de emergencia)",
                      "Licitación acelerada - Compras y contrataciones"
                    ],
                    [
                      "Contratación directa (Ley de emergencia)",
                      "Gestión Directa - Ley 14241 Estado de Emergencia Social, Educativa y Sanitaria - Compras y Contrataciones"
                    ],
                    [
                      "Autorización de gastos por habilitación",
                      "Autorización de gastos por habilitación - Compras y Contrataciones"
                    ],
                    [
                      "Contratación por convenio marco",
                      "Contratación por convenio marco - Compras y Contrataciones"
                    ],
                    [
                      "Partidas especiales",
                      "Partidas especiales - Compras y Contrataciones"
                    ]
                  ]
                }
              ]
            }
          ],
          "proximo": true
        },
        {
          "slug": "nomenclador",
          "nombre": "Nomenclador SIPAF",
          "descripcion": "¿No encontrás un artículo en TIMBÓ? Resolvelo en cuatro pasos.",
          "icono": "🏷️",
          "lecciones": [],
          "intro": [
            {
              "t": "html",
              "css": ".flujo-original:has(.img-links){min-width:0}.img-links{position:relative;max-width:52rem;margin:0 auto 1rem}.img-links img{display:block;width:100%;height:auto;border-radius:12px}.img-links a{position:absolute;border-radius:12px;outline:2px solid transparent;transition:outline-color .15s,background .15s}.img-links a:hover,.img-links a:focus-visible{outline-color:#E62555;background:rgba(230,37,85,.06)}",
              "x": "<div class=\"img-links\"><img src=\"assets/normativas/guia-cuatro-pasos-articulos.jpg\" alt=\"¿No encontrás un artículo en TIMBÓ? Resolvelo en 4 pasos: 1. Buscá el artículo en el Catálogo WEB. 2. ¿Encontraste el artículo? Si existe, usalo; si no, seguí. 3. Medicamento o descartable de Farmacia: solicitalo a través del Servicio de Farmacia del efector; otros bienes o servicios: solicitud de alta mediante TIMBÓ. 4. En TIMBÓ, Documentos Oficiales → Gestión → Nuevo Documento Oficial → formulario Timbó Compras: Alta de bienes y servicios CAByS, completalo y envialo a firma.\" loading=\"lazy\"><a href=\"https://www.santafe.gov.ar/gestionesdecompras/site/index.php?a=catalogo.index\" target=\"_blank\" rel=\"noopener\" title=\"Ingresá al Catálogo WEB\" aria-label=\"Ingresá al Catálogo WEB\" style=\"left:63.3%;top:21.4%;width:34%;height:9.9%\"></a><a href=\"https://www.santafe.gov.ar/normativa/getFile.php?id=1728637&amp;item=369305&amp;cod=ba577d6f18f7b2ac127bd833f4dc7e96\" target=\"_blank\" rel=\"noopener\" title=\"Instructivo y normativa para solicitar el alta de artículos\" aria-label=\"Instructivo y normativa para solicitar el alta de artículos\" style=\"left:2.3%;top:89%;width:55.8%;height:9%\"></a></div>"
            }
          ]
        },
        {
          "slug": "decisorios-sin",
          "nombre": "Carga de decisorios en el SIN",
          "icono": "⚖️",
          "descripcion": "Publicación de los actos administrativos en el Sistema de Información de Normativa.",
          "intro": [
            {
              "t": "p",
              "x": "Los **decisorios** (por ejemplo, el de aprobación del pliego o el de adjudicación) se cargan en el **Sistema de Información de Normativa (SIN)**, la Biblioteca Digital de Normativa de la Provincia."
            },
            {
              "t": "info",
              "x": "**Antes de ingresar:** cada efector de salud necesita tener dados de alta sus **usuarios de carga** y sus **usuarios firmantes** en el SIN. El alta la gestiona la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe: solicitala a Juan Malano o Candela Tognotti."
            },
            {
              "t": "aviso",
              "x": "Solo podés acceder a la página web desde una computadora conectada **por cable** a la red de la Provincia. Con Wi-Fi no podés acceder."
            },
            {
              "t": "p",
              "x": "[Ingresá al Sistema de Información de Normativa ↗](https://app.santafe.gov.ar/normativa/)"
            },
            {
              "t": "circulares",
              "x": [
                {
                  "archivo": "manual-sin",
                  "titulo": "Manual de usuario del SIN",
                  "fecha": "Versión 1.0",
                  "paginas": 12,
                  "boton": "Ver manual",
                  "texto": [
                    "Carga, edición y borrado de decisorios en el **Sistema de Información de Normativa**, paso a paso. Secretaría de Tecnologías para la Gestión."
                  ]
                }
              ]
            }
          ],
          "lecciones": [],
          "alFinal": {
            "titulo": "Video",
            "bloques": [
              {
                "t": "video",
                "titulo": "¿Cómo cargar una norma en la Biblioteca Digital de Normativa?",
                "url": "https://www.youtube.com/watch?v=SDAEZ_4rjZo",
                "desc": "Tutorial · Secretaría de Gestión Pública",
                "imagen": "assets/yt/SDAEZ_4rjZo.webp"
              }
            ]
          }
        },
        {
          "slug": "publicacion",
          "nombre": "Procedimiento de publicación",
          "descripcion": "Circular N.º 04/2026, manual y video para publicar en la Cartelera de Contrataciones.",
          "icono": "📢",
          "lecciones": [
            {
              "slug": "procedimiento-publicacion",
              "titulo": "Procedimiento de publicación",
              "pregunta": "¿Cómo se publican las gestiones de contrataciones de TIMBÓ Compras?",
              "nivel": "basico",
              "min": 2,
              "claves": "publicacion publicar circular 04/2026 4/2026 subsecretaria de contrataciones y gestion de bienes portal de compras cartelera de contrataciones gestiones de compras panel de administracion subportal boton ofertar manual video tutorial anexos concluir gestion",
              "bloques": [
                {
                  "t": "vigencia",
                  "corto": true
                },
                {
                  "t": "p",
                  "x": "Para publicar en la **Cartelera de Contrataciones** los procesos de TIMBÓ Compras, seguí este manual. Esta tarea fue hecha en equipo entre Contrataciones e Innovación. Debajo encontrás la **Circular N.º 04/2026**, que aprueba el procedimiento."
                },
                {
                  "t": "html",
                  "css": ".flujo-original:has(.manual-inline){min-width:0}.manual-inline{max-width:50rem;margin:0 auto 1.4rem}.manual-inline__cab{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;margin:0 0 .8rem}.manual-inline__cab b{font-size:1rem;color:var(--mod-tinta,#2B2A5A)}.manual-inline__cab a{font-size:.85rem;font-weight:600}.manual-inline__visor{height:min(75vh,46rem);overflow-y:auto;background:#EEEAF3;border:1px solid #e2d9ee;border-radius:12px;padding:.9rem;-webkit-overflow-scrolling:touch}.manual-inline__visor img:last-child{margin-bottom:0}.manual-inline img{display:block;width:100%;height:auto;margin:0 0 .9rem;border:1px solid #e7e1ee;border-radius:10px;box-shadow:0 4px 14px rgba(43,42,90,.08)}",
                  "x": "<div class=\"manual-inline\"><div class=\"manual-inline__cab\"><b>Manual de carga en la Cartelera de Contrataciones</b><a href=\"assets/normativas/manual-cartelera.pdf\" target=\"_blank\" rel=\"noopener\">Descargar PDF ↓</a></div><div class=\"manual-inline__visor\" tabindex=\"0\" aria-label=\"Manual de carga en la Cartelera de Contrataciones, 9 páginas\"><img src=\"assets/normativas/manual-cartelera-1.jpg\" alt=\"Manual de carga en la Cartelera de Contrataciones — página 1 de 9\" loading=\"lazy\"><img src=\"assets/normativas/manual-cartelera-2.jpg\" alt=\"Manual de carga en la Cartelera de Contrataciones — página 2 de 9\" loading=\"lazy\"><img src=\"assets/normativas/manual-cartelera-3.jpg\" alt=\"Manual de carga en la Cartelera de Contrataciones — página 3 de 9\" loading=\"lazy\"><img src=\"assets/normativas/manual-cartelera-4.jpg\" alt=\"Manual de carga en la Cartelera de Contrataciones — página 4 de 9\" loading=\"lazy\"><img src=\"assets/normativas/manual-cartelera-5.jpg\" alt=\"Manual de carga en la Cartelera de Contrataciones — página 5 de 9\" loading=\"lazy\"><img src=\"assets/normativas/manual-cartelera-6.jpg\" alt=\"Manual de carga en la Cartelera de Contrataciones — página 6 de 9\" loading=\"lazy\"><img src=\"assets/normativas/manual-cartelera-7.jpg\" alt=\"Manual de carga en la Cartelera de Contrataciones — página 7 de 9\" loading=\"lazy\"><img src=\"assets/normativas/manual-cartelera-8.jpg\" alt=\"Manual de carga en la Cartelera de Contrataciones — página 8 de 9\" loading=\"lazy\"><img src=\"assets/normativas/manual-cartelera-9.jpg\" alt=\"Manual de carga en la Cartelera de Contrataciones — página 9 de 9\" loading=\"lazy\"></div></div>"
                },
                {
                  "t": "circulares",
                  "x": [
                    {
                      "archivo": "circular-04-2026-scgb",
                      "titulo": "Circular Particular N.º 04/2026",
                      "fecha": "19 de mayo de 2026",
                      "paginas": 7,
                      "texto": [
                        "Procedimiento para la publicación de las gestiones de contrataciones realizadas a través de **TIMBÓ Compras**. Subsecretaría de Contrataciones y Gestión de Bienes, Ministerio de Economía."
                      ]
                    }
                  ]
                },
                {
                  "t": "corte",
                  "x": "Video"
                },
                {
                  "t": "video",
                  "titulo": "Carga de contenidos en la Cartelera de Contrataciones",
                  "url": "https://youtu.be/fO1LGMjlCzc"
                }
              ]
            }
          ]
        },
        {
          "slug": "circulares",
          "nombre": "Gestión de circulares",
          "descripcion": "Circulares aclaratorias y modificatorias del pliego.",
          "icono": "📨",
          "proximo": true,
          "lecciones": []
        },
        {
          "slug": "videos",
          "nombre": "Videos",
          "descripcion": "Capacitaciones y tutoriales en YouTube.",
          "lecciones": [
            {
              "slug": "videos-gestion",
              "titulo": "Videos para agentes de la Administración Pública Provincial",
              "pregunta": "¿Qué videos hay para agentes de la Administración Pública Provincial?",
              "nivel": "basico",
              "min": 3,
              "claves": "videos capacitacion clases tutoriales youtube playlist gestor supervisor evaluador sin normativa biblioteca digital decisorio",
              "bloques": [
                {
                  "t": "h3",
                  "x": "Capacitación virtual"
                },
                {
                  "t": "video",
                  "titulo": "Clase 01 – ¿Qué es Timbó Compras?",
                  "url": "https://www.youtube.com/watch?v=7rIDyLtWlHM&t=1508s",
                  "desc": "Qué es Timbó Compras y qué alcance tendrá en la Administración Pública Provincial.",
                  "imagen": "assets/yt/7rIDyLtWlHM.webp"
                },
                {
                  "t": "video",
                  "titulo": "Clase 02 – Confección de Pliego y carga de los formularios técnicos obligatorios",
                  "url": "https://www.youtube.com/watch?v=Kkt7GxVnIHA&t=19s",
                  "desc": "Cómo se inicia la carga de la licitación o concurso, la confección del pliego y los formularios técnicos.",
                  "imagen": "assets/yt/Kkt7GxVnIHA.webp"
                },
                {
                  "t": "video",
                  "titulo": "Clase 03 – Evaluación y Preadjudicación",
                  "url": "https://www.youtube.com/watch?v=Lnd2-_XiOXI&t=1602s",
                  "desc": "Evaluación, preadjudicación y apertura del período de impugnaciones.",
                  "imagen": "assets/yt/Lnd2-_XiOXI.webp"
                },
                {
                  "t": "h3",
                  "x": "Tutoriales para la gestión en la plataforma"
                },
                {
                  "t": "video",
                  "titulo": "Paso 01 – Iniciar proceso y completar PByCP",
                  "url": "https://youtu.be/Tt2_Z8fOAt8",
                  "desc": "Rol responsable: Gestor.",
                  "imagen": "assets/yt/Tt2_Z8fOAt8.webp"
                },
                {
                  "t": "video",
                  "titulo": "Paso 02 – Aprobación de contratación, cronograma y nómina",
                  "url": "https://youtu.be/Yq1RArIxk2I",
                  "desc": "Rol responsable: Supervisor.",
                  "imagen": "assets/yt/Yq1RArIxk2I.webp"
                },
                {
                  "t": "video",
                  "titulo": "Paso 03 – Evaluación de ofertas",
                  "url": "https://youtu.be/7najG5QuTHY",
                  "desc": "Rol responsable: Evaluador.",
                  "imagen": "assets/yt/7najG5QuTHY.webp"
                },
                {
                  "t": "video",
                  "titulo": "Paso 04 – Preadjudicación",
                  "url": "https://youtu.be/yUbSYwLQ0aU",
                  "desc": "Rol responsable: Evaluador.",
                  "imagen": "assets/yt/yUbSYwLQ0aU.webp"
                },
                {
                  "t": "video",
                  "titulo": "Cómo generar un Documento Comunicable Externo",
                  "url": "https://youtu.be/6BtJX1bhwbg",
                  "desc": "Tutorial",
                  "imagen": "assets/yt/6BtJX1bhwbg.webp"
                },
                {
                  "t": "video",
                  "titulo": "¿Cómo gestionar la visualización de un Expediente? Gestión de Vista",
                  "url": "https://youtu.be/cIxZoNUAbHc",
                  "desc": "Tutorial · Para correr vista al TCP",
                  "imagen": "assets/yt/cIxZoNUAbHc.webp"
                },
                {
                  "t": "p",
                  "x": "Lista completa: [Playlist APP-TimbóCompras](https://youtube.com/playlist?list=PLJKcMr5XTsSe33vph6nNpxnZpu8D3RsBE)."
                }
              ]
            },
            {
              "slug": "videos-proveedores",
              "titulo": "Videos para proveedores",
              "pregunta": "¿Qué videos hay para proveedores?",
              "nivel": "basico",
              "min": 3,
              "claves": "videos proveedores capacitacion tutoriales ofertar youtube playlist",
              "bloques": [
                {
                  "t": "video",
                  "titulo": "¿Cómo ofertar en Timbó Compras? – Capacitación para proveedores de bienes y servicios",
                  "url": "https://youtu.be/JJExl9hnYbo",
                  "desc": "Cómo generar la ID Ciudadana, adherirse al domicilio digital y participar de las ofertas electrónicas.",
                  "imagen": "assets/yt/JJExl9hnYbo.webp"
                },
                {
                  "t": "video",
                  "titulo": "Instructivo para registrarse como proveedor de bienes y servicios",
                  "url": "https://youtu.be/Wb4ZRvB3YSo",
                  "desc": "Inscripción en el Registro Único de Proveedores y Contratistas.",
                  "imagen": "assets/yt/Wb4ZRvB3YSo.webp"
                },
                {
                  "t": "video",
                  "titulo": "00 – Requisitos para ingresar a Timbó Compras",
                  "url": "https://youtu.be/bLSixoqJheg",
                  "imagen": "assets/yt/bLSixoqJheg.webp"
                },
                {
                  "t": "video",
                  "titulo": "01 – Cómo ingresar a Timbó Compras y participar de un proceso licitatorio",
                  "url": "https://youtu.be/5qcZGh3euOU",
                  "imagen": "assets/yt/5qcZGh3euOU.webp"
                },
                {
                  "t": "video",
                  "titulo": "02 – Cómo completar y presentar oferta",
                  "url": "https://youtu.be/fcEjp7lJGUE",
                  "imagen": "assets/yt/fcEjp7lJGUE.webp"
                },
                {
                  "t": "video",
                  "titulo": "03 – Cómo realizar consultas sobre una licitación",
                  "url": "https://youtu.be/W-_htQe-JdA",
                  "imagen": "assets/yt/W-_htQe-JdA.webp"
                },
                {
                  "t": "video",
                  "titulo": "04 – Cómo subsanar o mejorar una oferta",
                  "url": "https://youtu.be/u0UNen9iQnA",
                  "imagen": "assets/yt/u0UNen9iQnA.webp"
                },
                {
                  "t": "video",
                  "titulo": "05 – Cómo realizar impugnaciones",
                  "url": "https://youtu.be/0ExXUT8-M14",
                  "imagen": "assets/yt/0ExXUT8-M14.webp"
                },
                {
                  "t": "video",
                  "titulo": "06 – ¿Cómo ver un documento embebido?",
                  "url": "https://youtu.be/tSYfZ3yVE58",
                  "imagen": "assets/yt/tSYfZ3yVE58.webp"
                },
                {
                  "t": "p",
                  "x": "Lista completa: [Playlist TIMBÓ Compras](https://youtube.com/playlist?list=PLJKcMr5XTsSc5jJV-Uszw7OXCzG3LwG76)."
                }
              ]
            }
          ],
          "icono": "🎬"
        }
      ],
      "problemas": [
        {
          "grupo": "Accesos",
          "titulo": "No veo el módulo Licitaciones y Concursos",
          "causa": "El módulo requiere la habilitación de permisos y roles específicos de TIMBÓ Compras.",
          "solucion": "Solicitá el alta de los permisos y roles correspondientes a la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe (Juan Malano y Candela Tognotti).",
          "ok": true
        },
        {
          "grupo": "Accesos",
          "titulo": "Tengo el rol de Supervisor pero no puedo aprobar pliegos",
          "causa": "La persona con el rol de Supervisor no pertenece a la oficina seleccionada como Jurisdicción Contratante, que suele ser la oficina de compras del efector.",
          "solucion": "Comunicate con la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe (Juan Malano y Candela Tognotti) para revisar la asignación del rol y de la oficina.",
          "ok": true
        },
        {
          "grupo": "Accesos",
          "titulo": "Aparece un error al intentar aprobar el pliego",
          "causa": "La oficina seleccionada como Jurisdicción Contratante, que suele ser la oficina de compras del efector, no tiene código identificador. Desde la actualización del 21/09/2026, TIMBÓ exige ese código para iniciar licitaciones.",
          "solucion": "Verificá que tu oficina de compras tenga creado el código identificador. De lo contrario, solicitá su creación a la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe (Juan Malano y Candela Tognotti).",
          "ok": true
        },
        {
          "grupo": "Accesos",
          "titulo": "No sé si mi gestión se tramita por TIMBÓ Compras",
          "causa": "TIMBÓ Compras se usa solo para algunos procedimientos de contratación.",
          "solucion": "Por **TIMBÓ Compras** se tramitan la licitación pública, la licitación privada y la licitación acelerada. Las excepciones del art. 116, inc. c), de la Ley N.º 12.510 (gestiones directas) y la contratación directa por la Ley de Emergencia N.º 14.241 se tramitan exclusivamente por **TIMBÓ Expediente Electrónico**.",
          "ok": true
        },
        {
          "grupo": "Pliego",
          "titulo": "No sé cuántos supervisores tienen que aprobar el pliego",
          "causa": "El pliego aparece en la bandeja **Asignados** de todos los usuarios con el rol de Supervisor de la oficina, pero lo aprueba uno solo.",
          "solucion": "Con la aprobación de un supervisor alcanza. Antes de enviarlo, descargá el pliego en PDF y consensualo con los demás supervisores y con el Consejo de Administración.",
          "ok": true
        },
        {
          "grupo": "Pliego",
          "titulo": "Terminé de completar los ocho formularios del pliego y no sé cómo seguir",
          "causa": "Los ocho formularios conforman el pliego, que debe ser aprobado antes de continuar.",
          "solucion": "Envialo al Supervisor para su aprobación.",
          "ok": true
        },
        {
          "grupo": "Pliego",
          "titulo": "No llego a completar los ocho formularios del pliego de una vez",
          "causa": "Los formularios no tienen que completarse al mismo tiempo.",
          "solucion": "Al final de cada formulario, guardá lo cargado: queda registrado en el sistema y, cuando vuelvas a ingresar, retomás la gestión desde lo último que guardaste.",
          "ok": true
        },
        {
          "grupo": "Pliego",
          "titulo": "No sé si la presentación de ofertas es electrónica",
          "causa": "Con TIMBÓ Compras el procedimiento es íntegramente electrónico.",
          "solucion": "Las ofertas y la documentación se presentan por la plataforma. Si el pliego exige algo en soporte físico, como una garantía, el proveedor debe remitirlo a la oficina contratante.",
          "ok": true
        },
        {
          "grupo": "Gestión",
          "titulo": "Envié el pliego al Supervisor y ya no puedo editarlo",
          "causa": "Cuando el proceso pasa a \"Evaluar contratación (Supervisor)\", el Gestor deja de poder operar sobre él.",
          "solucion": "Si hay que corregir, el Supervisor debe rechazar el formulario: el trámite vuelve al Gestor para su corrección y reenvío.",
          "ok": true,
          "drive": "1xGb9Jab63XgaPMp4kb36z-Ju6o9PaY5JYOxQqSZ--nI"
        },
        {
          "grupo": "Gestión",
          "titulo": "El proceso todavía no tiene número definitivo",
          "causa": "Hasta que el Supervisor aprueba todos los formularios, solo existe el número de instancia.",
          "solucion": "El número definitivo se genera al aprobarse los ocho formularios del PByCP.",
          "ok": true,
          "drive": "1xGb9Jab63XgaPMp4kb36z-Ju6o9PaY5JYOxQqSZ--nI"
        },
        {
          "grupo": "Gestión",
          "titulo": "No encuentro dónde generar el acto que aprueba el pliego",
          "causa": "El acto administrativo no se genera dentro de TIMBÓ Compras.",
          "solucion": "Se tramita por expediente electrónico (DO \"Doc. Importado Firma Conjunta\"). Una vez dictado, el Supervisor lo selecciona en \"Seleccionar Documento Oficial Aprueba Pliego\".",
          "ok": true,
          "drive": "1xGb9Jab63XgaPMp4kb36z-Ju6o9PaY5JYOxQqSZ--nI"
        },
        {
          "grupo": "Evaluación",
          "titulo": "Una oferta quedó desestimada completa",
          "causa": "Se marcó \"No cumple\" en un requisito mínimo (documentación obligatoria).",
          "solucion": "Es una regla del sistema. Si el incumplimiento es solo de un renglón (económico o técnico), únicamente ese renglón queda desestimado.",
          "ok": true,
          "drive": "1xGb9Jab63XgaPMp4kb36z-Ju6o9PaY5JYOxQqSZ--nI"
        },
        {
          "titulo": "Rechazaron el informe de preadjudicación y volvió a la evaluación de ofertas",
          "causa": "El sistema está pensado así: si un evaluador rechaza el informe, el proceso vuelve a la instancia de evaluación de ofertas para que se pueda corregir cualquier error. Las evaluaciones que ya hiciste quedan guardadas.",
          "solucion": "Entrá a cada oferta y grabá la evaluación. Después volvé a seleccionar los renglones, los firmantes del acta y el orden de evaluadores, y generá de nuevo el informe."
        },
        {
          "grupo": "Proveedores",
          "titulo": "La oferta de un proveedor no se abrió en la apertura",
          "causa": "Solo se abren las ofertas en estado \"Oferta presentada\".",
          "solucion": "Si el proveedor editó la oferta, debe volver a enviar ambos formularios y presentarla antes de la apertura.",
          "ok": true
        },
        {
          "grupo": "Proveedores",
          "titulo": "El proveedor no puede adjuntar un archivo",
          "causa": "La documentación se carga exclusivamente en PDF.",
          "solucion": "Convertir el archivo a PDF. No se admiten ZIP, JPG ni otras imágenes.",
          "ok": true
        },
        {
          "grupo": "Tribunal de Cuentas",
          "titulo": "No sé cuánto tiempo hay para correr vista al TCP",
          "causa": "Es un plazo perentorio.",
          "solucion": "6 días hábiles desde la emisión del acto administrativo. Primero se carga en el SIN y después se comparte la vista desde Gestión de visualización.",
          "ok": true,
          "drive": "1xGb9Jab63XgaPMp4kb36z-Ju6o9PaY5JYOxQqSZ--nI"
        },
        {
          "grupo": "Pliego",
          "titulo": "Necesito corregir el pliego después de aprobado",
          "causa": "Depende de si el proceso ya fue publicado.",
          "solucion": "Si todavía no está publicado: en el botón **Acciones**, seleccioná **Modificar pliego**. Los formularios vuelven a quedar editables y no se borra lo cargado. Si ya está publicado: emití una circular aclaratoria o modificatoria.",
          "ok": true
        },
        {
          "grupo": "Pliego",
          "titulo": "El pliego está aprobado pero no puedo cargar el cronograma ni la nómina",
          "causa": "El cronograma y la nómina de oferentes se habilitan recién cuando se incorpora el documento oficial que aprueba el pliego.",
          "solucion": "Tramitá el decisorio en **Documentos Oficiales** con un documento oficial **Doc. Importado Firma Conjunta (DIFC)**, firmado por los miembros del Consejo de Administración. Luego, en el proceso de contratación, hacé clic en **Seleccionar documento oficial** y agregalo: se habilitan el cronograma y la nómina.",
          "ok": true
        },
        {
          "titulo": "Asocié el proceso a un expediente equivocado",
          "causa": "La vinculación con el expediente electrónico no puede modificarse una vez iniciado el proceso, porque parte de la documentación ya se incorporó a ese expediente.",
          "solucion": "Dejá sin efecto la contratación, dando de baja el proceso con un acto administrativo, e iniciá una nueva gestión vinculada desde el comienzo al expediente correcto.",
          "grupo": "Gestión",
          "ok": true
        },
        {
          "titulo": "Dejé sin efecto un proceso por error",
          "causa": "La baja de un proceso no puede revertirse desde la plataforma.",
          "solucion": "Comunicate con la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe (Juan Malano y Candela Tognotti) para que se analice el caso.",
          "grupo": "Gestión",
          "ok": true
        },
        {
          "titulo": "Tengo que cargar uno por uno los oferentes",
          "causa": "La nómina de proveedores se carga proveedor por proveedor.",
          "solucion": "Cargalos de a uno. Te recomendamos armar una planilla aparte con CUIT, nombre y correo de los proveedores, organizada por tipo de compra, para reutilizarla siempre. El sistema envía un correo de cortesía a los proveedores invitados, pero también podés invitarlos desde el correo de la oficina.",
          "grupo": "Gestión",
          "ok": true
        },
        {
          "titulo": "El proveedor no ve el botón Ofertar en el Portal de Compras",
          "causa": "Al generar la publicación en el Portal de Compras, no se la vinculó con el expediente electrónico de TIMBÓ.",
          "solucion": "En la publicación, al agregar el expediente, cargá el número de expediente TIMBÓ, seleccioná **Marcar para que se genere enlace con TIMBÓ** y marcalo como **expediente principal** (Circular N.º 04/2026).",
          "leccion": "procedimiento-publicacion",
          "grupo": "Gestión",
          "ok": true
        },
        {
          "grupo": "Gestión",
          "titulo": "El botón Ofertar no aparece en la Cartelera",
          "causa": "Al cargar el proceso en la Cartelera de Contrataciones, el expediente no quedó vinculado con TIMBÓ Compras. Sin ese vínculo no aparece el botón **Ofertar** y el proveedor no puede ingresar a presentar su oferta.",
          "solucion": "En el panel de la Cartelera, entrá a **Administrar gestiones**, buscá la gestión y hacé clic en **Editar gestión**. En **Expedientes**, verificá que estén marcadas las dos opciones: **Marcar para que se genere enlace con TIMBÓ** y **Marcar como Principal**. Guardá los cambios y controlalo con **Ver publicación**. Para más detalle, consultá el [Manual de carga en la Cartelera de Contrataciones](#/t/compras/l/procedimiento-publicacion).",
          "ok": true,
          "claves": "boton ofertar no aparece cartelera de contrataciones proveedor no puede ofertar enlace timbo marcar como principal expediente publicacion"
        },
        {
          "titulo": "Solo me deja descargar las ofertas, no evaluarlas",
          "causa": "Estás en las acciones del acta de apertura, donde solo se descargan las ofertas.",
          "solucion": "Ingresá al menú de las tres rayitas → **Licitaciones y Concursos** → **Ofertas presentadas**. En la bandeja **Asignados** te van a aparecer las ofertas que tenés que evaluar, siempre que tengas el rol **Evaluador** asignado y que, además, te hayan designado como evaluador en el **Formulario 8** del pliego de ese proceso de contratación. Ahí se evalúa cada oferta individualmente."
        },
        {
          "titulo": "No puedo avanzar a la preadjudicación",
          "causa": "Quedó alguna evaluación como *Pendiente*. Mientras haya un pendiente, el sistema no deja avanzar.",
          "solucion": "Ingresá al menú de las tres rayitas → **Licitaciones y Concursos** → **Evaluación de ofertas** y revisá cada evaluación. Todas tienen que quedar como definitivas (*Cumple* o *No cumple*). Recién ahí se habilita la selección de renglones."
        },
        {
          "titulo": "No sé quién elabora el informe de preadjudicación",
          "causa": "El informe lo elabora el primer evaluador designado en la **organización de evaluadores**.",
          "solucion": "Antes del informe, el sistema te pide ordenar los firmantes del acta de preadjudicación. El primero lo elabora y lo edita; los demás lo revisan y lo aprueban o rechazan, en orden."
        },
        {
          "titulo": "El proveedor no puede ver el informe de preadjudicación",
          "causa": "El informe está disponible, pero no es intuitivo encontrarlo.",
          "solucion": "Indicale que, en su espacio de proveedor de TIMBÓ, seleccione su oferta en los tres puntitos y haga clic en **Previsualizar**. Arriba aparece un menú desplegable con toda la documentación; ahí tiene que buscar la que se llama **IPRE** (Informe de Preadjudicación)."
        },
        {
          "titulo": "La apertura quedó en estado \"Realizar apertura (AM)\" y figura que la tiene el Órgano Rector",
          "causa": "\"AM\" significa *Apertura Manual*. Aparece cuando la apertura automática falló.",
          "solucion": "Comunicate con la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe (Juan Malano y Candela Tognotti)."
        },
        {
          "titulo": "No sé cuándo puedo emitir la orden de provisión",
          "causa": "El decisorio de adjudicación tiene validez recién cuando se comunica al Tribunal de Cuentas.",
          "solucion": "Primero corré vista al Tribunal de Cuentas. Una vez notificado, emití la orden de provisión."
        },
        {
          "titulo": "El informe de preadjudicación no muestra el total por proveedor",
          "causa": "El informe ordena los renglones por número de renglón, no por proveedor. Solo muestra el total general de la oferta y el precio total de cada renglón (cantidad por precio unitario).",
          "solucion": "Si necesitás el total por proveedor, calculalo aparte, por ejemplo en una planilla de Excel."
        },
        {
          "titulo": "No puedo cargar ítems en los formularios del pliego",
          "causa": "Puede deberse a una caída de SIPAF, que afecta indirectamente al módulo.",
          "solucion": "Comunicate con la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe (Juan Malano y Candela Tognotti) para que se reporte la incidencia."
        },
        {
          "titulo": "El proveedor tiene problemas para cotizar",
          "causa": "Los inconvenientes de los proveedores al cotizar los atiende Innovación Pública, no la oficina de compras.",
          "solucion": "Solicitá el contacto de Innovación Pública a la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe (Juan Malano y Candela Tognotti) y compartilo con el proveedor."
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
      "consejo": "Para acceder a este módulo, abrí el menú ( ☰ ) y seleccioná **Licitaciones y Concursos**.\n\nSolo los usuarios habilitados con los roles y permisos correspondientes pueden gestionar en este módulo.",
      "medio": {
        "tras": "instructivo",
        "titulo": "Flujograma del proceso",
        "bloques": [
          {
            "t": "html",
            "css": "",
            "x": "<table style=\"border-spacing:0;border-collapse:collapse;margin-right:auto\"><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:6pt 9pt 6pt 9pt;border-bottom-color:#000000;border-top-width:0pt;border-right-width:0pt;border-left-color:#000000;vertical-align:top;border-right-color:#000000;border-left-width:0pt;border-top-style:solid;background-color:#f7effb;border-left-style:solid;border-bottom-width:0pt;width:727.5pt;border-top-color:#000000;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center;padding-right:0\"><span style=\"color:#2b2a5a;font-weight:700;font-family:&quot;Arial&quot;\">Requisito previo &mdash; Expediente Electr&oacute;nico</span></p><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"font-size:8.5pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Debe existir un expediente con nota de pedido de DIAGNOSE, formularios, autorizaciones/imputaci&oacute;n presupuestaria, descargo estimaci&oacute;n presupuestaria, dictamen asesor&iacute;a letrada y documentaci&oacute;n respaldatoria<br> </span><span style=\"font-size:8.5pt;font-family:&quot;Arial&quot;;font-style:italic;color:#333333;font-weight:400\">- Posee tramitaci&oacute;n propia, no conjunta al proceso de contrataci&oacute;n -</span></p></td></tr></table><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:8pt;line-height:1.0;font-family:&quot;Times New Roman&quot;;orphans:2;widows:2;height:10pt;text-align:left;padding-right:0\"><span style=\"color:#2b2a5a;font-weight:700;text-decoration:none;vertical-align:baseline;font-size:13.5pt;font-family:&quot;Arial&quot;;font-style:normal\"></span></p><table style=\"border-spacing:0;border-collapse:collapse;margin-right:auto\"><thead><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 5pt 5pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#6a4c90;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#d9d2e9;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;;color:#ffffff;font-weight:700\">GESTOR</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 5pt 5pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#a73872;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#d9d2e9;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;;color:#ffffff;font-weight:700\">SUPERVISOR</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 5pt 5pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ed692c;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#d9d2e9;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;;color:#ffffff;font-weight:700\">EVALUADOR</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 5pt 5pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#2b2a5a;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#d9d2e9;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;;color:#ffffff;font-weight:700\">SISTEMA</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 5pt 5pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#4a4a5e;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#d9d2e9;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;;color:#ffffff;font-weight:700\">EXPEDIENTE ELECTR&Oacute;NICO</span></p></td><tbody></tbody></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#6a4c90;font-weight:700;font-family:&quot;Arial&quot;\">1 &middot; Inicio del proceso</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#6a4c90;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Crea el proceso: &#9776; &rarr; Licitaciones y Concursos &rarr; Gesti&oacute;n de Compras y Contrataciones &rarr; Nuevo tr&aacute;mite &rarr; Proceso de contrataci&oacute;n.</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#6a4c90;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Elige el tipo de procedimiento (Concurso/Licitaci&oacute;n P&uacute;blica o Privada, u Observaciones al Pliego).</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6pt 5pt 6pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#6a4c90;font-weight:700;font-family:&quot;Arial&quot;\">2 &middot; Confecci&oacute;n del Proyecto de PByCP</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#6a4c90;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Completa 8 formularios estandarizados: Aspectos Generales, </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:700\">Detalle de Productos y Servicios</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">, Requisitos de Participaci&oacute;n, Garant&iacute;as, Condiciones del Contrato, Facturaci&oacute;n y Pago, Anexos y </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:700\">Evaluadores</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">&nbsp;-m&iacute;n. 3- (quienes luego evaluar&aacute;n el proceso de contrataci&oacute;n).</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#6a4c90;font-weight:400\">&bull; </span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">Env&iacute;a el proyecto al Supervisor (tambi&eacute;n puede enviarse a la Jurisdicci&oacute;n Comitente para revisi&oacute;n, o anularse la instancia).</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#a73872;font-weight:700;font-family:&quot;Arial&quot;\">3 &middot; Revisi&oacute;n y aprobaci&oacute;n del Proyecto de PByCP</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#a73872;font-weight:400\">&bull; </span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">Revisa los 8 formularios.</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#a73872;font-weight:400\">&bull; </span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">Aprueba o Rechaza cada uno, indicando motivo si rechaza y puede anexar documentos.</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#a73872;font-weight:400\">&bull; </span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">Cuando el Gestor y el Supervisor son la misma persona, puede usarse &ldquo;Aprobar Todos los Formularios&rdquo; para agilizar el procedimiento.</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#a73872;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Al aprobar todo se genera el n&uacute;mero definitivo del proceso.</span></p><p style=\"padding-top:2pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:0pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:8.5pt;font-family:&quot;Arial&quot;;font-style:italic;color:#e52555;font-weight:400\">&#10554; Si rechaza un formulario, el tr&aacute;mite vuelve a la instancia anterior para corregir y reenviar.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#a73872;font-weight:700;font-family:&quot;Arial&quot;\">4 &middot; PByCP definitivo y DO Aprueba Pliego</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#a73872;font-weight:400\">&bull; </span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">Descarga el PByCP. para publicar en portal y enviar por mail a proveedores</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#a73872;font-weight:400\">&bull;</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#6a4c90;font-weight:400\">&nbsp;</span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">Incorpora el acto administrativo de Documento Oficial Aprueba Pliego.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#2b2a5a;font-weight:400\">&bull; </span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">Incorpora autom&aacute;ticamente al expediente el PByCP definitivo.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6pt 5pt 6pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:1.5pt;line-height:1.0;margin-right:0;margin-left:5pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#6b6b6b;font-weight:400\">&bull;</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#7a5b00;font-weight:400\">&nbsp;</span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">Tramita y carga toda la documentaci&oacute;n necesaria hasta llegar al acto administrativo.</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:1.5pt;line-height:1.0;margin-right:0;margin-left:5pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#6b6b6b;font-weight:400\">&bull;</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#7a5b00;font-weight:400\">&nbsp;</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Tramita el acto administrativo que aprueba el pliego (DECISORIO) y luego se genera el </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:700\">DO</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">&nbsp;correspondiente &ldquo;</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:700\">Doc. Importado Firma Conjunta DIFC&rdquo;</span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">, firmado por los miembros del Consejo de Administraci&oacute;n.</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:1.5pt;line-height:1.0;margin-right:0;margin-left:5pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;font-style:italic;color:#333333;font-weight:400\">- SE SUBE AL SIN Y CORRE VISTA AL TCP -</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#a73872;font-weight:700;font-family:&quot;Arial&quot;\">5 &middot; Cronograma y N&oacute;mina de oferentes</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#a73872;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Completa el formulario de N&oacute;mina de proveedores: m&iacute;n. 1 (Licitaci&oacute;n P&uacute;blica) / m&iacute;n. 5 (Licitaci&oacute;n Privada).</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#a73872;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Completa el formulario de Cronograma de fechas de inicio y fin: publicaci&oacute;n, consultas, apertura de ofertas, impugnaci&oacute;n.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#ececf3;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#ececf3;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#2b2a5a;font-weight:700;font-family:&quot;Arial&quot;\">6 &middot; Publicaci&oacute;n</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#2b2a5a;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Usuario publica el proceso en el Portal de Compras y habilita la oferta electr&oacute;nica <b style=\"font-weight:700\">(Circular N.&ordm; 04/2026 de la Subsecretar&iacute;a de Contrataciones y Gesti&oacute;n de Bienes)</b>.</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#2b2a5a;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Usuario env&iacute;a invitaciones por correo a la n&oacute;mina; publica pliego, anexos y formularios t&eacute;cnicos.</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#2b2a5a;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">En el per&iacute;odo de consultas, Gestor/Supervisor responden y emiten circulares.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#2b2a5a;font-weight:700;font-family:&quot;Arial&quot;\">7 &middot; Apertura de ofertas</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#2b2a5a;font-weight:400\">&bull; </span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">En la fecha y hora fijadas, abre autom&aacute;ticamente las ofertas presentadas.</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">&bull; Incorpora autom&aacute;ticamente al expediente el Acta de Apertura, el Cuadro Comparativo y todas las ofertas presentadas.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6pt 5pt 6pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:1.5pt;line-height:1.0;margin-right:0;margin-left:5pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#6b6b6b;font-weight:400\">&bull;</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#7a5b00;font-weight:400\">&nbsp;</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Incorpora manualmente la documentaci&oacute;n administrativa que no genera autom&aacute;ticamente la plataforma (notificaci&oacute;n al Tribunal de Cuentas, notas de prensa, constancias de publicaci&oacute;n).</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#ed692c;font-weight:700;font-family:&quot;Arial&quot;\">8 &middot; Evaluaci&oacute;n de ofertas</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#ed692c;font-weight:400\">&bull; </span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">Eval&uacute;a, por cada oferta, 3 formularios: Econ&oacute;mica, Administrativa y T&eacute;cnica.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#ed692c;font-weight:700;font-family:&quot;Arial&quot;\">9 &middot; Selecci&oacute;n de renglones y oferentes</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#ed692c;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">La comisi&oacute;n de evaluaci&oacute;n elige, rengl&oacute;n por rengl&oacute;n, qu&eacute; oferentes pasan a la preadjudicaci&oacute;n.</span></p><p style=\"padding-top:2pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:0pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:8.5pt;font-family:&quot;Arial&quot;;font-style:italic;color:#e52555;font-weight:400\">&#10554; Si se detecta un error, es posible volver a la instancia anterior.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#ed692c;font-weight:700;font-family:&quot;Arial&quot;\">10 &middot; Organizaci&oacute;n de evaluadores e Informe de Preadjudicaci&oacute;n</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#ed692c;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Define el orden de evaluadores -m&iacute;n. 3- (entre los designados en el Formulario 8) que elaborar&aacute;n y firmar&aacute;n el Informe de preadjudicaci&oacute;n: el primero lo redacta y edita, los dem&aacute;s lo revisan y aprueban o rechazan, en orden.</span></p><p style=\"padding-top:2pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:0pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:8.5pt;font-family:&quot;Arial&quot;;font-style:italic;color:#e52555;font-weight:400\">&#10554; Si un evaluador rechaza, el proceso vuelve a la instancia 8 (Evaluaci&oacute;n de ofertas). Lo que ya se hizo queda guardado: se graba cada evaluaci&oacute;n y se repiten las instancias 9 y 10.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"background-color:#fbeef3;color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"color:#ed692c;font-weight:700;font-family:&quot;Arial&quot;\">11 &middot; Cronograma de impugnaciones</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#ed692c;font-weight:400\">&bull; </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">El primer evaluador asignado carga el cronograma de impugnaciones a la preadjudicaci&oacute;n: fecha de publicaci&oacute;n de la preadjudicaci&oacute;n y el per&iacute;odo de impugnaci&oacute;n.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#2b2a5a;font-weight:400\">&bull; </span><span style=\"color:#333333;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:9pt;font-family:&quot;Arial&quot;;font-style:normal\">Genera e incorpora autom&aacute;ticamente al expediente, toda la documentaci&oacute;n oficial derivada del procedimiento: evaluaciones, selecci&oacute;n de renglones y oferentes, organizaci&oacute;n de evaluadores, Informe de Preadjudicaci&oacute;n y Cronograma de Impugnaciones.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#ededed;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#e4deec;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f1ecf7;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6.5pt 5pt 6.5pt;border-bottom-color:#f1ecf7;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fbeef3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:3pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:left;padding-right:0\"><span style=\"background-color:#fbeef3;font-family:&quot;Arial&quot;;color:#a73872;font-weight:700\">12 &middot; AA definitivo, Adjudicaci&oacute;n y finalizaci&oacute;n</span></p><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;line-height:1.0;margin-right:0;margin-left:6pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"background-color:#fbeef3;font-size:9pt;font-family:&quot;Arial&quot;;color:#a73872;font-weight:400\">&bull;</span><span style=\"background-color:#fbeef3;font-size:9pt;font-family:&quot;Arial&quot;;color:#6a4c90;font-weight:400\">&nbsp;</span><span style=\"background-color:#fbeef3;font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">Selecciona el Documento Oficial y Adjudica.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#fdeee4;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#fdeee4;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:4pt 5pt 4pt 5pt;border-bottom-color:#ececf3;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:middle;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ececf3;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"color:#c9c4d6;font-size:8pt\">&mdash;</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:5pt 6pt 5pt 6pt;border-bottom-color:#ededed;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#ededed;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#ededed;border-bottom-style:solid\"><p style=\"padding-top:0pt;color:#000000;padding-left:0;font-size:10pt;padding-bottom:1.5pt;line-height:1.0;margin-right:0;margin-left:5pt;font-family:&quot;Times New Roman&quot;;margin-top:0;orphans:2;margin-bottom:0;widows:2;text-align:left;padding-right:0\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#6b6b6b;font-weight:400\">&bull;</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">&nbsp;Tramita el acto administrativo final (DECISORIO) por medio del </span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:700\">DO</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">&nbsp;correspondiente &ldquo;</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:700\">Doc. Importado Firma Conjunta DIFC&rdquo;</span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">, firmado por los miembros del Consejo de Administraci&oacute;n</span><span style=\"font-size:9pt\">.<br></span><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;font-style:italic;color:#333333;font-weight:400\">- SE SUBE AL SIN Y CORRE VISTA AL TCP -</span></p></td></tr><tr style=\"height:0pt\"><td colspan=\"4\" rowspan=\"1\" style=\"border-right-style:solid;padding:6pt 7.5pt 6pt 7.5pt;border-bottom-color:#d9d2e9;border-top-width:1pt;border-right-width:1pt;border-left-color:#d9d2e9;vertical-align:top;border-right-color:#e4deec;border-left-width:1pt;border-top-style:solid;background-color:#f7effb;border-left-style:solid;border-bottom-width:1pt;width:580.5pt;border-top-color:#e4deec;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center;padding-right:0\"><span style=\"font-size:11pt;font-family:&quot;Arial&quot;;color:#2b2a5a;font-weight:700\">Proceso ADJUDICADO</span></p><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"font-size:9pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">El tr&aacute;mite pasa a la bandeja Finalizados; toda la documentaci&oacute;n queda disponible en el Expediente Electr&oacute;nico.</span></p></td><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:6pt 7.5pt 6pt 7.5pt;border-bottom-color:#d9d2e9;border-top-width:1pt;border-right-width:1pt;border-left-color:#e4deec;vertical-align:top;border-right-color:#d9d2e9;border-left-width:1pt;border-top-style:solid;background-color:#f7effb;border-left-style:solid;border-bottom-width:1pt;width:145.1pt;border-top-color:#ededed;border-bottom-style:solid\"><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.15;height:10pt;text-align:left\"><span style=\"color:#000000;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:10pt;font-family:&quot;Times New Roman&quot;;font-style:normal\"></span></p></td></tr></thead></table><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:13pt;line-height:1.0;font-family:&quot;Times New Roman&quot;;orphans:2;widows:2;height:10pt;text-align:left;padding-right:0\"><span style=\"color:#000000;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:10pt;font-family:&quot;Times New Roman&quot;;font-style:normal\"></span></p><table style=\"border-spacing:0;border-collapse:collapse;margin-right:auto\"><tr style=\"height:0pt\"><td colspan=\"1\" rowspan=\"1\" style=\"border-right-style:solid;padding:6pt 9pt 6pt 9pt;border-bottom-color:#000000;border-top-width:0pt;border-right-width:0pt;border-left-color:#000000;vertical-align:top;border-right-color:#000000;border-left-width:0pt;border-top-style:solid;background-color:#f7effb;border-left-style:solid;border-bottom-width:0pt;width:728.2pt;border-top-color:#000000;border-bottom-style:solid\"><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:2pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center;padding-right:0\"><span style=\"color:#2b2a5a;font-weight:700;font-family:&quot;Arial&quot;\">Tribunal de Cuentas</span></p><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.0;orphans:2;widows:2;text-align:center\"><span style=\"font-size:8.5pt;font-family:&quot;Arial&quot;;color:#333333;font-weight:400\">La vista al TCP se corre por: 1. Gesti&oacute;n de Visualizaci&oacute;n del M&oacute;dulo Expedientes de TIMB&Oacute; (Circular N&deg; 9/2026), 2. Se sube el DECISORIO al SIN y 3. Se env&iacute;a por correo electr&oacute;nico a la casilla correspondiente del TCP.</span></p></td></tr></table><p style=\"padding-top:0pt;margin:0;color:#000000;padding-left:0;font-size:10pt;padding-bottom:6pt;line-height:1.0;font-family:&quot;Times New Roman&quot;;orphans:2;widows:2;height:10pt;text-align:left;padding-right:0\"><span style=\"color:#000000;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:10pt;font-family:&quot;Times New Roman&quot;;font-style:normal\"></span></p><div><p style=\"padding:0;margin:0;color:#000000;font-size:10pt;font-family:&quot;Times New Roman&quot;;line-height:1.15;height:10pt;text-align:left\"><span style=\"color:#000000;font-weight:400;text-decoration:none;vertical-align:baseline;font-size:10pt;font-family:&quot;Times New Roman&quot;;font-style:normal\"></span></p>"
          }
        ]
      },
      "alcance": {
        "etiqueta": "Antes de comenzar",
        "sub": "Hay algo que tenés que saber",
        "pregunta": "¿Qué gestión querés realizar?",
        "opciones": [
          {
            "modulo": "compras",
            "chip": "TIMBÓ Compras",
            "lista": [
              "Licitación pública",
              "Licitación privada",
              "Licitación acelerada"
            ],
            "aqui": "Estás en el lugar correcto"
          },
          {
            "modulo": "expediente-electronico",
            "chip": "TIMBÓ Expediente Electrónico",
            "lista": [
              "Excepciones del art. 116, inc. c), de la Ley N.º 12.510 (gestiones directas)",
              "Contratación directa por la Ley de Emergencia N.º 14.241"
            ],
            "nota": "No necesitás TIMBÓ Compras.",
            "enlace": "#/t/expediente-electronico"
          }
        ]
      },
      "problemasSinGrupos": true,
      "grupo": "timbo"
    },
    {
      "slug": "atencion-virtual",
      "icono": "💻",
      "numero": 4,
      "estado": "proximo",
      "nombre": "TIMBÓ Atención Virtual",
      "descripcion": "Cómo la Administración Pública Provincial resuelve desde TIMBÓ los trámites que la ciudadanía inicia en Atención Virtual.",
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
      },
      "grupo": "timbo"
    },
    {
      "slug": "id-ciudadana",
      "icono": "🪪",
      "nombre": "ID Ciudadana",
      "descripcion": "La llave de acceso a todas las herramientas digitales del Gobierno provincial.",
      "estado": "activo",
      "secciones": [
        {
          "id": "que-es-id",
          "titulo": "¿Qué es la ID Ciudadana?",
          "claves": "id ciudadana identidad digital usuario cuenta llave acceso",
          "bloques": [
            {
              "t": "p",
              "x": "La **ID Ciudadana** es tu identificación digital como ciudadano de la Provincia de Santa Fe. Con ella te registrás en el sistema de identificación digital y accedés a **TIMBÓ** y a todas las herramientas del **Kit Digital**: Domicilio Digital, Atención Virtual, Firmador Digital Web y App Mi Santa Fe."
            }
          ]
        },
        {
          "id": "acceso-id",
          "titulo": "",
          "suelta": true,
          "claves": "portal ciudadano",
          "bloques": [
            {
              "t": "info",
              "x": "Para acceder, ingresá a [www.santafe.gob.ar/portalciudadano](https://www.santafe.gob.ar/portalciudadano)."
            }
          ]
        },
        {
          "id": "crear-id",
          "titulo": "Crear tu cuenta",
          "claves": "crear cuenta registrarse arca mi argentina dni cuil frente dorso no soy un robot",
          "bloques": [
            {
              "t": "p",
              "x": "Ingresá al Portal Ciudadano y hacé clic en **Crear cuenta**. Podés registrarte de tres maneras:"
            },
            {
              "t": "comparar",
              "x": [
                {
                  "titulo": "ARCA",
                  "x": "Con tu usuario y clave fiscal de ARCA.",
                  "icono": "usuario",
                  "tono": "fuerte"
                },
                {
                  "titulo": "Mi Argentina",
                  "x": "Con tu cuenta de la aplicación Mi Argentina.",
                  "icono": "usuario",
                  "tono": "ok"
                },
                {
                  "titulo": "Datos del DNI",
                  "x": "Con tu CUIL y las imágenes del frente y dorso de tu DNI.",
                  "icono": "documento"
                }
              ]
            },
            {
              "t": "h3",
              "x": "Si elegís los datos del DNI"
            },
            {
              "t": "pasos",
              "x": [
                [
                  "Ingresá tu **CUIL** y adjuntá las imágenes del **frente** y **dorso** de tu DNI.",
                  "! Las imágenes deben verse completas y nítidas, sin bordes cortados, sombras ni reflejos."
                ],
                "Completá tus datos personales: apellido, nombre, correo electrónico y, si querés, una imagen de perfil.",
                "Marcá la opción **No soy un robot** y hacé clic en **Finalizar**.",
                "Verificá que todos los datos sean correctos y aceptá."
              ]
            }
          ]
        },
        {
          "id": "confirmar-id",
          "titulo": "Confirmar la cuenta",
          "claves": "confirmar cuenta correo confirmacion spam contraseña generar",
          "bloques": [
            {
              "t": "p",
              "x": "Para completar el registro, vas a recibir un correo electrónico de confirmación:"
            },
            {
              "t": "pasos",
              "x": [
                "Ingresá al correo que declaraste y buscá, en la bandeja principal o en **spam**, el mensaje con el asunto **Solicitud de confirmación de email ciudadana**.",
                "Abrí el correo y hacé clic en **Confirmar cuenta**.",
                [
                  "Generá tu contraseña.",
                  "! Debe tener entre 8 y 20 caracteres e incluir al menos **dos letras mayúsculas** y **dos números**."
                ]
              ]
            },
            {
              "t": "p",
              "x": "Al finalizar, el sistema te lleva a adherirte a tu **Domicilio Digital**. [Ver cómo adherirte →](#/t/domicilio-digital)"
            }
          ]
        },
        {
          "id": "recuperar-id",
          "titulo": "Recuperar la contraseña",
          "claves": "olvide contraseña recuperar olvidaste cuil correo llamado telefonico arca mi argentina 0800",
          "bloques": [
            {
              "t": "p",
              "x": "Al iniciar sesión, hacé clic en **¿Olvidaste tu contraseña?**, ingresá tu **CUIL** y elegí uno de estos métodos:"
            },
            {
              "t": "comparar",
              "x": [
                {
                  "titulo": "Correo electrónico",
                  "x": "A la dirección declarada en tu perfil.",
                  "icono": "comunicable",
                  "tono": "fuerte"
                },
                {
                  "titulo": "Llamado telefónico",
                  "x": "Al número registrado en tu cuenta.",
                  "icono": "aviso",
                  "tono": "ok"
                },
                {
                  "titulo": "ARCA o Mi Argentina",
                  "x": "Si creaste tu cuenta con alguna de esas opciones.",
                  "icono": "usuario"
                }
              ]
            },
            {
              "t": "info",
              "x": "Si no podés recuperarla por ninguno de estos medios, comunicate al **0800-770-0801**, de lunes a viernes, de 8 a 18 horas."
            }
          ]
        },
        {
          "id": "video",
          "titulo": "Video",
          "claves": "video tutorial kit digital",
          "bloques": [
            {
              "t": "video",
              "titulo": "Cómo crear tu ID Ciudadana y adherirte al Domicilio Digital",
              "url": "https://youtu.be/8ba14toewQ8"
            }
          ]
        }
      ],
      "grupo": "kit",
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
      "glosario": [],
      "tipo": "pagina",
      "etiqueta": "Kit Digital",
      "sinIndice": true
    },
    {
      "slug": "domicilio-digital",
      "icono": "📬",
      "nombre": "Domicilio Digital",
      "descripcion": "La bandeja electrónica donde recibís las notificaciones del Estado.",
      "estado": "activo",
      "secciones": [
        {
          "id": "que-es-dd",
          "titulo": "¿Qué es el Domicilio Digital?",
          "claves": "domicilio digital notificaciones bandeja estado correo cortesia",
          "bloques": [
            {
              "t": "p",
              "x": "El **Domicilio Digital** es la bandeja electrónica donde se reciben las notificaciones del Estado. Está vinculado al correo electrónico registrado en tu **ID Ciudadana**, donde también recibís un correo de cortesía cada vez que tenés una notificación nueva."
            },
            {
              "t": "info",
              "x": "Para adherirte, primero necesitás tener tu ID Ciudadana. [Ver cómo crearla →](#/t/id-ciudadana)"
            }
          ]
        },
        {
          "id": "adherir-dd",
          "titulo": "Adherirte al Domicilio Digital",
          "claves": "adherir adhesion terminos condiciones",
          "bloques": [
            {
              "t": "p",
              "x": "Una vez que finalizás el registro de tu ID Ciudadana, el sistema te lleva a una nueva pestaña:"
            },
            {
              "t": "pasos",
              "x": [
                "Aceptá los **términos y condiciones**.",
                "Hacé clic en **Adherir**."
              ]
            }
          ]
        },
        {
          "id": "consultar-dd",
          "titulo": "Consultar tus notificaciones",
          "claves": "consultar ver notificaciones portal ciudadano",
          "bloques": [
            {
              "t": "pasos",
              "x": [
                "Ingresá a [www.santafe.gob.ar/portalciudadano](https://www.santafe.gob.ar/portalciudadano) con tu ID Ciudadana.",
                "Seleccioná la opción **Domicilio Digital**."
              ]
            },
            {
              "t": "p",
              "x": "Desde el Portal Ciudadano también accedés a tus trámites, servicios e información, como tus documentos e impuestos."
            }
          ]
        },
        {
          "id": "video",
          "titulo": "Video",
          "claves": "video tutorial kit digital",
          "bloques": [
            {
              "t": "video",
              "titulo": "Cómo crear tu ID Ciudadana y adherirte al Domicilio Digital",
              "url": "https://youtu.be/8ba14toewQ8"
            }
          ]
        }
      ],
      "grupo": "kit",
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
      "glosario": [],
      "tipo": "pagina",
      "etiqueta": "Kit Digital",
      "sinIndice": true
    },
    {
      "slug": "atencion-virtual-kit",
      "icono": "🖥️",
      "nombre": "Atención Virtual",
      "descripcion": "Realizá gestiones en línea desde el portal de Gestiones Ciudadanas.",
      "estado": "activo",
      "secciones": [
        {
          "id": "que-es-avk",
          "titulo": "¿Qué es Atención Virtual?",
          "claves": "atencion virtual gestiones ciudadanas tramites en linea online",
          "bloques": [
            {
              "t": "p",
              "x": "**Atención Virtual** te permite iniciar y seguir tus gestiones con la Provincia en línea, también desde el celular."
            }
          ]
        },
        {
          "id": "acceso-avk",
          "titulo": "¿Cómo accedo?",
          "claves": "portal gestiones ciudadanas",
          "bloques": [
            {
              "t": "p",
              "x": "Necesitás tu **ID Ciudadana**. Podés entrar de dos maneras:"
            },
            {
              "t": "opciones",
              "separador": "o",
              "x": [
                {
                  "titulo": "Desde el portal de Gestiones Ciudadanas",
                  "icono": "consulta",
                  "bloques": [
                    {
                      "t": "p",
                      "x": "Ingresá a [www.santafe.gob.ar/gestionesciudadanas](https://www.santafe.gob.ar/gestionesciudadanas). Ahí están publicadas todas las gestiones que se pueden hacer en forma digital en la Provincia. Cuando encuentres la que necesitás, hacé clic en **Iniciar gestión online**: te lleva a Atención Virtual, donde ingresás con tu usuario y contraseña de ID Ciudadana."
                    },
                    {
                      "t": "p",
                      "x": "Podés buscar la gestión por su nombre en el buscador, entre las **más visitadas** o explorando las categorías temáticas. Al hacer clic, vas a ver toda la información: requisitos, paso a paso, costos, modalidades de pago, lugares de realización y trámites relacionados."
                    }
                  ]
                },
                {
                  "titulo": "Directo a Atención Virtual",
                  "icono": "enlace",
                  "bloques": [
                    {
                      "t": "p",
                      "x": "Ingresá a [atencionvirtual.santafe.gob.ar](https://sso.santafe.gov.ar/service-auth/login?service=https%3A%2F%2Fatencionvirtual.santafe.gob.ar%2Fauth-cas-av) con tu usuario y contraseña de ID Ciudadana, si ya sabés qué gestión vas a iniciar o querés seguir tus trámites."
                    },
                    {
                      "t": "p",
                      "x": "Podés buscar la gestión por su nombre en el buscador, ingresando a **Nuevo trámite**."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "iniciar-avk",
          "titulo": "Iniciar la gestión",
          "claves": "iniciar gestion online tramite formulario requeridos nota solicitud enviar",
          "bloques": [
            {
              "t": "pasos",
              "x": [
                "Corroborá que sea la gestión que querés iniciar, aceptá los términos y condiciones y hacé clic en **Iniciar trámite**.",
                "Completá el **formulario de Atención Virtual** con tus datos y hacé clic en **Guardar**.",
                [
                  "Cargá la documentación y la **nota de solicitud** del trámite.",
                  "* Los documentos obligatorios están identificados como **Requeridos**.",
                  "* Si lo necesitás, podés adjuntar archivos complementarios y dejar un mensaje."
                ],
                "Hacé clic en **Enviar**."
              ]
            }
          ]
        },
        {
          "id": "seguir-avk",
          "titulo": "Seguir tus trámites",
          "claves": "en proceso necesita informacion completar finalizados expedientes ver conversacion historial documentos cancelar",
          "bloques": [
            {
              "t": "p",
              "x": "Tus trámites se ordenan en estas pestañas:"
            },
            {
              "t": "comparar",
              "x": [
                {
                  "titulo": "En proceso",
                  "x": "Los trámites que estás realizando. Desde el menú de tres puntos ( ⋮ ) podés **ver la conversación**, **ver el historial**, **ver los documentos** o **cancelar el trámite**.",
                  "icono": "reloj",
                  "tono": "fuerte"
                },
                {
                  "titulo": "Necesita información",
                  "x": "Con el botón **Completar**, el sistema te indica qué información o documentación falta. Cargala, dejá un mensaje y enviala.",
                  "icono": "alerta",
                  "tono": "alerta"
                },
                {
                  "titulo": "Finalizados",
                  "x": "Los trámites listos. En ⋮ → **Ver conversación** podés visualizar y descargar el PDF del trámite.",
                  "icono": "check",
                  "tono": "ok"
                },
                {
                  "titulo": "Expedientes",
                  "x": "Solo los trámites que iniciaste y que tienen número de expediente.",
                  "icono": "documento"
                }
              ]
            },
            {
              "t": "info",
              "x": "Todos los movimientos de tu trámite se notifican por correo electrónico."
            }
          ]
        },
        {
          "id": "expediente-avk",
          "titulo": "Enviar documentación a un expediente",
          "claves": "expediente subir nuevo archivo documentos pendientes enviar documentos previsualizar descargar",
          "bloques": [
            {
              "t": "pasos",
              "x": [
                "En la pestaña **Expedientes**, abrí el menú de tres puntos ( ⋮ ) y seleccioná **Ingresar al expediente**. Ahí podés previsualizar, descargar o ver el detalle de los documentos incorporados.",
                "Hacé clic en [[Acciones → Subir nuevo archivo]] y adjuntá el documento, de ser posible en formato **PDF**.",
                "El archivo aparece en **Documentos pendientes**, donde podés previsualizarlo o eliminarlo.",
                "Hacé clic en **Enviar documentos** y confirmá la acción."
              ]
            },
            {
              "t": "p",
              "x": "Cuando el operador de la Administración ingrese al expediente, va a revisar los documentos enviados para incorporarlos."
            }
          ]
        },
        {
          "id": "video",
          "titulo": "Video",
          "claves": "video tutorial kit digital",
          "bloques": [
            {
              "t": "video",
              "titulo": "Cómo realizar una gestión en Atención Virtual",
              "url": "https://youtu.be/n0qxSRoAFaM"
            }
          ]
        }
      ],
      "grupo": "kit",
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
      "glosario": [],
      "tipo": "pagina",
      "etiqueta": "Kit Digital",
      "sinIndice": true,
      "alcance": {
        "etiqueta": "Antes de comenzar",
        "sub": "Hay algo que tenés que saber",
        "pregunta": "¿Desde qué lado necesitás conocer Atención Virtual?",
        "opciones": [
          {
            "modulo": "atencion-virtual-kit",
            "lista": [
              "Como **ciudadano/a**: iniciar y seguir tus gestiones en línea con la Provincia"
            ],
            "en": "Lo encontrás en",
            "chip": "Atención Virtual",
            "aqui": "Estás en el lugar correcto"
          },
          {
            "modulo": "atencion-virtual",
            "lista": [
              "Como **agente de la Administración Pública Provincial**: resolver desde TIMBÓ los trámites que inicia la ciudadanía"
            ],
            "en": "Lo encontrás en",
            "chip": "TIMBÓ Atención Virtual",
            "nota": "Próximamente."
          }
        ]
      }
    },
    {
      "slug": "firmador-digital",
      "icono": "✍️",
      "numero": 6,
      "estado": "activo",
      "tipo": "pagina",
      "etiqueta": "Kit Digital",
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
                  "x": "Es la de uso diario. En TIMBÓ firmás con tu usuario; fuera de TIMBÓ, con el Firmador Digital Web.",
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
          "titulo": "",
          "claves": "acceso ingresar firmador id ciudadana bandeja de documentos santafe.gob.ar/firma firmador digital web firmar",
          "bloques": [
            {
              "t": "info",
              "x": "Para acceder, ingresá a [www.santafe.gob.ar/firma](https://www.santafe.gob.ar/firma) e iniciá sesión con tu **ID Ciudadana**."
            }
          ],
          "suelta": true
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
          ],
          "suelta": true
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
      "problemas": [],
      "sinIndice": true,
      "sinTarjetaProblemas": true,
      "grupo": "kit"
    },
    {
      "slug": "app-mi-santa-fe",
      "icono": "📱",
      "nombre": "App Mi Santa Fe",
      "descripcion": "La aplicación que reúne documentos, trámites y servicios públicos en un solo lugar.",
      "estado": "activo",
      "secciones": [
        {
          "id": "que-es-app",
          "titulo": "¿Qué es Mi Santa Fe?",
          "claves": "app mi santa fe aplicacion celular documentos tramites servicios",
          "bloques": [
            {
              "t": "p",
              "x": "**Mi Santa Fe** es la aplicación de la Provincia que reúne documentos, trámites y servicios públicos en un solo lugar, desde tu celular."
            }
          ]
        },
        {
          "id": "empezar-app",
          "titulo": "Cómo empezar",
          "claves": "descargar play store app store iniciar sesion",
          "bloques": [
            {
              "t": "pasos",
              "x": [
                "Descargala desde **Play Store** o **App Store**.",
                "Iniciá sesión con tu usuario de **ID Ciudadana**."
              ]
            }
          ]
        },
        {
          "id": "gestiones-app",
          "titulo": "Gestiones frecuentes",
          "claves": "gestiones frecuentes documentos domicilio digital impuestos",
          "bloques": [
            {
              "t": "p",
              "x": "En la pantalla principal, la sección **Gestiones frecuentes** te da acceso rápido a:"
            },
            {
              "t": "lista",
              "x": [
                "Tus documentos.",
                "Tu Domicilio Digital.",
                "Impuestos.",
                "Gestiones Ciudadanas.",
                "Beneficios.",
                "Educación.",
                "Más aplicaciones."
              ]
            },
            {
              "t": "info",
              "x": "La aplicación sigue incorporando nuevas funcionalidades."
            }
          ]
        },
        {
          "id": "video",
          "titulo": "Video",
          "claves": "video tutorial kit digital",
          "bloques": [
            {
              "t": "video",
              "titulo": "Conocé la App Mi Santa Fe",
              "url": "https://www.youtube.com/shorts/voiH8BWmB5I"
            }
          ]
        }
      ],
      "grupo": "kit",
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
      "glosario": [],
      "tipo": "pagina",
      "etiqueta": "Kit Digital",
      "sinIndice": true
    },
    {
      "slug": "firmador-gestion",
      "icono": "📝",
      "nombre": "Firmar un documento",
      "descripcion": "Cargá un documento, firmalo o compartilo con otros firmantes y descargalo una vez firmado.",
      "secciones": [
        {
          "id": "inicio-gestion",
          "titulo": "Paso 1: Ingreso a la Bandeja de documentos",
          "claves": "bandeja de documentos firmador",
          "bloques": [
            {
              "t": "p",
              "x": "Una vez dentro de la plataforma, accedé a la **Bandeja de documentos**."
            },
            {
              "t": "imagen",
              "src": "assets/firmador-bandeja.webp",
              "alt": "Pantalla de inicio del Firmador Digital Web con la opción Bandeja de documentos",
              "x": "Pantalla de inicio: ingresá a **Bandeja de documentos**.",
              "ancho": "34rem"
            }
          ]
        },
        {
          "id": "carga",
          "titulo": "Paso 2: Carga de un documento nuevo",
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
                  "! **Importante:** el nombre del archivo debe tener solo letras y espacios, sin números ni caracteres especiales. Si no, después TIMBÓ no lo acepta."
                ]
              ]
            },
            {
              "t": "imagen",
              "src": "assets/firmador-carga-1.webp",
              "alt": "Ventana Nuevo archivo del Firmador Digital Web con el botón Subir",
              "x": "Hacé clic en **Nuevo** y subí el archivo PDF."
            },
            {
              "t": "pasos",
              "inicio": 3,
              "x": [
                "Seleccioná el tipo de documento.",
                "Completá su descripción.",
                "Presioná **Guardar**."
              ]
            },
            {
              "t": "imagen",
              "src": "assets/firmador-carga-2.webp",
              "alt": "Ventana Nuevo archivo con el tipo de documento y la descripción completos",
              "x": "Elegí el tipo de documento, completá la descripción y hacé clic en **Guardar**."
            }
          ]
        },
        {
          "id": "firma",
          "titulo": "Paso 3: Firma del documento",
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
                      "t": "p",
                      "x": "Ingresá al menú **Acciones** y seleccioná **Firma electrónica**."
                    },
                    {
                      "t": "imagen",
                      "src": "assets/firmador-firma-propia.webp",
                      "alt": "Menú Acciones con la opción Firma electrónica",
                      "x": "Menú **Acciones** → **Firma electrónica**."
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
                    },
                    {
                      "t": "info",
                      "x": "Cada firmante recibe una notificación de firma pendiente en el correo electrónico asociado a su ID Ciudadana. Se admiten hasta 17 firmantes por documento."
                    }
                  ],
                  "icono": "conjunta"
                }
              ]
            }
          ]
        },
        {
          "id": "descarga",
          "titulo": "Paso 4: Descarga del documento firmado",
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
            },
            {
              "t": "imagen",
              "src": "assets/firmador-descarga.webp",
              "alt": "Menú Acciones con la opción Ver y pantalla de descarga del documento firmado",
              "x": "Menú **Acciones** → **Ver**; desde ahí descargás el documento y ves la firma electrónica al final."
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
      "glosario": [],
      "sinIndice": true
    },
    {
      "slug": "firmador-validacion",
      "icono": "✅",
      "nombre": "Validar una firma",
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
      "glosario": [],
      "sinIndice": true
    },
    {
      "slug": "normativas",
      "icono": "⚖️",
      "numero": "",
      "estado": "activo",
      "tipo": "pagina",
      "etiqueta": "Material de consulta",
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
      "destacado": true,
      "grupo": "consulta"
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
      "descripcion": "Consultá los términos clave de TIMBÓ y del Kit Digital.",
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
          "Domicilio Digital",
          "Es un atributo vinculado inescindiblemente a la ID Ciudadana de una persona humana, que consiste en una bandeja de notificaciones electrónicas donde se reciben las notificaciones del Estado (Circular N.º 6/2026).",
          "Kit Digital"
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
      ],
      "grupo": "consulta"
    }
  ],
  "vigencia": "diciembre de 2026",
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
      ],
      [
        "No puedo previsualizar un PDF editable",
        "#/t/expediente-electronico/problemas/10"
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
        "07/12/2026",
        "Se incorporó el **Kit Digital**, la caja de herramientas digitales de la Provincia de Santa Fe."
      ],
      [
        "30/11/2026",
        "Se incorporó el módulo **TIMBÓ Compras**."
      ],
      [
        "30/11/2026",
        "Nueva guía: incorporar formularios PDF editables."
      ]
    ],
    "contacto": "Si tenés alguna consulta o sugerencia, estamos a disposición. Podés comunicarte con la **Dirección Provincial de Control de Procesos y Planificación Estratégica** del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano y Candela Tognotti.",
    "antesDeEmpezar": "**Recordá:** para gestionar en TIMBÓ necesitás **alta de usuario**, **oficina asignada** y **permisos**. Solicitalos a la Dirección Provincial de Control de Procesos y Planificación Estratégica del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano o Candela Tognotti."
  },
  "publica": true
};
