# Shaker.IA

**Agita el ratón, selecciona cualquier elemento de la pantalla y pregúntale a Gemini, ChatGPT o Claude.**

Shaker.IA es una herramienta para Windows que te permite consultar contenido visible en pantalla sin tener que copiarlo manualmente ni cambiar constantemente de aplicación. Activa el puntero, selecciona un elemento o una zona y formula tu pregunta desde la tarjeta de Shaker.IA.

> **Estado del proyecto:** [INDICAR: estable / beta / en desarrollo]  
> **Última versión:** [AÑADIR NÚMERO DE VERSIÓN]  
> **Plataforma:** Windows [AÑADIR VERSIONES COMPATIBLES Y VERIFICADAS]

---

## Contenido

- [Características](#características)
- [Cómo funciona](#cómo-funciona)
- [Asistentes de IA](#asistentes-de-ia)
- [Ediciones Base y Premium](#ediciones-base-y-premium)
- [Instalación](#instalación)
- [Configuración de las claves API](#configuración-de-las-claves-api)
- [Idiomas](#idiomas)
- [Privacidad](#privacidad)
- [Licencias Premium](#licencias-premium)
- [Versión portable](#versión-portable)
- [Problemas conocidos y limitaciones](#problemas-conocidos-y-limitaciones)
- [Soporte y sugerencias](#soporte-y-sugerencias)

## Características

- **Consultas sobre la pantalla:** pregunta sobre imágenes, texto y otros elementos visibles.
- **Activación rápida:** agita el ratón o utiliza `Win + Shift + G`.
- **Selección flexible:** haz clic en un elemento resaltado o arrastra para seleccionar un área.
- **Escritura directa:** empieza a escribir después de activar el puntero, sin necesidad de seleccionar una imagen.
- **Varios asistentes:** utiliza Gemini, ChatGPT o Claude.
- **Respuestas en la tarjeta:** con una clave API, recibe respuestas directamente en Shaker.IA y continúa la conversación.
- **Borrador en el navegador:** prepara un borrador de Gemini con la selección para que puedas revisarlo y enviarlo.
- **OCR:** reconoce y copia texto mediante Windows OCR.
- **Traducción:** traduce el texto seleccionado.
- **Búsqueda visual:** busca imágenes mediante Google Lens.
- **Sugerencias inteligentes:** puede proponer hasta tres acciones relacionadas con cada selección cuando esta función está activada.
- **Personalización:** Premium permite ajustar, entre otras opciones, el atajo, la sensibilidad, el cursor y la apariencia.

## Cómo funciona

1. **Activa Shaker.IA.** Agita el ratón o pulsa `Win + Shift + G`.
2. **Selecciona lo que necesitas.** Haz clic en un elemento resaltado o arrastra para marcar una zona de la pantalla.
3. **Escribe tu pregunta.** Utiliza la tarjeta de selección o elige una acción disponible.
4. **Continúa si lo necesitas.** Al utilizar una clave API compatible, puedes recibir la respuesta en la tarjeta y hacer preguntas de seguimiento.

También puedes empezar a escribir inmediatamente después de activar el puntero. La tarjeta se abre junto al cursor sin adjuntar una imagen. Esta opción se controla desde el ajuste **Start typing to ask**.

Pulsa `Esc` o haz clic con el botón derecho para cerrar el puntero.

### Vista previa

**[AÑADIR AQUÍ UNA CAPTURA O GIF REAL DE SHAKER.IA]**

Por ejemplo, puedes guardar una demostración en `assets/preview.gif` y mostrarla así:

```md
![Shaker.IA en funcionamiento](assets/preview.gif)
```

## Asistentes de IA

Shaker.IA puede trabajar con los siguientes servicios:

| Servicio | Clave API |
|---|---|
| Gemini | [Google AI Studio](https://aistudio.google.com/apikey) |
| ChatGPT | [OpenAI Platform](https://platform.openai.com/api-keys) |
| Claude | [Claude Console](https://platform.claude.com/settings/keys) |

Hay dos formas de utilizar estas integraciones:

- **Acciones en el navegador:** Shaker.IA prepara un borrador de Gemini con el contenido seleccionado para que lo revises y lo envíes. Este flujo no requiere introducir una clave API en Shaker.IA.
- **Respuestas dentro de la aplicación:** introduce una clave API en los ajustes para recibir respuestas directamente en la tarjeta y realizar preguntas de seguimiento.

Cuando se utiliza una clave API, el ajuste **Model** permite elegir entre:

- **Fast:** respuesta rápida; opción predeterminada.
- **Balanced:** equilibrio entre rapidez y capacidad.
- **Smartest:** prioriza la capacidad del modelo.

Si el modelo elegido no está disponible, Shaker.IA utiliza una alternativa más rápida.

> La disponibilidad, el precio y las condiciones de uso de las API dependen de cada proveedor. Consulta la documentación del servicio correspondiente.

## Ediciones Base y Premium

Shaker.IA ofrece dos modalidades: **Base**, para probar las funciones esenciales, y **Premium**, que desbloquea límites ampliados y opciones adicionales.

| Función | Base | Premium |
|---|---|---|
| Preguntas a la IA | 10 al día; 3 por chat | Sin límite |
| Activación con ratón / atajo | Atajo `Win + Shift + G` y sensibilidad fijos | Atajo y sensibilidad configurables |
| Captura de pantalla y consulta | Sí | Sí |
| Imágenes por pregunta | 1 captura inicial | Hasta 3; se pueden añadir y quitar durante el chat |
| Pegar (`Ctrl + V`) y arrastrar imágenes | No | Sí |
| Claves API | Una | Las tres y opción para cambiar de modelo |
| Nivel de modelo | Rápido | Rápido, Equilibrado y Más inteligente |
| Instrucciones personalizadas para las IA | No | Sí |
| Historial de chats | No | Sí |
| Sugerencias inteligentes | No | Sí |
| Idioma de la interfaz | Inglés y español | 33 idiomas **[CONFIRMAR CIFRA PARA LA VERSIÓN PUBLICADA]** |
| Idioma de traducción | El mismo que la interfaz | Cualquiera de los idiomas disponibles |
| Temas | Sigue el tema de Windows | Automático, claro, oscuro y Super oscuro |
| Cursor personalizado (`.cur` / `.ani`) y tamaño | No | Sí; tamaño del 50 % al 300 % |
| Abrir directamente en el chat | No | Sí |
| Ocultar icono de bandeja y atajo para ajustes | No | Sí |
| Animación de ondas | Sí | Sí |
| Carpeta de capturas | No | Sí |
| Iniciar con Windows | No disponible en Base | Sí; no disponible en modo portable |

Las funciones Premium aparecen identificadas como **PRO** en los ajustes de la edición Base. Al alcanzar el límite de uso, el chat muestra un aviso.

## Instalación

1. Instala y abre **Windhawk**.
2. Entra en **Explore**.
3. Busca **Shaker.IA**.
4. Instala Shaker.IA y abre la aplicación.
5. Agita el ratón o pulsa `Win + Shift + G` para comenzar.

**[CONFIRMAR QUE ESTA SIGUE SIENDO LA VÍA DE INSTALACIÓN OFICIAL PARA LA VERSIÓN QUE SE PUBLICA EN ESTE REPOSITORIO.]**

- Página de descarga: [AÑADIR ENLACE]
- Guía de instalación: [AÑADIR ENLACE, SI EXISTE]
- Versiones de Windows compatibles: [AÑADIR VERSIONES PROBADAS]

## Configuración de las claves API

Para recibir respuestas directamente en la tarjeta de Shaker.IA:

1. Abre los ajustes de Shaker.IA.
2. Localiza el campo **API key**.
3. Pega la clave API del proveedor que quieras utilizar.
4. Selecciona el modelo desde **Model**, si la opción está disponible en tu edición.

La aplicación reconoce el proveedor a partir de la clave introducida. La edición Base permite configurar una clave; Premium permite disponer de las tres y cambiar entre ellas.

**No publiques claves API en este repositorio, capturas de pantalla, incidencias ni mensajes públicos.**

## Idiomas

La interfaz puede seguir el idioma de Windows o utilizar el idioma seleccionado en los ajustes. El idioma elegido se aplica a la tarjeta, sus botones, mensajes y ajustes cuando está disponible.

**[AÑADIR LA LISTA DEFINITIVA DE IDIOMAS DE LA VERSIÓN PUBLICADA.]**

> Nota para el mantenedor: la documentación disponible no coincide en el número total de idiomas (32 en el README de referencia y 33 en el documento de ediciones). Comprueba el dato en la versión que se vaya a publicar y deja una única cifra aquí.

## Privacidad

Shaker.IA combina procesamiento local con servicios externos. Es importante distinguir qué operaciones se ejecutan en el equipo y cuáles envían contenido a terceros.

- **Windows OCR:** el reconocimiento de texto se ejecuta localmente.
- **Gemini y Google Lens:** las acciones correspondientes envían el contenido seleccionado a los servicios de Google.
- **Uso de claves API:** las consultas, las preguntas de seguimiento, las sugerencias y la traducción se envían al proveedor al que pertenece la clave: Google, OpenAI o Anthropic.
- **Sugerencias inteligentes:** si están activadas y se utiliza una clave API, cada selección se envía automáticamente al servicio asociado.

Tenlo en cuenta antes de seleccionar información personal, confidencial o sensible.

Política de privacidad: **[AÑADIR ENLACE A LA POLÍTICA DE PRIVACIDAD, SI EXISTE]**.

## Licencias Premium

Shaker.IA se inicia en modalidad Base. Para activar Premium, introduce una clave válida en **Ajustes > Licencia**.

El proceso de activación es el siguiente:

1. El usuario copia su **código de equipo** desde **Ajustes > Licencia**.
2. Envía ese código al responsable de Shaker.IA.
3. El responsable genera una clave de licencia.
4. El usuario introduce la clave en la aplicación.

Detalles del sistema de licencias:

- Las claves llevan una firma digital ECDSA P-256 que se verifica en el propio equipo, sin conexión a Internet.
- Una licencia puede estar vinculada a entre 1 y 10 equipos concretos o configurarse para cualquier equipo.
- La licencia puede ser permanente o tener fecha y hora de caducidad.
- Si se cambia de ordenador o se reinstala Windows, se puede solicitar una nueva clave.
- Al caducar una licencia, la aplicación vuelve a la modalidad Base.

**Contacto para licencias:** [epcz.2008@gmail.com](mailto:epcz.2008@gmail.com)

**Información comercial:** [AÑADIR PRECIO, MONEDA, DURACIÓN Y CONDICIONES DE COMPRA, SI SE QUIEREN PUBLICAR].

> El generador de licencias y la clave privada son herramientas internas del creador y no deben incluirse en el repositorio público.

## Versión portable

La carpeta `ShakerIA-Portable` contiene el ejecutable, el archivo `portable.txt` y la carpeta `Data`.

Cuando `portable.txt` está presente:

- Los ajustes, la licencia, los chats y las capturas se guardan en `Data`.
- La aplicación no utiliza la ubicación habitual de datos del usuario.
- La opción **Iniciar con Windows** no está disponible.
- La licencia sigue estando sujeta a los equipos para los que se haya emitido.

**[AÑADIR ENLACE DE DESCARGA DE LA VERSIÓN PORTABLE, SI SE DISTRIBUYE PÚBLICAMENTE.]**

## Problemas conocidos y limitaciones

La validación de la licencia se realiza localmente y no utiliza un servidor de activación. Por este motivo, tiene limitaciones:

- La clave no puede contabilizar activaciones por sí misma. En las licencias limitadas a varios equipos, los códigos autorizados se incluyen al generar la clave.
- Un usuario avanzado que modifique el reloj del sistema, el ejecutable o el identificador de equipo podría eludir algunas comprobaciones.
- El límite diario de la edición Base se almacena localmente y un usuario avanzado podría borrar ese dato.

Para informar de un error, abre una incidencia en GitHub:

**[AÑADIR ENLACE A ISSUES DEL REPOSITORIO]**

Incluye, cuando sea posible:

- Versión de Shaker.IA.
- Versión de Windows.
- Pasos para reproducir el problema.
- Capturas de pantalla sin información privada.

## Soporte y sugerencias

- **Licencias y contacto:** [epcz.2008@gmail.com](mailto:epcz.2008@gmail.com)
- **Errores y sugerencias:** [AÑADIR ENLACE A ISSUES]
- **Web del proyecto:** [AÑADIR ENLACE, SI EXISTE]
- **Comunidad:** [AÑADIR ENLACE, SI EXISTE]

---

## Créditos y licencia

**Autor:** [AÑADIR NOMBRE O ALIAS DEL AUTOR]

**Licencia del proyecto:** [AÑADIR LICENCIA Y ARCHIVO `LICENSE`, SI CORRESPONDE].

**Créditos de terceros:** [AÑADIR AQUÍ LAS LIBRERÍAS, RECURSOS O PROYECTOS DE TERCEROS QUE DEBAN RECONOCERSE].

---

<p align="center">
  <strong>Shaker.IA</strong><br>
  La inteligencia artificial, directamente desde lo que ves en pantalla.
</p>
