/**
 * Contenido de la presentación. Fuente de verdad:
 *   ../notification-service/docs/presentacion-final/ (README, 01-guion-por-bloques, 02-demo-paso-a-paso,
 *   06-prompt-diapositivas §Contenido y 07-responsabilidades) y el código de ../notification-service.
 * Producción = `cf6b786` (main). Si un guion cambia, sincronizar aquí; no inventar.
 *
 * La presentación se organiza por integrante: contexto breve, un bloque por integrante, demo y cierre.
 *
 * Texto enriquecido: `código` entre comillas invertidas y **negrita** entre dobles asteriscos.
 * Regla de datos: infraestructura sí; secretos nunca (ni X-Gateway-Secret, tokens, contraseñas,
 * llaves, .env ni correos personales).
 */

/** Tablero de Taiga del grupo. Si un integrante tiene un enlace filtrado propio, va en su campo `taiga`. */
export const TAIGA_URL = 'https://tree.taiga.io/project/cris341-grupo_04_notificaciones/backlog';

export type Tone = 'sage' | 'neutral' | 'alert';
export type Status = 'Corregido' | 'Corregidos' | 'En producción' | 'Mitigado' | 'Pendiente';
export type ContributionType = 'Código' | 'Documentación' | 'Configuración';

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
  /** Etiqueta de sección: "02 — Jhon". */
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
  teamLabel: string;
  team: { id: string; part: string }[];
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

export interface TeamSlide extends SlideBase {
  kind: 'team';
  headers: [string, string, string, string];
  rows: { n: number; responsibility: string; members: string; type: string }[];
  aside: string;
}

/** Detalle técnico opcional bajo la captura de un integrante. */
export type MemberDetail =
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

export interface MemberSlide extends SlideBase {
  kind: 'member';
  name: string;
  role: string;
  meToco: string;
  aportes: { text: string; type: ContributionType }[];
  dato: { value: string; label: string };
  evidencia: string[];
  /** Enlace a Taiga del integrante; si falta, se usa TAIGA_URL. */
  taiga?: string;
  captura: Capture;
  detail?: MemberDetail;
}

export interface DemoSlide extends SlideBase {
  kind: 'demo';
  lead: string;
  path: string[];
  steps: { id: string; who: string; time: string; title: string; shows: string }[];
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

export type Slide =
  | TitleSlide
  | ContextSlide
  | TeamSlide
  | MemberSlide
  | DemoSlide
  | ClosingSlide
  | QuestionsSlide;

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
    meToco: 'Qué me tocó',
    hice: 'Qué hice',
    evidencia: 'Evidencia',
    taiga: 'Ver en Taiga ↗',
    newTab: '(se abre en una pestaña nueva)',
  },
};

