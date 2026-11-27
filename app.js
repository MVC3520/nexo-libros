const $ = (id) => document.getElementById(id);
$("year").textContent = new Date().getFullYear();
$("menu").addEventListener("click", () => {
  const abierto = $("nav").classList.toggle("open");
  $("menu").setAttribute("aria-expanded", String(abierto));
});
document.querySelectorAll("nav a").forEach((enlace) =>
  enlace.addEventListener("click", () => {
    $("nav").classList.remove("open");
    $("menu").setAttribute("aria-expanded", "false");
  }),
);
function crearTarjeta(libro) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "book";
  if (libro.cover_i) {
    const imagen = document.createElement("img");
    imagen.src = `https://covers.openlibrary.org/b/id/${libro.cover_i}-M.jpg`;
    imagen.alt = `Portada de ${libro.title}`;
    imagen.loading = "lazy";
    tarjeta.append(imagen);
  } else {
    const portada = document.createElement("div");
    portada.className = "cover";
    portada.textContent = "Sin portada";
    tarjeta.append(portada);
  }
  const titulo = document.createElement("h3");
  titulo.textContent = libro.title;
  const autor = document.createElement("p");
  autor.textContent = (libro.author_name || ["Autor no disponible"]).join(", ");
  const anio = document.createElement("p");
  anio.textContent = `Primera publicación: ${libro.first_publish_year || "Sin datos"}`;
  tarjeta.append(titulo, autor, anio);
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
let solicitud = 0;
async function buscarLibros(consulta) {
  const actual = ++solicitud;
  $("resultados").replaceChildren();
  $("estado").textContent = "Buscando libros…";
  try {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(consulta)}&limit=12&fields=key,title,author_name,first_publish_year,cover_i`;
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error("Error HTTP");
    const datos = await respuesta.json();
    if (actual !== solicitud) return;
    datos.docs.forEach((libro) => $("resultados").append(crearTarjeta(libro)));
    $("estado").textContent = datos.docs.length
      ? `${datos.docs.length} libros encontrados en esta búsqueda.`
      : "No se encontraron libros. Probá otra búsqueda.";
  } catch (error) {
    if (actual === solicitud)
      $("estado").textContent =
        "No se pudo consultar Open Library. Intentá nuevamente.";
  }
}
$("busqueda").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const consulta = $("consulta").value.trim();
  if (consulta) buscarLibros(consulta);
  else {
    ++solicitud;
    $("resultados").replaceChildren();
    $("estado").textContent = "Ingresá un título o autor.";
  }
});
$("contactForm").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nombre = $("nombre").value.trim(),
    email = $("email").value.trim(),
    mensaje = $("mensaje").value.trim();
  if (!nombre || !email || !mensaje)
    $("respuesta").textContent = "Completá todos los campos.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    $("respuesta").textContent = "Ingresá un correo válido.";
  else {
    $("respuesta").textContent =
      `Gracias, ${nombre}. Tu recomendación fue validada localmente; no se envió.`;
    evento.target.reset();
  }
});
buscarLibros($("consulta").value);
