export interface PasoTutorial {
  imagen: string;
  titulo: string;
  descripcion: string;
  /** Lo que añade HogarPlus, en un recuadro dorado aparte (como en la app). */
  plus?: string;
}

export interface Tutorial {
  id: string;
  nombre: string;
  icono: string;
  resumen: string;
  pasos: PasoTutorial[];
}

const img = (n: string) => `/tutoriales/${n}.webp`;

export const tutoriales: Tutorial[] = [
  {
    id: "primeros-pasos",
    nombre: "Primeros pasos",
    icono: "🚀",
    resumen: "Conoce la app en un minuto.",
    pasos: [
      {
        imagen: img("primeros_pasos1"),
        titulo: "Bienvenido a HogarGo",
        descripcion:
          "Aquí verás un resumen general: ranking, tareas, lista de la compra, saldos y finanzas personales. Configura las tarjetas del Inicio a tu gusto.",
        plus: "Con HogarPlus puedes consultar estadísticas detalladas de tareas y economía.",
      },
      {
        imagen: img("primeros_pasos_navegar"),
        titulo: "Navega por la app",
        descripcion:
          "Con la barra de navegación inferior te mueves por todas las secciones. El botón central «+» te da acciones rápidas según la sección. Arriba tienes los accesos para añadir personas, personalizar el Inicio y la configuración.",
      },
      {
        imagen: img("primeros_pasos2"),
        titulo: "Tu Inicio, a tu manera",
        descripcion:
          "Con el botón «Personalizar Inicio» activas las tarjetas que quieras ver. Mantén pulsada una para arrastrarla y cambiar su orden.",
      },
      {
        imagen: img("primeros_pasos3"),
        titulo: "Gestiona tareas",
        descripcion:
          "Gestiona las tareas y crea las tuyas propias. Organiza tu agenda para llevar todo al día.",
        plus: "Planifica todo el año, reparte las tareas automáticamente y gestiona las recompensas.",
      },
      {
        imagen: img("economia1"),
        titulo: "Economía compartida",
        descripcion:
          "Controla los gastos del hogar, lo que has pagado tú y el balance del mes para llevar las cuentas al día.",
        plus: "Gastos recurrentes, metas de ahorro y escanear tickets.",
      },
      {
        imagen: img("primeros_pasos_logros"),
        titulo: "Racha y logros",
        descripcion:
          "Haz tareas cada día para mantener tu racha, subir de nivel y ganar insignias. En «Tus logros» verás también el reto semanal del hogar.",
      },
      {
        imagen: img("primeros_pasos5"),
        titulo: "¡Vamos a ello!",
        descripcion:
          "Para empezar a compartir, añade otro usuario: envía una invitación o añade a alguien sin cuenta. Si lo vas a usar tú solo, activa el modo «Un usuario» en Configuración › Modo del hogar.",
      },
    ],
  },
  {
    id: "tareas",
    nombre: "Tareas",
    icono: "✅",
    resumen: "Reparte y programa las tareas de casa.",
    pasos: [
      {
        imagen: img("tareas1"),
        titulo: "Gestiona tareas",
        descripcion:
          "Gestiona las tareas y crea las tuyas propias. Organiza tu agenda para llevar todo al día.",
      },
      {
        imagen: img("tareas2"),
        titulo: "Marcador de tareas",
        descripcion:
          "Marca tareas realizadas para cada usuario, ya sean tareas programadas del calendario o sin agendar.",
        plus: "En las tareas de lavadora, lavavajillas o secadora verás la franja en la que la luz está más barata.",
      },
      {
        imagen: img("tareas3"),
        titulo: "Planificador",
        descripcion:
          "Programa tareas que se repiten: elige los días, para quién y qué tareas hacer. Puedes repetirlas cada mes o elegir los días. El rayo marca las tareas que gastan mucha luz.",
        plus: "Planifica todo el año de una vez.",
      },
      {
        imagen: img("tareas_reparto"),
        titulo: "Reparto automático",
        descripcion:
          "Elige al menos dos personas y activa el reparto: cada tarea va a una sola persona y los puntos se reparten de forma justa.",
        plus: "Disponible solo con HogarPlus.",
      },
      {
        imagen: img("tareas4"),
        titulo: "Historial y seguimiento",
        descripcion:
          "Consulta las tareas realizadas por día y persona, y filtra por usuario, tipo o mes. Toca un registro para editarlo o deslízalo a la izquierda para borrarlo.",
      },
      {
        imagen: img("tareas_recompensas"),
        titulo: "Recompensas",
        descripcion:
          "Canjea los puntos de las tareas por los premios que decidáis en casa. ¡Sed creativos y añadid vuestras propias recompensas!",
        plus: "Disponible solo con HogarPlus.",
      },
    ],
  },
  {
    id: "economia",
    nombre: "Economía",
    icono: "💶",
    resumen: "Gastos compartidos, finanzas personales y utilidades.",
    pasos: [
      {
        imagen: img("economia1"),
        titulo: "Economía compartida",
        descripcion:
          "El panel principal muestra lo que has pagado tú y el gasto total del hogar. Despliega el balance del mes para ver quién debe a quién y liquidar cuentas. En la parte inferior verás el listado completo agrupado por periodos.",
        plus: "Consulta también los gastos recurrentes y las metas de ahorro.",
      },
      {
        imagen: img("economia2"),
        titulo: "Movimientos",
        descripcion:
          "Añade compras, pagos o ingresos. Haz el reparto entre los distintos usuarios del hogar de manera fácil y rápida.",
        plus: "Usa «Escanear ticket» para rellenar los datos con una foto y «Repetir cada mes» para los gastos fijos.",
      },
      {
        imagen: img("economia_metas"),
        titulo: "Metas de ahorro",
        descripcion:
          "Ahorrad juntos para algo: vacaciones, un sofá… Cada uno aporta lo suyo y veis cuánto falta. Las aportaciones no cuentan como gastos del hogar.",
        plus: "Disponible solo con HogarPlus.",
      },
      {
        imagen: img("economia3"),
        titulo: "Tus finanzas personales",
        descripcion:
          "Arriba tienes tu cuenta y lo previsto a fin de mes, siempre a la vista junto a lo que llevas gastado. Toca el lápiz para poner al día tu cuenta o tu ingreso estimado, y «Confirmar» cuando lo cobres. Con el ojo ocultas o muestras los importes.",
      },
      {
        imagen: img("economia4"),
        titulo: "Presupuesto mensual",
        descripcion:
          "Fija un límite de gasto por categoría. Cada tarjeta muestra visualmente lo que llevas para controlar mejor tus gastos.",
      },
      {
        imagen: img("economia_informe"),
        titulo: "Informes",
        descripcion:
          "Exporta desde Estadísticas un informe del mes o del año en PDF, con gráficos y resumen visual, o en CSV con todos los datos.",
        plus: "Disponible solo con HogarPlus.",
      },
      {
        imagen: img("economia_utilidades"),
        titulo: "Utilidades para gastar menos",
        descripcion:
          "En la pestaña Utilidades tienes tus compañías con su contrato y teléfono, el precio de la luz por horas, las gasolineras más baratas, los servicios cerca de ti y lo que gastáis en cada tienda.",
      },
      {
        imagen: img("economia_gasolineras"),
        titulo: "Gasolineras y repostaje",
        descripcion:
          "Elige la provincia o «Cerca de mí», el combustible y el orden. Toca una gasolinera para ver cómo llegar.",
        plus: "Apunta el repostaje de un toque.",
      },
    ],
  },
  {
    id: "compras",
    nombre: "Compras",
    icono: "🛒",
    resumen: "Listas de la compra siempre al día.",
    pasos: [
      {
        imagen: img("compra1"),
        titulo: "Listas de compra",
        descripcion:
          "Administra listas de compra. Crea o edita productos necesarios para el hogar.",
      },
      {
        imagen: img("compra2"),
        titulo: "¡Que no se te olvide nada!",
        descripcion:
          "Gestiona tu lista marcando los productos que vayas añadiendo al carrito.",
      },
      {
        imagen: img("compra3"),
        titulo: "Añadir productos",
        descripcion:
          "Dentro de una lista, pulsa + y elige «Añadir productos». Busca en el catálogo, ajusta las unidades o crea un producto nuevo si no existe.",
      },
      {
        imagen: img("compra4"),
        titulo: "Dicta o pega tu lista",
        descripcion:
          "Toca el micrófono y di lo que necesitas, o pega una lista entera: «yogures, arroz, zumo y servilletas». Se separa sola y lo añades todo de un toque.",
      },
    ],
  },
  {
    id: "logros",
    nombre: "Logros",
    icono: "🏆",
    resumen: "Rachas, niveles, insignias y retos.",
    pasos: [
      {
        imagen: img("logros1"),
        titulo: "Racha y nivel",
        descripcion:
          "Haz tareas días seguidos para mantener la racha. Los puntos de siempre suben tu nivel, y arriba puedes ver también los logros del resto del hogar.",
      },
      {
        imagen: img("logros2"),
        titulo: "Insignias y logros secretos",
        descripcion:
          "Hay insignias de tareas y de economía. Las que aún no tienes muestran cuánto te falta, y algunas son secretas hasta que las consigues.",
      },
      {
        imagen: img("logros3"),
        titulo: "Reto del hogar",
        descripcion:
          "Cada semana tenéis un reto entre todos. Si lo cumplís, cada persona gana +20 puntos extra para canjear en Recompensas.",
      },
      {
        imagen: img("logros4"),
        titulo: "Comparte tus insignias",
        descripcion:
          "Toca una insignia conseguida y compártela con una imagen por WhatsApp, Instagram o donde quieras.",
      },
    ],
  },
  {
    id: "calendario",
    nombre: "Calendario",
    icono: "📆",
    resumen: "Eventos, cumpleaños, avisos y widgets.",
    pasos: [
      {
        imagen: img("calendario1"),
        titulo: "Todo en un sitio",
        descripcion:
          "Aquí ves tus eventos, los compartidos del hogar, las tareas planificadas, los recibos y los cumpleaños. Usa los filtros para quedarte solo con lo que te interesa.",
      },
      {
        imagen: img("calendario2"),
        titulo: "Mes, semana o agenda",
        descripcion:
          "Cambia de vista arriba. Toca un recibo para abrir su movimiento en Economía, ya desplegado.",
      },
      {
        imagen: img("calendario3"),
        titulo: "Apunta lo que quieras",
        descripcion:
          "Médico, recibos, cumpleaños, excursiones… Elige el tipo, el día y la hora, si se repite y un aviso para que no se te pase.",
      },
      {
        imagen: img("calendario4"),
        titulo: "Compártelo con el hogar",
        descripcion:
          "Los eventos compartidos los ve todo el hogar y les llega un aviso. Al planificar una tarea con fecha también puedes mostrarla en el calendario de todos.",
      },
      {
        imagen: img("calendario6"),
        titulo: "Llévalo a todas partes",
        descripcion:
          "Con el botón de arriba exporta a .ics o importa los eventos de Google Calendar, Outlook o el iPhone. Y ponlo en la pantalla de inicio con los widgets de hoy y mañana, día, semana o mes.",
      },
    ],
  },
];

