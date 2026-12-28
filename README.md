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

## Jarvis

Jarvis es un asistente con voz que vive en `/jarvis/`. Conversa de cualquier tema y muestra los proyectos.

- `src/data/jarvis.js`: sus textos y la dirección de su servidor.
- `src/jarvis/`: la página, la grabación del micrófono y la voz de Jarvis, que es la del navegador.
- `servidor/`: el programa que corre en Cloudflare. Usa Gemma 4 para conversar y Whisper para entender la voz. No necesita ninguna clave.

### Encenderlo

1. Crea una cuenta gratis en [Cloudflare](https://dash.cloudflare.com/sign-up). No agregues una tarjeta: así nunca te pueden cobrar.
2. Entra a **Workers & Pages > Create application**, elige **GitHub** y luego el repositorio `parw23.github.io`.
3. Escribe `parw23-github-io` como nombre del proyecto y `servidor` como **Root directory**. Deja vacío el comando de build y toca **Save and Deploy**.
4. Abre la dirección que te da, parecida a `https://parw23-github-io.tu-nombre.workers.dev`. Debe decir "Jarvis está encendido."
5. Copia esa dirección en `servidor`, dentro de `src/data/jarvis.js`. Al subir el cambio aparece el botón "Habla con Jarvis" en la portada.

### Límites

Cloudflare regala 10 000 neuronas al día. `servidor/src/contador.js` limita los mensajes por persona y por día para que nadie se las gaste todas.
Si se acaban, Jarvis avisa y vuelve a funcionar a las 7 p. m. de Lima.
