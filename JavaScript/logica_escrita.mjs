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
      subTitulo: "Content Management System [CRUD]",
      imagen: "Imagenes/Imagenes de Proyectos/Content Management System.png",
      parrafoProyecto:
        "Es un sistema de Gestión de Contenidos en el cual se puede publicar cualquier comentario o imagen [CRUD].",
      enlaceProyecto:
        "https://github.com/EngerberthReyes/Content-Management-System",
    },
    {
      subTitulo: "Apartado Legal [CRUD]",
      imagen: "Imagenes/Imagenes de Proyectos/Apartado Legal.png",
      parrafoProyecto:
        "Sistema para contratar y demandar a empresas de servicios de terceros.",
      enlaceProyecto: "https://github.com/EngerberthReyes/Apartado-Legal",
    },
    {
      subTitulo: "Clon de YouTube [Estático]",
      imagen: "Imagenes/Imagenes de Proyectos/Clon de Youtube.png",
      parrafoProyecto:
        "Simple Clon de YouTube, funcional solo en la visualización de los videos.",
      enlaceProyecto: "https://github.com/EngerberthReyes/Clon-de-YouTube",
    },
    {
      subTitulo: "Sistema de Facturación 2023 [Create, Read and Delete]",
      imagen: "Imagenes/Imagenes de Proyectos/Sistema de Facturacion.png",
      parrafoProyecto: "Un sistema para generar facturas de cualquier tienda.",
      enlaceProyecto:
        "https://github.com/EngerberthReyes/Sistema-de-Facturacion-2023",
    },
    {
      subTitulo: "Reproductor de Canciones [Estático]",
      imagen: "Imagenes/Imagenes de Proyectos/Reproductor de Canciones.png",
      parrafoProyecto:
        "Reproductor de música con soporte para importar archivos mediante arrastre y remoción.",
      enlaceProyecto:
        "https://github.com/EngerberthReyes/Reproductor-de-Canciones",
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
let imagenOrigenActual = null;
let hoverProyectosListo = false;
let cerrandoEmergente = false;

const esperarImagenesDe = async (contenedor) => {
  if (!contenedor) return;
  const imagenes = Array.from(contenedor.querySelectorAll("img"));
  if (!imagenes.length) return;
  await Promise.all(
    imagenes.map(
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
    const img = crearImagenHabilidad(
      hab.icono,
      hab.nombre,
      hab.title || hab.nombre,
    );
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
  const plantillaEl = document.querySelector(".plantilla-habilidad");
  const plantilla = plantillaEl?.content;
  if (!contenedor || !plantilla) return;
  contenedor.parentElement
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
  const plantillaEl = document.querySelector(".plantilla-proyecto");
  const plantilla = plantillaEl?.content;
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
      imgEl.addEventListener("click", () => {
        abrirEmergente(proyecto?.imagen, proyecto?.subTitulo, imgEl);
      });
    }
    if (parrafoEl) parrafoEl.textContent = proyecto?.parrafoProyecto || "";
    if (botonEl) botonEl.href = proyecto?.enlaceProyecto || "#";
    fragmento.appendChild(clone);
  });
  contenedor.appendChild(fragmento);
};

const configurarBotonCerrarEmergente = () => {
  const botonCerrar = document.querySelector(".emergente-cerrar");
  if (!botonCerrar || botonCerrar.dataset.iconoListo) return;
  botonCerrar.dataset.iconoListo = "true";
  botonCerrar.setAttribute("aria-label", "Cerrar vista ampliada");
  botonCerrar.innerHTML = `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  `;
};

