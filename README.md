# Portafolio profesional de Camilo Cardona Calvo

Sitio estático con perfiles de Química Industrial e Ingeniería de Software, proyectos, hojas de vida públicas, contacto y políticas de privacidad. React y TypeScript generan HTML por ruta al compilar. Vite y Tailwind producen los recursos de `dist/`, y el JavaScript del navegador controla el tema, los filtros y la preparación del correo.

## Abrir el proyecto en Visual Studio Code

Usa Node.js 24 y pnpm 11.25.0. Abre esta carpeta en Visual Studio Code y ejecuta los tres comandos desde su terminal integrada.

```powershell
pnpm install --frozen-lockfile
pnpm build
pnpm preview
```

Abre la dirección local que indica `pnpm preview`. `Ctrl+Shift+B` ejecuta la tarea predeterminada de compilación. En **Terminal → Ejecutar tarea**, **Portafolio · Vista previa** compila y sirve el sitio localmente. `pnpm check` comprueba los tipos sin generar archivos.

## Actualizar contenido

| Archivo o carpeta | Qué editar |
| --- | --- |
| `src/content.ts` | Perfil, experiencia, formación, habilidades, proyectos y enlaces profesionales. |
| `src/legal.ts` | Aviso, políticas, autorización y fecha de revisión. Actualiza la información si cambian las finalidades, los proveedores o el tratamiento. |
| `public/cv/` | Sustituye las dos hojas de vida públicas. Conserva los nombres de archivo o actualiza sus rutas en `src/content.ts`. |
| `public/media/` | Imagen principal optimizada y capturas de proyectos. Actualiza sus rutas, dimensiones y descripciones alternativas en `src/entry-server.tsx` o en `src/content.ts`, según corresponda. |

Compila de nuevo tras editar el contenido. Los archivos de `public/` se incluyen tal como están en la publicación. Conserva los documentos originales y los adjuntos privados fuera del repositorio. Antes de sustituir un PDF, comprueba el texto, las propiedades del archivo y los enlaces incrustados. Usa únicamente material visual y datos de proyectos autorizados para divulgación.

## Publicación con GitHub Pages

El [portafolio público](https://ccardonac.github.io/portafolio-camilo-cardona/) se publica desde el [repositorio de GitHub](https://github.com/ccardonac/portafolio-camilo-cardona). La fuente configurada en **Settings → Pages → Build and deployment → Source** es **GitHub Actions**. El flujo instala las versiones del lockfile, compila y publica `dist/`. Consulta el estado del despliegue en **Actions** o en **Settings → Pages**. [Configuración de la fuente de publicación](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Si compilas para el alojamiento de producción, usa estos valores de entorno. `SITE_URL` alimenta las URLs canónicas, los metadatos para compartir y el sitemap. `SITE_HOST` identifica el proveedor en las páginas legales. `PORTFOLIO_REPOSITORY` añade el enlace al código del portafolio.

```powershell
$env:SITE_URL = 'https://ccardonac.github.io/portafolio-camilo-cardona/'
$env:SITE_HOST = 'github-pages'
$env:PORTFOLIO_REPOSITORY = 'https://github.com/ccardonac/portafolio-camilo-cardona'
pnpm build
```

Para usar un dominio propio, verifica primero su titularidad en la configuración de tu perfil de GitHub mediante el registro TXT indicado. Después agrega el dominio en **Settings → Pages → Custom domain** y configura el DNS en tu registrador. Para un subdominio, el registro CNAME apunta a `ccardonac.github.io`. Para el dominio raíz, usa los registros vigentes que indica GitHub. Evita registros comodín. Cuando el certificado esté disponible, activa **Enforce HTTPS**, actualiza `SITE_URL` a la nueva URL y vuelve a publicar. Con el flujo de GitHub Actions el archivo `CNAME` del repositorio es innecesario. [Verificación del dominio](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) · [DNS y HTTPS en GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Privacidad, seguridad y revisión de publicación

- El formulario valida datos y consentimiento en el navegador y prepara un borrador para el cliente de correo. El visitante revisa el borrador y lo envía a Gmail por su cuenta. La web carece de un endpoint de contacto y de una base de datos. El campo señuelo filtra automatizaciones básicas en el navegador. Gmail aplica sus propios controles cuando recibe el correo.
- El tema se guarda en `localStorage`. Las fuentes y los recursos visuales se sirven desde el propio sitio. Los enlaces a GitHub y LinkedIn abren servicios externos por acción del visitante.
- La política CSP viaja en una etiqueta `meta`. Las directivas `frame-ancestors` y `sandbox`, la CSP en modo de solo informe y otros encabezados HTTP requieren configuración en el servidor de alojamiento. Revisa la configuración efectiva por HTTPS al migrar de proveedor.
- Antes de publicar un cambio, ejecuta `pnpm check`, `pnpm build` y `pnpm audit`. Comprueba la navegación con teclado, ambos temas, la cuadrícula en móvil, los dos PDF, los filtros, el consentimiento y el borrador de contacto. En la URL pública, verifica las rutas directas, la carga de recursos, los enlaces, `robots.txt`, `sitemap.xml` y las canónicas. Si ejecutas Lighthouse, guarda la URL, la fecha y el resultado con el comentario de la versión.

## Versiones, respaldo y recuperación

1. Guarda los cambios de código, los PDF públicos, los recursos, el lockfile y el flujo de publicación en Git. Tras verificar una publicación, etiqueta su commit con una versión, por ejemplo `git tag -a v1.0.0 -m "Primera publicación verificada"` y `git push origin v1.0.0`. Registra también la ejecución de Actions asociada.
2. Crea una copia independiente desde un clon con todas las ramas y etiquetas actualizadas. `git bundle create portafolio.bundle --all` guarda los objetos y referencias, y `git bundle verify portafolio.bundle` verifica la copia. Conserva esa copia y la configuración de Pages, variables y DNS en almacenamiento autorizado. Mantén los originales privados en un respaldo distinto. Esta estrategia requiere ejecutar y verificar cada copia.
3. Para recuperar el proyecto desde ese respaldo, ejecuta `git clone portafolio.bundle portafolio-recuperado` y abre el clon. Usa `git switch --detach v1.0.0` para reconstruir la versión etiquetada con `pnpm install --frozen-lockfile`, las variables de producción y `pnpm build`.
4. Si falla una publicación, abre una rama de corrección desde `main` y usa `git revert <SHA>` para revertir el commit que introdujo el fallo. Repite las comprobaciones locales e incorpora el cambio a `main` para volver a ejecutar el flujo. Si se perdió el repositorio, restaura el clon desde la copia y configura de nuevo GitHub Pages, las variables de compilación y el dominio antes de publicar.
