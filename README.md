# 🦉 Lingüística en Juego

App web de juegos para estudiar **Lingüística General 2026** (Pedagogía en Castellano, UMAG), basada en el cuadernillo del curso.

## Qué incluye

- **Portada con tres accesos:** jugadores (entrar), registro (nombre, usuario único y clave) y **Creadora** (clave única).
- **Barra de menú:** Inicio · Instrucciones · Avatar · Contenidos · Juegos · Puntos · Ranking · Mapa de progreso · Eres profe, ¿cómo bajar esto al aula? · Música · Salir.
- **7 unidades con 47 juegos:** las 108 preguntas de alternativas del cuadernillo con su solucionario, clasificadores, memoramas, verdadero o falso, «Tijeras de monemas» y las 42 preguntas de desarrollo con su pauta. Al final está el desafío **La Gran Biblioteca**.
- **Avatar y tienda:** 12 compañeros literarios, además de fondos, sombreros, lentes, objetos, marcos y títulos que se canjean con puntos.
- **Puntos justos:** cada acierto nuevo vale 10 puntos y solo se suman cuando el jugador supera su mejor marca.
- **Panel de la creadora:** muestra a todos los jugadores con sus puntos, su avance por unidad, cada juego e intento, sus respuestas de desarrollo y su actividad. Desde ahí también puedes comentar respuestas, dar puntos extra, asignar claves nuevas, eliminar jugadores y descargar un CSV.
- **Música de concentración:** lluvia, piano, ruido marrón y cuencos. El sonido se genera en el navegador, sin archivos ni anuncios.

---

## Paso 1 · Cambia tu clave de creadora (antes de publicar)

La clave inicial es **`Saussure2026`**.

1. Abre `index.html` con doble clic en tu computador.
2. Ve a la pestaña **Creadora** y abre **«Generar huella de una clave nueva»**.
3. Escribe tu nueva clave y presiona **Generar**. Copia el texto largo que aparece.
4. Abre `js/config.js` con el Bloc de notas o TextEdit y reemplaza el valor de `huellaClaveCreadora` por el texto que copiaste. Deja las comillas.
5. Guarda el archivo.

> En el código no queda tu clave, solo su «huella» cifrada (SHA-256). Usa una clave larga que no uses en otros sitios.

## Paso 2 · Crea el repositorio en GitHub (sin programar)

1. Entra a <https://github.com> y crea una cuenta si no tienes.
2. Arriba a la derecha, haz clic en **+ → New repository**.
3. Nombre: por ejemplo `linguistica-en-juego`. Marca **Public**, porque GitHub Pages gratis necesita un repositorio público. Haz clic en **Create repository**.
4. En la página del repositorio, haz clic en **«uploading an existing file»**.
5. Descomprime el ZIP y **arrastra todo lo que está dentro de la carpeta**: `index.html`, `README.md` y las carpetas `css` y `js`. No arrastres la carpeta contenedora.
6. Abajo, haz clic en **Commit changes**.

## Paso 3 · Publica el juego con GitHub Pages

1. En el repositorio, ve a **Settings → Pages**.
2. En *Source*, elige **Deploy from a branch**. En *Branch*, elige **main** y **/ (root)**, y luego **Save**.
3. Espera 1 o 2 minutos y recarga la página. Arriba aparecerá tu enlace, algo como
   `https://TU-USUARIO.github.io/linguistica-en-juego/`
4. Ese enlace es el que compartes con tus estudiantes.

## Paso 4 · Conecta la base de datos compartida (Firebase) ⭐ importante

Sin este paso el juego funciona, pero **cada navegador guarda solo sus propios datos**. Tú no verías a los jugadores que juegan desde sus teléfonos y el ranking no sería del curso. Con Firebase, que es gratis para un curso, todo queda en la nube.

1. Entra a <https://console.firebase.google.com> con tu cuenta de Google y haz clic en **Crear un proyecto**. Puedes desactivar Google Analytics.
2. En el menú izquierdo, abre **Compilación → Firestore Database → Crear base de datos**. Elige la ubicación `southamerica-east1` (São Paulo) y **modo de producción**.
3. En la pestaña **Reglas** de Firestore, pega esto y luego **Publicar**:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /jugadores/{usuario} {
         allow read, write: if true;
       }
     }
   }
   ```

4. Vuelve a la página de inicio del proyecto y haz clic en el ícono **</>** (Web) para registrar una app. Ponle un nombre y **no** marques Hosting.
5. Firebase te mostrará un bloque `const firebaseConfig = { apiKey: ..., ... }`. Copia lo que está **entre las llaves**.
6. En GitHub, abre `js/config.js` y haz clic en el lápiz ✏️ para editar. Reemplaza `firebase: null` por:

   ```js
   firebase: {
     apiKey: "…",
     authDomain: "…",
     projectId: "…",
     storageBucket: "…",
     messagingSenderId: "…",
     appId: "…"
   }
   ```

7. Haz clic en **Commit changes**. En 1 o 2 minutos la portada dirá «Modo de datos: en la nube (Firebase)».

> **Sobre la seguridad:** esto es un juego de aula, no un sistema de notas oficial. Las claves se guardan cifradas, pero cualquier persona con conocimientos técnicos podría leer o modificar los datos de la colección `jugadores`. No pidas datos sensibles: basta con nombre y un usuario inventado.

## Cómo actualizar el juego

- **Textos de contenidos:** `js/contenidos.js`
- **Juegos (agregar o cambiar ítems):** `js/juegos.js`
- **Preguntas del cuadernillo:** `js/preguntas.js`
- **Consejos de «Eres profe»:** `js/profe.js`
- **Clave, puntos y Firebase:** `js/config.js`
- **Colores y tipografías:** `css/estilos.css`

Para editar, abre el archivo en GitHub, haz clic en el lápiz ✏️ y luego en **Commit changes**. La página se actualiza sola en uno o dos minutos.

## Probar en tu computador

Haz doble clic en `index.html`. Funciona sin internet en modo local. Las tipografías se ven mejor con conexión.
