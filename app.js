
// ==========================================
// NEXO LIBROS
// Trabajo Práctico Integrador - JavaScript
// Autor: Miguel Victorio Cabrera
// TECNO 3F - 2026
// ==========================================

const $ = (id) => document.getElementById(id);

// Año actualizado automáticamente
$("year").textContent = new Date().getFullYear();

// ==========================================
// MENÚ RESPONSIVE
// ==========================================

$("menu").addEventListener("click", () => {
  const abierto = $("nav").classList.toggle("open");

  $("menu").setAttribute(
    "aria-expanded",
    String(abierto)
  );
});

// Cerrar el menú al seleccionar una sección
document.querySelectorAll("nav a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    $("nav").classList.remove("open");
    $("menu").setAttribute("aria-expanded", "false");
  });
});

// ==========================================
// PORTADAS DE LOS LIBROS
// ==========================================

// Crear una portada alternativa
function crearPortadaAlternativa() {
  const portada = document.createElement("div");

  portada.className = "cover";
  portada.textContent = "📚 Portada no disponible";

  return portada;
}

// Crear la imagen de portada de un libro
function crearPortada(libro) {
  const urls = [];

  // Primera opción: identificador de portada
  if (libro.cover_i) {
    urls.push(
      `https://covers.openlibrary.org/b/id/${libro.cover_i}-M.jpg?default=false`
    );
  }

  // Segunda opción: ISBN del libro
  if (libro.isbn && libro.isbn.length > 0) {
    urls.push(
      `https://covers.openlibrary.org/b/isbn/${encodeURIComponent(libro.isbn[0])}-M.jpg?default=false`
    );
  }

  // Si no hay información de portada
  if (urls.length === 0) {
    return crearPortadaAlternativa();
  }

  const imagen = document.createElement("img");

  imagen.alt = `Portada de ${libro.title || "libro"}`;
  imagen.loading = "lazy";
  imagen.referrerPolicy = "no-referrer";
  imagen.className = "book-cover";

  let intento = 0;

  // Si falla una imagen, intentar con la siguiente
  imagen.addEventListener("error", () => {
    intento++;

    if (intento < urls.length) {
      imagen.src = urls[intento];
    } else {
      imagen.replaceWith(crearPortadaAlternativa());
    }
  });

  imagen.src = urls[0];

  return imagen;
}

// ==========================================
// CREACIÓN DINÁMICA DE TARJETAS
// ==========================================

function crearTarjeta(libro) {
  const tarjeta = document.createElement("article");

  tarjeta.className = "book";

  // Portada
  tarjeta.append(crearPortada(libro));

  // Título
  const titulo = document.createElement("h3");

  titulo.textContent =
    libro.title || "Título no disponible";

  // Autor
  const autor = document.createElement("p");

  autor.textContent = (
    libro.author_name || ["Autor no disponible"]
  ).join(", ");

  // Año de publicación
  const anio = document.createElement("p");

  anio.textContent =
    `Primera publicación: ${libro.first_publish_year || "Sin datos"}`;

  tarjeta.append(titulo, autor, anio);

  // Enlace a la ficha del libro
  if (/^\/works\/OL\d+W$/.test(libro.key || "")) {
    const enlace = document.createElement("a");

    enlace.href = `https://openlibrary.org${libro.key}`;
    enlace.textContent = "Ver ficha";
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";

    tarjeta.append(enlace);
  }

  return tarjeta;
}

// ==========================================
// CONSUMO DE LA API OPEN LIBRARY
// ==========================================

// Control de solicitudes simultáneas
let solicitud = 0;

async function buscarLibros(consulta) {
  const actual = ++solicitud;

  $("resultados").replaceChildren();
  $("estado").textContent = "Buscando libros…";

  try {
    const campos =
      "key,title,author_name,first_publish_year,cover_i,isbn";

    const url =
      `https://openlibrary.org/search.json?q=${encodeURIComponent(consulta)}&limit=12&fields=${campos}`;

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    // Evitar mostrar resultados de búsquedas anteriores
    if (actual !== solicitud) {
      return;
    }

    const libros = datos.docs || [];

    // Generar las tarjetas de los libros encontrados
    libros.forEach((libro) => {
      $("resultados").append(crearTarjeta(libro));
    });

    // Informar el resultado de la búsqueda
    if (libros.length > 0) {
      $("estado").textContent =
        `${libros.length} libros encontrados en esta búsqueda.`;
    } else {
      $("estado").textContent =
        "No se encontraron libros. Probá otra búsqueda.";
    }

  } catch (error) {
    console.error(
      "Error al consultar Open Library:",
      error
    );

    if (actual === solicitud) {
      $("estado").textContent =
        "No se pudo consultar Open Library. Intentá nuevamente.";
    }
  }
}

