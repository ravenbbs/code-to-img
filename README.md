# Code to Image

Convierte tu código en una imagen lista para compartir en redes, presentaciones o documentación.

**[Ver la aplicación](https://code-to-img-project.vercel.app/)**

![Editor de Code to Image con un ejemplo en JavaScript](./public/captura.jpg)

## Qué hace

- Colorea JavaScript, TypeScript, HTML, CSS, JSON, Python y Java.
- Siete temas, doce fondos y cuatro márgenes.
- La ventana crece con tu código y puedes cambiar su ancho arrastrando los lados.
- Descarga un PNG en alta resolución o cópialo al portapapeles.
- Todo ocurre en tu navegador: el código no se envía a ningún servidor.

## Cómo está hecho

[Next.js](https://nextjs.org), React, TypeScript y Tailwind CSS. El editor es [Ace](https://ace.c9.io) y la imagen se genera con [html2canvas](https://html2canvas.hertzen.com).

## Probarlo en tu equipo

Necesitas Node.js 24.

```bash
npm install
npm run dev
```

Después abre http://localhost:3000.
