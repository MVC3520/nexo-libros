
// Nexo Libros
// Trabajo Práctico Integrador - JavaScript
// Autor: Miguel Victorio Cabrera

const $ = (id) => document.getElementById(id);

// Año actualizado automáticamente
$("year").textContent = new Date().getFullYear();

// Menú responsive
$("menu").addEventListener("click", () => {
  const abierto = $("nav").classList.toggle("open");
  $("menu").setAttribute("aria-expanded", String(abierto));
});

// Cerrar el menú al seleccionar una sección
document.querySelectorAll("nav a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    $("nav").classList.remove("open");
    $("menu").setAttribute("aria-expanded", "false");
  });
});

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

  imagen.alt = `Portada de ${libro.title}`;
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

// Crear dinámicamente una tarjeta
function crearTarjeta(libro) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "book";

  // Portada
  tarjeta.append(crearPortada(libro));

  // Título
  const titulo = document.createElement("h3");
  titulo.textContent = libro.title || "Título no disponible";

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

// Control de solicitudes simultáneas
let solicitud = 0;

// Consultar la API de Open Library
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
    console.error("Error al consultar Open Library:", error);

    if (actual === solicitud) {
      $("estado").textContent =
        "No se pudo consultar Open Library. Intentá nuevamente.";
    }
  }
}

// Evento del formulario de búsqueda
$("busqueda").addEventListener("submit", (evento) => {
  evento.preventDefault();

  const consulta = $("consulta").value.trim();

  if (consulta) {
    buscarLibros(consulta);
  } else {
    solicitud++;

    $("resultados").replaceChildren();
    $("estado").textContent = "Ingresá un título o autor.";
  }
});

// Validación del formulario de contacto
$("contactForm").addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = $("nombre").value.trim();
  const email = $("email").value.trim();
  const mensaje = $("mensaje").value.trim();

  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nombre || !email || !mensaje) {
    $("respuesta").textContent =
      "Completá todos los campos.";

  } else if (!formatoEmail.test(email)) {
    $("respuesta").textContent =
      "Ingresá un correo válido.";

  } else {
    $("respuesta").textContent =
      `Gracias, ${nombre}. Tu recomendación fue validada localmente; no se envió.`;

    evento.target.reset();
  }
});

// Búsqueda inicial al cargar la página
buscarLibros($("consulta").value.trim() || "Julio Cortázar");

// ==========================================
// MODO CLARO Y OSCURO
// ==========================================

const botonTema = $("themeToggle");

// Aplicar el tema seleccionado
function aplicarTema(tema) {
  const oscuro = tema === "oscuro";

  document.body.classList.toggle("dark-mode", oscuro);

  botonTema.textContent = oscuro ? "☀️" : "🌙";

  botonTema.setAttribute(
    "aria-label",
    oscuro ? "Activar modo claro" : "Activar modo oscuro"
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

  const nuevoTema = modoOscuro ? "claro" : "oscuro";

  aplicarTema(nuevoTema);

  // Guardar la preferencia del usuario
  try {
    localStorage.setItem("nexoTema", nuevoTema);
  } catch (error) {
    console.warn("No se pudo guardar el tema.");
  }
});

// ==========================================
// MENSAJE DE BIENVENIDA POR VOZ
// ==========================================

const botonBienvenida = $("btnBienvenida");

function reproducirBienvenida() {
  const voz = window.speechSynthesis;

  // Detener el audio si ya se está reproduciendo
  if (voz.speaking) {
    voz.cancel();
    botonBienvenida.textContent = "🔊 Escuchar bienvenida";
    return;
  }

  const mensaje = new SpeechSynthesisUtterance(
    "¡Bienvenido a Nexo Libros! " +
    "Un espacio para descubrir autores, " +
    "explorar nuevas historias y encontrar " +
    "tu próxima lectura. ¡Disfrutá la experiencia!"
  );

  // Configuración de la voz
  mensaje.lang = "es-AR";
  mensaje.rate = 0.95;
  mensaje.pitch = 1;
  mensaje.volume = 1;

  mensaje.onstart = () => {
    botonBienvenida.textContent = "⏹ Detener audio";
  };

  mensaje.onend = () => {
    botonBienvenida.textContent = "🔊 Escuchar bienvenida";
  };

  mensaje.onerror = () => {
    botonBienvenida.textContent = "🔊 Escuchar bienvenida";
  };

  voz.speak(mensaje);
}

// Verificar compatibilidad del navegador
if ("speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window) {

  botonBienvenida.addEventListener(
    "click",
    reproducirBienvenida
  );

} else {
  botonBienvenida.disabled = true;
  botonBienvenida.textContent = "Audio no disponible";
}
