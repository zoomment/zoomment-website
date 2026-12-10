import type { Dictionary } from './en';

const es: Dictionary = {
  meta: {
    title: 'Zoomment: comentarios gratis y de código abierto para cualquier sitio web',
    description:
      'Añade comentarios a un sitio estático, un blog o una aplicación web con un solo fragmento de código. Tus lectores no necesitan cuenta de GitHub. Sin anuncios, sin planes de pago, de código abierto.',
  },

  nav: {
    home: 'Inicio de Zoomment',
    main: 'Principal',
    benefits: 'Ventajas',
    blog: 'Blog',
    github: 'GitHub',
    donate: 'Donar',
    language: 'Idioma',
  },

  footer: {
    endLine: 'Cada publicación merece una respuesta.',
    endNote:
      'Zoomment es gratis, de código abierto y se financia con donaciones, no con anuncios.',
    chipIn: 'Aportar',
    madeBy: 'Hecho por',
    label: 'Pie de página',
    zoomment: 'Zoomment',
    benefits: 'Ventajas',
    donate: 'Donar',
    productHunt: 'Product Hunt',
    privacy: 'Política de privacidad',
    resources: 'Recursos',
    blog: 'Blog',
    widgetOptions: 'Opciones del widget',
    sourceCode: 'Código fuente',
  },

  snippet: {
    copy: 'Copiar código',
    copied: '¡Copiado!',
    pressToCopy: 'Pulsa ⌘C / Ctrl+C',
    copiedStatus: 'Código copiado al portapapeles',
    sfx: '¡Clac!',
    options: 'Todas las opciones del widget',
  },

  widget: {
    loading: 'Cargando comentarios',
  },

  home: {
    headline: { line: 'Deja que tus lectores', mark: 'respondan' },
    promise:
      'Comentarios gratis y de código abierto para cualquier sitio web. Pega un fragmento de código y tus lectores podrán responder sin cuenta de GitHub.',
    tryIt: 'Prueba el widget en vivo ↓',
    howItWorks: 'Cómo funciona',
    step1: '1. Tu publicación',
    commentsGoHere: 'aquí van los comentarios',
    step2: '2. Pega esto',
    hint: 'Ponlo donde quieras que aparezcan los comentarios. Esa es toda la instalación.',
    step3: '3. Te responden',
    balloons: [
      '¡Gran artículo! Arreglé mi build a la primera.',
      'Me pasó lo mismo en mi sitio con Hugo. ¡Gracias!',
    ],
    sample: 'Comentarios de ejemplo',
    liveTitle: '4. Tu turno. Es en vivo.',
    liveIntro:
      'Este es Zoomment funcionando en esta página. Deja un comentario o una reacción y mira exactamente lo que verán tus lectores.',
    onAir: 'En vivo',
    meanwhile: 'Mientras tanto, entre viñetas…',
    whyLabel: 'Por qué Zoomment',
    free: {
      title: 'Sin anuncios. Sin planes de pago. Nunca.',
      body: 'Zoomment lo pagan quienes lo usan, a través de GitHub Sponsors y Open Collective. Tus lectores nunca verán una fila patrocinada.',
      link: 'Cómo se financia',
    },
    open: {
      caption: 'Código abierto',
      balloon: 'Lee el código. Haz un fork. Alójalo tú mismo.',
      body: 'Cada línea está en GitHub, y puedes ejecutar tu propia instancia si quieres control total de tus datos.',
    },
    login: {
      caption: 'Sin iniciar sesión en GitHub',
      balloon: 'Espera, ¿puedo comentar y ya?',
      body: 'No todos tus lectores son desarrolladores. Escriben un nombre, un correo y un comentario, y listo. Su correo se mantiene privado.',
    },
    extras: {
      caption: 'Todo en el mismo fragmento',
      items: [
        { word: '❤️ 😀 💡', label: 'Reacciones con emoji, tú eliges cuáles' },
        { word: 'Respuestas', label: 'Los lectores pueden responderse entre sí' },
        { word: '¡Ding!', label: 'Un correo cuando alguien comenta' },
        { word: 'RSS', label: 'Un feed con cada comentario nuevo' },
        { word: 'Visitas', label: 'Contador de visitas por página' },
        { word: 'Moderar', label: 'Busca y borra, dentro del propio widget' },
      ],
    },
    guides: {
      title: 'Funciona con tu stack',
      body: 'Cualquier cosa que sirva HTML puede alojar Zoomment. Guías paso a paso (en inglés):',
      all: 'Todas las opciones del widget',
    },
  },

  benefits: {
    meta: {
      title: 'Qué hace Zoomment | Zoomment',
      description:
        'Comentarios, respuestas, reacciones con emoji, visitas, avisos por correo y un feed RSS, en un solo fragmento gratis y de código abierto. Modera desde el propio widget.',
    },
    title: 'Ventajas',
    intro:
      'Todo lo que ves aquí viene en el mismo fragmento gratuito. No hay un plan de pago con funciones extra.',
    items: [
      {
        title: '🙌 Código abierto',
        body: 'Todo Zoomment está en GitHub: el widget, el servidor y esta web. Puedes ver cómo se tratan los datos de tus lectores, enviar una corrección o ejecutar tu propia copia con Node.js y MongoDB si prefieres tenerlo todo en tu servidor.',
      },
      {
        title: '🛠️ Modera en el sitio',
        body: 'Inicia sesión en tu propio sitio y conéctalo una vez. A partir de ahí, un botón de Panel en el widget muestra tus páginas y comentarios. Búscalos y borra lo que no deba estar.',
      },
      {
        title: '🔔 Avisos por correo',
        body: 'Con tu sitio conectado, recibes un correo cada vez que alguien comenta. Los comentarios que escribes tú no generan aviso.',
      },
      {
        title: '📠 RSS de comentarios',
        body: 'Cada sitio conectado tiene un feed RSS con sus últimos comentarios. Síguelo desde tu lector de feeds en vez de revisar cada publicación.',
      },
      {
        title: '⚙️ Se adapta a tu sitio',
        body: 'Elige un tema claro, oscuro o negro y uno de siete idiomas: inglés, armenio, armenio occidental, ruso, chino, español o árabe. Con árabe, el widget pasa a escribirse de derecha a izquierda.',
      },
      {
        title: '👍 Reacciones',
        body: 'Los lectores pueden reaccionar a la página con un clic. Tú eliges los emoji, el conjunto que quieras, o deja la lista vacía para desactivarlas. Los comentarios también tienen votos a favor y en contra.',
      },
      {
        title: '📋 Un solo fragmento',
        body: 'Instalar Zoomment es pegar un div y una etiqueta script en tu plantilla. Si tu sitio te deja añadir HTML, puede tener comentarios. Sin compilación, sin plugins, sin backend que mantener.',
      },
      {
        title: '👁️ Visitas',
        body: 'Añade data-visitors="true" y el widget mostrará cuántas personas han leído la página. Cada navegador cuenta una vez.',
      },
      {
        title: '💬 Sin crear cuenta',
        body: 'Los lectores comentan solo con un nombre y un correo. Nadie más ve el correo. Pueden responderse entre sí y, si quieren, entrar con un código de 6 dígitos que reciben por correo para obtener la insignia de Verificado. Sin contraseña, sin GitHub, sin redes sociales.',
      },
    ],
    close:
      '¿Quieres verlo antes de instalarlo? La página de inicio ejecuta el widget real. Deja un comentario y echa un vistazo.',
    cta: 'Obtener el código',
  },

  donate: {
    meta: {
      title: 'Donar | Zoomment',
      description:
        'Zoomment no tiene anuncios ni planes de pago. Las donaciones a través de GitHub Sponsors y Open Collective pagan sus servidores y su desarrollo.',
    },
    title: { before: 'Dona', mark: 'hoy', after: '' },
    intro:
      'Zoomment no tiene anuncios ni planes de pago, así que las donaciones pagan los servidores, el envío de correos y el tiempo dedicado a nuevas funciones. Si te resulta útil en tu sitio, tu aporte lo mantiene en marcha.',
    github:
      'Patrocina cada mes o una sola vez desde tu cuenta de GitHub. Es la opción más sencilla si ya tienes una.',
    openCollective:
      'Paga con tarjeta sin cuenta de GitHub. Cada donación y cada gasto se publican, así que puedes ver a dónde va el dinero.',
    donateOn: 'Donar en {name}',
  },
};

export default es;