const configurarHoverProyectos = () => {
  const gsapLib = window.gsap;
  if (!gsapLib || hoverProyectosListo) return;
  const tarjetas = gsapLib.utils.toArray(
    ".seccion-proyectos.estado-real .contenedor-proyecto",
  );
  if (!tarjetas.length) return;

  hoverProyectosListo = true;
  tarjetas.forEach((tarjeta) => {
    const img = tarjeta.querySelector(".imagen-proyecto");

    tarjeta.addEventListener("mouseenter", () => {
      gsapLib.to(tarjeta, {
        y: -6,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
      if (img) {
        gsapLib.to(img, {
          scale: 1.04,
          duration: 0.25,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    });

    tarjeta.addEventListener("mousemove", (evento) => {
      const rect = tarjeta.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((evento.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((evento.clientY - rect.top) / rect.height - 0.5) * 2;

      gsapLib.to(tarjeta, {
        x: nx * 4,
        y: -6 + ny * 3,
        rotationY: nx * 2.5,
        rotationX: -ny * 2.5,
        transformPerspective: 800,
        duration: 0.22,
        ease: "power2.out",
        overwrite: "auto",
      });

      if (img) {
        gsapLib.to(img, {
          x: nx * 9,
          y: ny * 6,
          scale: 1.04,
          duration: 0.22,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    });

    tarjeta.addEventListener("mouseleave", () => {
      gsapLib.to(tarjeta, {
        x: 0,
        y: 0,
        rotationY: 0,
        rotationX: 0,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
      if (img) {
        gsapLib.to(img, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    });
  });
};

const animarPortafolio = () => {
  const gsapLib = window.gsap;
  if (!gsapLib) return;

  const bloquesConMovimiento = gsapLib.utils.toArray(
    ".seccion-informacion-presentacion.estado-real.visible > section > *, .seccion-informacion-presentacion.estado-real.visible .contenedor-centrado > *, .boton-descarga, .titulo-nombre.estado-real.visible, .seccion-sobre-mi.estado-real.visible, .seccion-experiencia.estado-real.visible, .seccion-educacion.estado-real.visible, .seccion-proyectos.estado-real.visible .contenedor-proyecto, .seccion-proyectos.estado-real.visible .imagen-proyecto, .seccion-habilidades, .pie-portafolio.estado-real.visible",
  );

  const tl = gsapLib.timeline({
    defaults: { duration: 0.55, ease: "power3.out" },
    onComplete: configurarHoverProyectos,
  });

  if (bloquesConMovimiento.length) {
    tl.fromTo(
      bloquesConMovimiento,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0,
        clearProps: "transform,opacity",
      },
      0,
    );
  }
};

const renderizarPortafolio = async () => {
  mostrarEsqueletos();
  configurarBotonCerrarEmergente();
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
  await Promise.all([esperarImagenesDe(contProy), esperarImagenesDe(contHab)]);
  mostrarContenidoReal();
  configurarTema();
  requestAnimationFrame(() => animarPortafolio());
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
const iconoSubir = botonSubir?.querySelector(".icono-subir");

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
  if (window.gsap && iconoSubir) {
    window.gsap.fromTo(
      iconoSubir,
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

const contenedorEmergente = document.querySelector(".emergente-contenedor");
const imagenEnEmergente = document.querySelector(".emergente-imagen");
const botonCerrarEmergente = document.querySelector(".emergente-cerrar");
const capaFondoEmergente = document.querySelector(".emergente-capa-fondo");

const buscarImagenOrigen = (rutaImagen) => {
  const imgs = Array.from(
    document.querySelectorAll(
      ".seccion-proyectos.estado-real .imagen-proyecto",
    ),
  );
  return imgs.find((el) => el.getAttribute("src") === rutaImagen) || null;
};

const abrirEmergente = (
  rutaImagen,
  altTexto = "Vista ampliada",
  origen = null,
) => {
  if (!contenedorEmergente || !imagenEnEmergente || !rutaImagen) return;
  const gsapLib = window.gsap;
  const ventana = contenedorEmergente.querySelector(".emergente-ventana");
  const origenReal = origen || buscarImagenOrigen(rutaImagen);

  cerrandoEmergente = false;
  imagenOrigenActual = origenReal;
  ultimoElementoEnfocado = origenReal || document.activeElement;
  imagenEnEmergente.src = rutaImagen;
  imagenEnEmergente.alt = altTexto;

  ventana?.classList.remove("cerrar-animacion");
  contenedorEmergente.classList.add("activo");
  contenedorEmergente.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-abierto");

  if (gsapLib && ventana) {
    gsapLib.killTweensOf([ventana, capaFondoEmergente, imagenEnEmergente]);
    if (capaFondoEmergente) {
      gsapLib.fromTo(
        capaFondoEmergente,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.28,
          ease: "power2.out",
          clearProps: "opacity",
        },
      );
    }

    if (origenReal) {
      const originRect = origenReal.getBoundingClientRect();
      const modalRect = ventana.getBoundingClientRect();
      if (originRect.width > 0 && modalRect.width > 0) {
        const dx =
          originRect.left +
          originRect.width / 2 -
          (modalRect.left + modalRect.width / 2);
        const dy =
          originRect.top +
          originRect.height / 2 -
          (modalRect.top + modalRect.height / 2);
        const scale = Math.max(0.15, originRect.width / modalRect.width);

        gsapLib.fromTo(
          ventana,
          { x: dx, y: dy, scale, opacity: 0.45 },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
      }
    } else {
      gsapLib.fromTo(
        ventana,
        { opacity: 0, scale: 0.9, y: 18 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.34,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
    }
  }

  botonCerrarEmergente?.focus();
};

const cerrarVentanaEmergente = () => {
  if (!contenedorEmergente || cerrandoEmergente) return;
  const gsapLib = window.gsap;
  const ventana = contenedorEmergente.querySelector(".emergente-ventana");
  const destino =
    imagenOrigenActual ||
    buscarImagenOrigen(imagenEnEmergente?.getAttribute("src") || "");

  cerrandoEmergente = true;
  document.body.classList.remove("modal-abierto");

  const finalizarCierre = () => {
    contenedorEmergente.classList.remove("activo");
    ventana?.classList.remove("cerrar-animacion");
    contenedorEmergente.setAttribute("aria-hidden", "true");
    if (gsapLib && ventana) {
      gsapLib.set([ventana, capaFondoEmergente, imagenEnEmergente], {
        clearProps: "all",
      });
    }
    imagenOrigenActual = null;
    cerrandoEmergente = false;
    if (ultimoElementoEnfocado instanceof HTMLElement) {
      ultimoElementoEnfocado.focus();
      ultimoElementoEnfocado = null;
    }
  };

  if (gsapLib && ventana) {
    gsapLib.killTweensOf([ventana, capaFondoEmergente, imagenEnEmergente]);
    if (capaFondoEmergente) {
      gsapLib.to(capaFondoEmergente, {
        opacity: 0,
        duration: 0.28,
        ease: "power2.inOut",
      });
    }

    if (destino) {
      const targetRect = destino.getBoundingClientRect();
      const modalRect = ventana.getBoundingClientRect();
      if (targetRect.width > 0 && modalRect.width > 0) {
        const dx =
          targetRect.left +
          targetRect.width / 2 -
          (modalRect.left + modalRect.width / 2);
        const dy =
          targetRect.top +
          targetRect.height / 2 -
          (modalRect.top + modalRect.height / 2);
        const scale = Math.max(0.15, targetRect.width / modalRect.width);

        gsapLib.to(ventana, {
          x: dx,
          y: dy,
          scale,
          opacity: 0.2,
          duration: 0.36,
          ease: "power3.inOut",
          onComplete: finalizarCierre,
        });
        return;
      }
    }

    gsapLib.to(ventana, {
      opacity: 0,
      scale: 0.9,
      y: 14,
      duration: 0.24,
      ease: "power2.in",
      onComplete: finalizarCierre,
    });
  } else {
    ventana?.classList.add("cerrar-animacion");
    window.setTimeout(finalizarCierre, 250);
  }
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
  void renderizarPortafolio();
};

document.addEventListener("DOMContentLoaded", () => {
  mostrarEsqueletos();
  configurarBotonCerrarEmergente();
  configurarTema();
  controlarScroll();
  iniciarCargaPortafolio();
});

window.addEventListener("load", iniciarCargaPortafolio);
