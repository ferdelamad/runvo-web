import type { Dictionary } from "@/lib/dictionary";

/**
 * Escrita, no traducida. Two rules hold this copy together:
 *
 * 1. Nothing here is gendered at the reader. Spanish leaks assumptions through
 *    its articles and adjectives, so the copy leans on verbs and neutral nouns
 *    ("tienes las manos ocupadas", "quienes", "atiendes") rather than any
 *    -o/-a ending that would guess who is reading. The Telegram demos quote
 *    the bot's real output, which says "clienta", and stay as it says it.
 * 2. Role names stay in English. "Front Desk", "Assistant" and "Marketer" are
 *    product names, the way the founder already says them out loud.
 *
 * The owner in every demo is Yaz, and her studio is fictional. Same product
 * facts as the English file: WhatsApp only, Square deposit links, the intro
 * voice note, no reminders.
 */
export const es: Dictionary = {
  locale: "es",

  meta: {
    tagline: "Runvo pone el personal en negocios de una persona.",
    description:
      "La recepción y el asistente que nunca pudiste contratar. Runvo contesta tu WhatsApp en español o inglés, agenda en Square, cobra el depósito y te pasa el resto.",
    keywords: [
      "recepción con IA",
      "citas por WhatsApp",
      "agenda para salón de belleza",
      "recepción bilingüe",
      "depósito Square citas",
      "negocio de una persona",
    ],
  },

  common: {
    skipToContent: "Saltar al contenido",
    navLabel: "Principal",
    footerNavLabel: "Pie de página",
    languageLabel: "Idioma",
    menuLabel: "Menú",
    joinShort: "Únete",
    join: "Únete a la lista",
  },

  navLinks: [
    { href: "#how", label: "Cómo funciona" },
    { href: "#roles", label: "Roles" },
    { href: "#trust", label: "Confianza" },
    { href: "#pricing", label: "Precios" },
    { href: "#faq", label: "Preguntas" },
  ],

  hero: {
    badge: "Ya en WhatsApp · dando de alta a los primeros estudios",
    titleLead: "Conoce a tu",
    titleRest: "front desk.",
    ledeLead: "Runvo pone el personal en negocios de una persona.",
    lede: "Contesta tus mensajes en español o inglés, agenda en tu app de citas y cobra el depósito, mientras tus manos siguen en tu cita.",
    ctaPrimary: "Únete a la lista",
    ctaSecondary: "Míralo trabajar",
    proofPoints: ["Trabaja de día y de noche", "Español e inglés", "Listo en una semana"],
  },

  frontDesk: {
    contact: "Ana R.",
    initials: "AR",
    channel: "WhatsApp · 9:02 pm",
    typing: "escribiendo…",
    waiting: "Esperando a que Ana termine…",
    voiceLabel: "La voz de Yaz, grabada una vez",
    thread: [
      { side: "in", text: "Hola! Tienes algo mañana para lash fill?" },
      { side: "in", text: "después de las 3 si se puede 🙏" },
      {
        side: "out",
        voice: "0:12",
        text: "“¡Hola, soy Yaz! Estoy con una clienta, así que mi asistente virtual te ayuda a agendar.”",
      },
      {
        side: "out",
        text: "Mañana después de las 3 tengo 3:30 o 4:30 pm. El fill son $65 y toma como una hora. ¿Cuál te queda?",
      },
      { side: "in", text: "4:30 porfa" },
      {
        side: "out",
        text: "Listo, quedas el jueves a las 4:30 pm ✨ Un depósito de $15 aparta tu lugar y se descuenta de tu servicio:",
        link: { title: "Pagar depósito de $15 · Yaz Studio", url: "square.link/u/…" },
      },
    ],
    paidTitle: "Depósito pagado · agendado en Square",
    paidDetail: "Jue 4:30 pm · Lash fill · $65",
    calendarHeader: "Tu calendario",
    notices: {
      header: "Notificaciones",
      time: "ahora",
      booked: { title: "📅 Nueva cita", body: "Ana R. · Jue 4:30 pm · Lash fill · $65" },
      paid: { title: "💳 Depósito pagado", body: "$15 de Ana R. · anotado en la cita" },
    },
    footnote: "9:02 pm. Tu día ya había terminado.",
  },

  problem: {
    eyebrow: "El problema",
    statement: {
      plain:
        "Todo negocio que puede pagar una recepción tiene una. La tuya es un teléfono en silencio dentro de un cajón, y quien te escribe a las 9 pm agenda con quien conteste primero. Runvo",
      accent: " contesta en segundos, habla su idioma y conoce tus precios y tus horas reales,",
      rest: " y luego agenda la cita y cobra el depósito.",
    },
    bars: {
      slow: {
        label: "Sin recepción",
        value: "10 hrs",
        from: "9:00 pm · preguntan",
        to: "7:00 am · contestas",
      },
      fast: {
        label: "Con Runvo",
        value: "Segundos",
        from: "9:00 pm · preguntan",
        to: "9:01 pm · ya agendaron",
      },
    },
    roi: {
      line: "El mensaje de las 9 pm se vuelve una cita a las 9 pm.",
      sum: "A $150 la visita, la primera cita que rescata paga el mes.",
    },
  },

  features: {
    eyebrow: "Cómo funciona",
    title: "Todo lo que pedirías a tu recepción.",
    lede: "Agenda como tú lo harías, porque lee tus precios, tus horarios y tu app de citas. No un guion.",
    campaign: {
      title: "Conoce tus campañas.",
      body: "¿Tienes un anuncio o una promoción? Quien llega por ahí recibe una conversación hecha alrededor de esa oferta: tu precio, tus fechas y tus palabras, del primer mensaje hasta la cita.",
      tag: "Llegó por tu anuncio · promoción de noviembre",
      ask: "Hola! Vi el 20% en lash lifting, todavía aplica?",
      reply: "¡Sí! El lash lifting queda en $60 en vez de $75 hasta el 30 de nov. ¿Te busco un espacio esta semana?",
    },
    voice: {
      title: "Contesta con tu voz.",
      body: "Graba una sola vez las respuestas que más importan: tu saludo, tus consejos para la primera cita, tu promoción del momento. Las manda como notas de voz en el momento justo, así te escuchan a ti y no a un bot.",
      ask: "es mi primera vez con pestañas, cuánto dura?",
      from: "Yaz",
      duration: "0:14",
      caption: "“Un set completo la primera vez toma como dos horas. Ven cómoda, sin rímel, y trae tu playlist.”",
    },
    deposit: {
      title: "Cobra el depósito.",
      body: "Cada cita lleva su propio link de Square: tarjeta, Apple Pay o Google Pay. Te enteras en cuanto se paga, y un día antes si no se pagó.",
      message: "Un depósito de $15 aparta tu lugar:",
      linkTitle: "Pagar $15 · Yaz Studio",
      url: "square.link/u/…",
      pending: "Esperando el pago",
      paid: "Pagado · anotado en la cita",
      notice: "Ana R. pagó el depósito",
    },
    language: {
      title: "Contesta en su idioma.",
      body: "Español o inglés, en el que te escribieron. Si cambian a mitad del chat, lo sigue.",
      label: "Idioma de la conversación",
      options: ["Español", "English"],
      threads: [
        {
          ask: "Cuánto cuesta el brow lamination?",
          reply: "El brow lamination es $85 y toma una hora. El sábado tengo 10:00 am o 2:30 pm.",
        },
        {
          ask: "How much is brow lamination?",
          reply: "Brow lamination is $85 and takes an hour. Saturday I have 10:00 AM or 2:30 PM.",
        },
      ],
    },
    returning: {
      title: "Recuerda a cada cliente.",
      body: "Quien ya es cliente frecuente no recibe un saludo de desconocido, y un chat que ya va a la mitad no empieza de cero.",
      tag: "Ya vino antes · 6 visitas",
      ask: "hola! puedo ir la próxima semana?",
      reply: "¡Hola Marisol! Claro. ¿Tu brow lamination de siempre? El martes tengo 11:00 am o 3:00 pm.",
    },
    square: {
      title: "Agenda directo en tu app de citas.",
      body: "Solo los espacios que tu app de citas da por libres, nunca fuera de tu horario. Quien es nuevo llega con su correo.",
      day: "Jueves",
      newLabel: "Agendado por Runvo",
      slots: [
        { time: "11:00", label: "Marisol · Brow lamination" },
        { time: "1:30", label: "Kim · Lash fill" },
        { time: "4:30", label: "Ana R. · Lash fill", isNew: true },
      ],
    },
  },

  roles: {
    eyebrow: "El equipo",
    title: "A cada rol, su trabajo.",
    lede: "Empieza con el Front Desk. Suma el Assistant cuando quieras uno que trabaje para ti y no para tus clientes.",
    items: [
      {
        key: "desk",
        name: "Front Desk",
        price: "desde $149/mes",
        status: "available",
        body: "Habla con tus clientes por WhatsApp. Contesta, agenda y cobra el depósito.",
      },
      {
        key: "assistant",
        name: "Assistant",
        price: "$99/mes",
        status: "available",
        body: "Habla contigo por Telegram. Agenda desde un mensaje y te dice a quién pedirle reseña y quién dejó de venir.",
      },
      {
        key: "marketer",
        name: "Marketer",
        price: null,
        status: "soon",
        body: "Te mantiene visible mientras tienes las manos ocupadas: publicaciones, contenido y los mensajes que traen de vuelta a quienes ya te conocen.",
      },
    ],
    badges: { available: "Disponible ya", soon: "Próximamente" },
    tablistLabel: "Qué hace cada rol",
    scenes: [
      {
        role: 0,
        chip: "Contesta en inglés",
        title: "Contesta en el idioma en que le escriben.",
        body: "Emily escribió en inglés y le contestó en inglés, con tu precio real y tus horas reales, mientras tú estabas en una cita.",
        demo: {
          kind: "client-chat",
          contact: "Emily K.",
          initials: "EK",
          channel: "WhatsApp · 1:12 pm",
          thread: [
            { side: "in", text: "Hi! How much is a brow lamination?" },
            {
              side: "out",
              text: "Hi Emily! Brow lamination is $85 and takes about an hour. Want me to hold a spot for you?",
            },
            { side: "in", text: "yes, saturday if you can" },
            {
              side: "out",
              text: "Saturday I have 10:00 AM or 2:30 PM. Which works better?",
            },
          ],
        },
      },
      {
        role: 1,
        chip: "Agenda desde un mensaje",
        title: "Agendado con un mensaje.",
        body: "Se lo escribes como a alguien de tu equipo. Te muestra la cita y espera tu Confirmar antes de tocar Square.",
        demo: {
          kind: "nudge",
          header: "ASSISTANT · NOTIFICACIONES",
          link: "square.link/u/…",
          steps: [
            { from: "owner", body: "métele a Ana mañana 4:30, lash fill" },
            {
              title: "📅 Nueva cita",
              body: "Jue 4:30 pm · Ana R. · Lash fill · $65",
              buttons: [
                { label: "✓ Confirmar", tap: true },
                { label: "Cancelar", muted: true },
              ],
            },
            { body: "✅ Agendada en Square. Este es el mensaje del depósito para pegarle a Ana:" },
            { body: "¡Hola Ana! Quedas el jueves a las 4:30 pm. Un depósito de $15 aparta tu lugar: {link}" },
          ],
        },
      },
      {
        role: 1,
        chip: "Pide reseñas",
        title: "Pide la reseña. Tú tocas enviar.",
        body: "45 minutos después de cerrar te dice a quién falta pedirle reseña, redacta cada mensaje y te deja el envío a ti. Nunca le pide dos veces a la misma persona.",
        demo: {
          kind: "nudge",
          header: "ASSISTANT · ESTA NOCHE",
          link: "g.page/r/CTK4G…/review",
          steps: [
            {
              title: "🌙 Fin del día",
              body: "Atendiste a 4 clienta(s) hoy — 2 aún no reciben invitación de reseña.",
              buttons: [
                { label: "Ver la lista", tap: true },
                { label: "Hoy no", muted: true },
              ],
            },
            {
              title: "🌟 Reseñas — hoy",
              body: "2 clienta(s) aún sin invitación de reseña.",
              list: ["1. Valeria Ortiz Mena · 10:00", "2. Camila Rueda Soto · 17:00"],
              buttons: [
                { label: "✓ 1. Valeria" },
                { label: "🚫", muted: true },
                { label: "✓ 2. Camila" },
                { label: "🚫", muted: true },
                { label: "✍️ Redactar (2)", full: true, tap: true },
              ],
            },
            { body: "✍️ Redactando 2 mensaje(s)…" },
            {
              title: "1. Valeria Ortiz Mena",
              body: "Hola Valeria, ¡gracias por venir hoy! 🌟 Si te gustó tu cita, nos ayudarías muchísimo con una reseña rápida: {link}\n\nY como agradecimiento por tu confianza, tienes 15% en tu próxima cita con el código VUELVE15. ¡Nos vemos pronto! — Yaz",
              buttons: [{ label: "💬 WhatsApp ↗" }, { label: "📱 SMS ↗" }],
            },
            { body: "✅ 2 lista(s). Toca WhatsApp o SMS en cada una para enviarla." },
          ],
        },
      },
      {
        role: 1,
        chip: "Recupera clientes",
        title: "Se da cuenta de quién dejó de venir.",
        body: "Los lunes a las 9 te lista a quienes no han vuelto y no tienen nada agendado, con un mensaje listo para cada quien. No le escribe a nadie que ya tenga cita.",
        demo: {
          kind: "nudge",
          header: "ASSISTANT · LUNES 9:00 AM",
          link: "book.runvo.io/yaz",
          steps: [
            {
              title: "☀️ Lunes · recuperar clientas",
              body: "3 clienta(s) llevan más de 60 días sin venir y no tienen nada agendado:",
              list: [
                "1. Lucía Ferrer · última visita 12 jun",
                "2. Dani Rojas · 20 jun",
                "3. Rosa Peña · 2 jul",
              ],
              buttons: [
                { label: "✍️ Redactar (3)", tap: true },
                { label: "Esta semana no", muted: true },
              ],
            },
            { body: "✍️ Redactando 3 mensaje(s)…" },
            {
              title: "1. Lucía Ferrer",
              body: "¡Hola Lucía! Ya tiene rato 💛 Tengo unos espacios esta semana por si quieres tu cita de siempre — apártalo aquí: {link}",
              buttons: [{ label: "💬 WhatsApp ↗" }, { label: "📱 SMS ↗" }],
            },
            {
              body: "✅ 3 lista(s). Quien ya tenía cita agendada se quedó fuera de la lista.",
            },
          ],
        },
      },
      {
        role: 2,
        chip: "Te mantiene visible",
        title: "Te mantiene visible.",
        body: "Publicaciones, contenido y los mensajes que traen de vuelta a quienes ya te conocen. Todavía no existe; únete a la lista y te enteras primero.",
        demo: { kind: "soon" },
      },
    ],
    integrations: "Funciona con Square. Pronto, más plataformas de agendamiento.",
    soonNote: "Todavía dormido. Próximamente.",
  },

  trust: {
    eyebrow: "Confianza",
    title: "Contesta. No inventa.",
    body: "La pregunta no es si una IA contesta mensajes. Es si te va a dejar mal frente a alguien que lleva tres años viniendo contigo.",
    toggle: { label: "Comparar", guess: "Un bot que adivina", runvo: "Runvo" },
    guess: {
      header: "WhatsApp · Ana R.",
      ask: "Hacen microblading? Cuánto sale?",
      reply: "¡Sí! El microblading anda entre $300 y $500. ¿Te agendo esta semana? 😊",
      verdict: "No está en tu menú. No es tu precio. Ahora el problema es tuyo.",
    },
    demo: {
      clientHeader: "WhatsApp · Ana R.",
      ask: "Hacen microblading? Cuánto sale?",
      reply: "Déjame confirmarlo con Yaz y te digo en un momento.",
      ownerHeader: "Notificaciones · tú",
      handoffTitle: "Te lo pasó a ti",
      handoffBody:
        "Ana preguntó por microblading. No está en tu lista de servicios, así que no le di ningún precio.",
      muted: "En silencio en el chat de Ana hasta que respondas",
    },
    rules: [
      {
        lead: "Los precios salen de tu catálogo real.",
        rest: "Nunca “más o menos”, nunca un rango que tú no pusiste.",
      },
      {
        lead: "Lo médico, los reembolsos, las quejas y lo legal te llegan directo.",
        rest: "Eso nunca pasa por la IA: hay un filtro antes, no una instrucción.",
      },
      {
        lead: "Cuando no sabe, te lo pasa y se calla.",
        rest: "Te manda una notificación y no vuelve a ese chat hasta que tú hayas contestado.",
      },
      {
        lead: "Dice que es virtual.",
        rest: "Una vez por conversación, porque California lo exige, y porque tus clientes merecen saberlo.",
      },
      {
        lead: "Las reseñas y los mensajes de regreso esperan tu dedo.",
        rest: "Los redacta. Tú los envías, desde tu teléfono.",
      },
      {
        lead: "Se apaga con un toque.",
        rest: "Tu bandeja vuelve a ser tuya en el momento que quieras.",
      },
    ],
  },

  facts: {
    eyebrow: "En números",
    title: "Números que suman.",
    results: {
      label: "En los estudios que ya lo usan",
      items: [
        { value: "15hrs", label: "ahorradas cada mes en tareas repetitivas" },
        { value: "60%", label: "de las citas se agendan cuando cerraste o estás en una cita" },
        { value: "30%", label: "de aumento en ingresos" },
      ],
      footnote: "Con base en los datos y comentarios de nuestros clientes actuales. Se actualiza conforme se suman más estudios.",
    },
  },

  pricing: {
    eyebrow: "Precios",
    title: "Una cita al mes lo paga.",
    tiers: [
      {
        name: "Front Desk",
        price: "desde $149",
        note: "Contesta, agenda y cobra el depósito. El precio depende de cuántas bandejas llevas.",
        featured: false,
        roles: ["desk"],
      },
      {
        name: "Assistant",
        price: "$99",
        note: "El que trabaja para ti en vez de para tus clientes.",
        featured: false,
        roles: ["assistant"],
      },
      {
        name: "Los dos",
        price: "$199",
        note: "Tu recepción y tu asistente, contratados juntos.",
        featured: true,
        roles: ["desk", "assistant"],
      },
    ],
    perMonth: "/mes",
    cta: "Únete a la lista",
    closer:
      "A $150 la cita, el Front Desk se paga solo la primera vez que atrapa una que se te habría escapado. Y un cliente que conservas no es una cita: son todas las visitas que iba a hacer este año.",
    fine: "Mes a mes. Cancelas con un mensaje.",
  },

  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Lo que preguntan primero.",
    lede: "Las respuestas cortas. Para todo lo demás, escribe a hola@runvo.io y te contesta una persona.",
    items: [
      {
        q: "¿Reemplaza mi app de citas?",
        a: "No. Runvo trabaja encima de Square, y pronto de más plataformas. Lo que agenda cae en el calendario que ya usas, y lo que agendes por tu cuenta aparece cuando le preguntas cómo viene tu día.",
      },
      {
        q: "¿Qué bandejas contesta?",
        a: "WhatsApp, hoy. Las demás bandejas todavía no están activas, y esta página lo va a decir el día que una lo esté.",
      },
      {
        q: "¿Cómo funcionan los depósitos?",
        a: "Cada cita lleva su propio link de pago de Square: tarjeta, Apple Pay o Google Pay. Te llega un mensaje por Telegram cuando se paga y queda anotado en la cita. Si un día antes sigue sin pagarse, también te enteras.",
      },
      {
        q: "¿Qué pasa cuando no sabe algo?",
        a: "Se detiene, le dice al cliente que lo va a confirmar contigo y te avisa por Telegram. No vuelve a esa conversación hasta que tú respondas. Los mensajes médicos, de reembolsos, quejas o legales nunca pasan por la IA: te llegan directo.",
      },
      {
        q: "¿Mis clientes van a saber que hablan con un asistente?",
        a: "Sí. Lo dice una vez por conversación, en tu nota de voz grabada o por escrito. Es la ley en California, y también es como se cuida su confianza.",
      },
      {
        q: "¿Qué hace el Assistant que no haga el Front Desk?",
        a: "El Front Desk habla con tus clientes. El Assistant habla contigo: agenda a alguien desde un mensaje, te dice cómo viene el día y te escribe primero, al cierre por las reseñas y los lunes por quienes dejaron de venir. Todo lo que redacta, lo envías tú.",
      },
      {
        q: "¿Cuánto tarda la instalación y hay contrato?",
        a: "Más o menos una semana. Nos pasas tus servicios, precios, horarios y las reglas que quieres que siga; conectamos Square y WhatsApp y lo acompañamos contigo los primeros días. Sin contrato: mes a mes, cancelas con un mensaje.",
      },
    ],
  },

  waitlist: {
    title: "Llega primero.",
    lede: "Estamos dando de alta a los primeros diez negocios. Te va a escribir una persona, no un autorespondedor.",
    promises: ["Listo en una semana", "Español e inglés", "Cancelas cuando quieras"],
    emailLabel: "Tu correo",
    placeholder: "tu@tunegocio.com",
    submit: "Únete a la lista",
    submitting: "Enviando…",
    success: "Ya estás en la lista. Te escribo yo esta semana, en persona.",
    errors: {
      "invalid-email": "Ese correo no se ve bien — ¿lo revisas?",
      "save-failed": "Algo falló de nuestro lado. Inténtalo otra vez o escríbenos a hola@runvo.io.",
    },
  },

  footer: {
    legal: "Runvo · California · El equipo de los negocios de una persona.",
    otherLanguage: "Read in English",
  },
};
