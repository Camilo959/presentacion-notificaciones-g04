/**
 * Contenido de la presentación. Fuente de verdad:
 *   ../notification-service/docs/presentacion-final/ (guiones) y el código de ../notification-service.
 * Producción = imagen `cba45a7` (main). Si un guion cambia, sincronizar aquí; no inventar.
 *
 * Texto enriquecido: `código` entre comillas invertidas y **negrita** entre dobles asteriscos.
 * Regla de datos: infraestructura sí; secretos nunca (ni X-Gateway-Secret, tokens, contraseñas,
 * llaves, .env ni correos personales).
 */

export type Tone = 'sage' | 'neutral' | 'alert';
export type Status = 'Corregido' | 'Corregidos' | 'En producción' | 'Mitigado' | 'Pendiente';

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
  /** Etiqueta de sección: "02 — Arquitectura". */
  section: string;
  presenter: string;
  /** Tiempo del bloque del guion. */
  time: string;
  title: string;
  /** Notas del orador: el guion del bloque, resumido. */
  notes: string[];
}

export interface TitleSlide extends SlideBase {
  kind: 'title';
  teamLabel: string;
  product: string;
  subtitle: string;
  team: { id: string; name?: string; part: string }[];
  facts: Fact[];
}

export interface ProblemSlide extends SlideBase {
  kind: 'problem';
  statement: string;
  events: { group: string; producer: string; name: string; type: string }[];
}

export interface FlowSlide extends SlideBase {
  kind: 'flow';
  columns: { heading: string; items: string[] }[];
  example: { label: string; text: string };
}

export interface ContextNode {
  title: string;
  sub?: string;
}

export interface ContextSlide extends SlideBase {
  kind: 'context';
  lead: string;
  facts: Fact[];
  diagram: {
    producers: (ContextNode & { pending?: boolean })[];
    sns: ContextNode;
    queue: ContextNode;
    service: ContextNode & { sub2: string };
    outputs: { gmail: ContextNode; topic: ContextNode; dlq: ContextNode; firestore: ContextNode };
    m2m: { edge: string; gateway: ContextNode; targets: ContextNode };
    inbound: { frontend: ContextNode; gateway: ContextNode; nginx: ContextNode; edge: string };
    legend: { pending: string };
  };
}

export interface GuaranteesSlide extends SlideBase {
  kind: 'guarantees';
  lead: string;
  items: { n: string; title: string; how: string; names: string[] }[];
  aside: { label: string; text: string };
}

export interface MonitoringSlide extends SlideBase {
  kind: 'monitoring';
  rowsLabel: string;
  alertsLabel: string;
  stack: string;
  access: string;
  rows: { name: string; shows: string }[];
  alerts: { name: string; firing?: boolean }[];
  firingNote: string;
  captures: Capture[];
}

export interface SecuritySlide extends SlideBase {
  kind: 'security';
  lead: string;
  headers: [string, string, string];
  residualLabel: string;
  tools: { name: string; kind: string; runs: string; result: string; detail: string }[];
  findings: { id: string; what: string; status: Status; resolution: string }[];
  residual: string;
  chain: { title: string; detail?: string }[];
}

export interface DemoSlide extends SlideBase {
  kind: 'demo';
  lead: string;
  path: string[];
  steps: { id: string; who: string; time: string; title: string; shows: string }[];
  backup: Capture[];
}

export interface ClosingSlide extends SlideBase {
  kind: 'closing';
  pipeline: { trigger: string; stages: string[] }[];
  pipelineNote: string;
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
  | ProblemSlide
  | FlowSlide
  | ContextSlide
  | GuaranteesSlide
  | MonitoringSlide
  | SecuritySlide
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
    readIntro:
      'Todas las diapositivas en orden, cada una con sus notas del orador (el guion del bloque, resumido). Las capturas de respaldo de la demo solo aparecen aquí.',
    present: 'Presentar desde aquí',
    zoom: 'Ampliar captura',
    close: 'Cerrar',
    backToDeck: 'Volver a la presentación',
    keys: '→ / Espacio avanza · ← retrocede · F pantalla completa',
  },
};