/** Grafana y Prometheus: respaldo del bloque de Andres en /leer. */
const monitoringBackup: Capture[] = [
  {
    file: 'grafana-servicio.png',
    caption: 'Grafana · Servicio',
    shows: 'Fila Servicio: estado, memoria, ratio 5xx y latencia p50/p95.',
  },
  {
    file: 'grafana-notificaciones.png',
    caption: 'Grafana · Notificaciones, con `DUPLICATE`',
    shows: 'Fila Notificaciones: creadas por tipo y severidad, envíos de correo y eventos por resultado, con el pico del ensayo.',
  },
  {
    file: 'grafana-cola-outbox.png',
    caption: 'Grafana · Cola y Outbox: DLQ en 1',
    shows: 'Fila Cola y Outbox: profundidad de cola y DLQ (DLQ en 1) y Outbox.',
  },
  {
    file: 'grafana-m2m.png',
    caption: 'Grafana · Enriquecimiento (M2M)',
    shows: 'Fila Enriquecimiento (M2M): consultas a G7/G2/G9, caché, origen del correo y breakers de referencia cerrados.',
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
    teamLabel: 'Equipo',
    team: [
      { id: 'Cristian', part: 'Documentación y base de datos' },
      { id: 'Jhon', part: 'Infraestructura AWS' },
      { id: 'Camilo', part: 'Arquetipo y demo' },
      { id: 'Esteban', part: 'CloudEvents' },
      { id: 'Andres', part: 'Monitoreo' },
      { id: 'Kevin', part: 'Seguridad y CloudWatch' },
    ],
    facts: [
      { label: 'Duración', value: '15 min' },
      { label: 'Demo', value: 'En producción, AWS' },
    ],
    notes: [
      'Somos el grupo 04 de FleetOps. En una flota pasan cosas que alguien tiene que saber ya: un incidente grave, una licencia que vence, un mantenimiento atrasado, un consumo raro de combustible.',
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
      'Primero les contamos qué hizo cada uno de nosotros y al final lo verán funcionando en producción, con correos reales.',
    ],
  },
  {
    n: 3,
    kind: 'team',
    block: 'Bloque 0',
    section: '00 — Equipo',
    presenter: 'Cristian',
    time: '1:30',
    title: '6 integrantes · 9 responsabilidades',
    headers: ['#', 'Responsabilidad', 'Integrante', 'Tipo de aporte'],
    rows: [
      { n: 1, responsibility: 'Arquetipo del microservicio', members: 'Camilo', type: 'Código, CI/CD, documentación técnica' },
      { n: 2, responsibility: 'Documentación', members: 'Cristian', type: 'Documentación' },
      { n: 3, responsibility: 'Base de datos', members: 'Cristian', type: 'Configuración (Firebase/Firestore)' },
      { n: 4, responsibility: 'Configuración de AWS', members: 'Jhon', type: 'Configuración (SQS, SNS, IAM, EC2)' },
      { n: 5, responsibility: 'CloudEvents + evento de mantenimiento preventivo', members: 'Esteban', type: 'Código' },
      { n: 6, responsibility: 'Stack de monitoreo', members: 'Kevin y Andres', type: 'Código y configuración' },
      { n: 7, responsibility: 'Correcciones de seguridad Strix/ZAP', members: 'Kevin y Andres', type: 'Código y configuración (Nginx)' },
      { n: 8, responsibility: 'Edad del mensaje más antiguo desde CloudWatch', members: 'Kevin y Andres', type: 'Código y configuración (IAM)' },
      { n: 9, responsibility: 'Validación y evidencias del monitoreo', members: 'Andres y Kevin', type: 'Pruebas, verificación y evidencias' },
    ],
    aside: 'No todo el aporte se ve en el código: parte fue documentación y configuración, y se evidencia en Taiga, las consolas y los documentos.',
    notes: [
      'Seis integrantes y nueve responsabilidades; cuatro de ellas las compartieron Kevin y Andres.',
      'No todo el aporte se ve en el código: parte del trabajo fue documentación, definición y configuración de herramientas, y se evidencia con Taiga, las consolas y los documentos.',
      'Transición: "Empiezo por mi parte."',
    ],
  },
  {
    n: 4,
    kind: 'member',
    block: 'Bloque 1',
    section: '01 — Cristian',
    presenter: 'Cristian',
    time: '1:00',
    title: 'Cristian',
    name: 'Cristian',
    role: 'Documentación y base de datos',
    meToco: 'La documentación y la base de datos.',
    aportes: [
      { text: 'Documentación del servicio: el DAS, la arquitectura y los entregables', type: 'Documentación' },
      { text: 'Firestore: reglas de seguridad e índices', type: 'Configuración' },
      { text: 'La planeación del modelo de datos que los sustenta', type: 'Documentación' },
    ],
    dato: { value: '9 índices', label: 'compuestos en Firestore, sobre alertas, notificaciones, outbox, directorio y catálogos' },
    evidencia: ['PR #34 (`a50b6bf`)', 'DAS V1.6', '`firestore.rules` y `firestore.indexes.json`', 'Firebase · `fleetops-notificaciones`'],
    captura: {
      file: 'firebase-cristian.png',
      caption: 'Firestore: colecciones e índices',
      shows: 'Consola de Firebase del proyecto fleetops-notificaciones: colecciones o índices (o el DAS).',
    },
    notes: [
      'Me tocó la documentación y la base de datos.',
      'Hice la documentación del servicio: el DAS, la arquitectura y los entregables. En Firestore, las reglas de seguridad y los índices; para definirlos primero había que tener claro cómo se iban a guardar y consultar los datos, así que esa parte del modelo también pasó por aquí.',
      'Evidencia: Taiga, el DAS y Firestore.',
      'Un dato: Firestore guarda alertas, notificaciones, eventos procesados, outbox, directorio de destinatarios y los catálogos de vehículos y conductores, con 9 índices compuestos.',
      'Transición: "La infraestructura en AWS la configuró Jhon."',
    ],
  },
  {
    n: 5,
    kind: 'member',
    block: 'Bloque 2',
    section: '02 — Jhon',
    presenter: 'Jhon',
    time: '1:10',
    title: 'Jhon',
    name: 'Jhon',
    role: 'Infraestructura AWS',
    meToco: 'Todo lo de AWS.',
    aportes: [
      { text: 'SQS `notifications_queue` y `notifications_dlq` (estándar, us-east-2)', type: 'Configuración' },
      { text: 'SNS `fleetops_notification_events` y la política de la cola con los seis productores', type: 'Configuración' },
      { text: 'El rol IAM y la EC2 donde corre el servicio', type: 'Configuración' },
    ],
    dato: { value: '6 cuentas', label: 'de AWS distintas envían a la cola; la EC2 no usa llaves, tiene un rol con lo justo' },
    evidencia: ['Consola de AWS: SQS, SNS, suscripciones, IAM', '`deploy/aws/`', '`conexiones-productores.md`'],
    captura: {
      file: 'aws-jhon.png',
      caption: 'AWS: SQS y SNS con las suscripciones',
      shows: 'Consola de AWS: la cola y la DLQ, el topic SNS y las suscripciones de los productores.',
    },
    notes: [
      'Me tocó todo lo de AWS.',
      'Hice la cola SQS notifications_queue y su DLQ, nuestro topic SNS fleetops_notification_events, la política de la cola que admite a los seis productores, el rol IAM y la EC2 donde corre el servicio.',
      'Evidencia: Taiga y la consola (captura, no en vivo).',
      'Un dato: la cola recibe de seis cuentas de AWS distintas, y la EC2 no usa llaves: tiene un rol con solo los permisos que necesita.',
      'Transición: "Sobre esa infraestructura corre el arquetipo, que es lo de Camilo."',
    ],
  },
  {
    n: 6,
    kind: 'member',
    block: 'Bloque 3',
    section: '03 — Camilo',
    presenter: 'Camilo',
    time: '1:20',
    title: 'Camilo',
    name: 'Camilo',
    role: 'Arquetipo del microservicio',
    meToco: 'El arquetipo: el microservicio en sí.',
    aportes: [
      { text: 'Node.js hexagonal: consumidor de la cola, despacho de correo y API', type: 'Código' },
      { text: 'CI/CD a la EC2 con rollback; migración a SQS estándar', type: 'Código' },
      { text: 'Enriquecimiento M2M: placa (G7), correo y nombre (G9)', type: 'Código' },
    ],
    dato: { value: '53 commits', label: 'y más de 20 PR; cada PR pasa lint, pruebas (90 % objetivo) y SonarCloud' },
    evidencia: ['PR #4, #18, #31, #36, #37', 'CD verde de `cf6b786`', 'ADR-001 y ADR-002'],
    captura: {
      file: 'github-camilo.png',
      caption: 'GitHub: PR y Actions en verde',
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
      'Me tocó el arquetipo: el microservicio en sí.',
      'Hice el servicio en Node.js con arquitectura hexagonal: el dominio no conoce AWS ni Firestore. El consumidor de la cola, el despacho de correo, la API y el CI/CD que despliega en la EC2 y hace rollback solo si falla. También la migración a SQS estándar y el enriquecimiento M2M: a Vehículos la placa y a Conductores el correo y el nombre.',
      'Tres garantías: sin duplicados (guardamos cada event_id procesado), sin perder eventos (patrón Outbox) y fallos controlados (DLQ, reintentos y Circuit Breaker). Las van a ver en la demo.',
      'Evidencia: Taiga, los PR y Actions.',
      'Un dato: 53 commits y más de 20 PR; cada PR pasa lint, pruebas con 90 % de cobertura objetivo y SonarCloud.',
      'Transición: "Mantenimiento publica en otro formato; eso lo resolvió Esteban."',
    ],
  },
  {
    n: 7,
    kind: 'member',
    block: 'Bloque 4',
    section: '04 — Esteban',
    presenter: 'Esteban',
    time: '1:00',
    title: 'Esteban',
    name: 'Esteban',
    role: 'CloudEvents y mantenimiento preventivo',
    meToco: 'Que el servicio entendiera los eventos de Mantenimiento.',
    aportes: [
      { text: 'La entrada acepta CloudEvents 1.0 además de nuestro sobre', type: 'Código' },
      { text: 'Handler y plantilla del mantenimiento preventivo de G3, con pruebas', type: 'Código' },
    ],
    dato: { value: 'DLQ → aviso', label: 'los eventos de G3 iban a la DLQ como sobre inválido; ahora avisan al administrador y al técnico' },
    evidencia: ['PR #33 (`7594530`)', 'PR #35 (`b7cd339`)', '`event-envelope.test.js`'],
    captura: {
      file: 'github-esteban.png',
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
      'Me tocó que el servicio entendiera los eventos de Mantenimiento.',
      'Hice que la entrada acepte el estándar CloudEvents 1.0 además de nuestro sobre, y el handler y la plantilla del evento de mantenimiento preventivo de G3 (com.fleetops.mantenimiento.preventivo.requerido), con sus pruebas.',
      'Evidencia: Taiga y los PR #33 y #35.',
      'Un dato: antes de este cambio, los eventos de G3 llegaban a la DLQ como sobre inválido; ahora se procesan y generan el aviso al administrador y al técnico.',
      'Transición: "Para saber que todo esto funciona hay que vigilarlo: Andres."',
    ],
  },
  {
    n: 8,
    kind: 'member',
    block: 'Bloque 5',
    section: '05 — Andres',
    presenter: 'Andres',
    time: '1:10',
    title: 'Andres',
    name: 'Andres',
    role: 'Monitoreo: stack y validación',
    meToco: 'Con Kevin, el monitoreo; en especial, validarlo y dejar evidencia.',
    aportes: [
      { text: 'Pruebas locales con Docker Compose y reglas validadas con `promtool`', type: 'Configuración' },
      { text: '`verify.sh` en la EC2 y acceso por túnel SSH a Prometheus y Grafana', type: 'Configuración' },
      { text: 'Alertas forzadas a Firing y recuperadas; evidencias de persistencia', type: 'Documentación' },
    ],
    dato: { value: '14/14', label: 'verificaciones de verify.sh; los datos persisten tras reiniciar' },
    evidencia: ['`monitoring/ACCESO.md`', 'Plan de monitoreo (persona 3)', 'Capturas de verify.sh y alertas'],
    captura: {
      file: 'monitoreo-andres.png',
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
      'Me tocó, con Kevin, el monitoreo, y en especial validarlo y dejar evidencia.',
      'Hice las pruebas locales del stack con Docker Compose, la validación de las reglas con promtool, la ejecución de verify.sh en la EC2 y el acceso a Prometheus y Grafana por túnel SSH, porque nada de esto está expuesto a internet. Revisé los dashboards del servicio y del host, y forcé alertas a Firing para comprobar que se recuperan. Las correcciones de seguridad las coordinamos con Kevin.',
      'Evidencia: Taiga, verify.sh y las capturas (Grafana y Prometheus quedan de respaldo en /leer).',
      'Un dato: el dashboard tiene seis filas (servicio, notificaciones, cola y outbox, Circuit Breaker, enriquecimiento M2M y host) y hay 10 alertas; verify.sh pasa 14 de 14 y los datos persisten tras reiniciar.',
      'Requisito: la fila M2M y las 10 alertas solo aparecen si monitoring/ se copió a /opt/fleetops-monitoring en la EC2.',
      'Transición: "Kevin cuenta cómo lo protegimos."',
    ],
  },
  {
    n: 9,
    kind: 'member',
    block: 'Bloque 6',
    section: '06 — Kevin',
    presenter: 'Kevin',
    time: '1:10',
    title: 'Kevin',
    name: 'Kevin',
    role: 'Seguridad y CloudWatch',
    meToco: 'Con Andres, corregir lo de ZAP y Strix, el monitoreo y la métrica de CloudWatch.',
    aportes: [
      { text: 'F7: rechazo de `recipient_email`, errores 400/413/415 y cursor del listado', type: 'Código' },
      { text: 'F8 en Nginx: 404 en variantes de `/metrics`, sin versión y HSTS', type: 'Configuración' },
      { text: 'Edad del mensaje más antiguo desde CloudWatch', type: 'Código' },
    ],
    dato: { value: '0 fallas', label: 'desde fuera, tras repetir todas las pruebas' },
    evidencia: ['10 commits (PR #21 a #29)', '`215a367` Nginx · `10c0f3f` CloudWatch', 'Informe F9'],
    captura: {
      file: 'seguridad-kevin.png',
      caption: 'Tabla F9 o commits F7/F8',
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
    notes: [
      'Me tocó, con Andres, corregir lo que encontraron ZAP y Strix, además del stack de monitoreo y la métrica de CloudWatch.',
      'ZAP dio cero fallas; Strix, un agente de IA, encontró dos problemas reales. Corregimos que alguien pudiera elegir el correo destino: ahora responde 400. Corregimos los errores mal clasificados y el costo del listado. Endurecimos Nginx: oculta métricas y versión, y agrega HSTS. La autorización por objeto depende del Gateway, así que quedó mitigada con la cadena de defensa. También integré la edad del mensaje más antiguo desde CloudWatch.',
      'Evidencia: Taiga, la tabla y los commits.',
      'Un dato: repetimos todas las pruebas: lo corregido ya no se reproduce, y desde fuera el servicio no tiene ninguna falla.',
      'Transición: "Ahora sí: todo esto funcionando en producción. Camilo."',
    ],
  },
  {
    n: 10,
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
      { id: 'D1', who: 'Camilo', time: '0:20', title: 'Producción en vivo', shows: 'Log de la EC2, Firestore real y buzón de Gmail' },
      { id: 'D2', who: 'Camilo', time: '1:50', title: 'Los 5 eventos y los correos reales', shows: 'Correos en Gmail con la placa y el nombre del conductor' },
      { id: 'D3', who: 'Camilo', time: '0:50', title: 'Lo que quedó en Firestore', shows: '`notifications`, `outbox_events`, `processed_events`, `vehicle_catalog`' },
      { id: 'D4', who: 'Camilo', time: '1:00', title: 'Consultar y reconocer por el API Gateway', shows: 'Token de Cognito, reconocimiento idempotente, `401` sin token' },
      { id: 'D5', who: 'Camilo', time: '1:10', title: 'Duplicado y mensaje malo', shows: 'Mismo `event_id`, sin segundo correo; sobre inválido a la DLQ' },
      { id: 'D6', who: 'Camilo', time: '0:20', title: 'Recapitulación', shows: 'Una frase' },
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
      'Camilo maneja y narra toda la demo desde su pantalla: ventanas A (log de la EC2), B (comandos), C (Gmail) y D (Firestore).',
      'D1 (0:20): "Esto no es local. El log del contenedor en la EC2, el Firestore real y el buzón del administrador."',
      'D2 (1:50): cinco eventos, uno por cada grupo. La EC2 los procesa; llegan los correos. Abrir el del incidente: el asunto dice la placa (el evento solo traía un UUID; se pidió a G7 con token M2M) y en el cuerpo aparece el nombre del conductor, guardado a partir de los eventos de G9. Si un correo tarda, pasar a D3 y volver al buzón.',
      'D3 (0:50): notifications (CRITICAL, SENT, recipient_email, subject con placa), outbox_events en PUBLISHED, processed_events y vehicle_catalog.',
      'D4 (1:00): alertas críticas pendientes por el API Gateway, reconocimiento dos veces sin error (idempotente) y 401 sin token.',
      'D5 (1:10): mismo event_id → result=duplicate, sin correo nuevo. Sobre inválido → DLQ con INVALID_ENVELOPE.',
      'D6 (0:20): recapitular en una frase. Transición: "Cristian cierra."',
      'Si la demo va atrasada más de 1 min: saltar D5. Si un paso falla dos veces: "pasamos al respaldo".',
    ],
  },
  {
    n: 11,
    kind: 'closing',
    block: 'Bloque 8',
    section: '08 — Cierre',
    presenter: 'Cristian',
    time: '0:30',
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
        items: ['Aplicar las filter policies con los productores', 'Lista de orígenes permitidos (allowlist de `source`)'],
      },
      {
        heading: 'Fuera de nuestro alcance',
        chip: 'Depende de otros',
        items: ['Cerrar contratos y pruebas con los seis productores', 'Autorización por objeto en el API Gateway'],
      },
    ],
    finalLine: 'Seis personas, nueve responsabilidades. Gracias.',
    notes: [
      'Hoy en producción: todo lo que vieron, con monitoreo, seguridad y CI/CD.',
      'En camino: aplicar las filter policies y la lista de orígenes permitidos con los productores.',
      'Depende de otros: cerrar contratos y pruebas con los seis productores, y la autorización por objeto en el Gateway.',
      'Seis personas, nueve responsabilidades y un servicio que no pierde eventos, no duplica avisos y se puede vigilar. Gracias.',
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
