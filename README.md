
# 📚 Nexo Libros

### Trabajo Práctico Integrador – JavaScript

**Alumno:** Miguel Victorio Cabrera  
**Curso:** JavaScript  
**Institución:** TECNO 3F – Municipalidad de Tres de Febrero  
**Año:** 2026

---

## Descripción del proyecto

Nexo Libros es un sitio web One Page que desarrollé con el objetivo de aplicar los conocimientos adquiridos durante el curso de JavaScript, integrando HTML, CSS y JavaScript puro.

La aplicación permite explorar libros de diferentes autores mediante un buscador conectado a la API pública de Open Library, obteniendo información de su catálogo sin necesidad de utilizar una base de datos propia.

Mi intención fue desarrollar una aplicación funcional, intuitiva y visualmente atractiva, con una interfaz adaptable a distintos dispositivos, incorporando funcionalidades que permitan mejorar la experiencia del usuario.

## 🌐 Sitio web

El proyecto se encuentra publicado mediante GitHub Pages.

- **Aplicación:** [Nexo Libros](https://mvc3520.github.io/nexo-libros/)
- **Repositorio:** [GitHub – Nexo Libros](https://github.com/MVC3520/nexo-libros)

La aplicación es de acceso público mediante HTTPS y no requiere instalación.

## Objetivos

- Aplicar los conceptos desarrollados durante el curso.
- Consumir información desde una API pública.
- Trabajar con funciones asincrónicas.
- Manipular dinámicamente los elementos del DOM.
- Implementar eventos y validaciones de formularios.
- Desarrollar una interfaz responsive.
- Incorporar funcionalidades de accesibilidad.
- Implementar el almacenamiento local de preferencias.
- Mejorar la experiencia del usuario mediante animaciones e interactividad.
- Utilizar Git y GitHub para el control de versiones.
- Publicar una aplicación web mediante GitHub Pages.

## Tecnologías utilizadas

- **HTML5:** estructura y organización del contenido.
- **CSS3:** diseño, estilos, animaciones y adaptación a diferentes pantallas.
- **JavaScript ES6+:** lógica e interactividad.
- **Open Library API:** consulta de libros y autores.
- **Web Speech API:** síntesis de voz.
- **LocalStorage:** almacenamiento de preferencias del usuario.
- **Git:** control de versiones.
- **GitHub:** alojamiento del código fuente.
- **GitHub Pages:** plataforma elegida para la publicación.
- **Visual Studio Code:** entorno de desarrollo.

El proyecto fue desarrollado utilizando JavaScript puro (Vanilla JavaScript), sin frameworks ni librerías externas.

## Funcionalidades principales

### 🔎 Buscador de libros

Permite realizar búsquedas por título o autor, mostrando hasta 12 resultados por consulta.

Cada tarjeta puede incluir:

- Portada del libro.
- Título.
- Autor o autores.
- Año de primera publicación.
- Enlace a la ficha de Open Library.

Los resultados se generan dinámicamente mediante JavaScript, sin necesidad de recargar la página.

Al ingresar a la aplicación se realiza una búsqueda inicial, permitiendo visualizar el funcionamiento del catálogo desde el primer momento.

### Consumo de API

Para obtener la información utilicé la API pública de Open Library mediante fetch y async/await.

La aplicación contempla diferentes situaciones:

- Estado de carga durante la consulta.
- Resultados encontrados.
- Búsquedas sin resultados.
- Búsquedas con campos vacíos.
- Errores de conexión.
- Errores en la respuesta de la API.
- Libros sin portada o información disponible.

También incorporé un control de solicitudes simultáneas para evitar que una búsqueda anterior sobrescriba los resultados de una consulta más reciente.

La API utilizada no requiere una clave de acceso.

**Documentación oficial:**  
https://openlibrary.org/developers/api

### Gestión de portadas

Para mejorar la presentación de los resultados, implementé un mecanismo alternativo de recuperación de imágenes.

Este mecanismo contempla:

- Búsqueda de imágenes mediante el identificador de portada.
- Búsqueda alternativa mediante el ISBN del libro.
- Portada de reemplazo cuando la imagen no está disponible.
- Carga diferida de imágenes mediante lazy loading.
- Manejo de errores durante la carga de imágenes.
- Presentación uniforme de las portadas.

De esta manera, la aplicación puede mantener una presentación ordenada incluso cuando alguna imagen no está disponible o existen problemas de conexión con el servidor externo.

### 📝 Formulario de contacto y recomendaciones

El sitio incluye un formulario que permite ingresar el nombre, correo electrónico y una recomendación de lectura.

Desarrollé un sistema de validación personalizado mediante JavaScript, con el objetivo de mejorar la experiencia del usuario y controlar que los datos ingresados cumplan con las condiciones establecidas.

#### Validaciones implementadas

| Campo | Condiciones |
| --- | --- |
| Nombre y apellido | Obligatorio, entre 3 y 60 caracteres |
| Correo electrónico | Obligatorio, formato válido y máximo de 100 caracteres |
| Recomendación | Obligatoria, entre 20 y 500 caracteres |

Además, el formulario incorpora:

- Validación del nombre mediante expresiones regulares.
- Control del formato del correo electrónico.
- Eliminación de espacios innecesarios mediante trim().
- Contadores de caracteres actualizados en tiempo real.
- Control de los límites mínimos y máximos.
- Validación durante la escritura y al salir de los campos.
- Mensajes de error individuales en color rojo.
- Indicadores visuales de campos válidos e inválidos.
- Posicionamiento del cursor en el primer campo incorrecto.
- Restablecimiento de los estados de validación.

También incorporé un control para evitar que aparezcan mensajes de error innecesarios cuando el usuario todavía no ingresó información o después de una validación exitosa.

#### Ventana modal de confirmación

Cuando todos los datos ingresados son correctos, se muestra una ventana modal personalizada mediante el elemento dialog de HTML5.

La ventana incluye:

- Mensaje de agradecimiento con el nombre del usuario.
- Icono visual de confirmación.
- Animaciones de entrada mediante CSS3.
- Fondo oscurecido y desenfocado.
- Botón para continuar explorando el sitio.
- Botón de cierre.
- Cierre mediante la tecla Escape.
- Cierre al hacer clic fuera de la ventana.
- Compatibilidad con los modos claro y oscuro.
- Diseño adaptable a dispositivos móviles.

Después de una validación exitosa, el formulario se restablece automáticamente, eliminando los datos ingresados, los mensajes de error y los estados visuales de validación.

El formulario tiene fines educativos. Los datos se validan localmente y no se envían a un servidor ni se almacenan en una base de datos.

### 📱 Diseño responsive

La aplicación cuenta con un diseño responsive desarrollado mediante CSS3 y media queries, que permite adaptar la interfaz a diferentes tamaños de pantalla.

El diseño contempla:

- Computadoras de escritorio y notebooks.
- Tablets.
- Teléfonos celulares.
- Menú de navegación desplegable en pantallas pequeñas.
- Distribución adaptable de las tarjetas de libros.
- Formularios adaptados al ancho de pantalla.
- Ventanas modales adaptables.
- Botones y controles adecuados para dispositivos móviles.

El objetivo es brindar una experiencia de navegación sencilla y cómoda desde diferentes dispositivos.

### Efectos visuales e interactividad

Para mejorar la experiencia del usuario incorporé transiciones y animaciones mediante CSS3.

Entre los efectos implementados se encuentran:

- Elevación de tarjetas mediante hover.
- Sombras dinámicas.
- Ampliación suave de las portadas.
- Animación progresiva de los resultados.
- Transiciones de colores en los enlaces.
- Efectos visuales en los botones.
- Animaciones en la ventana modal.
- Indicadores visuales de validación.
- Indicadores de foco para navegación mediante teclado.
- Respeto de las preferencias de movimiento del usuario.

Estos efectos se implementaron sin utilizar librerías externas de animación.

### ☀️ Modo claro y oscuro 🌙

Incorporé un selector de tema que permite personalizar la apariencia de la aplicación.

El usuario puede elegir entre:

- **Modo claro:** tonalidades verdes, beige y doradas.
- **Modo oscuro:** paleta de colores azules, con predominio del azul marino y celeste.

Elegí la gama de azules para el modo oscuro por una preferencia personal y porque considero que aporta una identidad visual agradable al sitio.

Esta funcionalidad incluye:

- Transiciones suaves entre ambos temas.
- Botón de selección con iconos de sol y luna.
- Modificación dinámica de clases CSS.
- Persistencia de la preferencia mediante localStorage.
- Recuperación del tema seleccionado al volver a ingresar.
- Compatibilidad con dispositivos móviles.
- Integración con el formulario y la ventana modal.
- Atributos de accesibilidad ARIA.

Esta implementación me permitió aplicar conceptos de manipulación del DOM, eventos, almacenamiento local y modificación dinámica de estilos.

### 🔊 Bienvenida por voz

Incorporé un mensaje de bienvenida audible mediante la Web Speech API de JavaScript.

El mensaje tiene como finalidad brindar una presentación breve del sitio e invitar al usuario a explorar el catálogo.

> ¡Bienvenido a Nexo Libros! Un espacio para descubrir autores, explorar nuevas historias y encontrar tu próxima lectura. ¡Disfrutá la experiencia!

La funcionalidad incluye:

- Síntesis de voz en español.
- Selección preferente de una voz argentina, cuando está disponible.
- Control de reproducción y detención del audio.
- Actualización dinámica del texto del botón.
- Detección de compatibilidad del navegador.
- Manejo de errores de reproducción.
- Integración con los modos claro y oscuro.
- Diseño adaptable a dispositivos móviles.

Decidí que el mensaje no se reproduzca automáticamente al ingresar al sitio, permitiendo que cada usuario elija cuándo escucharlo.

Esta funcionalidad se desarrolló sin utilizar librerías externas ni archivos de audio adicionales.

La disponibilidad y las características de la voz dependen del navegador y del dispositivo utilizado.

### Accesibilidad y experiencia del usuario

Durante el desarrollo procuré incorporar diferentes recursos para facilitar la navegación y la interacción con la aplicación.

Entre ellos:

- Uso de elementos semánticos de HTML5.
- Etiquetas asociadas a los campos del formulario.
- Textos alternativos para las imágenes.
- Atributos ARIA.
- Mensajes de error asociados a los campos.
- Navegación mediante teclado.
- Indicadores visuales de foco.
- Control del foco en el formulario y la ventana modal.
- Posibilidad de seleccionar el tema visual.
- Bienvenida mediante síntesis de voz.
- Consideración de las preferencias de movimiento reducido.

Estas características buscan mejorar la experiencia de navegación y facilitar el uso de la aplicación.

## Estructura del proyecto

```text
nexo-libros/
├── index.html
├── styles.css
├── app.js
└── README.md
```

- **index.html:** estructura principal del sitio, secciones, formularios y ventana modal.
- **styles.css:** diseño visual, estilos responsive, animaciones, temas y estados de validación.
- **app.js:** funciones, eventos, consumo de API, generación dinámica de contenido, validaciones, almacenamiento local y síntesis de voz.
- **README.md:** documentación general del proyecto.

## Conceptos de JavaScript aplicados

Durante el desarrollo del proyecto utilicé los siguientes conceptos y herramientas de JavaScript:

### Fundamentos del lenguaje

- Variables y constantes mediante let y const.
- Tipos de datos.
- Funciones reutilizables.
- Funciones flecha.
- Parámetros y valores de retorno.
- Estructuras condicionales.
- Operadores lógicos.
- Operadores ternarios.
- Arrays y objetos.
- Métodos de arrays: push(), forEach(), find() y join().
- Métodos de cadenas de caracteres.
- Template literals.
- Expresiones regulares.

### Manipulación del DOM

- Selección de elementos mediante getElementById.
- Selección de elementos mediante querySelector y querySelectorAll.
- Creación dinámica de elementos HTML.
- Incorporación y reemplazo de elementos.
- Modificación de contenido mediante textContent.
- Modificación dinámica de clases mediante classList.
- Modificación de atributos HTML.
- Actualización de atributos ARIA.

### Eventos e interactividad

- Manejo de eventos mediante addEventListener.
- Eventos click, submit, input, blur y error.
- Prevención del comportamiento predeterminado mediante preventDefault().
- Validación personalizada de formularios.
- Contadores dinámicos de caracteres.
- Manejo de ventanas modales mediante HTMLDialogElement.
- Control del foco de los elementos.

### Programación asincrónica

- Promesas.
- Fetch API.
- Funciones asincrónicas.
- Async/await.
- Procesamiento de datos en formato JSON.
- Manejo de excepciones mediante try/catch.
- Control de solicitudes asincrónicas simultáneas.
- Manejo de errores de conexión y respuestas HTTP.

### Funcionalidades del navegador

- Almacenamiento local mediante localStorage.
- Recuperación de preferencias del usuario.
- Síntesis de voz mediante Web Speech API.
- Detección de compatibilidad del navegador.
- Control de reproducción y detención de audio.

Todos estos conceptos fueron integrados utilizando JavaScript puro, sin recurrir a frameworks ni librerías externas.

## Instalación y ejecución local

Para ejecutar el proyecto localmente, se pueden seguir los siguientes pasos.

### 1. Clonar el repositorio

```bash
git clone https://github.com/MVC3520/nexo-libros.git
```

### 2. Ingresar a la carpeta del proyecto

```bash
cd nexo-libros
```

### 3. Ejecutar la aplicación

Abrir el proyecto con Visual Studio Code y ejecutar el archivo index.html mediante la extensión Live Server.

También es posible abrir directamente el archivo index.html desde el navegador.

No es necesario instalar dependencias adicionales ni configurar un servidor de aplicaciones.

Se requiere conexión a Internet para consultar la API de Open Library y obtener las portadas de los libros.

## Control de versiones

Durante el desarrollo utilicé Git y GitHub para administrar el código fuente y registrar las diferentes etapas del proyecto.

El trabajo se realizó de manera progresiva, incorporando mejoras relacionadas con:

- Estructura inicial del sitio.
- Consumo de la API de Open Library.
- Generación dinámica de tarjetas.
- Documentación del proyecto.
- Manejo de errores de imágenes.
- Diseño responsive.
- Efectos visuales y animaciones.
- Implementación del modo claro y oscuro.
- Incorporación de la bienvenida por voz.
- Validaciones avanzadas del formulario.
- Ventana modal personalizada.
- Mejoras en la experiencia del usuario.

El historial de commits permite consultar la evolución del proyecto y las modificaciones realizadas durante su desarrollo.

## Publicación

El proyecto fue publicado mediante GitHub Pages, utilizando la rama main y la carpeta raíz del repositorio.

La aplicación se encuentra disponible en línea mediante una dirección HTTPS y puede utilizarse desde computadoras, tablets y dispositivos móviles.

**URL de entrega:**  
https://mvc3520.github.io/nexo-libros/

## Consideraciones y limitaciones

- La información de los libros depende de la disponibilidad de la API pública de Open Library.
- Algunas publicaciones pueden no disponer de portada, autor o año de publicación.
- Las imágenes dependen de un servicio externo y de la conexión a Internet.
- El formulario realiza validaciones locales, sin enviar ni almacenar información personal.
- La síntesis de voz depende de la compatibilidad del navegador y de las voces disponibles en cada dispositivo.
- La preferencia del tema se almacena localmente en el navegador utilizado.

Estas consideraciones corresponden al alcance educativo del proyecto.

## Posibles mejoras futuras

Como continuidad del proyecto, podrían incorporarse las siguientes funcionalidades:

- Sistema de libros favoritos.
- Almacenamiento local de lecturas pendientes.
- Historial de búsquedas.
- Filtros por autor, año o temática.
- Paginación de resultados.
- Visualización ampliada de la información de cada libro.
- Integración del formulario con un servicio de envío de mensajes.

Estas funcionalidades se plantean como posibles ampliaciones y no forman parte de la versión actual.

## Conclusión

Este trabajo integrador me permitió aplicar en un mismo proyecto los diferentes conceptos abordados durante el curso de JavaScript, complementando mis conocimientos previos en programación y desarrollo de aplicaciones.

Además de trabajar con la estructura y el diseño de una página web, pude incorporar información proveniente de una API externa, generar contenido dinámicamente, implementar validaciones personalizadas y utilizar diferentes funcionalidades propias del navegador.

Durante el desarrollo fui incorporando mejoras relacionadas con la experiencia del usuario, la accesibilidad, el diseño responsive y el tratamiento de posibles errores.

Uno de los aspectos que consideré importantes fue desarrollar una aplicación funcional utilizando JavaScript puro, sin depender de frameworks ni librerías externas, para comprender mejor el funcionamiento de cada una de las herramientas utilizadas.

La publicación mediante GitHub Pages me permitió completar el proceso de desarrollo, control de versiones y puesta en funcionamiento de una aplicación web accesible públicamente mediante HTTPS.

Desde mi formación profesional y mi actividad docente, considero importante continuar incorporando herramientas y tecnologías que permitan ampliar los conocimientos adquiridos y aplicarlos en proyectos concretos.

Considero que Nexo Libros constituye una buena base para continuar incorporando nuevas funcionalidades y profundizando mis conocimientos en desarrollo web.

## Autor

**Miguel Victorio Cabrera**

Ingeniero en Sistemas de Información – Universidad Tecnológica Nacional, Facultad Regional Rosario.

Docente universitario.

**GitHub:** https://github.com/MVC3520

---

📚 Proyecto desarrollado con fines educativos.

**Trabajo Práctico Integrador – JavaScript**

**TECNO 3F – Municipalidad de Tres de Febrero – 2026.**
