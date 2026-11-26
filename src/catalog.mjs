export const catalog = [
  {
    slug: 'cafelate', name: 'CafeLate', category: 'Herramientas', kind: 'Música a tu ritmo', platforms: 'Windows · Android', version: '0.2.2', state: 'Descarga disponible', available: true,
    description: 'Tu música, tus listas y un pequeño respiro. Un reproductor para disfrutar los archivos que ya tenés.',
    image: '/assets/cafelate.webp', imageAlt: 'Identidad de CafeLate: una taza con auriculares', visual: 'cafe',
    intro: 'Un espacio tranquilo para tu música local. Organizá tu biblioteca con favoritos y listas, elegí un ambiente visual y escuchá sin publicidad.',
    features: ['Importá carpetas y subcarpetas de música.', 'Organizá favoritos, listas y selecciones de varias canciones.', 'Elegí entre ambientes visuales y paletas independientes.', 'Buscá en tu biblioteca y activá la reproducción aleatoria.', 'Buscá actualizaciones desde la aplicación.'],
    requirements: ['Windows x64 o Android 7.0 en adelante.', 'Necesitás archivos de audio propios o que tengas autorización para usar.', 'Los formatos compatibles dependen del motor de audio y del dispositivo.'],
    steps: ['Descargá el instalador de Windows o el APK de Android.', 'Instalá CafeLate y agregá una carpeta con tu música.', 'Armá una lista, elegí un ambiente y dale play.'],
    notes: ['En Windows también hay un ZIP portátil: extraé la carpeta completa antes de abrir la app.', 'Si venís de Windows 0.2.0 o 0.2.1, instalá manualmente 0.2.2 una vez para reparar el actualizador.', 'En Android, desinstalar elimina las copias de música importadas y los datos internos; conservá tus originales.'],
    downloads: [
      {label: 'Descargar para Windows', note: 'Instalador x64 · 17,4 MB', url: 'https://github.com/ArvoSalmi/CafeLate-Releases/releases/download/v0.2.2/CafeLate-0.2.2-windows-x64-setup.exe'},
      {label: 'Descargar para Android', note: 'APK · 58,3 MB', url: 'https://github.com/ArvoSalmi/CafeLate-Releases/releases/download/v0.2.2/CafeLate-0.2.2-android.apk'},
      {label: 'Windows portátil', note: 'ZIP x64 · 21,3 MB', url: 'https://github.com/ArvoSalmi/CafeLate-Releases/releases/download/v0.2.2/CafeLate-0.2.2-windows-x64.zip'}
    ],
    release: 'https://github.com/ArvoSalmi/CafeLate-Releases/releases/tag/v0.2.2',
    changes: 'La versión 0.2.2 corrige el inicio del actualizador de Windows e incorpora un instalador por usuario. La versión 0.2.0 amplió la biblioteca, la selección múltiple y los ambientes visuales.',
    privacy: 'La biblioteca, las listas y las preferencias se guardan localmente. Las funciones opcionales de búsqueda y actualización necesitan Internet. El código de CafeLate se mantiene privado; sus descargas son públicas.'
  },
  {
    slug: 'pendrive-inalambrico', name: 'Pendrive inalámbrico', category: 'Herramientas', kind: 'De un equipo al otro', platforms: 'Windows · Android', version: '0.4.0', state: 'En preparación', available: false,
    description: 'Pasá archivos y notas entre tu PC y tu celular por la red local. Sin cables ni cuentas.',
    image: '/assets/pendrive.webp', imageAlt: 'Vista de demostración de Pendrive inalámbrico con archivos de ejemplo', visual: 'pendrive', caption: 'Vista de demostración con datos de ejemplo.',
    intro: 'Un espacio compartido para llevar archivos y notas de Windows a Android, y de Android a Windows, usando la misma red local.',
    features: ['Vinculación por QR y equipos recordados.', 'Envío de archivos en ambas direcciones, con comprobación de integridad.', 'Notas compartidas, historial y carpetas de recepción configurables.', 'Controles para pausar o revocar el acceso de un dispositivo.'],
    requirements: ['Windows 10/11 x64 y Android 6.0 o posterior.', 'Ambos dispositivos deben estar en la misma red local; no hace falta Internet para transferir.', 'La app Android debe permanecer abierta durante las transferencias.', 'La versión actual trabaja con un equipo activo por servidor Windows.'],
    steps: ['Abrí Pendrive inalámbrico en Windows y Android.', 'Conectá ambos dispositivos a la misma red y vinculalos con el QR.', 'Elegí archivos o publicá una nota desde cualquiera de los dos equipos.'],
    notes: ['La distribución pública está en preparación. La versión local 0.4.0 todavía tiene comprobaciones pendientes en dispositivos reales.', 'No crea automáticamente una red Wi-Fi: utiliza una red existente.', 'PC a PC y Android a Android todavía no están implementados.'], downloads: [],
    changes: 'La versión local 0.4.0 incorpora vinculación persistente y administración de equipos. El paquete público y su guía de instalación están pendientes.',
    privacy: 'Los archivos y las notas viajan por la red local. La app no requiere cuenta ni servidor en la nube. El QR de vinculación es privado: compartilo solo con tu dispositivo.'
  },
  {
    slug: 'espejo', name: 'Espejo', category: 'Herramientas', kind: 'Otra mirada para tu PC', platforms: 'Windows + Android', version: '0.4', state: 'En preparación', available: false,
    description: 'Usá la cámara del celular desde tu PC y guardá fotos y videos directamente en Windows.',
    visual: 'espejo',
    intro: 'Un pequeño estudio de cámara entre tu Android y tu PC. Conectá el celular desde el navegador y controlá las capturas desde Windows o el teléfono.',
    features: ['Vista previa de la cámara en Windows por Wi-Fi.', 'Fotos y videos guardados en la carpeta que elijas de la PC.', 'Temporizador, cuadrícula e histograma de vista previa.', 'Ajustes de cámara según las funciones que expongan el celular y el navegador.'],
    requirements: ['PC con Windows y celular Android con Chrome actualizado.', 'Ambos equipos deben estar en la misma red local.', 'El teléfono debe permanecer desbloqueado y con la página visible.', 'La compatibilidad y la calidad dependen de la cámara y del navegador.'],
    steps: ['Abrí Espejo en Windows y escaneá el QR con el Android.', 'Revisá la guía de conexión local y habilitá la cámara en el teléfono.', 'Encuadrá, ajustá y tomá una foto o grabá un video desde cualquiera de los dos equipos.'],
    notes: ['La descarga pública está en preparación. La versión local actual es 0.4.', 'La conexión usa HTTPS local con certificado propio; la guía de instalación explicará cómo reconocer el enlace de tu PC.', 'No se garantiza la misma calidad ni todos los modos de la app nativa de cámara.'], downloads: [],
    changes: 'La versión local 0.4 agrega ayudas de fotografía y controles compartidos entre Windows y el celular. Queda pendiente preparar la publicación descargable.',
    privacy: 'La cámara, el sonido y los archivos se intercambian por la red local. No necesita instalar una APK ni crear una cuenta. El enlace de sesión contiene una clave privada y cambia al reiniciar.'
  },
  {
    slug: 'fruits-power-up', name: 'Fruits Power Up', category: 'Juegos', kind: 'Una cosecha con poderes', platforms: 'PC · Edición en desarrollo', version: '2.0 · Cartoon Edition', state: 'En preparación', available: false,
    description: 'Mové la canasta, atrapá frutas y combiná recetas para sobrevivir a un huerto lleno de sorpresas.',
    image: '/assets/fruits.webp', imageAlt: 'Partida de la edición en desarrollo de Fruits Power Up, con canasta, frutas y ruleta frutal', visual: 'fruits', caption: 'Captura de la edición Cartoon 2.0 en desarrollo.',
    intro: 'Un juego de reflejos en un huerto fantástico: cosechá frutas, esquivá peligros y prepará poderes con tus últimas capturas.',
    features: ['Recetas que activan poderes como imán, escudo o canasta amplia.', 'Eventos del huerto y aliados que te ayudan durante la partida.', 'Personajes y fondos seleccionables.', 'Récords locales y opción de movimiento reducido.'],
    requirements: ['Edición para PC en desarrollo con Godot.', 'Ratón y teclado.', 'Los requisitos y el instalador definitivos se informarán al publicar la versión descargable.'],
    steps: ['Mové el ratón para llevar la canasta de un lado al otro.', 'Atrapá frutas sanas y evitá las podridas y los peligros.', 'Usá clic derecho para activar una receta, espacio para la ruleta y Esc para pausar.'],
    notes: ['La edición mostrada es Cartoon Edition 2.0, todavía sin instalador público.', 'La ruleta es una mecánica de puntaje dentro del juego; no hay apuestas ni premios en dinero.'], downloads: [],
    changes: 'La edición local 2.0 incorpora recetas, eventos, aliados y personajes de huerto. La exportación pública está en preparación.',
    privacy: 'Los récords y las opciones se guardan en el equipo. La edición revisada no necesita una cuenta para jugar.'
  }
];
