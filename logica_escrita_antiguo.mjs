const gsap = window.gsap;

const elementosAnimados = new WeakSet();
let botonSubirInicializado = false;
let temporizadorAnimacion = null;

function configurarHoverTarjeta(tarjeta) {
  if (!gsap || !tarjeta || tarjeta.dataset.hoverListo === "1") return;
  tarjeta.dataset.hoverListo = "1";

  tarjeta.addEventListener("mouseenter", () => {
    gsap.to(tarjeta, {
      y: -6,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  tarjeta.addEventListener("mouseleave", () => {
    gsap.to(tarjeta, {
      y: 0,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  });
}

function configurarBotonSubir() {
  if (!gsap || botonSubirInicializado) return;
  const boton = document.querySelector(".boton-subir");
  const icono = document.querySelector(".icono-subir");
  if (!boton) return;

  botonSubirInicializado = true;

  boton.addEventListener("click", () => {
    if (icono) {
      gsap.fromTo(
        icono,
        { y: 0, scale: 1 },
        {
          y: -8,
          scale: 1.15,
          duration: 0.22,
          yoyo: true,
          repeat: 1,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

function obtenerNuevosElementos(selector) {
  return Array.from(document.querySelectorAll(selector)).filter((el) => {
    if (elementosAnimados.has(el)) return false;
    if (el.closest(".oculto")) return false;
    const estilos = window.getComputedStyle(el);
    return estilos.display !== "none" && estilos.visibility !== "hidden";
  });
}

function animarPortafolio() {
  if (!gsap) return;

  configurarBotonSubir();

  const presentacionItems = obtenerNuevosElementos(
    ".seccion-informacion-presentacion.estado-real:not(.oculto) > section > *",
  );
  const controlesItems = obtenerNuevosElementos(
    ".seccion-informacion-presentacion.estado-real:not(.oculto) .contenedor-centrado > *",
  );
  const seccionesReales = obtenerNuevosElementos(
    ".seccion-sobre-mi.estado-real:not(.oculto), .seccion-experiencia.estado-real:not(.oculto), .seccion-educacion.estado-real:not(.oculto), .titulo-nombre.estado-real:not(.oculto)",
  );
  const proyectosItems = obtenerNuevosElementos(
    ".seccion-proyectos.estado-real:not(.oculto) .contenedor-proyecto",
  );

  const todosNuevos = [
    ...presentacionItems,
    ...controlesItems,
    ...seccionesReales,
    ...proyectosItems,
  ];

  if (todosNuevos.length === 0) return;

  todosNuevos.forEach((el) => elementosAnimados.add(el));

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (presentacionItems.length > 0) {
    tl.fromTo(
      presentacionItems,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        clearProps: "transform,opacity",
      },
    );
  }

  if (controlesItems.length > 0) {
    tl.fromTo(
      controlesItems,
      { scale: 0.94, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.45,
        stagger: 0.1,
        clearProps: "transform,opacity",
      },
      presentacionItems.length > 0 ? "-=0.35" : 0,
    );
  }

  if (seccionesReales.length > 0) {
    tl.fromTo(
      seccionesReales,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.08,
        clearProps: "transform,opacity",
      },
      "-=0.3",
    );
  }

  if (proyectosItems.length > 0) {
    tl.fromTo(
      proyectosItems,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.1,
        clearProps: "transform,opacity",
        onComplete: () => {
          proyectosItems.forEach((tarjeta) => configurarHoverTarjeta(tarjeta));
        },
      },
      "-=0.25",
    );
  }
}

function programarAnimacion() {
  clearTimeout(temporizadorAnimacion);
  temporizadorAnimacion = setTimeout(() => {
    animarPortafolio();
  }, 80);
}

const observador = new MutationObserver(() => {
  programarAnimacion();
});

observador.observe(document.body, {
  attributes: true,
  childList: true,
  subtree: true,
  attributeFilter: ["class"],
});

window.addEventListener("DOMContentLoaded", () => {
  configurarBotonSubir();
  programarAnimacion();
});
const datosPortafolio = {
  perfil:
    "Me describo como una persona capaz de ser flexible en cualquier ambiente laboral y dar siempre lo mejor de mí en cualquier tipo de proyecto, al mismo tiempo que me esfuerzo por trabajar en equipo y ser alguien con la facultad de ser eficiente y eficaz.",
  experiencias: [
    {
      puesto: "Pasantía Profesional Durando 360 Horas Laborales",
      periodo: "ENE 2025 Hasta el ABR 2025",
      descripcion:
        "Aporte un proyecto como pasante en el área de tecnología e informática en el Instituto Nacional de Higiene “Rafael Rangel”. Tutor Empresarial: Lic. Tomás Díaz.",
    },
    {
      puesto: "Soporte Técnico en el IUJO",
      periodo: "NOV 2023 Hasta el ABR 2024",
      descripcion:
        "Colaboré como soporte técnico en el área de apartado informático en el Instituto Universitario Jesús Obrero (IUJO).",
    },
  ],
  educacion: [
    {
      titulo: "Técnico Superior Universitario en Informática",
      fecha: "2022 Hasta el 2025",
      descripcion:
        "Obtenido en el Instituto Universitario Jesús Obrero - Sede Caracas en Caracas, Venezuela.",
      anchoCompleto: false,
    },
    {
      titulo: "Bachiller en Ciencias",
      fecha: "2016 Hasta el 2021",
      descripcion:
        'Obtenido en la Unidad Educativa Colegio Parroquial "La Sagrada Familia" en Caracas, Venezuela.',
      anchoCompleto: false,
    },
    {
      titulo: "Primaria",
      fecha: "2008 Hasta el 2016",
      descripcion:
        "Obtenido en la Unidad Educativa Fe y Alegría en Caracas, Venezuela.",
      anchoCompleto: true,
    },
  ],
  proyectos: [
    {
      subTitulo: "CMS [Sistema de Gestión de Contenidos]",
      imagen: "Imagenes/Imagenes de Proyectos/CMS.png",
      parrafoProyecto: "CMS donde se pueden publicar cualquier cosa [CRUD].",
      enlaceProyecto: "https://github.com/EngerberthReyes/CMS-EngRys",
    },
    {
      subTitulo: "Clon de YouTube [Generalmente Estático]",
      imagen: "Imagenes/Imagenes de Proyectos/Clon de Youtube.png",
      parrafoProyecto:
        "Simple Clon de YouTube, funcional en la visualización de los videos.",
      enlaceProyecto: "https://github.com/EngerberthReyes/Clon-de-YouTube",
    },
    {
      subTitulo: "Reproductor de Música",
      imagen: "Imagenes/Imagenes de Proyectos/Reproductor de Música.png",
      parrafoProyecto:
        "Reproductor de música con soporte para importar archivos mediante arrastre.",
      enlaceProyecto:
        "https://github.com/EngerberthReyes/Reproductor-de-Musica",
    },
    {
      subTitulo: "Apartado Legal",
      imagen: "Imagenes/Imagenes de Proyectos/Apartado Legal.png",
      parrafoProyecto:
        "Sistema para contratar y demandar a empresas de servicios de terceros.",
      enlaceProyecto: "https://github.com/EngerberthReyes/Apartado-Legal",
    },
  ],
  baseHabilidades: [
    {
      nombre: "Node.js",
      icono: "Imagenes/Habilidades/Node Js.svg",
      tipo: "simple",
    },
    {
      nombre: "TypeScript",
      icono: "Imagenes/Habilidades/TypeScript.svg",
      tipo: "simple",
    },
    {
      nombre: "Python",
      icono: "Imagenes/Habilidades/Python.svg",
      tipo: "simple",
    },
    {
      nombre: "SQL",
      icono: "Imagenes/Habilidades/PostgreSQL.svg",
      tipo: "sql",
      subtitulos: ["MySQL", "PostgreSQL"],
    },
    {
      nombre: "Next.js y React",
      tipo: "nextjs",
      icono: "Imagenes/Habilidades/Next Js.png",
      subtitulos: ["React", "Next.js"],
    },
    {
      nombre: "Git",
      icono: "Imagenes/Habilidades/Git.svg",
      tipo: "simple",
      title: "Git / Github",
    },
  ],
  pie: "2027",
};

const modoTema = "portafolio_tema_oscuro";
let yaRenderizado = false;
let ultimoElementoEnfocado = null;

const esperarImagenesDe = (contenedor) => {
  const imgs = Array.from(contenedor.querySelectorAll("img"));
  if (!imgs.length) return Promise.resolve();

  return Promise.all(
    imgs.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete) {
            resolve();
            return;
          }
          const finalizar = () => resolve();
          img.addEventListener("load", finalizar, { once: true });
          img.addEventListener("error", finalizar, { once: true });
        }),
    ),
  );
};

const alternarVisibilidadGrupos = (selectorOcultar, selectorMostrar) => {
  document.querySelectorAll(selectorOcultar).forEach((el) => {
    el.classList.remove("visible");
    el.classList.add("oculto");
  });
  document.querySelectorAll(selectorMostrar).forEach((el) => {
    el.classList.remove("oculto");
    el.classList.add("visible");
  });
};

const mostrarEsqueletos = () =>
  alternarVisibilidadGrupos(".estado-real", ".estado-esqueleto");

const mostrarContenidoReal = () =>
  alternarVisibilidadGrupos(".estado-esqueleto", ".estado-real");

const crearElementoConTexto = (tag, className, texto) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (texto !== undefined) el.textContent = texto;
  return el;
};

const crearImagenHabilidad = (
  src,
  alt,
  title,
  className = "imagen-habilidades",
) => {
  const img = document.createElement("img");
  img.className = className;
  img.src = src;
  img.alt = alt;
  img.title = title || alt;
  img.loading = "eager";
  img.decoding = "async";
  return img;
};

const crearNodoHabilidad = (hab, plantilla) => {
  if (hab.tipo === "simple") {
    const contenido = plantilla.cloneNode(true);
    const img = contenido.querySelector("img");
    const h4 = contenido.querySelector("h4");
    if (img) {
      img.src = hab.icono;
      img.alt = hab.nombre;
      img.title = hab.title || hab.nombre;
      img.loading = "eager";
      img.decoding = "async";
    }
    if (h4) h4.textContent = hab.nombre;
    return contenido;
  }

  if (hab.tipo === "sql" || hab.tipo === "nextjs") {
    const section = crearElementoConTexto("section", "seccion-flex-logos");
    const img = crearImagenHabilidad(hab.icono, hab.nombre, hab.nombre);
    const textos = crearElementoConTexto("section", "sql-textos");

    (hab.subtitulos || []).forEach((sub) => {
      textos.appendChild(
        crearElementoConTexto("h4", "sub-titulo-logos-sql", sub),
      );
    });

    section.append(img, textos);
    return section;
  }

  return null;
};

const renderizarHabilidades = () => {
  const contenedor =
    document.querySelector(".carrusel.estado-real .logos") ||
    document.querySelector(".lista-habilidades") ||
    document.querySelector(".logos");
  const plantilla = document.querySelector(".plantilla-habilidad")?.content;
  if (!contenedor || !plantilla) return;

  contenedor.parentNode
    ?.querySelectorAll(".logos-duplicado")
    .forEach((el) => el.remove());

  const repeticiones = 8;
  const mitad = Array.from(
    { length: repeticiones },
    () => datosPortafolio.baseHabilidades,
  ).flat();
  const elementosCiclo = [...mitad, ...mitad];

  const fragmento = document.createDocumentFragment();
  elementosCiclo.forEach((hab) => {
    const nodo = crearNodoHabilidad(hab, plantilla);
    if (nodo) fragmento.appendChild(nodo);
  });

  contenedor.replaceChildren(fragmento);
};

const renderizarExperiencias = () => {
  const contExp = document.querySelector(
    ".seccion-experiencia.estado-real .lista-experiencia",
  );
  if (!contExp) return;

  const fragmento = document.createDocumentFragment();
  datosPortafolio.experiencias.forEach((exp) => {
    const bloque = crearElementoConTexto("section", "contenedor-experiencia");
    bloque.append(
      crearElementoConTexto("h3", "sub-titulo", exp.puesto),
      crearElementoConTexto("h4", "sub-titulo", exp.periodo),
      crearElementoConTexto("p", "parrafo", exp.descripcion),
    );
    fragmento.appendChild(bloque);
  });

  contExp.replaceChildren(fragmento);
};

const renderizarEducacion = () => {
  const contEdu = document.querySelector(
    ".seccion-educacion.estado-real .contenedor-educacion",
  );
  if (!contEdu) return;

  const fragmento = document.createDocumentFragment();
  datosPortafolio.educacion.forEach((edu) => {
    const claseAncho = edu.anchoCompleto ? "cien" : "cincuenta";
    const bloque = crearElementoConTexto(
      "section",
      `seccion-educacion ${claseAncho}`,
    );
    bloque.append(
      crearElementoConTexto("h3", "sub-titulo", edu.titulo),
      crearElementoConTexto("h4", "sub-titulo", edu.fecha),
      crearElementoConTexto("p", "parrafo", edu.descripcion),
    );
    fragmento.appendChild(bloque);
  });

  contEdu.replaceChildren(fragmento);
};

const renderizarProyectos = () => {
  const contenedor = document.querySelector(".seccion-proyectos.estado-real");
  const plantilla = document.querySelector(".plantilla-proyecto")?.content;
  if (!contenedor || !plantilla) return;

  contenedor
    .querySelectorAll(".contenedor-proyecto")
    .forEach((el) => el.remove());

  const fragmento = document.createDocumentFragment();

  datosPortafolio.proyectos.forEach((proyecto) => {
    const clone = plantilla.cloneNode(true);
    const tituloEl = clone.querySelector(".titulo-proyecto");
    const imgEl = clone.querySelector(".imagen-proyecto");
    const parrafoEl = clone.querySelector(".parrafo-proyecto");
    const botonEl = clone.querySelector(".boton-redireccion");

    if (tituloEl) tituloEl.textContent = proyecto?.subTitulo || "";
    if (imgEl) {
      imgEl.src = proyecto?.imagen || "";
      imgEl.alt = proyecto?.subTitulo || "";
      imgEl.addEventListener("click", (evento) =>
        abrirEmergente(
          proyecto?.imagen,
          proyecto?.subTitulo,
          evento.currentTarget,
        ),
      );
    }
    if (parrafoEl) parrafoEl.textContent = proyecto?.parrafoProyecto || "";
    if (botonEl) botonEl.href = proyecto?.enlaceProyecto || "#";

    fragmento.appendChild(clone);
  });

  contenedor.appendChild(fragmento);
};

const renderizarPortafolio = async () => {
  mostrarEsqueletos();

  const textoPerfil = document.querySelector(".texto-perfil");
  if (textoPerfil) {
    textoPerfil.textContent = datosPortafolio.perfil;
  }

  renderizarExperiencias();
  renderizarEducacion();
  renderizarProyectos();
  renderizarHabilidades();

  const textoPie = document.querySelector(".texto-pie");
  if (textoPie) {
    textoPie.textContent = datosPortafolio.pie;
  }

  const contProy = document.querySelector(".seccion-proyectos.estado-real");
  const contHab = document.querySelector(".carrusel.estado-real .logos");

  await Promise.all([
    contProy ? esperarImagenesDe(contProy) : Promise.resolve(),
    contHab ? esperarImagenesDe(contHab) : Promise.resolve(),
  ]);

  mostrarContenidoReal();
  configurarTema();
};

const leerTemaGuardado = () => {
  try {
    const valor = localStorage.getItem(modoTema);
    if (valor === null) return true;
    return valor === "true";
  } catch {
    return true;
  }
};

const guardarTema = (esOscuro) => {
  try {
    localStorage.setItem(modoTema, String(esOscuro));
  } catch (error) {
    console.error(error);
  }
};

const cambiarModo = () => {
  const checkbox = document.querySelector(".palanca");
  const icono = document.querySelector(".icono-clima");
  const botonDescarga = document.querySelector(".boton-descarga");
  if (!checkbox) return;

  const esOscuro = checkbox.checked;

  if (icono) {
    icono.src = esOscuro
      ? "Imagenes/Imagenes Enlazadas/Sol.svg"
      : "Imagenes/Imagenes Enlazadas/Luna.svg";
  }

  if (botonDescarga) {
    const archivo = esOscuro
      ? "Curriculums/Engerberth Reyes En Oscuro.pdf"
      : "Curriculums/Engerberth Reyes.pdf";
    const etiqueta = esOscuro
      ? "Engerberth Reyes En Oscuro"
      : "Engerberth Reyes";

    botonDescarga.href = archivo;
    botonDescarga.title = etiqueta;
    botonDescarga.download = etiqueta;
  }

  document.body.classList.toggle("modo-claro", !esOscuro);
  guardarTema(esOscuro);
};

const configurarTema = () => {
  const checkbox = document.querySelector(".palanca");
  if (!checkbox) return;

  checkbox.checked = leerTemaGuardado();
  cambiarModo();
  if (!checkbox.dataset.temaVinculado) {
    checkbox.addEventListener("change", cambiarModo);
    checkbox.dataset.temaVinculado = "true";
  }
};

const botonSubir = document.querySelector(".btnScrollTop");

const controlarScroll = () => {
  if (!botonSubir) return;
  const { scrollHeight, clientHeight } = document.documentElement;
  const desplazamientoTotal = scrollHeight - clientHeight;
  const porcentajeActual =
    desplazamientoTotal > 0 ? (window.scrollY / desplazamientoTotal) * 100 : 0;
  botonSubir.classList.toggle("mostrar", porcentajeActual > 25);
};

window.addEventListener("scroll", controlarScroll, { passive: true });

botonSubir?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const contenedorEmergente = document.querySelector(".emergente-contenedor");
const imagenEnEmergente = document.querySelector(".emergente-imagen");
const botonCerrarEmergente = document.querySelector(".emergente-cerrar");
const capaFondoEmergente = document.querySelector(".emergente-capa-fondo");

const abrirEmergente = (
  rutaImagen,
  altTexto = "Vista ampliada",
  origen = null,
) => {
  if (!contenedorEmergente || !imagenEnEmergente || !rutaImagen) return;

  ultimoElementoEnfocado = origen || document.activeElement;
  imagenEnEmergente.src = rutaImagen;
  imagenEnEmergente.alt = altTexto;

  const ventana = contenedorEmergente.querySelector(".emergente-ventana");
  ventana?.classList.remove("cerrar-animacion");
  contenedorEmergente.classList.add("activo");
  contenedorEmergente.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-abierto");
  botonCerrarEmergente?.focus();
};

const cerrarVentanaEmergente = () => {
  if (!contenedorEmergente) return;
  const ventana = contenedorEmergente.querySelector(".emergente-ventana");
  ventana?.classList.add("cerrar-animacion");
  document.body.classList.remove("modal-abierto");

  setTimeout(() => {
    contenedorEmergente.classList.remove("activo");
    ventana?.classList.remove("cerrar-animacion");
    contenedorEmergente.setAttribute("aria-hidden", "true");
    if (ultimoElementoEnfocado instanceof HTMLElement) {
      ultimoElementoEnfocado.focus();
      ultimoElementoEnfocado = null;
    }
  }, 250);
};

document.addEventListener("keydown", (evento) => {
  if (
    evento.key === "Escape" &&
    contenedorEmergente?.classList.contains("activo")
  ) {
    cerrarVentanaEmergente();
  }
});

botonCerrarEmergente?.addEventListener("click", cerrarVentanaEmergente);
capaFondoEmergente?.addEventListener("click", cerrarVentanaEmergente);

const iniciarCargaPortafolio = () => {
  if (yaRenderizado) return;
  yaRenderizado = true;
  renderizarPortafolio();
};

document.addEventListener("DOMContentLoaded", () => {
  mostrarEsqueletos();
  configurarTema();
  controlarScroll();
  iniciarCargaPortafolio();
});

window.addEventListener("load", iniciarCargaPortafolio);
export {};