// ==========================================
// FORMULARIO DE BÚSQUEDA
// ==========================================

$("busqueda").addEventListener("submit", (evento) => {
  evento.preventDefault();

  const consulta = $("consulta").value.trim();

  if (consulta) {
    buscarLibros(consulta);
  } else {
    solicitud++;

    $("resultados").replaceChildren();

    $("estado").textContent =
      "Ingresá un título o autor.";
  }
});

// ==========================================
// VALIDACIÓN DEL FORMULARIO DE CONTACTO
// ==========================================

const formulario = $("contactForm");

const campoNombre = $("nombre");
const campoEmail = $("email");
const campoMensaje = $("mensaje");

const modalExito = $("modalExito");

let formularioIntentado = false;

// Límites de caracteres
const LIMITES = {
  nombreMinimo: 3,
  nombreMaximo: 60,
  emailMaximo: 100,
  mensajeMinimo: 20,
  mensajeMaximo: 500
};

// Mostrar el resultado de una validación
function mostrarValidacion(campo, idError, error) {
  $(idError).textContent = error;

  campo.classList.toggle("invalid", error !== "");
  campo.classList.toggle("valid", error === "");

  campo.setAttribute(
    "aria-invalid",
    String(error !== "")
  );

  return error === "";
}

// ==========================================
// VALIDACIÓN DEL NOMBRE
// ==========================================