export const funciones = [
  { icono: "✅", titulo: "Tareas y puntos", texto: "Crea tareas por categoría, asígnalas y márcalas en un toque. Cada una suma puntos al ranking." },
  { icono: "🏆", titulo: "Logros y retos", texto: "Rachas, niveles, 39 insignias y un reto semanal para cumplir entre todos." },
  { icono: "🎁", titulo: "Recompensas", texto: "Canjea los puntos por premios que decidís en casa: elegir la peli, librarse de fregar… (HogarPlus)" },
  { icono: "🗓️", titulo: "Planificador", texto: "Cuándo, quién y qué: programa tareas por semanas, días sueltos, el mes entero o el año." },
  { icono: "📆", titulo: "Calendario del hogar", texto: "Citas, recibos, cumpleaños y tareas en un solo calendario, con avisos, widgets de hoy al mes entero e importar o exportar .ics." },
  { icono: "🧸", titulo: "Modo familia", texto: "Perfiles de los hijos por edades, tareas de Bebé y Peques y un modo infantil con rutinas, mascota y premios." },
  { icono: "💶", titulo: "Gastos compartidos", texto: "Quién paga y entre quién se reparte. HogarGo calcula quién debe a quién para liquidar." },
  { icono: "🧾", titulo: "Economía en automático", texto: "Escanea tickets, repite los gastos fijos, crea vuestras categorías y ahorrad juntos con metas del hogar. (HogarPlus)" },
  { icono: "⚡", titulo: "Utilidades del hogar", texto: "Precio de la luz por horas, gasolineras más baratas, tus compañías con sus recibos y la ficha de cada tienda." },
  { icono: "💼", titulo: "Finanzas personales", texto: "Mi cuenta y lo previsto a fin de mes, ahorro aparte del gasto, el total de cuenta y ahorros, y presupuestos por categoría." },
  { icono: "📊", titulo: "Estadísticas e informes", texto: "Análisis de tareas y gastos, e informes del mes o del año en PDF y CSV. (HogarPlus)" },
  { icono: "🛒", titulo: "Lista de la compra", texto: "Listas compartidas en tiempo real, menú de la semana con recetas y despensa con la caducidad de cada producto." },
  { icono: "📲", titulo: "Widget y avisos", texto: "Widgets del calendario de hoy al mes en la pantalla del móvil, recordatorio diario y avisos del hogar." },
  { icono: "🏠", titulo: "Inicio a tu medida", texto: "Elige qué tarjetas ver y en qué orden. Con modo oscuro y en 9 idiomas." },
  { icono: "👨‍👩‍👧", titulo: "Hogar compartido", texto: "Invita con un enlace, añade usuarios sin cuenta o úsala tú solo en modo «Un usuario»." },
];
