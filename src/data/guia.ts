// Contenido de la guía visual (mismo que el manual en PDF de /manual).

export const pasosInicio = [
  { icono: "📲", titulo: "Crea tu cuenta", texto: "Con tu email o con «Continúa con Google»." },
  { icono: "🏠", titulo: "Crea tu hogar", texto: "Ponle nombre. Puedes cambiarlo cuando quieras." },
  { icono: "✉️", titulo: "Invita a los demás", texto: "Comparte un enlace de invitación: entran con un toque." },
  { icono: "🎉", titulo: "¡A organizar!", texto: "Todo se sincroniza al momento en los móviles del hogar." },
];

export const formasDeSumar = [
  {
    icono: "👥",
    titulo: "Con cuenta sincronizada",
    texto:
      "Cada uno usa HogarGo en su móvil. Comparte el enlace de invitación y basta con tocarlo; también lleva un código.",
  },
  {
    icono: "🧒",
    titulo: "Usuario sin cuenta",
    texto:
      "Para quien no quiere instalar la app. Tú le apuntas las tareas y los gastos.",
  },
  {
    icono: "🧸",
    titulo: "Modo familia",
    texto:
      "Añade a tus hijos con su edad: de 6 a 13 años tienen un perfil que gestionáis los adultos y, desde los 14, su propia cuenta.",
  },
  {
    icono: "🙋",
    titulo: "Modo «Un usuario»",
    texto:
      "¿Vives solo? Actívalo en Configuración → Modo del hogar y lleva tus tareas, tu compra y tus finanzas.",
  },
];

export const comparativa: { funcion: string; gratis: string; plus: string }[] = [
  { funcion: "Tareas, puntos, ranking y planificador semanal y mensual", gratis: "✓", plus: "✓" },
  { funcion: "Logros, rachas y reto del hogar", gratis: "✓", plus: "✓" },
  { funcion: "Gastos compartidos y finanzas personales", gratis: "✓", plus: "✓" },
  { funcion: "Compra por voz, menú de la semana y despensa", gratis: "✓", plus: "✓" },
  { funcion: "Calendario del hogar, cumpleaños y widgets de hoy, día, semana y mes", gratis: "✓", plus: "✓" },
  { funcion: "Recordatorio diario y avisos del hogar", gratis: "✓", plus: "✓" },
  { funcion: "Modo familia y modo infantil", gratis: "✓", plus: "✓" },
  { funcion: "Precio de la luz, gasolineras, servicios cerca y tus tiendas", gratis: "✓", plus: "✓" },
  { funcion: "Compañías del hogar (luz, agua, fibra…)", gratis: "3", plus: "Sin límite" },
  { funcion: "Personas por hogar", gratis: "2", plus: "Sin límite" },
  { funcion: "Hogares por cuenta", gratis: "1", plus: "Sin límite" },
  { funcion: "Listas de la compra", gratis: "1", plus: "Sin límite" },
  { funcion: "Historial de registros y asignaciones", gratis: "30 días", plus: "Completo" },
  { funcion: "Repetir la planificación todo el año", gratis: "—", plus: "✓" },
  { funcion: "Reparto automático y justo de tareas", gratis: "—", plus: "✓" },
  { funcion: "Recompensas canjeables con puntos", gratis: "—", plus: "✓" },
  { funcion: "Escanear tickets", gratis: "—", plus: "✓" },
  { funcion: "Gastos que se repiten cada mes, del hogar y personales", gratis: "—", plus: "✓" },
  { funcion: "Categorías personalizadas, también en el calendario", gratis: "—", plus: "✓" },
  { funcion: "Franja de luz más barata en las tareas", gratis: "—", plus: "✓" },
  { funcion: "Repostaje apuntado de un toque", gratis: "—", plus: "✓" },
  { funcion: "Evolución de los recibos y estadísticas de cada tienda", gratis: "—", plus: "✓" },
  { funcion: "Recetas propias y menú de las próximas semanas", gratis: "—", plus: "✓" },
  { funcion: "Caducidad leída de una foto y aviso antes de que caduque", gratis: "—", plus: "✓" },
  { funcion: "Metas de ahorro del hogar", gratis: "—", plus: "✓" },
  { funcion: "Informes mensuales y anuales en PDF y CSV", gratis: "—", plus: "✓" },
  { funcion: "Estadísticas avanzadas y resumen completo de cada mes", gratis: "—", plus: "✓" },
  { funcion: "Colores de la app y de los widgets", gratis: "—", plus: "✓" },
];

export const planes = [
  { nombre: "Mensual", texto: "Renovación cada mes" },
  { nombre: "6 meses", texto: "Renovación semestral, con ahorro" },
  { nombre: "Anual", texto: "Renovación anual, el mayor ahorro" },
  { nombre: "Para siempre", texto: "Pago único, de por vida", destacado: true },
];

