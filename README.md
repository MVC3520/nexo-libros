
# 📚 Nexo Libros

### Trabajo Práctico Integrador – JavaScript

**Alumno:** Miguel Victorio Cabrera  
**Curso:** JavaScript  
**Institución:** TECNO 3F – Municipalidad de Tres de Febrero  
**Año:** 2026

---

## Descripción del proyecto

Nexo Libros es un sitio web Onepage que desarrollé con el objetivo de aplicar los conocimientos adquiridos durante el curso de JavaScript, integrando HTML, CSS y JavaScript puro.

La aplicación permite explorar libros de diferentes autores mediante un buscador conectado a la API pública de Open Library, obteniendo información actualizada sin necesidad de utilizar una base de datos propia.

Mi intención fue desarrollar una aplicación sencilla, funcional e intuitiva, con una interfaz adaptable a distintos dispositivos.

## 🌐 Sitio web

- URL prevista: https://mvc3520.github.io/nexo-libros/
- Repositorio: https://github.com/MVC3520/nexo-libros

La publicación mediante GitHub Pages está pendiente de confirmación.

## Objetivos

- Aplicar los conceptos desarrollados durante el curso.
- Consumir información desde una API pública.
- Trabajar con funciones asincrónicas.
- Manipular dinámicamente los elementos del DOM.
- Implementar eventos y validaciones de formularios.
- Desarrollar una interfaz responsive.
- Publicar una aplicación web mediante GitHub Pages.

## Tecnologías utilizadas

- **HTML5:** estructura y organización del contenido.
- **CSS3:** diseño, estilos y adaptación a diferentes pantallas.
- **JavaScript ES6+:** lógica e interactividad.
- **Open Library API:** consulta de libros y autores.
- **Git:** control de versiones.
- **GitHub:** alojamiento del código fuente.
- **GitHub Pages:** plataforma elegida para la publicación.
- **Visual Studio Code:** entorno de desarrollo.

## Funcionalidades principales

### Buscador de libros

Permite realizar búsquedas por título o autor, mostrando hasta 12 resultados por consulta.

Cada tarjeta puede incluir:

- Portada del libro.
- Título.
- Autor o autores.
- Año de primera publicación.
- Enlace a la ficha de Open Library.

### Consumo de API

Para obtener la información utilicé la API pública de Open Library mediante fetch y async/await.

La aplicación contempla diferentes situaciones:

- Estado de carga durante la consulta.
- Resultados encontrados.
- Búsquedas sin resultados.
- Errores de conexión o respuesta de la API.
- Libros sin portada o información disponible.

La API no requiere una clave de acceso.

Documentación oficial: https://openlibrary.org/developers/api

### Formulario de contacto

El sitio incluye un formulario que permite ingresar el nombre, correo electrónico y una recomendación de lectura.

La validación se realiza mediante JavaScript, verificando:

- Campos obligatorios.
- Formato del correo electrónico.
- Eliminación de espacios innecesarios.
- Mensajes de error y confirmación.

El formulario tiene fines educativos. Los datos se validan localmente y no se envían a un servidor.

### Diseño responsive

El sitio se adapta a computadoras, tablets y teléfonos celulares.

También incorpora un menú desplegable para pantallas pequeñas, navegación interna entre secciones y un enlace para volver al inicio de la página.

## Estructura del proyecto

```text
nexo-libros/
    index.html
    styles.css
    app.js
    README.md
```

- **index.html:** estructura principal del sitio.
- **styles.css:** diseño visual y estilos responsive.
- **app.js:** funciones, eventos, consumo de API y validaciones.
- **README.md:** documentación del proyecto.

## Conceptos de JavaScript aplicados

Durante el desarrollo utilicé los siguientes conceptos:

- Variables y constantes.
- Funciones reutilizables.
- Funciones flecha.
- Estructuras condicionales.
- Arrays y objetos.
- Recorrido de elementos mediante forEach.
- Manipulación del DOM.
- Creación dinámica de elementos HTML.
- Eventos mediante addEventListener.
- Expresiones regulares.
- Template literals.
- Promesas y asincronía.
- Fetch API.
- Async/await.
- Manejo de excepciones mediante try/catch.

## Instalación y ejecución local

Clonar el repositorio:

```bash
git clone https://github.com/MVC3520/nexo-libros.git
```

Ingresar a la carpeta del proyecto:

```bash
cd nexo-libros
```

Abrir el proyecto con Visual Studio Code y ejecutar el archivo index.html mediante la extensión Live Server.

También es posible abrir directamente el archivo index.html desde el navegador.

No es necesario instalar dependencias adicionales.

Se requiere conexión a Internet para consultar la API de Open Library.

## Publicación

Para publicar el proyecto elegí GitHub Pages, utilizando la rama main y la carpeta raíz del repositorio.

Una vez habilitada la publicación, el sitio podrá accederse mediante una dirección HTTPS.

## Conclusión

Este trabajo integrador me permitió aplicar en un mismo proyecto los diferentes conceptos abordados durante el curso.

Además de trabajar con la estructura y el diseño de una página web, pude incorporar información proveniente de una API externa, generar contenido dinámicamente y realizar validaciones mediante JavaScript.

Considero que este proyecto constituye una buena base para continuar incorporando nuevas funcionalidades y profundizando mis conocimientos en desarrollo web.

## Autor

**Miguel Victorio Cabrera**

Ingeniero en Sistemas de Información – UTN Rosario.

Docente universitario.

GitHub: https://github.com/MVC3520

---

Proyecto desarrollado con fines educativos.

TECNO 3F – Municipalidad de Tres de Febrero – 2026.
