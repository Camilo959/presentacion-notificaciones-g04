/**
 * Contenido de la presentación. Fuente de verdad:
 *   ../notification-service/docs/presentacion-final/ (README, 01-guion-por-bloques, 02-demo-paso-a-paso,
 *   06-prompt-diapositivas §Contenido y §Capturas, 07-responsabilidades) y el código de ../notification-service.
 * Producción = `cf6b786` (origin/main). Si un guion cambia, sincronizar aquí; no inventar.
 *
 * La presentación va por tema y sin nombrar a los integrantes (1–9): solo el presentador en el pie.
 * Quién hizo qué se dice únicamente en la diapositiva 10.
 *
 * Texto enriquecido: `código` entre comillas invertidas y **negrita** entre dobles asteriscos.
 * Regla de datos: infraestructura sí; secretos nunca (ni X-Gateway-Secret, tokens, contraseñas,
 * llaves, .env ni correos personales).
 */

/** Proyecto del grupo en Taiga (diapositiva «Quién hizo qué»). */
export const TAIGA_URL = 'https://tree.taiga.io/project/cris341-grupo_04_notificaciones/backlog';

export type Tone = 'sage' | 'neutral' | 'alert';
export type Status = 'Corregido' | 'Corregidos' | 'En producción' | 'Mitigado' | 'Pendiente';
export type WorkType = 'Código' | 'Documentación' | 'Configuración';

export const statusTone: Record<Status, Tone> = {
  Corregido: 'sage',
  Corregidos: 'sage',
  'En producción': 'sage',
  Mitigado: 'neutral',
  Pendiente: 'neutral',
};

export interface Fact {
  label: string;
  value: string;
}

export interface Capture {
  /** Nombre del archivo en public/capturas/. */
  file: string;
  /** Pie de foto corto. */
  caption: string;
  /** Qué debe mostrar la captura (se ve en el placeholder mientras no exista). */
  shows: string;
  /** Captura con tema oscuro y más ancha que la casilla: se muestra entera sobre fondo oscuro. */
  dark?: boolean;
}

interface SlideBase {
  n: number;
  /** Bloque del guion, p. ej. "Bloque 2". */
  block: string;
  /** Etiqueta de sección: "02 — Infraestructura AWS". */
  section: string;
  presenter: string;
  /** Tiempo del bloque del guion. */
  time: string;
  title: string;
  /** Notas del orador: el guion del bloque, resumido. */
  notes: string[];
  /** Capturas de respaldo: solo se muestran en /leer. */
  backup?: Capture[];
}

export interface TitleSlide extends SlideBase {
  kind: 'title';
  product: string;
  subtitle: string;
  facts: Fact[];
}

export interface ContextNode {
  title: string;
  sub?: string;
}

export interface ContextSlide extends SlideBase {
  kind: 'context';
  flow: { heading: string; text: string }[];
  facts: Fact[];
  diagram: {
    producers: ContextNode[];
    sns: ContextNode;
    queue: ContextNode;
    service: ContextNode & { sub2: string };
    outputs: { gmail: ContextNode; topic: ContextNode; dlq: ContextNode; firestore: ContextNode };
    m2m: { edge: string; gateway: ContextNode; targets: ContextNode };
    inbound: { frontend: ContextNode; gateway: ContextNode; nginx: ContextNode; edge: string };
    /** Notas cortas bajo los productores. */
    notes: string[];
  };
}

/** Detalle técnico opcional bajo la captura de un tema. */
export type TopicDetail =
  | {
      kind: 'guarantees';
      label: string;
      items: { n: string; title: string; name: string; alert?: boolean }[];
      pipeline: { trigger: string; stages: string[] }[];
    }
  | {
      kind: 'envelopes';
      label: string;
      headers: [string, string];
      pairs: [string, string][];
    }
  | {
      kind: 'monitoring';
      rowsLabel: string;
      rows: string[];
      alertsLabel: string;
      alerts: { name: string; firing?: boolean }[];
    }
  | {
      kind: 'security';
      headers: [string, string, string];
      findings: { id: string; what: string; status: Status; resolution: string }[];
      chain: { title: string; detail?: string }[];
    };

