# Mate de troll · Herramientas y juegos

Catálogo oficial: **https://web.matedetroll.workers.dev**.

Sitio estático en español rioplatense. Los archivos fuente viven en este repositorio; el resultado se genera en `dist/` y se aloja como Static Assets del Worker `web`, en la cuenta cuyo subdominio es `matedetroll.workers.dev`.

## Desarrollo local

Node.js 24.22 o posterior (ver `.nvmrc`) y npm. No requiere una base de datos.

```sh
npm ci
npm run build
npm run check
npm run dev
```

Abrir `http://127.0.0.1:4173`. Después de editar, volver a ejecutar `npm run build` y recargar el navegador. El servidor local no publica nada.

## Qué editar

- `src/catalog.mjs`: fichas, versiones, estado y descargas de cada proyecto.
- `src/templates.mjs`: portada, páginas de proyecto, privacidad y 404.
- `public/style.css`: diseño adaptable a celular y computadora.
- `public/app.js`: filtros del catálogo; el contenido también funciona sin JavaScript.
- `public/assets/`: ilustración y material visual optimizado.
- `cloudflare.config.ts`: nombre `web`, compatibilidad y observabilidad.
- `wrangler.config.ts`: adaptador de compilación generado por `cf init`; no usar la CLI de Wrangler en lugar de `cf`.

## Actualizaciones desde GitHub

El repositorio es `ArvoSalmi/mate-de-troll-web` y la rama de producción es `main`. La primera versión fue publicada con la integración de Cloudflare mediante la API de Static Assets. La conexión de Workers Builds con GitHub **todavía requiere autorización del propietario**: la API devolvió «This project is disconnected from your Git account». No existe aún un despliegue automático por push.

Para completar la vinculación una sola vez:

1. En Cloudflare: **Workers & Pages → web → Settings → Builds → Connect**.
2. Elegir GitHub y autorizar acceso al repositorio `ArvoSalmi/mate-de-troll-web`.
3. Rama de producción: `main`. Directorio raíz: `/`.
4. Comando de compilación: `npm run build && npm run check`.
5. Comando de despliegue: `npx cf deploy`.
6. Configurar `NODE_VERSION=24.22.0` si el entorno no respeta `.nvmrc`.
7. Completar el token de despliegue que solicita Cloudflare dentro de su propio flujo. No copiar credenciales al repositorio ni al chat.
8. Ejecutar el primer build y comprobar su resultado. Solo después queda confirmado el despliegue automático en los siguientes push.

Para despliegues manuales desde la PC, después de iniciar sesión una vez con `npx cf auth login`, usar `npm run deploy`. La sesión del conector de Cloudflare y la sesión de la CLI son independientes.

## Estado del catálogo

Revisado el 26 de noviembre de 2026:

| Proyecto | Versión revisada | Distribución |
| --- | --- | --- |
| CafeLate | 0.2.2 | Instalador Windows, ZIP y APK publicados en CafeLate-Releases |
| Pendrive inalámbrico | 0.4.0 local | Publicación pendiente y validaciones físicas pendientes |
| Espejo | 0.4 local | Publicación pendiente |
| Juegos de mesa | En desarrollo | Futuro sitio gratuito de juegos de navegador |
| Modelos 3D | Catálogo en preparación | Futuras opciones gratuitas y de pago, sin ventas habilitadas |

No se incorporaron binarios de las apps, datos de usuario, QR, claves ni código privado al sitio. No se publican nuevas versiones de aplicaciones como consecuencia de actualizar este catálogo. Las fichas distinguen funciones implementadas de limitaciones conocidas.

Antes de habilitar otra descarga: preparar el paquete, verificar versión, requisitos y licencia, publicarlo en su repositorio de distribución y recién entonces actualizar `downloads` y `available` en el catálogo.

## Verificación

`npm run check` comprueba archivos y enlaces internos, anclas, títulos, metadatos, texto alternativo, destinos de descarga y presupuesto de imágenes. La comprobación HTTP verifica las páginas públicas, recursos, encabezados y el 404. La revisión visual automatizada del navegador de Windows no pudo realizarse por una restricción del proveedor de control; debe completarse en la vista previa o en la URL pública.

## Datos y seguridad

Sin formularios, cuentas, analítica añadida, cookies de seguimiento ni publicidad. Los enlaces externos llevan a Instagram, Cafecito y GitHub. Cloudflare puede tratar datos técnicos del alojamiento. Los encabezados de seguridad están en `public/_headers`.

Los scripts `asset-manifest.mjs` y `upload-assets.mjs` se usan para la publicación inicial por API; este último recibe únicamente una sesión temporal por stdin y no persiste credenciales. El flujo habitual después de vincular Workers Builds será push a `main`.

El contenido y el arte de marca pertenecen al proyecto Mate de troll. Este repositorio no concede una licencia de código abierto sobre las aplicaciones mostradas.

## Organización comercial

El catálogo no promete que todo sea gratuito. Herramientas, juegos y modelos 3D pueden tener modalidades distintas; el precio y la licencia deben indicarse por producto. No hay planes ficticios ni cobros implementados. Fruits Power Up se retiró del catálogo público por decisión del propietario; no agregarlo de nuevo ni anunciar una página de Steam sin enlace confirmado. No agregar todavía el Gestor de deudores.
