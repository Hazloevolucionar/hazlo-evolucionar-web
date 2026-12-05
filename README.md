# Hazlo Evolucionar — Sitio web institucional

Sitio oficial de **Hazlo Evolucionar**, agencia de marketing digital.
*Tu negocio, un siguiente nivel.* — https://hazloevolucionar.com

Sitio estático en HTML5, CSS3 y JavaScript puro. Sin frameworks, sin dependencias, sin proceso de compilación.
Bilingüe: inglés (predeterminado) y español.

## Estructura

```
/
├── index.html                  Página completa (textos en inglés por defecto)
├── css/styles.css              Estilos (mobile-first)
├── js/main.js                  Menú móvil, selector de idioma (textos en español), animaciones
├── assets/
│   ├── brand/                  Logotipo oficial (no modificar)
│   ├── images/                 Fotografías optimizadas (WebP) e imagen Open Graph
│   ├── icons/                  Favicons (recorte del símbolo original)
│   └── reference/              Imagen de referencia de diseño (no se usa en la página)
├── README.md
└── .gitignore
```

## Ver el sitio en local

Abre `index.html` directamente en el navegador. No requiere servidor ni instalación.

## Publicación (GitHub → Vercel)

1. Sube esta carpeta a un repositorio de GitHub (la raíz del repositorio debe contener `index.html`).
2. En Vercel, importa el repositorio con el preset **Other**, sin comando de build y con el directorio de salida en la raíz.
3. Conecta el dominio `hazloevolucionar.com`.

## Idiomas

- Los textos en inglés están en `index.html` (atributos `data-i18n`).
- Los textos en español están en el objeto `ES` de `js/main.js`, con las mismas claves.
- Para cambiar un texto, edita ambos lugares.
- El idioma elegido se guarda en el navegador; `?lang=es` abre el sitio directamente en español.

## Datos pendientes

| Dato | Estado | Dónde agregarlo |
|---|---|---|
| WhatsApp | `[WHATSAPP_PENDIENTE]` | Bloque de contacto en `index.html` (comentario marcado) |
| Redes sociales | `[ENLACES_SOCIALES_PENDIENTES]` | Bloque de contacto y pie de página (comentarios marcados) |
| Formulario de contacto | Sin servicio real conectado | Estructura comentada en la sección de contacto; estilos `.contact-form` ya listos |
| Política de privacidad / aviso legal | Sin contenido revisado | Pie de página (comentario marcado) |

No se publican números, enlaces ni formularios simulados hasta que existan datos reales.

## Créditos de imágenes

Fotografías de [Unsplash](https://unsplash.com), bajo la [Licencia de Unsplash](https://unsplash.com/license) (uso comercial gratuito, sin atribución obligatoria):

- `assets/images/hero-edificios-*.webp` — https://unsplash.com/photos/photo-1486406146926-c627a92ad1ab
- `assets/images/escritorio-laptop-*.webp` — https://unsplash.com/photos/photo-1496181133206-80ce9b88a853

## Identidad visual

- Azul noche `#0B1F33` · Turquesa `#00D1C1` · Verde `#22C55E` · Blanco `#F8FAFC`
- El logotipo se usa sin modificaciones. Como el PNG trae su propio fondo azul oscuro, se muestra sobre fondos oscuros con `mix-blend-mode: lighten` para que ese fondo se funda con la sección.
