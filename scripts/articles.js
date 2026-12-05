function calculateReadingTime(paragraphs) {
  const wordCount = paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

const hourInMilliseconds = 60 * 60 * 1000;
const dayInMilliseconds = 24 * hourInMilliseconds;

function getElapsedMilliseconds(createdAt, now = Date.now()) {
  const publicationTime = Date.parse(createdAt);
  if (Number.isNaN(publicationTime)) {
    throw new Error(`Fecha de publicación no válida: ${createdAt}`);
  }
  return Math.max(0, now - publicationTime);
}

function formatTimeSincePublication(createdAt, now = Date.now()) {
  const elapsed = getElapsedMilliseconds(createdAt, now);
  if (elapsed >= dayInMilliseconds) {
    const days = Math.floor(elapsed / dayInMilliseconds);
    return window.netgameI18n.formatRelativeTime(days, "day");
  }

  const hours = Math.max(1, Math.floor(elapsed / hourInMilliseconds));
  return window.netgameI18n.formatRelativeTime(hours, "hour");
}

function calculateRelevance(createdAt) {
  return Math.floor(getElapsedMilliseconds(createdAt) / 60000);
}

const articles = [
  {
    id: "horizon-forbidden-west",
    title: "Horizon Forbidden West: combate y exploración en un mundo salvaje",
    kicker: "ANÁLISIS DE JUEGOS",
    category: "JUEGOS",
    tags: ["Reviews", "Games", "PC", "Consola"],
    summary: "Analizamos el viaje de Aloy, sus combates contra máquinas y su mundo abierto: una aventura de ciencia ficción que invita a explorar sin prisas.",
    author: "Priya Nair",
    createdAt: "2026-11-05T08:27:00",
    date: "5 de noviembre de 2026",
    image: "https://picsum.photos/seed/horizon-world/1200/620",
    imageAlt: "Mundo de fantasía con máquinas y vegetación",
    featured: true,
    translations: {
      en: {
        title: "Horizon Forbidden West: combat and exploration in a wild world",
        summary: "We explore Aloy's journey, her battles against machines, and an open world that rewards taking your time.",
        imageAlt: "A fantasy landscape filled with machines and vegetation",
        body: [
          "Horizon Forbidden West expands Aloy's territory and makes every region an invitation to pause, look around, and experiment.",
          "Battles against machines remain central, but communities, secrets, and the freedom to choose your next destination give the world more depth.",
          "The adventure rewards players who follow the main story as much as those who wander among mountains, ruins, and seemingly endless horizons."
        ]
      }
    },
    body: [
      "Horizon Forbidden West amplía el territorio de Aloy y convierte cada región en una invitación a detenerse, observar y experimentar.",
      "Los combates contra máquinas siguen siendo el eje principal, pero el mundo gana profundidad gracias a sus comunidades, sus secretos y la libertad para elegir el siguiente destino.",
      "Es una aventura que recompensa tanto a quien busca la misión principal como a quien prefiere perderse entre montañas, ruinas y horizontes que parecen no tener final."
    ]
  },
  {
    id: "ghost-of-tsushima",
    title: "Ghost of Tsushima lleva el viaje de Jin Sakai a PC",
    kicker: "DESDE EL CAMPO DE BATALLA",
    category: "JUEGOS",
    tags: ["Reviews", "Games", "PC", "Consola"],
    summary: "El viaje del samurái llega a PC con combates precisos, paisajes abiertos y duelos que mantienen su fuerza.",
    author: "Keiko Fujimori",
    createdAt: "2026-11-05T16:42:00",
    date: "5 de noviembre de 2026",
    image: "https://picsum.photos/seed/ghost-tsushima/800/480",
    imageAlt: "Paisaje japonés cubierto por el viento",
    translations: {
      en: {
        title: "Ghost of Tsushima brings Jin Sakai's journey to PC",
        summary: "Jin's journey arrives on PC with precise combat, open landscapes, and duels that still carry real weight.",
        imageAlt: "A Japanese landscape swept by the wind",
        body: [
          "Ghost of Tsushima turns its historical conflict into an intimate story about honor and the choices needed to survive.",
          "The PC version preserves the beauty of its open fields and offers a comfortable way to discover its villages, legends, and side quests.",
          "Its best moments come when combat stops feeling like an obligation and becomes a quiet conversation with the surroundings."
        ]
      }
    },
    body: [
      "Ghost of Tsushima transforma su conflicto histórico en una aventura íntima sobre el honor y las decisiones necesarias para sobrevivir.",
      "La versión para PC conserva la belleza de sus campos abiertos y ofrece una forma cómoda de descubrir sus pueblos, leyendas y misiones secundarias.",
      "Sus mejores momentos llegan cuando el combate deja de sentirse como una obligación y se convierte en una conversación silenciosa con el entorno."
    ]
  },
  {
    id: "gpu-insignia",
    title: "Una nueva GPU insignia promete más rendimiento con menos consumo",
    kicker: "HARDWARE",
    category: "HARDWARE",
    tags: ["News", "Hardware", "PC"],
    summary: "Los nuevos datos apuntan a ganancias reales, aunque la experiencia seguirá dependiendo del juego y de la resolución.",
    author: "Marta Vega",
    createdAt: "2026-11-05T11:53:00",
    date: "5 de noviembre de 2026",
    image: "https://picsum.photos/seed/new-gpu/800/480",
    imageAlt: "Tarjeta gráfica iluminada",
    translations: {
      en: {
        title: "A new flagship GPU promises more performance with lower power use",
        summary: "Early figures suggest real gains, though the experience will still depend on the game and resolution.",
        imageAlt: "An illuminated graphics card",
        body: [
          "The new flagship GPU pairs architectural improvements with a major overhaul of its power management.",
          "Initial tests show notable gains at 4K resolution and in scenes with ray tracing enabled.",
          "A clear verdict will depend on full comparisons, pricing, and availability."
        ]
      }
    },
    body: [
      "La nueva GPU insignia combina mejoras de arquitectura con una revisión profunda de su gestión energética.",
      "Las primeras pruebas muestran avances importantes a resoluciones 4K y en escenas con trazado de rayos activo.",
      "La verdadera conclusión dependerá de las comparativas completas, los precios y la disponibilidad en el mercado."
    ]
  },
  {
    id: "age-of-empires-iv",
    title: "Age of Empires IV combina estrategia histórica y batallas exigentes",
    kicker: "ESTRATEGIA",
    category: "JUEGOS",
    tags: ["Reviews", "Games", "PC", "Consola"],
    summary: "Civilizaciones históricas, campañas memorables y partidas donde cada decisión económica puede cambiar el campo de batalla.",
    author: "Tomás Ferreira",
    createdAt: "2026-11-05T20:12:00",
    date: "5 de noviembre de 2026",
    image: "https://picsum.photos/seed/age-empires/800/480",
    imageAlt: "Ciudad medieval junto a un campo de batalla",
    translations: {
      en: {
        title: "Age of Empires IV blends historical strategy with demanding battles",
        summary: "Historical civilizations, memorable campaigns, and matches where every economic decision can change the battlefield.",
        imageAlt: "A medieval city beside a battlefield",
        body: [
          "Age of Empires IV returns to the genre's foundations without giving up a modern, detailed presentation.",
          "Its civilizations offer distinct playstyles, while the campaigns explain the conflicts' context without interrupting the action.",
          "Depth emerges at every stage of a match: the opening economy, supply routes, and the exact moment to launch an attack."
        ]
      }
    },
    body: [
      "Age of Empires IV vuelve a las bases del género sin renunciar a una presentación moderna y detallada.",
      "Sus civilizaciones ofrecen ritmos distintos, mientras las campañas explican el contexto de los conflictos sin interrumpir la acción.",
      "La profundidad aparece en cada fase de la partida: la economía inicial, las rutas de transporte y el momento exacto de lanzar el ataque."
    ]
  },
  {
    id: "elden-ring",
    title: "Elden Ring convierte su mundo abierto en una aventura llena de desafíos",
    kicker: "JUEGOS",
    category: "JUEGOS",
    tags: ["Reviews", "Games", "PC", "Consola"],
    summary: "Las Tierras Intermedias esconden secretos, mazmorras y jefes terribles detrás de cada horizonte.",
    author: "Priya Nair",
    createdAt: "2026-11-04T14:31:00",
    date: "4 de noviembre de 2026",
    image: "https://picsum.photos/seed/elden-ring-landscape/800/480",
    imageAlt: "Paisaje de fantasía de Elden Ring",
    weekend: true,
    translations: {
      en: {
        title: "Elden Ring turns its open world into an adventure full of challenges",
        summary: "The Lands Between hide secrets, dungeons, and fearsome bosses beyond every horizon.",
        imageAlt: "A fantasy landscape from Elden Ring",
        body: [
          "Elden Ring builds its sense of freedom through open routes, mysterious regions, and threats that can appear at any moment.",
          "Exploration matters as much as combat: a side path might lead to a difficult boss, useful gear, or an unexpected story.",
          "Its greatest achievement is creating a world that conveys danger and curiosity without explaining every step the player should take."
        ]
      }
    },
    body: [
      "Elden Ring construye su libertad a través de rutas abiertas, zonas misteriosas y amenazas que pueden aparecer en cualquier momento.",
      "La exploración es tan importante como el combate: un sendero lateral puede llevar a un jefe difícil, una pieza de equipo útil o una historia inesperada.",
      "Su mayor logro es crear un mundo que comunica peligro y curiosidad sin explicar cada paso que el jugador debe dar."
    ]
  },
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077 nos sumerge en la acción y las historias de Night City",
    kicker: "JUEGOS",
    category: "JUEGOS",
    tags: ["Reviews", "Games", "PC", "Consola"],
    summary: "Implantes, bandas y decisiones definen a V en una metrópolis donde cada encargo cuenta una historia.",
    author: "Ava Nguyen",
    createdAt: "2026-11-04T07:46:00",
    date: "4 de noviembre de 2026",
    image: "https://picsum.photos/seed/cyberpunk-city/800/480",
    imageAlt: "Ciudad futurista iluminada",
    translations: {
      en: {
        title: "Cyberpunk 2077 immerses us in the action and stories of Night City",
        summary: "Implants, gangs, and choices shape V in a metropolis where every job tells a story.",
        imageAlt: "A futuristic city lit by neon",
        body: [
          "Night City remains the real star of Cyberpunk 2077, with dense streets and stories waiting behind every contract.",
          "Modern improvements make exploration and combat flow better, especially in missions that mix stealth and action.",
          "The experience becomes more memorable when players leave the direct route and let the city set the pace."
        ]
      }
    },
    body: [
      "Night City sigue siendo el verdadero protagonista de Cyberpunk 2077, con calles densas y historias que aparecen detrás de cada contrato.",
      "Las mejoras modernas hacen que la exploración y el combate tengan una mejor continuidad, especialmente en misiones que mezclan infiltración y acción.",
      "La experiencia resulta más memorable cuando se abandona el camino directo y se permite que la ciudad marque el ritmo."
    ]
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3 convierte cada decisión en una nueva historia",
    kicker: "JUEGOS",
    category: "JUEGOS",
    tags: ["Reviews", "Games", "PC", "Consola"],
    summary: "Combate por turnos, compañeros memorables y decisiones que transforman el viaje de principio a fin.",
    author: "Ethan Park",
    createdAt: "2026-11-04T22:08:00",
    date: "4 de noviembre de 2026",
    image: "https://picsum.photos/seed/baldurs-gate-party/800/480",
    imageAlt: "Grupo de aventureros en un paisaje fantástico",
    translations: {
      en: {
        title: "Baldur's Gate 3 turns every decision into a new story",
        summary: "Turn-based combat, memorable companions, and choices that transform the journey from beginning to end.",
        imageAlt: "A party of adventurers in a fantasy landscape",
        body: [
          "Baldur's Gate 3 turns classic role-playing into a flexible system where almost every decision can open a different solution.",
          "Its companions bring meaningful conflicts and make relationships as important as combat statistics.",
          "The result is an adventure that invites players to start over and discover how another choice might have changed the story."
        ]
      }
    },
    body: [
      "Baldur's Gate 3 convierte el rol clásico en un sistema flexible donde casi toda decisión puede abrir una solución distinta.",
      "Sus compañeros aportan conflictos reales y hacen que las relaciones sean tan importantes como las estadísticas de combate.",
      "El resultado es una aventura que invita a empezar de nuevo para descubrir cómo habría cambiado la historia por otra decisión."
    ]
  },
  {
    id: "elden-ring-dlc",
    title: "Las mejores zonas secretas del nuevo contenido de Elden Ring",
    kicker: "GUÍAS",
    category: "GUÍAS",
    tags: ["Guides", "Games", "PC", "Consola"],
    summary: "Cinco recorridos opcionales que esconden nuevas armas, jefes y lugares capaces de cambiar una partida.",
    author: "David Nair",
    createdAt: "2026-11-03T09:14:00",
    date: "3 de noviembre de 2026",
    image: "https://picsum.photos/seed/elden-secret/800/480",
    imageAlt: "Ruinas fantásticas bajo un cielo oscuro",
    translations: {
      en: {
        title: "The best hidden areas in Elden Ring's new expansion",
        summary: "Five optional routes conceal new weapons, bosses, and locations that can change a playthrough.",
        imageAlt: "Fantasy ruins beneath a dark sky",
        body: [
          "The new areas keep Elden Ring's visual language and hide their main routes behind easy-to-miss paths.",
          "Each route contains specific enemies and rewards that can prove useful well before the expansion's end.",
          "Take your time exploring and bring different damage types, as the new bosses frequently change their attack patterns."
        ]
      }
    },
    body: [
      "Las nuevas zonas mantienen el lenguaje visual de Elden Ring y esconden sus rutas principales detrás de senderos poco claros.",
      "Cada recorrido contiene enemigos específicos y recompensas que pueden resultar útiles mucho antes del final del contenido.",
      "Conviene explorar sin prisa y llevar diferentes tipos de daño, ya que los nuevos jefes cambian sus patrones con frecuencia."
    ]
  },
  {
    id: "xbox-hardware-holidays-2026",
    title: "Xbox presenta nuevos accesorios para jugar durante las fiestas",
    kicker: "HARDWARE Y ACCESORIOS",
    category: "HARDWARE",
    tags: ["News", "Hardware", "PC", "Consola", "Periféricos"],
    summary: "Mandos personalizados, ediciones especiales y accesorios para PC y consola destacan en la selección de hardware de Xbox para estas fiestas.",
    author: "Lucía Martín",
    createdAt: "2026-12-04T11:26:00",
    date: "4 de diciembre de 2026",
    image: "https://picsum.photos/seed/xbox-accessories-2026/1200/620",
    imageAlt: "Mando y accesorios para videojuegos sobre un escritorio",
    translations: {
      en: {
        title: "Xbox unveils new accessories for the holiday season",
        summary: "Custom controllers, special editions, and PC and console accessories feature in Xbox's holiday hardware selection.",
        imageAlt: "A controller and gaming accessories on a desk",
        body: [
          "Xbox has gathered accessories at different price points, from customizable Design Lab controllers to special editions inspired by Gears of War: E-Day and Forza Horizon 6.",
          "The selection also includes PC peripherals such as keyboards, mice, and headsets, along with charging docks and options for gaming on the go.",
          "One of the new products is the compact Xbox Nano Controller. The range shows how manufacturers are expanding their ecosystems beyond the console."
        ]
      }
    },
    body: [
      "Xbox ha reunido una selección de accesorios para distintos presupuestos, desde mandos personalizables de Design Lab hasta ediciones temáticas de Gears of War: E-Day y Forza Horizon 6.",
      "La propuesta también incluye periféricos para PC, como teclados, ratones y auriculares, además de bases de carga y opciones para jugar fuera de casa.",
      "Entre las novedades destaca el mando Xbox Nano, de formato compacto. La variedad de accesorios muestra cómo los fabricantes amplían sus ecosistemas más allá de la consola."
    ]
  },
  {
    id: "where-winds-meet-dlss-5",
    title: "Where Winds Meet incorpora DLSS 5 y nuevas mejoras visuales en PC",
    kicker: "TECNOLOGÍA PARA JUEGOS",
    category: "HARDWARE",
    tags: ["News", "Hardware", "Games", "PC"],
    summary: "La tecnología de NVIDIA llega al juego de acción y mundo abierto con mejoras de iluminación y materiales, mientras el equipo conserva el control artístico.",
    author: "Sergio Vidal",
    createdAt: "2026-11-24T16:33:00",
    date: "24 de noviembre de 2026",
    image: "https://picsum.photos/seed/where-winds-dlss/800/480",
    imageAlt: "Paisaje de fantasía oriental con canales y montañas",
    translations: {
      en: {
        title: "Where Winds Meet adds DLSS 5 and visual enhancements on PC",
        summary: "NVIDIA's technology comes to the open-world action game with lighting and material enhancements that developers can tune to fit their art direction.",
        imageAlt: "An East Asian fantasy landscape with canals and mountains",
        body: [
          "NVIDIA announced DLSS 5 support for Where Winds Meet, expanding the list of games compatible with its neural rendering technology.",
          "The technology aims to add detail to scene lighting and materials. NVIDIA says developers can tune the result to preserve each game's art direction.",
          "The announcement reflects how image reconstruction and AI-assisted rendering are becoming a regular part of PC graphics updates."
        ]
      }
    },
    body: [
      "NVIDIA anunció la llegada de DLSS 5 a Where Winds Meet, ampliando la lista de juegos compatibles con su tecnología de renderizado neuronal.",
      "La propuesta busca añadir detalle a la iluminación y los materiales de las escenas. Según la compañía, los desarrolladores pueden ajustar el resultado para mantener la dirección artística del juego.",
      "El anuncio refleja cómo las técnicas de reconstrucción de imagen y renderizado asistido por IA se están convirtiendo en parte habitual de las novedades gráficas para PC."
    ]
  },
  {
    id: "path-of-exile-2-full-release",
    title: "Path of Exile 2 prepara su lanzamiento completo para el 11 de diciembre",
    kicker: "LANZAMIENTOS DE PC",
    category: "JUEGOS",
    tags: ["News", "Games", "Hardware", "PC"],
    summary: "La versión completa dejará atrás el acceso anticipado con nuevas clases, contenido de campaña y compatibilidad con tecnologías GeForce.",
    author: "Noor Haddad",
    createdAt: "2026-12-03T07:09:00",
    date: "3 de diciembre de 2026",
    image: "https://picsum.photos/seed/path-of-exile-2-release/800/480",
    imageAlt: "Aventurero de fantasía frente a un paisaje oscuro",
    translations: {
      en: {
        title: "Path of Exile 2 full release set for December 11",
        summary: "The game leaves Early Access with new classes, campaign content, and support for GeForce technologies.",
        imageAlt: "A fantasy adventurer facing a dark landscape",
        body: [
          "Grinding Gear Games plans to take Path of Exile 2 out of Early Access on December 11, when the game will become free to play.",
          "The update will add the campaign's final two acts, the Duelist and Shadow classes, and new endgame activities. Balance changes and performance improvements are also planned.",
          "NVIDIA has confirmed day-one support for DLSS Super Resolution and Reflex. These options aim to improve image clarity and reduce latency in combat."
        ]
      }
    },
    body: [
      "Grinding Gear Games prepara la salida de Path of Exile 2 del acceso anticipado para el 11 de diciembre, cuando el juego pasará a estar disponible como título gratuito.",
      "La actualización añadirá los dos actos finales de la campaña, las clases Duelista y Sombra y nuevas actividades para el final del juego. También se esperan ajustes de equilibrio y mejoras de rendimiento.",
      "NVIDIA ha confirmado compatibilidad con DLSS Super Resolution y Reflex desde el lanzamiento. Estas opciones buscan mejorar la nitidez y reducir la latencia en los combates."
    ]
  },
  {
    id: "state-of-decay-3-preview",
    title: "State of Decay 3 llegará a Xbox PC Game Preview en marzo de 2027",
    kicker: "PRÓXIMOS VIDEOJUEGOS",
    category: "JUEGOS",
    tags: ["News", "Games", "PC"],
    summary: "Undead Labs abrirá el acceso anticipado del juego de supervivencia en PC el 2 de marzo y planea desarrollarlo junto a la comunidad.",
    author: "Iván Ortega",
    createdAt: "2026-12-02T19:42:00",
    date: "2 de diciembre de 2026",
    image: "https://picsum.photos/seed/state-of-decay-3/800/480",
    imageAlt: "Supervivientes exploran una ciudad tras un apocalipsis zombi",
    translations: {
      en: {
        title: "State of Decay 3 enters Xbox PC Game Preview in March 2027",
        summary: "Undead Labs will open the PC preview on March 2, giving players a chance to help shape the survival game's development.",
        imageAlt: "Survivors explore a city after a zombie apocalypse",
        body: [
          "Undead Labs announced that State of Decay 3 will arrive in Xbox PC Game Preview on March 2, 2027. Early Access will give more players a chance to try the game and share feedback.",
          "The game continues the series' survival focus: build a community, search for supplies, and defend against a zombie threat that can spread across the map.",
          "The studio plans significant updates throughout Early Access and intends to use player feedback to guide development before the full launch."
        ]
      }
    },
    body: [
      "Undead Labs anunció que State of Decay 3 llegará a Xbox PC Game Preview el 2 de marzo de 2027. El acceso anticipado permitirá que más jugadores prueben el juego y aporten comentarios.",
      "La propuesta mantiene el enfoque de supervivencia de la serie: formar una comunidad, buscar recursos y defenderse de una amenaza zombi que puede extenderse por el mapa.",
      "El estudio prevé publicar actualizaciones importantes durante el acceso anticipado y utilizar las opiniones de los jugadores para orientar el desarrollo antes del lanzamiento completo."
    ]
  },
  {
    id: "where-winds-meet-jiangnan",
    title: "Where Winds Meet prepara su expansión Jiangnan para el 25 de diciembre",
    kicker: "EXPANSIONES",
    category: "JUEGOS",
    tags: ["News", "Games", "PC"],
    summary: "La mayor expansión del juego hasta ahora abrirá la región de Hangzhou con nuevas historias, actividades y zonas de exploración.",
    author: "Clara Benítez",
    createdAt: "2026-12-04T23:11:00",
    date: "4 de diciembre de 2026",
    image: "https://picsum.photos/seed/where-winds-jiangnan/800/480",
    imageAlt: "Canales y puentes iluminados en una ciudad de fantasía",
    translations: {
      en: {
        title: "Where Winds Meet's Jiangnan expansion arrives December 25",
        summary: "The game's largest expansion yet opens the Hangzhou region with new stories, activities, and places to explore.",
        imageAlt: "Canals and bridges lit up in a fantasy city",
        body: [
          "The Jiangnan expansion arrives free in Where Winds Meet on December 25. Its first area is Hangzhou, a city inspired by China's Song dynasty.",
          "The announcement describes a large region with more than 50 activities and new quests, including a mystery with folk-horror elements.",
          "More content is planned for January 2027, including a new weapon and another campaign, as Jiangnan begins to grow with further areas."
        ]
      }
    },
    body: [
      "La expansión Jiangnan llegará gratis a Where Winds Meet el 25 de diciembre. Su primera zona será Hangzhou, una ciudad inspirada en la China de la dinastía Song.",
      "El anuncio describe una región extensa con más de 50 actividades y nuevas misiones, incluida una historia de misterio con elementos de terror folclórico.",
      "El contenido se ampliará en enero de 2027 con un arma nueva y otra campaña, mientras Jiangnan sirve de punto de partida para futuras zonas."
    ]
  }
];

articles.forEach((article) => {
  Object.defineProperties(article, {
    minutesAgo: {
      enumerable: true,
      get() {
        return formatTimeSincePublication(article.createdAt);
      }
    },
    relevance: {
      enumerable: true,
      get() {
        return calculateRelevance(article.createdAt);
      }
    }
  });
});
