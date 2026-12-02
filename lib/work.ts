export type Project = {
  slug: string;
  n: string;
  title: string;
  tags: string;
  year: string;
  liveHref?: string;
  externalHref?: string;
  desc: string;
  body: string[];
  image?: string;
  imagePosition?: string;
  gallery: string[];
  meta: { type: string; year: string; role: string; stack: string };
};

export const PROJECTS: Project[] = [
  {
    slug: "gyreo",
    n: "01",
    title: "Gyreo",
    tags: "Panel de datos · Mar · Desarrollo",
    year: "2026",
    liveHref: "https://gyreo.es/",
    externalHref: "https://github.com/veelpau-hub/dashboard_maritimo",
    desc: "Panel de información marítima con seguimiento AIS en directo, datos meteorológicos, imágenes satelitales y previsión de mareas.",
    body: [
      "Una herramienta creada para profesionales del mar que necesitan consultar en un mismo lugar información sobre tráfico, mareas y condiciones meteorológicas.",
      "El panel reúne posiciones AIS en directo, previsiones marinas y atmosféricas, imágenes satelitales Sentinel-1 y datos de mareas. Cada fuente se actualiza de forma independiente desde un backend desarrollado en Flask.",
      "Los gráficos están diseñados a medida: rosa de los vientos, escala Beaufort, altura de ola, recorrido solar y presión atmosférica. El proyecto también incluye un bot de Telegram para avisos sobre actividad marítima inusual.",
    ],
    image: "/images/work/gyreo/cover.jpg",
    gallery: [
      "/images/work/gyreo/cover.jpg",
    ],
    meta: {
      type: "Proyecto personal",
      year: "2025 – 2026",
      role: "Diseño · Desarrollo · Publicación",
      stack: "Python · Flask · D3.js · Mapbox GL JS · Render",
    },
  },
 
  {
    slug: "veelrun",
    n: "03",
    title: "VeelRun",
    tags: "Móvil · GPS · PWA",
    year: "2025",
    liveHref: "https://veelrun.onrender.com/",
    imagePosition: "top",
    desc: "Una aplicación web progresiva para salir a correr: registra distancia y ritmo e indica el rumbo de vuelta al punto de inicio.",
    body: [
      "Un contador de carrera con GPS que funciona desde el navegador y puede instalarse en la pantalla de inicio, sin pasar por una tienda de aplicaciones.",
      "La función principal es una brújula que señala en directo el camino de vuelta al punto de partida. La interfaz está pensada para usar con una mano y consultar de un vistazo, incluso mientras corres.",
      "Registra distancia, ritmo, tiempo y parciales por kilómetro. Los datos se procesan en el propio dispositivo.",
    ],
    image: "/images/work/veelrun/cover.jpg",
    gallery: [
      "/images/work/veelrun/cover.jpg",
    ],
    meta: {
      type: "Proyecto personal",
      year: "2025",
      role: "Diseño · Desarrollo · Publicación",
      stack: "HTML · CSS · JavaScript · PWA · Service Worker · Render",
    },
  },
  {
    slug: "anvie",
    n: "04",
    title: "Anvie",
    tags: "Estrategia · Identidad · Estudio",
    year: "2022 – actualidad",
    desc: "Estudio creativo independiente especializado en estrategia, creación de nombres, identidad visual y diseño web.",
    body: [
      "Anvie es un estudio creativo independiente para proyectos que quieren construir una marca con intención desde el principio o dar una nueva dirección a la que ya tienen.",
      "El trabajo abarca estrategia, creación de nombres, identidad visual, dirección de arte y presencia digital. Desde 2022, el estudio ha desarrollado sistemas de identidad, proyectos editoriales y marcas para distintos sectores.",
      "Cada proyecto empieza entendiendo el negocio, su público y el lugar que quiere ocupar. Esa base guía las decisiones visuales y ayuda a crear una marca que pueda evolucionar con el proyecto.",
    ],
    image: "/images/work/anvie/cover.avif",
    imagePosition: "top",
    gallery: [
      "/images/work/anvie/gallery/1lYpOWxJrGVc92yhepSQgjNsZI.webp",
      "/images/work/anvie/gallery/NKY1yNCFBfuJxJ2kFMQHWQ72xc.webp",
      "/images/work/anvie/gallery/oib3KMkHYg8D32WUqmaQuuo9cr0.webp",
      "/images/work/anvie/gallery/WKkr3HhpSGQ3HOma14ehWgDcWA.avif",
      "/images/work/anvie/gallery/XY4qkeipgQWbahSn6rFxKZ22Tck.webp",
      "/images/work/anvie/gallery/6CaQr97hP9OPQyryXbKds7f9lfU.webp",
      "/images/work/anvie/gallery/G7PEQTAEZobgVpzbwJVDbeIjhg.webp",
      "/images/work/anvie/gallery/iLRxYuV0kpAsX7GbMKpURD7bUX4.avif",
      "/images/work/anvie/gallery/bowsyY6Y9HaMy4BpCoARv0og4ec.avif",
      "/images/work/anvie/gallery/I1pfwj3ydGZsTuHoQXEEaekJQw.avif",
      "/images/work/anvie/gallery/LDZ7XYmtxLbhjXb7hx9ADQzRPh4.avif",
      "/images/work/anvie/gallery/V2AJaXg4RiTEzZTEI2ijZkOAA2I.webp",
    ],
    meta: {
      type: "Estudio creativo",
      year: "2022 – actualidad",
      role: "Dirección de arte · Identidad de marca · Diseño",
      stack: "Figma · Adobe Suite · After Effects",
    },
  },
  {
    slug: "the-white-brig",
    n: "05",
    title: "The White Brig",
    tags: "Identidad · Hostelería · Marca",
    year: "2022",
    desc: "Identidad de marca para un espacio de hostelería: símbolo, tipografía y aplicaciones impresas y digitales.",
    body: [
      "Identidad visual para un espacio de hostelería. El reto era recoger la historia y el carácter del lugar sin convertirlos en un recurso literal.",
      "El sistema incluye logotipo y versiones secundarias, jerarquía tipográfica, paleta de color, piezas impresas y pautas para su aplicación digital.",
      "Un lenguaje visual diseñado para mantener la coherencia de la marca en cada punto de contacto.",
    ],
    image: "/images/work/the-white-brig/cover.webp",
    gallery: [
      "/images/work/the-white-brig/gallery/1e1mOGnS7xq4pqOXi1xVcOTVI.webp",
      "/images/work/the-white-brig/gallery/30UYRJQAmvIUPZmstnM2O8XLKv0.webp",
      "/images/work/the-white-brig/gallery/3Bip0G2kVDhTen69wrmYeHTCHag.webp",
      "/images/work/the-white-brig/gallery/7Jc1Maxw26fB00WLsH1dPj1A.webp",
      "/images/work/the-white-brig/gallery/cpU8crixT5LCvCtYysaqHmUcfc.webp",
      "/images/work/the-white-brig/gallery/HMNAke7AdaAkA5HVSMhviYcDw.webp",
      "/images/work/the-white-brig/gallery/nmEl9YtHa8eJoI2CWDNIeUd9Zw.webp",
      "/images/work/the-white-brig/gallery/T4OMCtgjvvstZCQE57e0eL3PjY.webp",
      "/images/work/the-white-brig/gallery/y4kH7yC5GeDqgegZkNhlqqGSGqs.webp",
    ],
    meta: {
      type: "Proyecto de cliente · Anvie Studio",
      year: "2022",
      role: "Identidad · Impresión · Digital",
      stack: "Figma · Adobe Illustrator · InDesign",
    },
  },
  {
    slug: "kingston-garden",
    n: "06",
    title: "Kingston Garden",
    tags: "Identidad · Marca · Impresión",
    year: "2022",
    desc: "Identidad de marca para un concepto de hostelería en Ámsterdam, con un sistema visual aplicado a piezas impresas y digitales.",
    body: [
      "Identidad para un concepto de hostelería ajardinado en Ámsterdam. El sistema combina una composición ordenada con detalles orgánicos para reflejar el carácter del espacio.",
      "El proyecto incluye logotipo y versiones secundarias, paleta cromática, sistema tipográfico, materiales impresos y pautas de aplicación digital.",
    ],
    image: "/images/work/kingston-garden/cover.webp",
    gallery: [
      "/images/work/kingston-garden/gallery/1aAzDofFibVGcRihJsyjSjGYdU.webp",
      "/images/work/kingston-garden/gallery/6evhs8yO4HqRbbPKwZ3WFMf0bo4.webp",
      "/images/work/kingston-garden/gallery/ClzlcubKs9PVfKI54Baxyke9qo.webp",
      "/images/work/kingston-garden/gallery/KUfFAhflJiIH0tTqVxvEGPdiy2Y.webp",
      "/images/work/kingston-garden/gallery/OwpRCUUdkXBdfWVYxLxegSJKMwM.webp",
    ],
    meta: {
      type: "Proyecto de cliente",
      year: "2022",
      role: "Identidad · Impresión · Digital",
      stack: "Figma · Adobe Illustrator",
    },
  },
  {
    slug: "svatma-yoga",
    n: "07",
    title: "Svatma Yoga",
    tags: "Identidad · Marca · Bienestar",
    year: "2023",
    desc: "Identidad para un estudio de yoga en Lleida: nombre de marca, sistema visual, dirección fotográfica y piezas digitales.",
    body: [
      "Identidad para un estudio de yoga en Lleida. El nombre Svatma —del sánscrito, «el propio ser»— pedía una marca serena y cuidada, alejada de los códigos visuales más habituales del sector.",
      "El sistema visual trabaja con el espacio y una paleta contenida. La dirección fotográfica acompaña la identidad con luz natural y una puesta en escena sencilla, centrada en la práctica.",
      "El proyecto incluye el razonamiento del nombre, logotipo, paleta de color, sistema tipográfico, dirección fotográfica y aplicaciones impresas y digitales.",
    ],
    image: "/images/work/svatma-yoga/cover.jpg",
    gallery: [
      "/images/work/svatma-yoga/gallery/IjlqFPcBYazo6AxTHSdIAcjQ.jpg",
      "/images/work/svatma-yoga/gallery/mDOUekJt4y4nilnd9YuOwBiY.webp",
      "/images/work/svatma-yoga/gallery/Q4Ky8bUtomfwkJqfHi709wcwIk.avif",
      "/images/work/svatma-yoga/gallery/zmihbOoCvMzoLmQwIG7pStUUoT0.webp",
    ],
    meta: {
      type: "Proyecto de cliente",
      year: "2023",
      role: "Nombre de marca · Identidad · Dirección fotográfica",
      stack: "Figma · Adobe Suite",
    },
  },

];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