export const faqs = [
  {
    q: "¿Necesito que todos tengan la app?",
    a: "No. Puedes añadir usuarios sin cuenta y apuntarles tú sus tareas y gastos.",
  },
  {
    q: "¿Cómo me uno al hogar de otra persona?",
    a: "Pídele el enlace de invitación y tócalo. O, con el código, ve a Configuración → Hogares → «Unirse a un hogar existente» y escribe tu nombre.",
  },
  {
    q: "¿Cómo se calcula el ranking?",
    a: "Cada tarea marcada suma sus puntos a quien la hizo. El ranking muestra los puntos, el número de tareas y el porcentaje del reparto de cada persona, por semana o por mes.",
  },
  {
    q: "Me he equivocado al marcar una tarea, ¿qué hago?",
    a: "Justo después de marcarla tienes unos segundos para pulsar «Deshacer». Más tarde, ve al Historial: toca el registro para editarlo o deslízalo a la izquierda para borrarlo.",
  },
  {
    q: "¿Cómo mantengo la racha?",
    a: "Haz al menos una tarea cada día. Si un día aún no has hecho ninguna, la app te avisa para que no la pierdas.",
  },
  {
    q: "¿Los puntos extra del reto cuentan en el ranking?",
    a: "No. Solo sirven para canjear recompensas: no cuentan para el ranking ni para tu nivel. Y canjear tampoco los baja.",
  },
  {
    q: "¿Qué pasa si «Mi cuenta» no coincide con mi banco?",
    a: "Corrígela con el lápiz en la pestaña Personal. El nuevo valor se arrastra a los meses siguientes.",
  },
  {
    q: "¿Cómo añado a mis hijos?",
    a: "Quien creó el hogar activa el Modo familia en Configuración → Modo del hogar y los añade en Hijos con su nombre y su mes y año de nacimiento. De 6 a 13 años tienen un perfil que gestionan los adultos y, desde los 14, pueden tener su propia cuenta.",
  },
  {
    q: "¿Qué es el modo infantil?",
    a: "Una pantalla sencilla para los peques de 6 a 13 años con sus tareas, rutinas, una mascota, premios y mensajes para los adultos. Las tareas que marcan las aprueba un adulto, y para salir hace falta un PIN.",
  },
  {
    q: "¿Puedo pasar mi calendario de Google o del iPhone a HogarGo?",
    a: "Sí. En el Calendario, con el botón de arriba, importa un archivo .ics de Google Calendar, Outlook o el iPhone. También puedes exportar tus eventos a .ics o añadir uno al calendario del móvil.",
  },
  {
    q: "¿Cómo sé lo que caduca en casa?",
    a: "Al vaciar el carro de una lista, pasa lo comprado a Compra → Despensa: la caducidad se estima según el tipo de producto y puedes cambiarla. Con HogarPlus la lee de una foto del envase y te avisa de lo que caduca hoy o mañana. Con el menú ⋮ de cada producto lo marcas como consumido o lo eliminas.",
  },
  {
    q: "¿Qué widgets tiene HogarGo?",
    a: "Cuatro del calendario: Hoy y mañana (lo siguiente y cuánto falta), Día (hora a hora), Semana y Mes. En el del mes, toca un día y ves lo que tiene sin abrir la app. Mantén pulsada la pantalla de inicio, entra en Widgets y busca HogarGo.",
  },
  {
    q: "¿Cuándo es más barato poner la lavadora?",
    a: "En Economía → Utilidades → Precio de la luz ves el precio de cada hora y la franja más barata que queda. Con HogarPlus, las tareas de lavadora, lavavajillas, secadora, plancha u horno te la muestran al marcarlas.",
  },
  {
    q: "¿Qué es «Previsto a fin de mes»?",
    a: "Cómo acabará el mes: Mi cuenta, más el ingreso que aún no has confirmado, más o menos lo que te deben o debes en el hogar. Cuando cobres, pulsa «Confirmar» y el ingreso entra en Mi cuenta.",
  },
  {
    q: "¿Lo que ahorro cuenta como gasto?",
    a: "No. Con «Ahorrar» el dinero sale de Mi cuenta y se ve aparte, en verde, como Ahorrado. Tus finanzas personales solo las ves tú, y con el ojo ocultas los importes. Al pie de la tarjeta, «Total» suma tu cuenta y tus ahorros.",
  },
  {
    q: "Si pago HogarPlus, ¿los demás del hogar también lo tienen?",
    a: "Sí. HogarPlus va con tu cuenta y se activa en los hogares que has creado: lo disfrutan todos sus miembros. Aunque borres un hogar, la compra sigue en tu cuenta.",
  },
  {
    q: "He cambiado de móvil, ¿pierdo mis datos?",
    a: "No. Inicia sesión con la misma cuenta y todo estará ahí. Si tenías HogarPlus, pulsa «Restaurar compras».",
  },
  {
    q: "¿Cómo elimino mi cuenta?",
    a: "En Configuración → Opciones generales → Datos de la aplicación → Eliminar mi cuenta. Escribe ELIMINAR y vuelve a iniciar sesión para confirmar.",
  },
];