export interface TopicSlide extends SlideBase {
  kind: 'topic';
  lead: string;
  /** Qué se hizo, en 2–3 puntos. */
  done: { text: string; type: WorkType }[];
  /** Un dato: cifra o resultado. */
  dato: { value: string; label: string };
  evidencia: string[];
  captura: Capture;
  detail?: TopicDetail;
}

export interface DemoSlide extends SlideBase {
  kind: 'demo';
  lead: string;
  path: string[];
  steps: { id: string; time: string; title: string; shows: string }[];
}

export interface WhoSlide extends SlideBase {
  kind: 'who';
  headers: [string, string];
  rows: { member: string; did: string }[];
  coordination: string;
}

export interface ClosingSlide extends SlideBase {
  kind: 'closing';
  infra: { label: string; region: string; items: string[] };
  status: { heading: string; chip: Status | 'Depende de otros'; items: string[] }[];
  finalLine: string;
}

export interface QuestionsSlide extends SlideBase {
  kind: 'questions';
  word: string;
  readLabel: string;
}

export type Slide = TitleSlide | ContextSlide | TopicSlide | DemoSlide | WhoSlide | ClosingSlide | QuestionsSlide;

export const deck = {
  title: 'FleetOps · Microservicio de Notificaciones · G04',
  description:
    'Presentación final del microservicio de Notificaciones de FleetOps (grupo G04, Desarrollo de Software 3).',
  readTitle: 'Modo lectura',
  ui: {
    nav: 'Diapositivas',
    prev: 'Diapositiva anterior',
    next: 'Diapositiva siguiente',
    progress: 'Progreso de la presentación',
    notes: 'Notas del orador',
    backup: 'Capturas de respaldo',
    readIntro:
      'Todas las diapositivas en orden, cada una con sus notas del orador (el guion del bloque, resumido). Las capturas de respaldo solo aparecen aquí.',
    present: 'Presentar desde aquí',
    backToDeck: 'Volver a la presentación',
    zoom: 'Ampliar captura',
    close: 'Cerrar',
    done: 'Qué se hizo',
    evidencia: 'Evidencia',
    taiga: 'Ver en Taiga ↗',
    newTab: '(se abre en una pestaña nueva)',
  },
};

/** Grafana y Prometheus: respaldo del bloque de monitoreo en /leer. */
const monitoringBackup: Capture[] = [
  {
    file: 'grafana-servicio.png',
    caption: 'Grafana · Servicio',
    shows: 'Fila Servicio: estado, memoria, ratio 5xx y latencia p50/p95.',
  },
  {
    file: 'grafana-notificaciones.png',
    caption: 'Grafana · Notificaciones',
    shows: 'Fila Notificaciones: eventos procesados por resultado y notificaciones creadas por evento.',
  },
  {
    file: 'grafana-cola-outbox.png',
    caption: 'Grafana · Cola y Outbox: mensaje más antiguo',
    shows: 'Fila Cola y Outbox: mensaje más antiguo (CloudWatch) y Outbox.',
  },
  {
    file: 'grafana-m2m.png',
    caption: 'Grafana · Enriquecimiento (M2M)',
    shows: 'Fila Enriquecimiento (M2M): Circuit Breaker de referencia, consultas HTTP, fallbacks y caché.',
  },
  {
    file: 'grafana-alertas.png',
    caption: 'Grafana · Alert rules: DLQ en Firing',
    shows: 'Alerting → Alert rules: las 10 reglas, con «DLQ con mensajes» en Firing.',
  },
  {
    file: 'prometheus-targets.png',
    caption: 'Prometheus · Target health: todo en UP',
    dark: true,
    shows: 'Prometheus → Status → Target health: notification-service, node y prometheus en UP.',
  },
];

