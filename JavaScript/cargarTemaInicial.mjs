const cargarTema = () => {
  try {
    const guardado = localStorage.getItem("portafolio_tema_oscuro");
    const esOscuro = guardado === null ? true : guardado === "true";
    if (!esOscuro) {
      document.documentElement.classList.add("pre-modo-claro");
      window.addEventListener(
        "DOMContentLoaded",
        () => {
          document.body.classList.add("modo-claro");
          document.documentElement.classList.remove("pre-modo-claro");
        },
        { once: true },
      );
    }
  } catch (error) {
    console.error(error);
  }
};

cargarTema();
