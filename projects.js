/**
 * FLK — Catálogo de Proyectos y Showreel
 * -------------------------------------------------------------------------
 * 4 proyectos activos: 3 en formato horizontal ("landscape") y 1 vertical ("tall").
 *
 * Para agregar o editar un video, modifica los objetos dentro de `FLK_PROJECTS`:
 *  - id:        Identificador único (slug)
 *  - title:     Título escrito a mano sobre la fotografía
 *  - role:      Rol desempeñado (Edición, Color Grading, VFX, etc.)
 *  - year:      Año del proyecto
 *  - image:     Ruta a la fotografía (relativa a index.html, sin bordes blancos)
 *  - youtubeId: ID del video en YouTube (ej. en youtube.com/watch?v=ABC123 -> "ABC123")
 *  - tilt:      Inclinación orgánica en grados (ej. "-2.4deg", "1.8deg")
 *  - aspect:    Proporción de la fotografía ("landscape" | "portrait" | "tall")
 *  - tapes:     Posición de las cintas adhesivas (ej. ["top-right", "bottom-left"])
 *  - showHint:  (Opcional) Muestra la etiqueta "YOUTUBE ↗" en la esquina inferior
 */


const FLK_PROJECTS = [
  {
    id: 'nocturno',
    title: 'Presentacion',
    role: 'Edición, Color & VFX',
    year: '2026',
    image: 'assets/project-nocturno.png?v=2',
    youtubeId: 'Qr0uXxCzUuE', // Reemplaza con tu ID de YouTube
    tilt: '-1.6deg',
    aspect: 'landscape',
    tapes: ['top-center', 'bottom-left'],
    showHint: true,
    marginTag: 'FLK',
  },
  {
    id: 'fragmentos',
    title: 'video en vertical',
    role: 'Edicion, Grabacion & VFX',
    year: '2026',
    image: 'assets/project-fragmentos.jpg?v=2',
    youtubeId: 'rcQuS-z4uWM', // Reemplaza con tu ID de YouTube
    tilt: '2.1deg',
    aspect: 'tall',
    tapes: ['top-center', 'bottom-right'],
    showHint: false,
  },
  {
    id: 'documental-ruinas',
    title: 'cortometraje',
    role: 'Edición, Color, & VFX',
    year: '2026',
    image: 'assets/project-documental.jpg?v=2',
    youtubeId: 'wYtlkvLPw2A', // Reemplaza con tu ID de YouTube
    tilt: '-1.8deg',
    aspect: 'landscape',
    tapes: ['left-mid', 'top-right'],
    showHint: false,
    marginNote: 'ARCHIVE /\nPAINT / INK',
    footerPrompt: 'CLICK PARA REPRODUCIR / VER EN YOUTUBE ↗',
  },
  {
    id: 'deriva',
    title: 'vlog',
    role: 'grabacion, edicion, VFX, Composición & Color',
    year: '2024',
    image: 'assets/project-deriva.jpg?v=2',
    youtubeId: 'SeYLGnpeHVQ', // Reemplaza con tu ID de YouTube
    tilt: '1.6deg',
    aspect: 'landscape',
    tapes: ['top-center'],
    showHint: false,
  },
];