export const slides: Slide[] = [
  {
    n: 1,
    kind: 'title',
    block: 'Bloque 0',
    section: '00 — Apertura',
    presenter: 'P1',
    time: '0:45',
    title: 'Microservicio de Notificaciones',
    product: 'FleetOps',
    subtitle: 'Grupo G04 · Desarrollo de Software 3 · Presentación final',
    teamLabel: 'Equipo',
    team: [
      { id: 'P1', part: 'Apertura y qué hace' },
      { id: 'P2', part: 'Arquitectura' },
      { id: 'P3', part: 'Demo D1–D3' },
      { id: 'P4', part: 'Demo D4–D6' },
      { id: 'P5', part: 'Monitoreo' },
      { id: 'P6', part: 'Seguridad y cierre' },
    ],
    facts: [
      { label: 'Duración', value: '15 min' },
      { label: 'Demo', value: 'En producción, AWS' },
    ],
    notes: [
      'Somos el grupo 04 de FleetOps. En una flota pasan cosas que alguien tiene que saber ya: un incidente grave en ruta, una licencia que vence, un mantenimiento atrasado, un consumo de combustible raro.',
      'En 15 minutos: qué hace, con quién se conecta y, sobre todo, verlo funcionando en producción, en AWS, con correos reales. Al final, monitoreo y seguridad.',
    ],
  },
  {
    n: 2,
    kind: 'problem',
    block: 'Bloque 0',
    section: '00 — El problema',
    presenter: 'P1',
    time: '0:45',
    title: 'En una flota pasan cosas que alguien tiene que saber ya.',
    statement:
      'Esos eventos nacen en otros microservicios. El nuestro los convierte en **alertas y correos para la persona correcta**, sin perder ninguno y sin duplicarlos.',
    events: [
      { group: 'G5', producer: 'Incidentes', name: 'Incidente grave en ruta', type: 'severe_incident_reported_event' },
      { group: 'G2', producer: 'Asignaciones', name: 'Asignación interrumpida', type: 'interrupted_assignment_event' },
      { group: 'G1', producer: 'Documentación', name: 'Documento por vencer o vencido', type: 'document_expiring_soon_event' },
      { group: 'G3', producer: 'Mantenimiento', name: 'Mantenimiento preventivo', type: 'preventive_maintenance_required_event' },
      { group: 'G8', producer: 'Combustible', name: 'Anomalía de combustible', type: 'fuel_anomaly_detected_event' },
    ],
    notes: [
      'Esos eventos nacen en otros microservicios. El nuestro los convierte en alertas y correos para la persona correcta, sin perder ninguno y sin duplicarlos.',
      'Transición: "Primero, qué hace exactamente."',
    ],
  },
  {
    n: 3,
    kind: 'flow',
    block: 'Bloque 1',
    section: '01 — Qué hace',
    presenter: 'P1',
    time: '1:15',
    title: 'Escucha, decide y entrega.',
    columns: [
      {
        heading: 'Entra',
        items: [
          'Eventos de dominio por SQS: G5, G2, G1, G3 y G8',
          'Eventos de Conductores (G9) para mantener su directorio',
          'Notificaciones manuales por API REST',
        ],
      },
      {
        heading: 'Decide',
        items: [
          'Severidad `INFO`, `WARNING` o `CRITICAL` y a quién avisar: Administrador, Técnico, Gerencia, Conductor, Empleado',
          'Correo del destinatario desde un directorio en Firestore',
          'Placa y correo del conductor, consultados a G7, G2 y G9 con token M2M',
        ],
      },
      {
        heading: 'Sale',
        items: [
          'Correo por Gmail',
          'Eventos propios a SNS: creada, enviada, fallida, reconocida',
          'Consulta, filtros y reconocimiento de alertas por API',
        ],
      },
    ],
    example: {
      label: 'Ejemplo',
      text: 'Un incidente grave avisa al Administrador y al Técnico como `CRITICAL`, y queda `PENDING` hasta que alguien lo reconozca.',
    },
    notes: [
      'Uno, escucha: los eventos de cinco grupos llegan por una cola SQS. También acepta notificaciones manuales por API.',
      'Dos, decide: cada evento se vuelve una alerta con severidad; el servicio resuelve a quién avisar y su correo, desde un directorio en Firestore que se cambia sin reiniciar nada. Si el evento no trae la placa o el correo del conductor, los consulta a Vehículos, Asignaciones y Conductores.',
      'Tres, entrega y cuenta: envía el correo, publica sus propios eventos para que otros grupos, como Reportes, se enteren, y deja consultar y reconocer las alertas.',
      'Ejemplo: un incidente grave avisa al administrador y al técnico como crítico, y queda pendiente hasta que alguien lo reconozca.',
      'Transición: "¿Cómo está construido y con quién habla? [P2]."',
    ],
  },
  {
    n: 4,
    kind: 'context',
    block: 'Bloque 2',
    section: '02 — Arquitectura',
    presenter: 'P2',
    time: '2:00',
    title: 'Con quién habla',
    lead: 'Node.js con arquitectura hexagonal: el dominio no conoce AWS ni Firestore; todo lo externo es un adaptador.',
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
        { title: 'G9', sub: 'Conductores' },
        { title: 'G3', sub: 'Mantenimiento', pending: true },
        { title: 'G8', sub: 'Combustible', pending: true },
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
        targets: { title: 'G7 · G2 · G9', sub: 'placa · vehículo · correo' },
      },
      inbound: {
        frontend: { title: 'Frontend' },
        gateway: { title: 'API Gateway + Cognito' },
        nginx: { title: 'Nginx TLS' },
        edge: 'API REST',
      },
      legend: { pending: 'estado del día por confirmar' },
    },
    notes: [
      'Recibimos por una cola SQS estándar suscrita a los topics SNS de Incidentes, Asignaciones, Documentación y Conductores. Mantenimiento y Combustible: decir el estado real del día (la política de la cola los admite; faltan las pruebas E2E por productor).',
      'También consultamos: con un token máquina a máquina de Cognito le pedimos a Vehículos la placa, a Asignaciones el vehículo nuevo y a Conductores el correo. Solo lectura, con caché, y si no responden la notificación sale igual, con el identificador.',
      'Hacia afuera: correo por Gmail, nuestros eventos en nuestro topic SNS, y una API REST a la que solo se entra por el API Gateway con Cognito.',
      'Por dentro es Node.js con arquitectura hexagonal: el dominio no conoce AWS ni Firestore; todo lo externo es un adaptador.',
    ],
  },
  {
    n: 5,
    kind: 'guarantees',
    block: 'Bloque 2',
    section: '02 — Arquitectura',
    presenter: 'P2',
    time: '2:00',
    title: 'Tres garantías',
    lead: 'Las tres se ven en vivo en la demo.',
    items: [
      {
        n: '01',
        title: 'Sin duplicados',
        how: 'SQS estándar puede entregar dos veces. Guardamos cada `event_id` procesado y el segundo se descarta.',
        names: ['processed_events/{event_id}', 'result=duplicate'],
      },
      {
        n: '02',
        title: 'Sin perder eventos propios',
        how: 'Patrón **Outbox**: la alerta, sus notificaciones y el evento a publicar se guardan en la misma transacción; otro proceso los publica después.',
        names: ['outbox_events', 'PENDING → PUBLISHED'],
      },
      {
        n: '03',
        title: 'Fallos controlados',
        how: 'Un mensaje mal formado va a la DLQ. Un correo que falla se reintenta con espera creciente y un Circuit Breaker deja de insistir si Gmail está caído.',
        names: ['notifications_dlq', 'reintentos 30 s · 2 min · 10 min', 'Circuit Breaker: abre tras 5 fallos'],
      },
    ],
    aside: {
      label: 'Si G7, G2 o G9 no responden',
      text: 'La notificación se crea igual, con el identificador en el texto. El evento no va a la DLQ.',
    },
    notes: [
      'Sin duplicados: SQS estándar puede entregar dos veces; guardamos cada event_id procesado y el segundo se descarta.',
      'Sin perder eventos propios: patrón Outbox. La alerta, las notificaciones y el evento a publicar se guardan en la misma transacción; otro proceso los publica después.',
      'Fallos controlados: un mensaje mal formado va a la DLQ; un correo que falla se reintenta con espera creciente y un Circuit Breaker deja de insistir si Gmail está caído.',
      'Transición: "Antes de verlo funcionar, cómo lo vigilamos. [P5]."',
    ],
  },
  {
    n: 6,
    kind: 'monitoring',
    block: 'Bloque 3',
    section: '03 — Observabilidad',
    presenter: 'P5',
    time: '1:30',
    title: 'Monitoreo',
    rowsLabel: 'Dashboard · 6 filas',
    alertsLabel: '10 alertas',
    stack: 'Prometheus, Grafana y node_exporter en la misma EC2. Prometheus lee `/metrics` cada 15 s.',
    access: 'Nada expuesto a internet: se entra por túnel SSH.',
    rows: [
      { name: 'Servicio', shows: 'estado, memoria, 5xx, latencia' },
      { name: 'Notificaciones', shows: 'creadas, correos, eventos' },
      { name: 'Cola y Outbox', shows: 'cola, DLQ y outbox' },
      { name: 'Circuit Breaker', shows: 'breaker del correo' },
      { name: 'Enriquecimiento (M2M)', shows: 'consultas, caché, correo' },
      { name: 'Host (EC2)', shows: 'CPU, memoria y disco' },
    ],
    alerts: [
      { name: 'Servicio caído' },
      { name: 'Errores 5xx altos' },
      { name: 'Latencia p95 alta' },
      { name: 'DLQ con mensajes', firing: true },
      { name: 'Outbox pendiente alto' },
      { name: 'Circuit Breaker de correo abierto' },
      { name: 'Circuit Breaker de referencia abierto' },
      { name: 'Fallbacks de enriquecimiento altos' },
      { name: 'Cola acumulada' },
      { name: 'Disco bajo en la EC2' },
    ],
    firingNote: 'Disparada por el mensaje malo del ensayo',
    captures: [
      {
        file: 'grafana-servicio.png',
        caption: 'Servicio',
        shows: 'Fila Servicio: estado, memoria, ratio 5xx y latencia p50/p95.',
      },
      {
        file: 'grafana-notificaciones.png',
        caption: 'Notificaciones, con `DUPLICATE`',
        shows: 'Fila Notificaciones: creadas por tipo y severidad, envíos de correo y eventos por resultado, con el pico del ensayo.',
      },
      {
        file: 'grafana-cola-outbox.png',
        caption: 'Cola y Outbox: DLQ en 1',
        shows: 'Fila Cola y Outbox: profundidad de cola y DLQ (DLQ en 1) y Outbox.',
      },
      {
        file: 'grafana-m2m.png',
        caption: 'Enriquecimiento (M2M)',
        shows: 'Fila Enriquecimiento (M2M): consultas a G7/G2/G9, caché, origen del correo y breakers de referencia cerrados.',
      },
      {
        file: 'grafana-alertas.png',
        caption: 'Alert rules: DLQ en Firing',
        shows: 'Alerting → Alert rules: las 10 reglas, con «DLQ con mensajes» en Firing.',
      },
      {
        file: 'prometheus-targets.png',
        caption: 'Targets en UP',
        dark: true,
        shows: 'Prometheus → Status → Targets: notification-service, node y prometheus en UP.',
      },
    ],
    notes: [
      'En la misma EC2 corren Prometheus, Grafana y node_exporter. Prometheus lee las métricas del servicio cada pocos segundos (15 s). Nada de esto está expuesto a internet: entramos por un túnel SSH.',
      'El dashboard tiene seis filas: servicio (si está arriba, memoria, errores, latencia); notificaciones (el pico del ensayo: eventos, correos enviados y el duplicado descartado); cola y outbox; Circuit Breaker del correo; enriquecimiento M2M (cuántas consultas hicimos a Vehículos, Asignaciones y Conductores, cuántas resolvió la caché y de dónde salió el correo del conductor); y el host: CPU, memoria y disco.',
      'Hay 10 alertas: servicio caído, 5xx altos, latencia alta, DLQ con mensajes, outbox acumulado, Circuit Breaker de correo abierto, Circuit Breaker de referencia abierto, fallbacks de enriquecimiento altos, cola acumulada y disco bajo. La de la DLQ está disparada por un mensaje malo; en la demo verán de dónde sale.',
      'Requisito: los paneles y alertas M2M (PR #37) deben estar en main y en el stack de monitoreo de la EC2 antes de sacar las capturas. Si no llegan, se quita la captura M2M y se vuelve a 5 filas y 8 alertas.',
      'Transición: "Si está vigilado, ¿está protegido? [P6]."',
    ],
  },
  {
    n: 7,
    kind: 'security',
    block: 'Bloque 4',
    section: '04 — Seguridad',
    presenter: 'P6',
    time: '1:30',
    title: 'Seguridad: ZAP y Strix',
    lead: 'ZAP revisa respuestas HTTP. Strix, un agente de IA, razona sobre la lógica.',
    headers: ['Hallazgo', 'Estado', 'Cómo quedó'],
    residualLabel: 'Riesgo residual',
    tools: [
      {
        name: 'OWASP ZAP',
        kind: 'Escaneo HTTP',
        runs: '4 corridas: local, API, EC2',
        result: '0 fallas',
        detail: '3 avisos informativos, falsos positivos',
      },
      {
        name: 'Strix',
        kind: 'Agente de IA de pentesting',
        runs: '~US$0.49 + 0.18',
        result: '2 hallazgos reales',
        detail: '+ 8 ítems de seguimiento',
      },
    ],
    findings: [
      {
        id: 'STRIX-02',
        what: 'Quien llamaba podía elegir a qué correo enviar (CWE‑862)',
        status: 'Corregido',
        resolution: 'El correo sale siempre del directorio; el intento responde `400`',
      },
      {
        id: 'STRIX-01',
        what: 'Sin autorización por objeto (CWE‑306)',
        status: 'Mitigado',
        resolution: 'Solo se llega por API Gateway + Nginx con header secreto; puerto 3000 cerrado',
      },
      {
        id: 'F8-01 a F8-03',
        what: 'Nginx: variantes de `/metrics`, versión visible, falta HSTS',
        status: 'Corregidos',
        resolution: 'Verificados desde fuera: 0 fallas',
      },
    ],
    residual: 'STRIX-01 queda como riesgo residual aceptado y documentado.',
    chain: [
      { title: 'Internet' },
      { title: 'API Gateway', detail: 'Cognito + roles' },
      { title: 'Nginx TLS', detail: '`X-Gateway-Secret` · `/metrics` y `/api-docs` bloqueados' },
      { title: 'Contenedor', detail: '`127.0.0.1:3000`' },
    ],
    notes: [
      'Probamos con dos herramientas que se complementan. ZAP revisa respuestas HTTP: cero fallas en cuatro corridas. Strix, un agente de IA, razona sobre la lógica y encontró dos problemas reales que ZAP no podía ver.',
      'Uno: se podía crear una notificación y elegir el correo destino; o sea, usar nuestro servicio para enviar correos a cualquiera. Corregido.',
      'Dos: el servicio no valida de quién es cada notificación. Eso depende del Gateway y Cognito, así que lo mitigamos: el puerto no está expuesto, Nginx exige un header que solo pone el Gateway y bloquea métricas y Swagger. En la demo verán esa primera capa: sin token, 401. Queda como riesgo residual aceptado y documentado.',
      'Repetimos todas las pruebas: lo corregido ya no se reproduce.',
      'Transición: "Ahora sí: el servicio funcionando en producción. [P3]."',
    ],
  },
  {
    n: 8,
    kind: 'demo',
    block: 'Bloque 5',
    section: '05 — Demo',
    presenter: 'P3 · P4',
    time: '6:30',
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
      { id: 'D1', who: 'P3', time: '0:30', title: 'Producción en vivo', shows: 'Log de la EC2, Firestore real y buzón de Gmail' },
      { id: 'D2', who: 'P3', time: '2:00', title: 'Los 5 eventos y los correos reales', shows: 'Correos en Gmail con la placa (M2M)' },
      { id: 'D3', who: 'P3', time: '1:00', title: 'Lo que quedó en Firestore', shows: '`notifications`, `outbox_events`, `processed_events`, `vehicle_catalog`' },
      { id: 'D4', who: 'P4', time: '1:15', title: 'Consultar y reconocer por el API Gateway', shows: 'Token de Cognito, reconocimiento idempotente, `401` sin token' },
      { id: 'D5', who: 'P4', time: '1:15', title: 'Duplicado y mensaje malo', shows: 'Mismo `event_id`, sin segundo correo; sobre inválido a la DLQ' },
      { id: 'D6', who: 'P4', time: '0:15', title: 'Cierre de la demo', shows: 'Recapitulación' },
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
      'P3 deja de compartir las diapositivas y comparte su pantalla: ventanas A (log de la EC2), B (comandos), C (Gmail) y D (Firestore). Una sola pantalla durante toda la demo.',
      'D1 (P3, 0:30): "Esto no es local. El log del contenedor en la EC2, el Firestore real y el buzón del administrador."',
      'D2 (P3, 2:00): cinco eventos, uno por cada grupo. La EC2 los procesa; llegan los correos. Abrir el del incidente: el asunto dice la placa; el evento solo traía un UUID y el servicio la pidió a G7 con token M2M. Si un correo tarda, pasar a D3 y volver al buzón.',
      'D3 (P3, 1:00): notifications (CRITICAL, SENT, recipient_email, subject con placa), outbox_events en PUBLISHED, processed_events y vehicle_catalog.',
      'D4 (P4, 1:15): alertas críticas pendientes por el API Gateway, reconocimiento dos veces sin error (idempotente) y 401 sin token.',
      'D5 (P4, 1:15): mismo event_id → result=duplicate, sin correo nuevo. Sobre inválido → DLQ con INVALID_ENVELOPE: la alerta que vieron en Grafana.',
      'D6 (P4, 0:15): recapitular. Transición: "Todo esto quedó medido en el Grafana que vieron. [P6] cierra."',
      'Si un paso falla dos veces: "pasamos al respaldo" y se muestra el video del ensayo.',
    ],
  },
  {
    n: 9,
    kind: 'closing',
    block: 'Bloque 6',
    section: '06 — Estado y cierre',
    presenter: 'P6',
    time: '1:00',
    title: 'Despliegue y estado',
    pipeline: [
      {
        trigger: 'PR → develop',
        stages: ['lint', 'formato', 'OpenAPI', 'pruebas + cobertura', 'pruebas de integración SQS/SNS', 'SonarCloud'],
      },
      {
        trigger: 'push → main',
        stages: ['imagen Docker', 'Docker Hub', 'EC2 por SSH', 'smoke /health y /ready', 'rollback automático'],
      },
    ],
    pipelineNote: 'Cobertura objetivo del núcleo: 90 %',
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
        items: ['Todo en AWS, con HTTPS', 'Monitoreo', 'Enriquecimiento con G7, G2 y G9', 'Eventos de Conductores (G9)'],
      },
      {
        heading: 'En camino',
        chip: 'Pendiente',
        items: ['Formato CloudEvents de Mantenimiento (G3)', 'Nombre del conductor en los avisos'],
      },
      {
        heading: 'Fuera de nuestro alcance',
        chip: 'Depende de otros',
        items: ['Cerrar contratos y pruebas con cada productor', 'Autorización por objeto en el Gateway'],
      },
    ],
    finalLine: 'Un servicio que no pierde eventos, no duplica avisos, falla de forma controlada y se puede vigilar.',
    notes: [
      'Cada PR pasa lint, pruebas con cobertura objetivo del 90 %, pruebas de integración de la cola y SonarCloud. Al llegar a main, el CD construye la imagen, la despliega en la EC2 y, si el smoke falla, vuelve sola a la versión anterior. Así llegó a producción el enriquecimiento M2M que acaban de ver.',
      'Hoy en producción: todo corre en AWS: la cola SQS y su DLQ, nuestro topic SNS, la EC2 detrás de Nginx con HTTPS, Firestore y el API Gateway con Cognito. Con monitoreo, enriquecimiento con Vehículos, Asignaciones y Conductores, y los eventos de Conductores.',
      'En camino: el formato CloudEvents de Mantenimiento y el nombre del conductor en los avisos (ambos en develop; si se despliegan antes de presentar, moverlos a "Hoy").',
      'Depende de otros: cerrar contratos y pruebas con cada productor, y la autorización por objeto en el Gateway.',
      'En resumen: un servicio que no pierde eventos, no duplica avisos, falla de forma controlada y se puede vigilar. Gracias.',
    ],
  },
  {
    n: 10,
    kind: 'questions',
    block: 'Preguntas',
    section: '07 — Preguntas',
    presenter: 'Equipo',
    time: 'fuera de los 15 min',
    title: 'Preguntas',
    word: 'Preguntas',
    readLabel: 'Todas las diapositivas con sus notas',
    notes: [
      'Las preguntas van fuera de los 15 minutos. Si el docente las pide dentro, se recorta el bloque 6 a 0:30 y el 2 a 1:30.',
      'Respuestas cortas en 04-preguntas-probables.md del repositorio del servicio.',
    ],
  },
];

export const total = slides.length;

export const pad = (n: number) => String(n).padStart(2, '0');
