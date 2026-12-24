import type { AdventDay } from "@/types/advent";

/**
 * Contenido completo de los 24 días (1 al 24 de diciembre).
 *
 * Cómo conectar tus fotos y audios locales:
 * - Fotos: guárdalas en `public/memories/` y agrega la ruta en `imageSrc`, `puzzleImageSrc` o `rewardImageSrc`.
 *   - Día 3 (puzzle): `public/memories/dia-03-puzzle.jpg` y premio `public/memories/dia-03-premio.jpg`
 *   - Días de foto: `dia-04.jpg`, `dia-08.jpg`, `dia-12.jpg`, `dia-16.jpg`, `dia-20.jpg`,
 *     `dia-22-1.jpg`, `dia-22-2.jpg`, `dia-24.jpg`
 * - Audios / Video: guárdalos en `public/media/` y agrega la ruta en `src`.
 *   - Audios: `dia-05.mp3`, `dia-15.mp3`, `dia-23.mp3`
 *   - Video: `dia-24.mp4`
 */
export const ADVENT_DAYS: AdventDay[] = [
  {
    day: 1,
    dateLabel: "1 de diciembre",
    title: "El primer sobre de diciembre",
    teaser: "Bienvenida a estos 24 días hasta Navidad.",
    theme: "letter",
    sealIcon: "quill",
    letter: {
      language: "es",
      languageLabel: "Español",
      salutation: "Hola, Eu,",
      paragraphs: [
        "Hoy arranca diciembre y quería inaugurarlo dejándote este pequeño rincón armado especialmente para ti. La idea es sencilla: que de aquí al 24 tengas veinticuatro pausas bonitas en medio de tus días, sin afán y a tu ritmo.",
        "Detrás de cada sobre fui guardando notas, música que me recuerda a ti, algunas fotos y un par de retos pensados para sacarte una sonrisa. Todo está sincronizado con la hora de Chicago, así que cada medianoche se va a desbloquear algo nuevo por acá.",
        "Me hace mucha ilusión compartir este mes contigo y acompañarte un ratito cada día. Bienvenida a tu calendario.",
      ],
      highlightedPhrase: {
        original: "Veinticuatro sobres, un detalle por día hasta Navidad.",
        meaning: "Veinticuatro sobres, un detalle por día hasta Navidad.",
      },
      signature: "Con mucho cariño, Jacobo",
      postscript:
        "P.D. Cada medianoche de Chicago se abre el siguiente sobre.",
    },
  },
  {
    day: 2,
    dateLabel: "2 de diciembre",
    title: "Una canción para hoy",
    teaser: "La música que me acordó de ti hoy.",
    theme: "song",
    sealIcon: "music",
    song: {
      title: "Sea of Love",
      artist: "Cat Power",
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=CbMeAOTPJzM",
      dedication:
        "Me acordé de ti apenas escuché esta canción. Tiene justo esa calma y esa vibra bonita que siento cada vez que hablamos. Escúchala un rato hoy.",
    },
  },
  {
    day: 3,
    dateLabel: "3 de diciembre",
    title: "Un pequeño reto",
    teaser: "Hoy no hay carta larga, te toca armar algo rápido.",
    theme: "puzzle",
    sealIcon: "puzzle",
    puzzle: {
      salutation: "Hola Eu,",
      instructions: [
        "Hoy toca variar un poco y dejar las cartas largas a un lado. Como sé que te gustan los juegos, te armé este rompecabezas rápido para ver qué tan ágil estás hoy.",
        "Funciona tanto en el cel como en el compu. Ármalo para reclamar tu premio de hoy (y me mandas captura cuando lo completes).",
        "Un abrazo,",
      ],
      signature: "Jacobo",
      // Guarda tus 2 imágenes en public/memories/ y escribe sus rutas aquí:
      // puzzleImageSrc: "/memories/dia-03-puzzle.jpg",
      // rewardImageSrc: "/memories/dia-03-premio.jpg",
      puzzleImageSrc: "/memories/dia-03-puzzle.jpg",
      rewardImageSrc: "/memories/dia-03-premio.jpg",
      completionMessage:
        "¡Felicidades, lo lograste!",
    },
  },
  {
    day: 4,
    dateLabel: "4 de diciembre",
    title: "Un pedacito de por acá",
    teaser: "Una postal desde la montaña pensada en ti.",
    theme: "polaroid",
    sealIcon: "camera",
    polaroid: {
      heading: "DESDE MANIZALES",
      photos: [
        {
          // Guarda tu foto en public/memories/dia-04.jpg y escribe "/memories/dia-04.jpg"
          imageSrc: "/memories/dia-04.jpg",
          caption: "Un respiro en medio de la montaña",
          dateLabel: "4 de diciembre",
          location: "Caldas, Colombia",
          fallbackMood: "candle",
        },
      ],
      story:
        "Siempre que veo un paisaje así de tranquilo me dan ganas de mandártelo. Es de esos momentos en los que uno solo piensa en qué bacano sería tenerte aquí al lado.",
    },
  },
  {
    day: 5,
    dateLabel: "5 de diciembre",
    title: "Pra você hoje",
    teaser: "Um recado em português para o seu dia.",
    theme: "letter",
    sealIcon: "quill",
    letter: {
      language: "pt",
      languageLabel: "Português",
      salutation: "Ei, Eu,",
      paragraphs: [
        "Hoje quis te escrever em português só para desejar que você tenha um dia bem leve e tranquilo aí em Chicago.",
        "É muito bom poder conversar com você e compartilhar as coisas do dia a dia. Obrigado por ser sempre tão atenciosa e por ter essa energia tão linda.",
      ],
      highlightedPhrase: {
        original: "Gosto muito de você e de tudo o que a gente constrói.",
        meaning: "Me gustas mucho tú y todo lo que construimos.",
      },
      translationSalutation: "Hey, Eu,",
      translationParagraphs: [
        "Hoy quise escribirte en portugués solo para desearte que tengas un día muy ligero y tranquilo allá en Chicago.",
        "Es muy bueno poder conversar contigo y compartir las cosas del día a día. Gracias por ser siempre tan atenta y por tener esa energía tan linda.",
      ],
      signature: "Com carinho, Jacobo",
      postscript: "P.D. Aproveita bem o seu dia.",
      translationSignature: "Con cariño, Jacobo",
      translationPostscript: "P.D. Aprovecha bien tu día.",
    },
  },
  {
    day: 6,
    dateLabel: "6 de diciembre",
    title: "Algo tranquilo para tu domingo",
    teaser: "Una canción chill de Daft Punk para acompañar el día.",
    theme: "song",
    sealIcon: "music",
    song: {
      title: "Something About Us",
      artist: "Daft Punk",
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=sOS9aOIXPEk",
      dedication:
        "La melodía más chill del mundo para bajarle el ritmo al domingo. Ignora el primer verso literal y quédate con el mood y el 'there's something about us'.",
    },
  },
  {
    day: 7,
    dateLabel: "7 de diciembre",
    title: "Un audio rápido",
    teaser: "Hoy tocó cambiar el texto por un mensaje de voz.",
    theme: "audio",
    sealIcon: "mic",
    media: {
      kind: "audio",
      // Audio del Día 7 guardado en public/media/dia-07.mp3
      src: "/media/dia-07.mp3",
      title: "Dale play antes de seguir con tu día",
      subtitle: "NOTA DE VOZ · DÍA 7",
      durationHint: "1:24",
      transcriptOrNote:
        "Hoy quise cambiar el texto por un audio rápido. Ponte audífonos un segundo y dale play.",
    },
  },
  {
    day: 8,
    dateLabel: "8 de diciembre",
    title: "Una foto que me encanta",
    teaser: "Un detalle guardado en mis favoritos.",
    theme: "polaroid",
    sealIcon: "camera",
    polaroid: {
      heading: "MI FOTO FAVORITA",
      photos: [
        {
          // Foto de Eukarys: guárdala en public/memories/dia-08.jpg y escribe "/memories/dia-08.jpg"
          imageSrc: "/memories/dia-08.jpg",
          caption: "Siempre linda",
          dateLabel: "8 de diciembre",
          location: "Guardada en favoritos",
          fallbackMood: "stars",
        },
      ],
      story:
        "No importa cuántas veces vea esta foto, siempre me parece que sales súper linda. Tenía que dejarla guardada aquí en el calendario.",
    },
  },
  {
    day: 9,
    dateLabel: "9 de diciembre",
    title: "Pequeñas cosas que me gustan de ti",
    teaser: "Un par de detalles tuyos que siempre noto.",
    theme: "letter",
    sealIcon: "heart",
    letter: {
      language: "es",
      languageLabel: "Español",
      salutation: "Hola Eu,",
      paragraphs: [
        "Hoy no quería escribir una carta larga, solo dejarte por escrito un par de cosas tuyas que quizá ni notas, pero que a mí me gustan mucho:",
        "Me encanta cómo te emocionas cuando me cuentas algún plan, una idea o algo que te salió bien. También me gusta lo fácil que es hablar contigo y cómo haces que hasta la charla más normal del día se vuelva de mis momentos favoritos.",
        "Y admiro mucho las ganas que le metes a tus proyectos y a todo lo que te propones, incluso en los días pesados. Me alegra un montón verte avanzar.",
      ],
      signature: "Un abrazo, Jacobo",
    },
  },
  {
    day: 10,
    dateLabel: "10 de diciembre",
    title: "Dez dias por aqui",
    teaser: "Um recado rápido em português neste décimo dia.",
    theme: "letter",
    sealIcon: "star",
    letter: {
      language: "pt",
      languageLabel: "Português",
      salutation: "Oi, Eu,",
      paragraphs: [
        "Já chegamos ao décimo dia por aqui e hoje eu queria falar de uma coisa que eu gosto muito em você: o seu jeito criativo e o quanto você é inteligente.",
        "Acho muito massa como você se envolve nos seus projetos, lidera ideias e sempre dá um jeito de resolver tudo. Não é só o quanto você é linda, mas o quanto você manda bem no que faz.",
      ],
      highlightedPhrase: {
        original: "Você é incrível e manda muito bem em tudo o que constrói.",
        meaning: "Eres increíble y te sale súper bien todo lo que construyes.",
      },
      translationSalutation: "Hola, Eu,",
      translationParagraphs: [
        "Ya llegamos al décimo día por aquí y hoy quería hablar de algo que me gusta mucho de ti: tu lado creativo y lo inteligente que eres.",
        "Me parece muy bacano cómo te involucras en tus proyectos, lideras ideas y siempre encuentras la forma de resolver todo. No es solo lo linda que eres, sino lo bien que te va en lo que haces.",
      ],
      signature: "Um abraço, Jacobo",
      translationSignature: "Un abrazo, Jacobo",
    },
  },
  {
    day: 11,
    dateLabel: "11 de diciembre",
    title: "Viernes de sorpresa",
    teaser: "Raspa la tarjeta de hoy para ver qué te ganaste.",
    theme: "voucher",
    sealIcon: "gift",
    voucher: {
      instruction:
        "Hoy tocó cambiar las cartas por algo rápido para arrancar el fin de semana. Elige una tarjeta, ráspala y mándame captura de lo que te salió.",
      prizes: [
        "Vale por una noche de películas o serie (tú eliges todo, cero quejas).",
        "Vale por una noche de juegos (el que tú quieras) donde te dejo ganar… mentira, pero jugamos.",
        "Vale por pedir lo que se te antoje de comer por mi cuenta.",
      ],
      footerNote: "Mándame pantallazo para hacerlo válido hoy mismo.",
    },
  },
  {
    day: 12,
    dateLabel: "12 de diciembre",
    title: "Un atardecer que me acordó de ti",
    teaser: "Un cielo de estos días guardado en la mitad del calendario.",
    theme: "polaroid",
    sealIcon: "camera",
    polaroid: {
      heading: "DÍA 12 · MITAD DE DICIEMBRE",
      photos: [
        {
          // Guarda tu foto en public/memories/dia-12.jpg y escribe "/memories/dia-12.jpg"
          imageSrc: "/memories/dia-12.jpg",
          caption: "Colores de fin de tarde",
          dateLabel: "12 de diciembre",
          location: "Manizales, Caldas",
          fallbackMood: "moon",
        },
      ],
      story:
        "Ya llegamos a la mitad de los sobres. Me gustan mucho los atardeceres así de limpios, y apenas vi este pensé en dejártelo guardado por acá.",
    },
  },
  {
    day: 13,
    dateLabel: "13 de diciembre",
    title: "Un domingo de bossa nova",
    teaser: "Una canción en portugués para acompañar tu domingo.",
    theme: "song",
    sealIcon: "music",
    song: {
      title: "Onde Anda Você",
      artist: "Vinícius de Moraes & Toquinho",
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=Gb5sbORA62w",
      dedication:
        "Para acompañar este domingo tranquilo con algo en portugués. Tiene una vibra súper cálida y relajada, de esas canciones que dan ganas de dejar sonando de fondo todo el día.",
    },
  },
  {
    day: 14,
    dateLabel: "14 de diciembre",
    title: "Pra começar bem a semana",
    teaser: "Um incentivo para esta segunda-feira.",
    theme: "letter",
    sealIcon: "quill",
    letter: {
      language: "pt",
      languageLabel: "Português",
      salutation: "Ei, Eu,",
      paragraphs: [
        "Passando por aqui nesta segunda-feira só para te lembrar o quanto eu acredito em você e em tudo o que você é capaz de conquistar.",
        "Sei que às vezes os dias são corridos e exigem muito, mas você tem uma força e uma dedicação incríveis. Dá muito orgulho ver o jeito como você enfrenta cada desafio e segue firme nos seus planos. Vai com tudo nesta semana, você vai mandar bem demais.",
      ],
      highlightedPhrase: {
        original:
          "Eu acredito muito em você. Vai com tudo nessa semana, você consegue!",
        meaning:
          "Creo muchísimo en ti. ¡Ve con toda esta semana, tú puedes!",
      },
      translationSalutation: "Hey, Eu,",
      translationParagraphs: [
        "Pasando por aquí este lunes solo para recordarte lo mucho que creo en ti y en todo lo que eres capaz de lograr.",
        "Sé que a veces los días son pesados y exigen mucho, pero tienes una fuerza y una dedicación increíbles. Da mucho orgullo ver la forma en que enfrentas cada reto y sigues firme con tus planes. Ve con toda esta semana, te va a ir súper bien.",
      ],
      signature: "Com muito carinho, Jacobo",
      translationSignature: "Con mucho cariño, Jacobo",
    },
  },
  {
    day: 15,
    dateLabel: "15 de diciembre",
    title: "De mis caminatas por acá",
    teaser: "Una foto de mis salidas a caminar por estos lados.",
    theme: "polaroid",
    sealIcon: "camera",
    polaroid: {
      heading: "EN RUTA · DÍA 15",
      photos: [
        {
          // Foto guardada en public/memories/dia-16.jpg
          imageSrc: "/memories/dia-16.jpg",
          caption: "Un respiro en el sendero",
          dateLabel: "15 de diciembre",
          location: "Caldas, Colombia",
          fallbackMood: "snow",
        },
      ],
      story:
        "Sabes que me encanta salir a caminar y perderme un rato por estos lados. Esta foto es de una de esas salidas, te la dejo por acá para compartirte un poco de lo que hago por aquí.",
    },
  },
  {
    day: 16,
    dateLabel: "16 de diciembre",
    title: "Antes de dormir",
    teaser: "Un audio corto para cerrar el día con calma.",
    theme: "audio",
    sealIcon: "mic",
    media: {
      kind: "audio",
      // Audio del Día 16 guardado en public/media/dia-16.mp3
      src: "/media/dia-16.mp3",
      title: "Para el momento del día que quieras",
      subtitle: "NOTA DE VOZ · DÍA 16",
      durationHint: "1:31",
      transcriptOrNote:
        "Ponte audífonos un momento y dale play cuando estés lista para escucharlo.",
    },
  },
  {
    day: 17,
    dateLabel: "17 de diciembre",
    title: "O quanto eu gosto do que a gente tem",
    teaser: "Uma semana pro Natal e algumas coisas que eu queria te dizer.",
    theme: "letter",
    sealIcon: "heart",
    letter: {
      language: "pt",
      languageLabel: "Português",
      salutation: "Ei, Eu,",
      paragraphs: [
        "Já falta só uma semana para o Natal, e parando para pensar em tudo o que já compartilhamos neste mês, percebi como o tempo voa quando a companhia é boa.",
        "O que eu mais gosto em nós dois é a leveza de poder ser quem a gente é, sem filtro nenhum. Poder te contar desde algo importante até a maior bobagem do meu dia, sabendo que você sempre está ali com esse seu jeito atencioso e tão seu, faz toda a diferença.",
        "Gosto muito da sua energia, da sua criatividade e da forma tranquila com que você deixa a minha rotina mais bonita. Daqui a três dias já é dia 20, e eu só fico ainda mais feliz por ter você comigo.",
      ],
      highlightedPhrase: {
        original: "Com você, até os dias comuns ficam muito melhores.",
        meaning: "Contigo, hasta los días comunes se vuelven mucho mejores.",
      },
      translationSalutation: "Hey, Eu,",
      translationParagraphs: [
        "Ya falta solo una semana para Navidad, y parando a pensar en todo lo que ya compartimos este mes, me doy cuenta de cómo vuela el tiempo cuando la compañía es buena.",
        "Lo que más me gusta de nosotros dos es la tranquilidad de poder ser quienes somos, sin filtros. Poder contarte desde algo importante hasta la mayor bobada de mi día, sabiendo que siempre estás ahí con esa forma tan atenta y tan tuya, hace toda la diferencia.",
        "Me gusta muchísimo tu energía, tu creatividad y la forma tan serena con la que haces más bonita mi rutina. En tres días ya es 20, y no puedo estar más feliz de tenerte conmigo.",
      ],
      signature: "Com muito carinho, Jacobo",
      postscript: "P.D. Obrigado por fazer parte dos meus dias assim.",
      translationSignature: "Con mucho cariño, Jacobo",
      translationPostscript: "P.D. Gracias por hacer parte de mis días así.",
    },
  },
  {
    day: 18,
    dateLabel: "18 de diciembre",
    title: "Un clásico para el viernes",
    teaser: "Una canción tranquila para ir cerrando la semana.",
    theme: "song",
    sealIcon: "music",
    song: {
      title: "Eu Sei Que Vou Te Amar",
      artist: "Vinícius de Moraes, Maria Creuza & Toquinho",
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=10bntxy4848",
      dedication:
        "Uno de los mejores clásicos que hay para cerrar el viernes con calma. Tiene una guitarra y una vibra súper tranquilas que siempre me hacen pensar en ti.",
    },
  },
  {
    day: 19,
    dateLabel: "19 de diciembre",
    title: "Ya casi llegamos al 24",
    teaser: "Un saludo de sábado por acá.",
    theme: "letter",
    sealIcon: "sparkles",
    letter: {
      language: "es",
      languageLabel: "Español",
      salutation: "Hey, Eu,",
      paragraphs: [
        "Ya llegamos al día 19 y solo quedan cinco sobres para terminar el calendario.",
        "Quería pasar a saludarte este sábado y desearte un día súper tranquilo. Qué bueno ha sido compartir este mes contigo y tenerte siempre por acá.",
      ],
      signature: "Con cariño, Jacobo",
      postscript: "P.D. Mañana se desbloquea el 20.",
    },
  },
  {
    day: 20,
    dateLabel: "20 de diciembre",
    title: "Lo que eres en mis días",
    teaser: "Nuestro primer 20 · Carta, foto y canción.",
    theme: "anniversary",
    sealIcon: "crown",
    specialBadge: "Primer Mes",
    letter: {
      language: "es",
      languageLabel: "Español · Português",
      salutation: "Querida Eu,",
      paragraphs: [
        "Si alguien me preguntara cómo se siente este mes contigo, creo que no hablaría de fechas ni de horas, sino de esa sensación tranquila de llegar a un lugar donde uno puede respirar hondo y soltar el peso del día. En eso te has convertido para mí.",
        "Tienes una forma muy particular de iluminar lo cotidiano sin siquiera intentarlo. Basta un mensaje tuyo en medio de la rutina, tu risa al otro lado del teléfono o esa mirada tuya cuando estás contando algo que te apasiona, para que un día cualquiera cambie de color por completo.",
        "Admiro muchísimo la fuerza silenciosa con la que sacas adelante tus metas, la sensibilidad con la que ves el mundo y ese corazón tan bonito que tienes, incluso cuando estás cansada. Me encanta conocerte poco a poco y descubrir que siempre hay algo nuevo en ti que me termina gustando más.",
        "Hoy celebramos nuestro primer 20, y aunque apenas estemos empezando y nos queden mil cosas por vivir, me quedo con la certeza de que caminar este pedazo de la vida contigo es de las mejores cosas que me están pasando. Feliz mês, minha linda. Te quero muito.",
      ],
      highlightedPhrase: {
        original: "Eres esa calma bonita que no sabía que estaba buscando.",
        meaning: "Eres esa calma bonita que no sabía que estaba buscando.",
      },
      signature: "Con cariño, Jacobo",
      postscript:
        "P.D. Abajo dejé una foto y una canción para cerrar nuestro primer 20.",
    },
    polaroid: {
      heading: "UN RECUERDO DE NUESTRO PRIMER 20",
      photos: [
        {
          // Guarda tu foto en public/memories/dia-20.jpg y escribe "/memories/dia-20.jpg"
          imageSrc: "/memories/dia-20.jpg",
          caption: "20 de diciembre · Nuestro primer mes",
          dateLabel: "Nuestro Mes",
          location: "Manizales, Colombia",
          fallbackMood: "heart",
        },
      ],
      story:
        "Para acompañar la carta de hoy, te dejo esta foto de por acá. Siempre me gusta compartirte un pedacito de mi semana.",
    },
    song: {
      title: "My Kind of Woman",
      artist: "Mac DeMarco",
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=_R3B2Xr8kwQ",
      dedication:
        "Para cerrar nuestro primer 20 con algo bien chill de Mac DeMarco. Me encanta esta canción para dedicártela hoy.",
    },
  },
  {
    day: 21,
    dateLabel: "21 de diciembre",
    title: "Primeiro dia de inverno por aí",
    teaser: "Arrancando a última semana antes do Natal.",
    theme: "letter",
    sealIcon: "star",
    letter: {
      language: "pt",
      languageLabel: "Português",
      salutation: "Oi, Eu,",
      paragraphs: [
        "Hoje é 21 de dezembro, oficialmente o primeiro dia de inverno e a noite mais longa do ano por aí em Chicago.",
        "Enquanto aqui o clima segue normal, imagino o frio que já deve estar fazendo desse lado. Passando só para desejar uma ótima segunda-feira nessa última semana antes do Natal — se agasalha bem e toma algo quente hoje!",
      ],
      highlightedPhrase: {
        original: "Boa segunda-feira! Cuide-se bem nesse frio de Chicago.",
        meaning: "¡Feliz lunes! Cuídate mucho en ese frío de Chicago.",
      },
      translationSalutation: "Hola, Eu,",
      translationParagraphs: [
        "Hoy es 21 de diciembre, oficialmente el primer día de invierno y la noche más larga del año por allá en Chicago.",
        "Mientras aquí el clima sigue normal, me imagino el frío que ya debe estar haciendo de ese lado. Pasando solo para desearte un excelente lunes en esta última semana antes de Navidad — ¡abrígate bien y tómate algo caliente hoy!",
      ],
      signature: "Um abraço, Jacobo",
      translationSignature: "Un abrazo, Jacobo",
    },
  },
  {
    day: 22,
    dateLabel: "22 de diciembre",
    title: "Dos momentos de por acá",
    teaser: "Un par de fotos de mi semana.",
    theme: "polaroid",
    sealIcon: "camera",
    polaroid: {
      heading: "DÍA 22 · DOS POSTALES",
      photos: [
        {
          // Guarda tu foto 1 en public/memories/dia-22-1.jpg y escribe "/memories/dia-22-1.jpg"
          imageSrc: "/memories/dia-22-1.jpg",
          caption: "Un rato de calma",
          dateLabel: "Postal I",
          location: "Manizales",
          fallbackMood: "candle",
        },
        {
          // Guarda tu foto 2 en public/memories/dia-22-2.jpg y escribe "/memories/dia-22-2.jpg"
          imageSrc: "/memories/dia-22-2.jpg",
          caption: "Y otro de estos días",
          dateLabel: "Postal II",
          location: "Caldas, Colombia",
          fallbackMood: "stars",
        },
      ],
      story:
        "Para variar un poco hoy te dejé dos fotos juntas de cosas de mi semana. Siempre me gusta enseñarte un poco de lo que ando haciendo por acá.",
    },
  },
  {
    day: 23,
    dateLabel: "23 de diciembre",
    title: "La víspera del 24",
    teaser: "Una nota de víspera y un clásico decembrino de por acá.",
    theme: "letter",
    sealIcon: "music",
    letter: {
      language: "es",
      languageLabel: "Español",
      salutation: "Hola, Eu,",
      paragraphs: [
        "Feliz 23 de diciembre. Ya mañana cerramos este calendario y entramos oficialmente en Nochebuena, así que antes de llegar al último sobre quería pasar a saludarte con calma.",
        "Ojalá estés pasando un muy buen día, disfrutando el ambiente de estas fechas sin afán y rodeada de cosas bonitas. Gracias por abrir estos sobres conmigo durante todo el mes y por hacer que cada detalle haya valido tanto la pena.",
        "Abajo te dejé una canción bien típica de diciembre aquí en Colombia para que la escuches un rato y le pongas algo de sabor decembrino de por acá a tu día.",
      ],
      signature: "Un abrazo grande, Jacobo",
      postscript: "P.D. Nos vemos mañana en el último sobre.",
    },
    song: {
      title: "Cariñito",
      artist: "Rodolfo Aicardi con Los Hispanos",
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=8XKWCugA5LQ",
      dedication:
        "Un poco de música decembrina colombiana de verdad para ir calentando motores antes del 24. A ver qué tal te suena este clásico de por acá.",
    },
  },
  {
    day: 24,
    dateLabel: "24 de diciembre",
    title: "Feliz Nochebuena, Eu",
    teaser: "El último sobre · Un recuerdo para toda la vida.",
    theme: "finale",
    sealIcon: "sparkles",
    specialBadge: "24 · Nochebuena",
    letter: {
      language: "es",
      languageLabel: "Español · Português",
      salutation: "Querida Eu,",
      paragraphs: [
        "Llegamos al sobre 24, y parece que fue ayer cuando estábamos esperando que el reloj de Chicago marcara las doce para abrir el primero. No te niego que me da un poquito de nostalgia despedir este calendario que fuimos abriendo día a día durante todo diciembre.",
        "Me gusta pensar que las cosas que de verdad importan se construyen así: sin afán, en los detalles pequeños, en las llamadas de cualquier noche y en las ganas sinceras de sacarle una sonrisa al otro. Tú tienes esa magia tan tuya de hacer que todo se sienta más cálido y más bonito con solo estar presente.",
        "Detrás de estos veinticuatro días no hay solo cartas, fotos o canciones; hay pedacitos reales de lo que siento por ti. Por eso quería cerrar el año dejándote algo que no se pierda con el tiempo, una cápsula pequeña de nuestro primer mes y nuestra primera Navidad.",
        "Ojalá este calendario se quede guardado como uno de esos recuerdos que nos duren toda la vida —para volver a abrirlo hoy, el próximo año o cuando quieras— y sonreír recordando nuestro primer diciembre juntos. Hoy termina esta cuenta regresiva, pero lo nuestro apenas está empezando.",
        "Disfruta muchísimo esta Nochebuena, abraza fuerte a los tuyos y brinda también por nosotros. Feliz Natal, minha linda. Te quero muito.",
      ],
      highlightedPhrase: {
        original:
          "Los sobres terminan hoy, pero ojalá este recuerdo nos dure toda la vida.",
        meaning:
          "Los sobres terminan hoy, pero ojalá este recuerdo nos dure toda la vida.",
      },
      signature: "Con todo mi cariño, Jacobo",
      postscript:
        "P.D. Le hablé de ti a las estrellas, y se pusieron celosas al saber que, para mí, tú brillas más que ellas.",
    },
    polaroid: {
      heading: "POSTAL DE NOCHEBUENA",
      photos: [
        {
          // Guarda tu foto en public/memories/dia-24.jpg y escribe "/memories/dia-24.jpg"
          imageSrc: "/memories/dia-24.jpg",
          caption: "Nochebuena 2026",
          dateLabel: "24 de diciembre",
          location: "Manizales, Colombia",
          fallbackMood: "snow",
        },
      ],
      story:
        "Brindo por este cierre de año, por tu sonrisa y por todo lo bueno que se viene para nosotros.",
    },
    song: {
      title: "It's Beginning To Look A Lot Like Christmas",
      artist: "Michael Bublé",
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=0bhsXykXxfg",
      dedication:
        "La última canción del calendario, para poner de fondo esta Nochebuena mientras celebras por allá. ¡Feliz Navidad!",
    },
  },
];
