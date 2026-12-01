# 24 Días para Eukarys — Calendario de Adviento Virtual 💌✨

Un calendario de adviento romántico del **1 al 24 de diciembre de 2026**, sincronizado automáticamente con la hora oficial de **Chicago (`America/Chicago`)**, con cartas en español y portugués, fotos Polaroid, canciones dedicadas en YouTube, notas de voz y celebraciones especiales para el **20 de diciembre** y la **Nochebuena (24 de diciembre)**.

---

## 1. Cómo correrlo en tu computador

```bash
npm install
npm run dev
```

Luego abre `http://localhost:3000` en tu navegador.

---

## 2. Modo prueba para ir cuadrando los 24 sobres

Por defecto está activado `defaultPreviewMode: true` en [src/config/calendar.ts](src/config/calendar.ts) para que puedas abrir y revisar todos los 24 días libremente mientras vas ajustando cartas, fotos, audios y canciones.

En la parte inferior verás la barra flotante de **Modo Preview** con estas opciones:
- **Todos abiertos:** desbloquea del Día 1 al Día 24 para revisar cada carta, foto, audio o canción.
- **Fecha real (Chicago):** muestra cómo se verá exactamente el calendario en ese momento según la hora de Chicago.
- **Antes del 1 dic:** prueba la cuenta regresiva previa a diciembre.
- **Elegir día (1–24):** simula exactamente cómo se verá el calendario ese día específico.

> **Importante antes de enviárselo a Eukarys:** cambia `defaultPreviewMode: false` en [src/config/calendar.ts](src/config/calendar.ts) y vuelve a desplegar en Vercel. Así ella verá el bloqueo real día a día según la hora de Chicago (y tú siempre podrás seguir probando todo entrando con `?preview=eukarys` al final del enlace).

---

## 3. Cómo personalizar cartas, fotos, canciones y audios

### Nombres, año y zona horaria
Edita [src/config/calendar.ts](src/config/calendar.ts) si quieres cambiar el remitente, la clave del modo preview (`previewKey`), etc.

### Cartas y mensajes de los 24 días
Todo el contenido vive en un solo archivo ordenado del 1 al 24:
- [src/data/days.ts](src/data/days.ts)

Ahí puedes cambiar libremente títulos, cartas en español/portugués, traducciones, frases destacadas, dedicatorias y textos del **Día 20** y **Día 24**.

### Agregar fotos reales a las Polaroids
1. Copia tus fotos en la carpeta `public/memories/` (por ejemplo: `public/memories/dia-04.jpg`, `public/memories/dia-20.jpg`).
2. En [src/data/days.ts](src/data/days.ts), busca ese día y coloca la ruta:
   ```ts
   imageSrc: "/memories/dia-04.jpg"
   ```
   *(Mientras `imageSrc` esté vacío `""`, se mostrará una ilustración nocturna bonita sin errores.)*

### Agregar notas de voz o videos tuyos
1. Guarda tus archivos en `public/media/` (por ejemplo `public/media/dia-05.mp3` o `.m4a`, y videos cortos en `.mp4` como `public/media/dia-11.mp4`).
2. En [src/data/days.ts](src/data/days.ts), agrega la ruta en el bloque `media` de ese día:
   ```ts
   src: "/media/dia-05.mp3"
   ```

### Cambiar canciones de Spotify o YouTube
En [src/data/days.ts](src/data/days.ts), solo pega el enlace normal de compartir de Spotify (`https://open.spotify.com/track/...`) o YouTube (`https://www.youtube.com/watch?v=...` o `https://youtu.be/...`). La app lo convierte automáticamente en reproductor embebido.

---

## 4. Subirlo a GitHub y desplegar en Vercel

No necesita base de datos ni variables de entorno obligatorias.

1. Sube este repositorio a GitHub:
   ```bash
   git add .
   git commit -m "Calendario de Adviento para Eukarys"
   git branch -M main
   git remote add origin <TU_URL_DE_GITHUB>
   git push -u origin main
   ```
2. Entra a [Vercel](https://vercel.com), haz clic en **Add New → Project** e importa tu repositorio.
3. Deja la configuración por defecto (Next.js) y presiona **Deploy**. En menos de 2 minutos tendrás tu link listo para enviarle a Eukarys.
