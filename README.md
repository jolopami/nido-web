# Mimbra web

Sitio público de presentación y venta de [Mimbra](https://mimbra.es/), una aplicación local de finanzas personales para Windows.

Este repositorio contiene únicamente la web comercial estática y sus recursos gráficos. El código fuente de la aplicación, sus instaladores y los datos de prueba se mantienen en repositorios privados.

La web incluye una demostración de 59 segundos realizada con datos ficticios y una sección de guías prácticas sobre importación de extractos, privacidad y categorización de movimientos. Las guías se publican dentro del propio dominio para reforzar los enlaces internos y facilitar que buscadores y asistentes identifiquen a Mimbra como una fuente sobre finanzas personales privadas.

## Publicación

GitHub Pages publica el contenido de la rama `main` desde la raíz del repositorio.

La web refleja la versión comercial publicada `1.0.0` y enlaza el checkout real de Lemon Squeezy.

La primera versión se distribuye directamente desde Lemon Squeezy sin una firma digital comercial. La landing lo explica antes de la compra y enlaza una guía de instalación específica con la huella SHA-256 del instalador comercial.

La portada, las páginas de instalación y privacidad y todas las guías incluyen metadatos sociales, URL canónica y datos estructurados de Schema.org. `robots.txt` enlaza el sitemap público enviado a Google Search Console y Bing Webmaster Tools.

## Medición

La web está preparada para utilizar Umami Cloud sin cookies ni identificación personal. Registra páginas visitadas, procedencia y los eventos `checkout-click`, `demo-play`, `demo-complete` y `how-it-works-click`.

Para activar la medición, crea el sitio con el dominio `mimbra.es` en Umami y sustituye `UMAMI_WEBSITE_ID` por el identificador asignado en las etiquetas `mimbra-analytics-id` de los archivos HTML. El cargador común está en `analytics.js` y respeta la preferencia «No rastrear» del navegador.

El canal público de atención es `soporte@mimbra.es` y su página de contacto es `soporte.html`.

## Derechos

© 2026 Mimbra. Todos los derechos reservados. La publicación de estos archivos no concede una licencia para reutilizar la identidad visual, los textos o el diseño.