function validarNombre() {
  const nombre = campoNombre.value.trim();

  let error = "";

  const formatoNombre = /^[\p{L}\p{M} .'-]+$/u;

  if (nombre.length === 0) {

    error = "Ingresá tu nombre y apellido.";

  } else if (nombre.length < LIMITES.nombreMinimo) {

    error =
      `Ingresá al menos ${LIMITES.nombreMinimo} caracteres.`;

  } else if (nombre.length > LIMITES.nombreMaximo) {

    error =
      `El máximo permitido es de ${LIMITES.nombreMaximo} caracteres.`;

  } else if (
    !formatoNombre.test(nombre) ||
    !/\p{L}/u.test(nombre)
  ) {

    error = "Ingresá un nombre válido, sin números.";

  }

  return mostrarValidacion(
    campoNombre,
    "errorNombre",
    error
  );
}

// ==========================================
// VALIDACIÓN DEL CORREO ELECTRÓNICO
// ==========================================

function validarEmail() {
  const email = campoEmail.value.trim();

  const formatoEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let error = "";

  if (email.length === 0) {

    error = "Ingresá tu correo electrónico.";

  } else if (email.length > LIMITES.emailMaximo) {

    error =
      `El correo no puede superar los ${LIMITES.emailMaximo} caracteres.`;

  } else if (
    !formatoEmail.test(email) ||
    campoEmail.validity.typeMismatch
  ) {

    error = "Ingresá un correo electrónico válido.";

  }

  return mostrarValidacion(
    campoEmail,
    "errorEmail",
    error
  );
}

// ==========================================
// VALIDACIÓN DE LA RECOMENDACIÓN
// ==========================================

function validarMensaje() {
  const mensaje = campoMensaje.value.trim();

  let error = "";

  if (mensaje.length === 0) {

    error = "Escribí una recomendación.";

  } else if (mensaje.length < LIMITES.mensajeMinimo) {

    error =
      `Ingresá al menos ${LIMITES.mensajeMinimo} caracteres.`;

  } else if (mensaje.length > LIMITES.mensajeMaximo) {

    error =
      `El máximo permitido es de ${LIMITES.mensajeMaximo} caracteres.`;

  } else if (!/[\p{L}\p{N}]/u.test(mensaje)) {

    error = "Ingresá una recomendación con contenido válido.";

  }

  return mostrarValidacion(
    campoMensaje,
    "errorMensaje",
    error
  );
}

// ==========================================
// CONTADORES DE CARACTERES
// ==========================================

function actualizarContadores() {
  const cantidadNombre = campoNombre.value.length;

  const cantidadMensaje = campoMensaje.value.length;

  $("contadorNombre").textContent =
    `${cantidadNombre}/${LIMITES.nombreMaximo}`;

  $("contadorMensaje").textContent =
    `${cantidadMensaje}/${LIMITES.mensajeMaximo}`;

  // Destacar cuando se alcanza el límite
  $("contadorNombre").classList.toggle(
    "counter-limit",
    cantidadNombre >= LIMITES.nombreMaximo
  );

  $("contadorMensaje").classList.toggle(
    "counter-limit",
    cantidadMensaje >= LIMITES.mensajeMaximo
  );
}

// ==========================================
// VALIDACIÓN EN TIEMPO REAL
// ==========================================

// Validar el nombre mientras se escribe
campoNombre.addEventListener("input", () => {

  actualizarContadores();

  if (
    formularioIntentado ||
    campoNombre.classList.contains("invalid") ||
    campoNombre.classList.contains("valid")
  ) {
    validarNombre();
  }
});

// Validar el correo mientras se escribe
campoEmail.addEventListener("input", () => {

  if (
    formularioIntentado ||
    campoEmail.classList.contains("invalid") ||
    campoEmail.classList.contains("valid")
  ) {
    validarEmail();
  }
});

// Validar la recomendación mientras se escribe
campoMensaje.addEventListener("input", () => {

  actualizarContadores();

  if (
    formularioIntentado ||
    campoMensaje.classList.contains("invalid") ||
    campoMensaje.classList.contains("valid")
  ) {
    validarMensaje();
  }
});

// Validar al salir de cada campo
campoNombre.addEventListener("blur", validarNombre);

campoEmail.addEventListener("blur", validarEmail);

campoMensaje.addEventListener("blur", validarMensaje);

// ==========================================
// VENTANA MODAL DE CONFIRMACIÓN
// ==========================================

function mostrarModalExito(nombre) {

  $("modalTitulo").textContent =
    `¡Gracias, ${nombre}!`;

  $("modalMensaje").textContent =
    "Tu recomendación fue validada correctamente. " +
    "Los datos no fueron enviados a un servidor.";

  modalExito.showModal();
}

// Cerrar la ventana modal
function cerrarModalExito() {

  if (modalExito.open) {
    modalExito.close();
  }
}

// Cerrar mediante la cruz
$("cerrarModal").addEventListener(
  "click",
  cerrarModalExito
);

// Cerrar mediante el botón principal
$("aceptarModal").addEventListener(
  "click",
  cerrarModalExito
);

// Cerrar al hacer clic fuera de la ventana
modalExito.addEventListener("click", (evento) => {

  if (evento.target === modalExito) {

    const limites = modalExito.getBoundingClientRect();

    const fuera =
      evento.clientX < limites.left ||
      evento.clientX > limites.right ||
      evento.clientY < limites.top ||
      evento.clientY > limites.bottom;

    if (fuera) {
      cerrarModalExito();
    }
  }
});

// Recuperar el foco al cerrar la ventana
modalExito.addEventListener("close", () => {
  campoNombre.focus();
});

// ==========================================
// RESTABLECER EL FORMULARIO
// ==========================================

function limpiarFormulario() {

  formulario.reset();

  formularioIntentado = false;

  // Eliminar los estados de validación
  formulario
    .querySelectorAll("input, textarea")
    .forEach((campo) => {

      campo.classList.remove("valid", "invalid");

      campo.removeAttribute("aria-invalid");

    });

  // Eliminar los mensajes de error
  formulario
    .querySelectorAll(".field-error")
    .forEach((error) => {

      error.textContent = "";

    });

  $("respuesta").textContent = "";

  actualizarContadores();
}

// ==========================================
// ENVÍO Y VALIDACIÓN FINAL DEL FORMULARIO
// ==========================================

formulario.addEventListener("submit", (evento) => {

  evento.preventDefault();

  formularioIntentado = true;

  // Validar todos los campos
  const nombreValido = validarNombre();

  const emailValido = validarEmail();

  const mensajeValido = validarMensaje();

  // Comprobar el resultado general
  if (
    nombreValido &&
    emailValido &&
    mensajeValido
  ) {

    const nombre = campoNombre.value.trim();

    // Restablecer el formulario
    limpiarFormulario();

    // Mostrar confirmación personalizada
    mostrarModalExito(nombre);

  } else {

    $("respuesta").textContent =
      "Revisá los campos indicados antes de continuar.";

    // Posicionar el cursor en el primer campo incorrecto
    const primerError =
      formulario.querySelector(".invalid");

    if (primerError) {
      primerError.focus();
    }

  }
});

// ==========================================
// MODO CLARO Y OSCURO
// ==========================================

const botonTema = $("themeToggle");

// Aplicar el tema seleccionado
function aplicarTema(tema) {

  const oscuro = tema === "oscuro";

  document.body.classList.toggle(
    "dark-mode",
    oscuro
  );

  botonTema.textContent = oscuro ? "☀️" : "🌙";

  botonTema.setAttribute(
    "aria-label",
    oscuro
      ? "Activar modo claro"
      : "Activar modo oscuro"
  );

  botonTema.setAttribute(
    "aria-pressed",
    String(oscuro)
  );

  botonTema.title = oscuro
    ? "Cambiar a modo claro"
    : "Cambiar a modo oscuro";
}

// Recuperar el tema guardado
let temaGuardado = "claro";

try {

  temaGuardado =
    localStorage.getItem("nexoTema") || "claro";

} catch (error) {

  console.warn("No se pudo recuperar el tema.");

}

// Aplicar el tema al cargar la página
aplicarTema(temaGuardado);

// Evento para cambiar de tema
botonTema.addEventListener("click", () => {

  const modoOscuro =
    document.body.classList.contains("dark-mode");

  const nuevoTema = modoOscuro
    ? "claro"
    : "oscuro";

  aplicarTema(nuevoTema);

  // Guardar la preferencia del usuario
  try {

    localStorage.setItem(
      "nexoTema",
      nuevoTema
    );

  } catch (error) {

    console.warn("No se pudo guardar el tema.");

  }
});

// ==========================================
// MENSAJE DE BIENVENIDA POR VOZ
// ==========================================

const botonBienvenida = $("btnBienvenida");

// Restablecer el texto del botón
function restablecerBotonAudio() {

  botonBienvenida.textContent =
    "🔊 Escuchar bienvenida";

}

// Reproducir el mensaje de bienvenida
function reproducirBienvenida() {

  const voz = window.speechSynthesis;

  // Detener el audio si ya se está reproduciendo
  if (voz.speaking || voz.pending) {

    voz.cancel();

    restablecerBotonAudio();

    return;
  }

  const mensaje = new SpeechSynthesisUtterance(

    "¡Bienvenido a Nexo Libros! " +
    "Un espacio para descubrir autores, " +
    "explorar nuevas historias y encontrar " +
    "tu próxima lectura. " +
    "¡Disfrutá la experiencia!"

  );

  // Configuración de la voz
  mensaje.lang = "es-AR";
  mensaje.rate = 0.95;
  mensaje.pitch = 1;
  mensaje.volume = 1;

  // Buscar una voz en español
  const vocesDisponibles = voz.getVoices();

  const vozArgentina = vocesDisponibles.find(
    (vozDisponible) =>
      vozDisponible.lang.toLowerCase() === "es-ar"
  );

  const vozEspanol = vocesDisponibles.find(
    (vozDisponible) =>
      vozDisponible.lang.toLowerCase().startsWith("es")
  );

  // Priorizar una voz argentina si está disponible
  if (vozArgentina) {

    mensaje.voice = vozArgentina;

  } else if (vozEspanol) {

    mensaje.voice = vozEspanol;
    mensaje.lang = vozEspanol.lang;

  }

  // Actualizar el botón al comenzar
  mensaje.onstart = () => {

    botonBienvenida.textContent =
      "⏹ Detener audio";

  };

  // Restablecer el botón al finalizar
  mensaje.onend = restablecerBotonAudio;

  // Manejar errores de reproducción
  mensaje.onerror = (evento) => {

    console.warn(
      "Error de reproducción de voz:",
      evento.error
    );

    restablecerBotonAudio();

  };

  voz.speak(mensaje);
}

// Verificar compatibilidad del navegador
if (
  "speechSynthesis" in window &&
  "SpeechSynthesisUtterance" in window
) {

  botonBienvenida.addEventListener(
    "click",
    reproducirBienvenida
  );

} else {

  botonBienvenida.disabled = true;

  botonBienvenida.textContent =
    "Audio no disponible";

}

// ==========================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ==========================================

// Inicializar los contadores del formulario
actualizarContadores();

// Búsqueda inicial al cargar la página
buscarLibros(
  $("consulta").value.trim() || "Julio Cortázar"
);

// ==========================================
// FIN DEL ARCHIVO
// Miguel Victorio Cabrera - 2026
// ==========================================