export const slides: Slide[] = [
  {
    n: 1,
    kind: 'title',
    block: 'Bloque 0',
    section: '00 — Apertura',
    presenter: 'Cristian',
    time: '1:30',
    title: 'Microservicio de Notificaciones',
    product: 'FleetOps',
    subtitle: 'Grupo G04 · Desarrollo de Software 3 · Presentación final',
    facts: [
      { label: 'Duración', value: '15 min' },
      { label: 'Demo', value: 'En producción, AWS' },
    ],
    notes: [
      'Buenas. Somos el grupo 04 de FleetOps. En una flota pasan cosas que alguien tiene que saber ya: un incidente grave, una licencia que vence, un mantenimiento atrasado, un consumo raro de combustible.',
      'Esos eventos nacen en otros microservicios; el nuestro los convierte en alertas y correos para la persona correcta, sin perder ninguno y sin duplicarlos.',
    ],
  },
  {
    n: 2,
    kind: 'context',
    block: 'Bloque 0',
    section: '00 — Contexto',
    presenter: 'Cristian',
    time: '1:30',
    title: 'Qué hace y con quién habla',
    flow: [
      { heading: 'Entra', text: 'Eventos de 6 grupos por SQS' },
      { heading: 'Decide', text: 'Severidad y a quién avisar; placa y conductor por M2M' },
      { heading: 'Sale', text: 'Correo por Gmail, eventos a SNS y API de alertas' },
    ],
    facts: [
      { label: 'EC2', value: '3.136.91.254 · us-east-2' },
      { label: 'Origen HTTPS', value: 'fleetops-notifications.duckdns.org' },
      { label: 'API Gateway', value: 'pszxfbn1l0.execute-api.us-east-1.amazonaws.com' },
      { label: 'Cuenta AWS', value: '020882464612' },
    ],
    diagram: {
      producers: [
        { title: 'G5', sub: 'Incidentes' },
        { title: 'G2', sub: 'Asignaciones' },
        { title: 'G1', sub: 'Documentación' },
        { title: 'G3', sub: 'Mantenimiento' },
        { title: 'G8', sub: 'Combustible' },
        { title: 'G9', sub: 'Conductores' },
      ],
      sns: { title: 'SNS', sub: 'topics de cada grupo' },
      queue: { title: 'notifications_queue', sub: 'SQS estándar' },
      service: { title: 'Notification Service', sub: 'Node.js · hexagonal', sub2: 'EC2 · Docker' },
      outputs: {
        gmail: { title: 'Gmail SMTP', sub: 'correo al destinatario' },
        topic: { title: 'fleetops_notification_events', sub: 'SNS propio → Reportes' },
        dlq: { title: 'notifications_dlq', sub: 'mensajes mal formados' },
        firestore: { title: 'Firestore', sub: 'fleetops-notificaciones' },
      },
      m2m: {
        edge: 'GET + token M2M (Cognito)',
        gateway: { title: 'API Gateway', sub: 'solo lectura · caché' },
        targets: { title: 'G7 · G2 · G9', sub: 'placa · vehículo · conductor' },
      },
      inbound: {
        frontend: { title: 'Frontend' },
        gateway: { title: 'API Gateway + Cognito' },
        nginx: { title: 'Nginx TLS' },
        edge: 'API REST',
      },
      notes: [
        'Entrada: nuestro sobre de eventos y CloudEvents 1.0 (lo usa Mantenimiento, G3)',
        'Con los eventos de G9 guardamos el nombre del conductor: el aviso no muestra un UUID',
      ],
    },
    notes: [
      'Recibimos de seis grupos por una cola SQS. Decidimos la severidad y a quién avisar. Enviamos el correo, publicamos nuestros propios eventos y dejamos consultar y reconocer las alertas por una API protegida. Todo corre en AWS.',
      'Les mostramos cómo está construido, lo verán funcionando en producción con correos reales, y al final les contamos quién hizo qué.',
      'Transición: "Empecemos por la base: la documentación y los datos."',
    ],
  },
  {
    n: 3,
    kind: 'topic',
    block: 'Bloque 1',
    section: '01 — Datos',
    presenter: 'Cristian',
    time: '1:00',
    title: 'Documentación y modelo de datos',
    lead: 'Primero se definió cómo guardar y consultar los datos; de ahí salen las reglas y los índices.',
    done: [
      { text: 'El servicio documentado en el DAS y en la documentación de arquitectura', type: 'Documentación' },
      { text: 'El modelo de datos en Firestore: colecciones y consultas', type: 'Documentación' },
      { text: 'Reglas de seguridad e índices de Firestore', type: 'Configuración' },
    ],
    dato: { value: '9 índices', label: 'compuestos sobre alertas, notificaciones, eventos procesados, outbox, directorio y catálogos' },
    evidencia: ['DAS V1.6', '`firestore.rules`', '`firestore.indexes.json`', 'Firebase · `fleetops-notificaciones`'],
    captura: {
      file: 'firebase-modelo.png',
      caption: 'Firestore: colecciones e índices',
      shows: 'Consola de Firebase del proyecto fleetops-notificaciones: colecciones o índices compuestos.',
    },
    notes: [
      'Qué se hizo: el servicio está documentado en el DAS y en la documentación de arquitectura. Los datos viven en Firestore; antes de crear reglas e índices se definió cómo se iban a guardar y consultar, y de ahí salen las reglas de seguridad y los índices.',
      'Un dato: Firestore guarda alertas, notificaciones, eventos procesados, outbox, directorio de destinatarios y los catálogos de vehículos y conductores, con 9 índices compuestos.',
      'Transición: "Todo esto corre sobre AWS."',
    ],
  },
  {
    n: 4,
    kind: 'topic',
    block: 'Bloque 2',
    section: '02 — Infraestructura AWS',
    presenter: 'Jhon',
    time: '1:10',
    title: 'Infraestructura AWS',
    lead: 'Una cola para seis productores, un topic propio y una EC2 sin llaves.',
    done: [
      { text: 'SQS `notifications_queue` con su DLQ `notifications_dlq` (estándar, us-east-2)', type: 'Configuración' },
      { text: 'SNS `fleetops_notification_events` y la política de la cola que admite a los seis productores', type: 'Configuración' },
      { text: 'El rol IAM y la EC2 donde corre el servicio', type: 'Configuración' },
    ],
    dato: { value: '6 cuentas', label: 'de AWS distintas envían a la cola (G1, G2, G3, G5, G8 y G9); la EC2 usa un rol con solo lo que necesita' },
    evidencia: ['Consola: SQS, SNS, suscripciones, IAM', '`deploy/aws/`', '`conexiones-productores.md`'],
    captura: {
      file: 'aws-consola.png',
      caption: 'AWS: SQS, SNS y suscripciones',
      shows: 'Consola de AWS: la cola y la DLQ, el topic SNS y las suscripciones de los productores.',
    },
    notes: [
      'Qué se hizo: la cola SQS notifications_queue con su DLQ, el topic SNS fleetops_notification_events, la política de la cola que admite a los seis productores, el rol IAM y la EC2 donde corre el servicio.',
      'Evidencia: la consola de AWS, en captura (no en vivo).',
      'Un dato: la cola recibe de seis cuentas de AWS distintas (G1, G2, G3, G5, G8 y G9), y la EC2 no usa llaves: tiene un rol con solo los permisos que necesita.',
      'Transición: "Sobre esa infraestructura corre el microservicio."',
    ],
  },
  {
    n: 5,
    kind: 'topic',
    block: 'Bloque 3',
    section: '03 — Arquitectura',
    presenter: 'Camilo',
    time: '1:20',
    title: 'Arquitectura del microservicio',
    lead: 'Hexagonal: el dominio no conoce AWS ni Firestore.',
    done: [
      { text: 'Node.js hexagonal: consumidor de la cola, despacho de correo y API', type: 'Código' },
      { text: 'CI/CD que despliega en la EC2 y hace rollback solo si falla', type: 'Código' },
      { text: 'M2M: placa a Vehículos (G7); correo y nombre a Conductores (G9)', type: 'Código' },
    ],
    dato: { value: '+20 PR', label: 'cada uno pasa lint, pruebas (90 % de cobertura objetivo) y SonarCloud' },
    evidencia: ['PR en GitHub', 'Actions: CD en verde (`cf6b786`)', 'ADR-001 y ADR-002'],
    captura: {
      file: 'github-actions.png',
      caption: 'GitHub: el repositorio y el merge del PR #37',
      shows: 'Lista de PR en GitHub o GitHub Actions con el CD en verde.',
    },
    detail: {
      kind: 'guarantees',
      label: 'Tres garantías',
      items: [
        { n: '01', title: 'Sin duplicados', name: 'processed_events' },
        { n: '02', title: 'Sin perder eventos', name: 'Outbox' },
        { n: '03', title: 'Fallos controlados', name: 'DLQ + Circuit Breaker', alert: true },
      ],
      pipeline: [
        { trigger: 'PR → develop', stages: ['lint', 'OpenAPI', 'pruebas', 'integración SQS/SNS', 'SonarCloud'] },
        { trigger: 'push → main', stages: ['imagen Docker', 'EC2 por SSH', 'smoke', 'rollback'] },
      ],
    },
    notes: [
      'Qué se hizo: un servicio en Node.js con arquitectura hexagonal: el dominio no conoce AWS ni Firestore. Tiene el consumidor de la cola, el despacho de correo, la API y un pipeline de CI/CD que despliega en la EC2 y hace rollback solo si falla. Consulta con token máquina a máquina la placa a Vehículos y el correo y el nombre a Conductores.',
      'Tres garantías: sin duplicados, porque se guarda cada event_id procesado; sin perder eventos, gracias al patrón Outbox; y fallos controlados, con DLQ, reintentos y Circuit Breaker. Las van a ver en la demo.',
      'Un dato: más de 20 PR; cada uno pasa lint, pruebas con 90 % de cobertura objetivo y SonarCloud.',
      'Transición: "Mantenimiento publica en otro formato; así se resolvió."',
    ],
  },
  {
    n: 6,
    kind: 'topic',
    block: 'Bloque 4',
    section: '04 — CloudEvents',
    presenter: 'Esteban',
    time: '1:00',
    title: 'CloudEvents y mantenimiento preventivo',
    lead: 'La entrada entiende dos formatos y los normaliza al mismo sobre.',
    done: [
      { text: 'La entrada acepta CloudEvents 1.0 además del sobre propio', type: 'Código' },
      { text: 'Handler y plantilla del mantenimiento preventivo de G3, con pruebas', type: 'Código' },
    ],
    dato: { value: 'DLQ → aviso', label: 'los eventos de G3 iban a la DLQ como sobre inválido; ahora avisan al administrador y al técnico' },
    evidencia: ['PR #33 (`7594530`)', 'PR #35 (`b7cd339`)', '`event-envelope.test.js`'],
    captura: {
      file: 'github-cloudevents.png',
      caption: 'GitHub: PR #33 y #35',
      shows: 'PR #33 (CloudEvents) o PR #35 (handler y plantilla del mantenimiento preventivo).',
    },
    detail: {
      kind: 'envelopes',
      label: 'Mismo evento, dos sobres',
      headers: ['Sobre propio', 'CloudEvents 1.0'],
      pairs: [
        ['event_id', 'id'],
        ['event_type', 'type'],
        ['occurred_at', 'time'],
        ['source', 'source'],
        ['version', 'specversion'],
        ['data', 'data'],
      ],
    },
    notes: [
      'Qué se hizo: la entrada acepta el estándar CloudEvents 1.0 además del sobre propio, y hay un handler con su plantilla para el evento de mantenimiento preventivo de G3 (com.fleetops.mantenimiento.preventivo.requerido), con sus pruebas.',
      'Un dato: antes, los eventos de G3 llegaban a la DLQ como sobre inválido; ahora se procesan y generan el aviso al administrador y al técnico.',
      'Transición: "Para saber que todo esto funciona hay que vigilarlo."',
    ],
  },
  {
    n: 7,
    kind: 'topic',
    block: 'Bloque 5',
    section: '05 — Monitoreo',
    presenter: 'Andres',
    time: '1:10',
    title: 'Monitoreo',
    lead: 'Prometheus, Grafana y node_exporter en la EC2; solo por túnel SSH.',
    done: [
      { text: 'Stack probado en local con Docker Compose; reglas validadas con `promtool`', type: 'Configuración' },
      { text: 'Desplegado en la EC2, sin exponer nada a internet: acceso por túnel SSH', type: 'Configuración' },
      { text: 'Alertas llevadas a Firing a propósito para comprobar que se recuperan', type: 'Documentación' },
    ],
    dato: { value: '14 de 14', label: 'verificaciones de verify.sh; los datos persisten tras reiniciar' },
    evidencia: ['`verify.sh`', '`monitoring/ACCESO.md`', 'Plan de monitoreo'],
    captura: {
      file: 'monitoreo-verify.png',
      caption: 'verify.sh 14/14 o una alerta Firing → Normal',
      shows: 'verify.sh con 14/14 o una alerta que pasa de Firing a Normal.',
    },
    detail: {
      kind: 'monitoring',
      rowsLabel: 'Dashboard · 6 filas',
      rows: ['Servicio', 'Notificaciones', 'Cola y Outbox', 'Circuit Breaker', 'Enriquecimiento (M2M)', 'Host (EC2)'],
      alertsLabel: '10 alertas',
      alerts: [
        { name: 'Servicio caído' },
        { name: 'Errores 5xx altos' },
        { name: 'Latencia p95 alta' },
        { name: 'DLQ con mensajes', firing: true },
        { name: 'Outbox pendiente alto' },
        { name: 'Breaker de correo abierto' },
        { name: 'Breaker de referencia abierto' },
        { name: 'Fallbacks M2M altos' },
        { name: 'Cola acumulada' },
        { name: 'Disco bajo en la EC2' },
      ],
    },
    backup: monitoringBackup,
    notes: [
      'Qué se hizo: Prometheus, Grafana y node_exporter en la EC2, probados antes en local con Docker Compose y con las reglas validadas por promtool. Solo se accede por túnel SSH: nada de esto está expuesto a internet. Las alertas se llevaron a Firing a propósito para comprobar que se recuperan.',
      'Evidencia: capturas de Grafana (respaldo en /leer), verify.sh 14/14 y una alerta en Firing que vuelve a Normal.',
      'Un dato: el dashboard tiene seis filas (servicio, notificaciones, cola y outbox, Circuit Breaker, enriquecimiento M2M y host) y hay 10 alertas; verify.sh pasa 14 de 14 verificaciones y los datos persisten tras reiniciar.',
      'Requisito: la fila M2M y las 10 alertas solo aparecen si monitoring/ se copió a /opt/fleetops-monitoring en la EC2. Si no, decir "cinco filas y 8 alertas".',
      'Transición: "Y así se protegió."',
    ],
  },
  {
    n: 8,
    kind: 'topic',
    block: 'Bloque 6',
    section: '06 — Seguridad',
    presenter: 'Kevin',
    time: '1:10',
    title: 'Seguridad y CloudWatch',
    lead: 'ZAP dio cero fallas; Strix, un agente de IA, encontró dos problemas reales.',
    done: [
      { text: 'Rechazo de `recipient_email`, errores 400/413/415 bien clasificados y costo del listado', type: 'Código' },
      { text: 'Nginx endurecido: oculta métricas y versión, y agrega HSTS', type: 'Configuración' },
      { text: 'Edad del mensaje más antiguo de la cola, leída desde CloudWatch', type: 'Código' },
    ],
    dato: { value: '0 fallas', label: 'desde fuera, tras repetir todas las pruebas' },
    evidencia: ['Informe F9', 'Commits F7/F8', 'Panel «Mensaje más antiguo»'],
    captura: {
      file: 'seguridad-hallazgos.png',
      caption: 'Hallazgos ZAP/Strix y su verificación',
      shows: 'La tabla del informe F9 o los commits F7/F8 en GitHub.',
    },
    detail: {
      kind: 'security',
      headers: ['Hallazgo', 'Estado', 'Cómo quedó'],
      findings: [
        { id: 'STRIX‑02', what: 'Elegir el correo destino', status: 'Corregido', resolution: 'Responde `400`' },
        { id: 'STRIX‑01', what: 'Sin autorización por objeto', status: 'Mitigado', resolution: 'Solo por Gateway + Nginx' },
        { id: 'F8‑01 a F8‑03', what: 'Nginx', status: 'Corregidos', resolution: '0 fallas desde fuera' },
      ],
      chain: [
        { title: 'Internet' },
        { title: 'API Gateway', detail: 'Cognito' },
        { title: 'Nginx TLS', detail: '`X-Gateway-Secret`' },
        { title: 'Contenedor', detail: '`127.0.0.1:3000`' },
      ],
    },
    backup: [
      {
        file: 'grafana-cola-outbox.png',
        caption: 'Grafana · Mensaje más antiguo (CloudWatch)',
        shows: 'Panel «Mensaje más antiguo» con la edad leída desde CloudWatch.',
      },
    ],
    notes: [
      'Qué se hizo: ZAP dio cero fallas; Strix, un agente de IA, encontró dos problemas reales. Se corrigió que alguien pudiera elegir el correo destino, que ahora responde 400, los errores mal clasificados y el costo del listado. Nginx se endureció: oculta métricas y versión, y agrega HSTS.',
      'La autorización por objeto depende del Gateway, así que quedó mitigada con la cadena de defensa. Además, la edad del mensaje más antiguo de la cola se lee desde CloudWatch.',
      'Un dato: se repitieron todas las pruebas: lo corregido ya no se reproduce, y desde fuera el servicio no tiene ninguna falla.',
      'Transición: "Ahora sí: todo esto funcionando en producción."',
    ],
  },
  {
    n: 9,
    kind: 'demo',
    block: 'Bloque 7',
    section: '07 — Demo',
    presenter: 'Camilo',
    time: '5:30',
    title: 'Demo en producción',
    lead: 'Todo real, nada simulado. Lo único que hacemos nosotros es poner los 5 eventos en la cola, por el mismo camino que usan los productores.',
    path: [
      'notifications_queue · us-east-2',
      'EC2',
      'Firestore fleetops-notificaciones',
      'G7 · G9 · G2 por M2M',
      'Gmail',
      'SNS fleetops_notification_events',
    ],
    steps: [
      { id: 'D1', time: '0:20', title: 'Producción en vivo', shows: 'Log de la EC2, Firestore real y buzón de Gmail' },
      { id: 'D2', time: '1:50', title: 'Los 5 eventos y los correos reales', shows: 'Correos en Gmail con la placa y el nombre del conductor' },
      { id: 'D3', time: '0:50', title: 'Lo que quedó en Firestore', shows: '`notifications`, `outbox_events`, `processed_events`, `vehicle_catalog`' },
      { id: 'D4', time: '1:00', title: 'Consultar y reconocer por el API Gateway', shows: 'Token de Cognito, reconocimiento idempotente, `401` sin token' },
      { id: 'D5', time: '1:10', title: 'Duplicado y mensaje malo', shows: 'Mismo `event_id`, sin segundo correo; sobre inválido a la DLQ' },
      { id: 'D6', time: '0:20', title: 'Recapitulación', shows: 'Una frase' },
    ],
    backup: [
      {
        file: 'correo-incidente.png',
        caption: 'Respaldo: correo del incidente grave con la placa en el asunto',
        shows: 'Correo del incidente grave en el buzón del equipo, con la placa en el asunto. Sin correos de terceros.',
      },
      {
        file: 'firestore-notifications.png',
        caption: 'Respaldo: el incidente en `notifications`',
        shows: 'Documento del incidente en notifications: severity CRITICAL, delivery_status SENT y subject con la placa.',
      },
    ],
    notes: [
      'Camilo comparte su pantalla y narra toda la demo: ventanas A (log de la EC2), B (comandos), C (Gmail) y D (Firestore).',
      'D1 (0:20): "Esto no es local. El log del contenedor en la EC2, el Firestore real y el buzón del administrador."',
      'D2 (1:50): cinco eventos, uno por cada grupo. La EC2 los procesa; llegan los correos. Abrir el del incidente: el asunto dice la placa (el evento solo traía un UUID; se pidió a G7 con token M2M) y en el cuerpo aparece el nombre del conductor, guardado a partir de los eventos de G9. Si un correo tarda, pasar a D3 y volver al buzón.',
      'D3 (0:50): notifications (CRITICAL, SENT, recipient_email, subject con placa), outbox_events en PUBLISHED, processed_events y vehicle_catalog.',
      'D4 (1:00): alertas críticas pendientes por el API Gateway, reconocimiento dos veces sin error (idempotente) y 401 sin token.',
      'D5 (1:10): mismo event_id → result=duplicate, sin correo nuevo. Sobre inválido → DLQ con INVALID_ENVELOPE.',
      'D6 (0:20): recapitular en una frase. Transición: "Para cerrar, quién hizo qué."',
      'Si la demo va atrasada más de 1 min: saltar D5 y decir "la DLQ ya la vieron en Grafana". Si un paso falla dos veces: "pasamos al respaldo".',
    ],
  },
  {
    n: 10,
    kind: 'who',
    block: 'Bloque 8',
    section: '08 — Quién hizo qué',
    presenter: 'Cristian',
    time: '1:00',
    title: '6 integrantes · 9 responsabilidades',
    headers: ['Integrante', 'Qué hizo'],
    rows: [
      { member: 'Camilo', did: 'Arquetipo del microservicio: arquitectura, cola y despacho, API, CI/CD, M2M y la demo' },
      { member: 'Cristian', did: 'Documentación (DAS y arquitectura) y modelo de datos en Firestore: reglas e índices' },
      { member: 'Jhon', did: 'AWS: colas, topics, IAM y EC2' },
      { member: 'Esteban', did: 'CloudEvents en la entrada y evento de mantenimiento preventivo' },
      { member: 'Andres', did: 'Monitoreo y su validación: pruebas, `verify.sh`, alertas y evidencias; coordinó con Kevin las correcciones de seguridad' },
      { member: 'Kevin', did: 'Correcciones de seguridad Strix/ZAP, endurecimiento de Nginx y métrica de CloudWatch; stack de monitoreo con Andres' },
    ],
    coordination: 'Coordinación por WhatsApp · tareas en Taiga',
    notes: [
      'Seis personas, nueve responsabilidades. Leer la tabla, una línea por integrante.',
      'Nos coordinamos por WhatsApp y llevamos las tareas en Taiga.',
      'La tabla de quién hizo qué nunca se recorta.',
    ],
  },
  {
    n: 11,
    kind: 'closing',
    block: 'Bloque 8',
    section: '08 — Cierre',
    presenter: 'Cristian',
    time: '1:00',
    title: 'Estado',
    infra: {
      label: 'Producción',
      region: 'AWS us‑east‑2',
      items: [
        'SQS `notifications_queue` + `notifications_dlq`',
        'SNS `fleetops_notification_events`',
        'EC2 + Nginx TLS',
        'Firestore',
        'API Gateway + Cognito (us-east-1)',
      ],
    },
    status: [
      {
        heading: 'Hoy',
        chip: 'En producción',
        items: ['Todo lo que vieron en la demo', 'Monitoreo, seguridad y CI/CD', 'M2M · nombre del conductor · CloudEvents'],
      },
      {
        heading: 'En camino',
        chip: 'Pendiente',
        items: ['Filter policies con los productores', 'Lista de orígenes permitidos (allowlist de `source`)'],
      },
      {
        heading: 'Fuera de nuestro alcance',
        chip: 'Depende de otros',
        items: ['Contratos y pruebas con los seis productores', 'Autorización por objeto en el API Gateway'],
      },
    ],
    finalLine: 'Gracias.',
    notes: [
      'Hoy en producción: todo lo que vieron, con monitoreo, seguridad y CI/CD.',
      'En camino: las filter policies y la lista de orígenes permitidos.',
      'Depende de otros: contratos con los seis productores y la autorización por objeto en el Gateway.',
      'Un servicio que no pierde eventos, no duplica avisos y se puede vigilar. Gracias.',
    ],
  },
  {
    n: 12,
    kind: 'questions',
    block: 'Preguntas',
    section: '09 — Preguntas',
    presenter: 'Equipo',
    time: 'fuera de los 15 min',
    title: 'Preguntas',
    word: 'Preguntas',
    readLabel: 'Todas las diapositivas con sus notas',
    notes: [
      'Las preguntas van fuera de los 15 minutos.',
      'Respuestas cortas en 04-preguntas-probables.md del repositorio del servicio.',
    ],
  },
];

export const total = slides.length;

export const pad = (n: number) => String(n).padStart(2, '0');
