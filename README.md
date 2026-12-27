# Portafolio de Parwa

Hecho con Vite, React (JSX) y Tailwind CSS.

## Verlo en tu computadora

Necesitas [Node.js](https://nodejs.org) instalado.

```bash
npm install
npm run dev
```

Abre http://localhost:5173.

## Qué archivo cambiar

- `src/data/portafolio.js`: todos los textos en español e inglés, y los datos de contacto.
- `src/index.css`: los colores y las letras.
- `src/components/`: cada parte de la página, en JSX.

## Agregar fotos a los proyectos

1. Guarda la imagen en `public/fotos/`, por ejemplo `public/fotos/robot.jpg`.
2. En `src/data/portafolio.js`, busca `fotos` y escribe la ruta: `robot: "fotos/robot.jpg"`.

Mientras una foto esté vacía, se ve un dibujo en su lugar.

## Publicarlo en GitHub Pages

1. Sube el proyecto a un repositorio público llamado `parw23.github.io`.
2. En el repositorio entra a **Settings > Pages** y en **Source** elige **GitHub Actions**.

Después, cada cambio que subas a `main` se publica solo.
