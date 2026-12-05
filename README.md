# Carga de Canchas – Canotaje 🛶

Programa para cargar rápido las canchas (1 a 9) de cada prueba y mostrarlas en la transmisión de YouTube
con un cartel como el de la tele: **"19- CADETES CABALLEROS K2 500 / SERIE 2"** y la lista
`1 PALISTA/PALISTA - CLUB`.

Ya trae cargadas las 122 pruebas del **Campeonato Provincial de Velocidad – General Villegas, 14 y 15 de noviembre de 2026**.

## Cómo abrirlo
1. Descargá `index.html` (botón **Code → Download ZIP**, o abrí el archivo y "Download raw").
2. Hacé doble clic: se abre en Chrome / Edge. **No necesita internet.**

## Uso rápido
- **Un solo casillero (pestaña Carga)**: escribís o pegás todo junto, de arriba hacia abajo:
  ```
  1
  LISANDA FELIPE
  FAVERO LUCIANO
  CLUB REGATAS LA PLATA
  2
  ...
  ```
  Al lado se ve cómo se separa cada **número**, cada **competidor** y cada **institución** (con distinto color),
  y el cartel los muestra escalonados: número en recuadro, competidores y la institución debajo.
- **📥 Grilla Excel (lo principal)**: seleccionás en Excel todo el bloque de inscripciones (3, 4 o más columnas,
  muchas carreras juntas), Ctrl+C y Ctrl+V en el panel — o abrís el .xlsx/.csv. El programa separa solo cada casilla:
  - detecta qué es cada columna (Cancha, Palista, Palista 2, Club, Prueba, Serie) — se puede corregir con un desplegable;
  - usa los renglones de título (`19- CADETES CABALLEROS K2 500`, `SERIE 2`, `FINAL`) para separar las carreras;
  - si el segundo palista del K2 está en el renglón de abajo, lo junta con `/`;
  - muestra cómo va a quedar cada carrera y con **✔ Cargar todo** se cargan todas.
- **+ Serie** → elegís la prueba, escribís "Serie 1", "Final", etc., y cargás palistas y club en cada cancha.
  `Enter` pasa al siguiente casillero. Los clubes se autocompletan.
- **📋 Pegar lista**: pegás la lista que te mandaron por WhatsApp o Excel y se reparte sola en las canchas.
- **📺 Abrir pantalla**: abre la ventana del cartel. En OBS / Streamlabs → *Captura de ventana*.
  Con fondo *Verde chroma* + filtro *Clave de croma* el cartel queda arriba de la cámara.
- Al aire: `▶` / `◀` o flechas del teclado para pasar de carrera, `O` para ocultar el cartel, `F2` manda al aire la que estás editando.
- **Diseño**: foto de fondo, logo, colores, tamaño de letra, cantidad de canchas.
- **⬇ PNG**: guarda el cartel como imagen 1920×1080.

Todo se guarda solo en el navegador. Hacé una **copia de seguridad (.json)** antes de cambiar de computadora.

## Diseño
- 8 modelos de cartel (Agua, Noche, Deportivo, Claro, Cristal, TV dorado, Humo, Neón) y 8 de zócalo.
- 8 tipos de letra (Oswald, Montserrat, Bebas Neue, Barlow Condensed y Roboto Condensed van incluidas, licencia OFL).
- Logo del club organizador en el cartel y en el zócalo.
- Botones naranjas **Grilla Sábado** y **Grilla Domingo** (arriba): un clic y sale en pantalla la grilla con todas las regatas de ese día (tecla P alterna).
- **Movimiento de la grilla** (Diseño): sin movimiento, oleaje suave, medio o fuerte. Solo se mueve el fondo del recuadro; las letras quedan quietas.
- Las imágenes se guardan en alta calidad (hasta 2560 px; si son livianas, tal cual).
- Pestaña **Regatas**: regatas guardadas con nombre y archivos cargados (se pueden borrar enteros).
- En el `.exe`, OBS puede usar la fuente **Navegador** en `http://localhost:7878/pantalla` (transparencia real).

## Programa para Windows (.exe)
La carpeta `app/` arma el programa de escritorio (no necesita navegador ni internet):
```
cd app
npm install
npm run exe          # genera dist-exe/Carga-de-Canchas.exe (un solo archivo, portable)
npm run windows      # alternativa: carpeta dist/Carga de Canchas-win32-x64/
```
También `npm run mac` y `npm run linux`. Instrucciones para el usuario en `app/LEEME-windows.txt`.
