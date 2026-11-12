// Carga de Canchas: abre el programa en su propia ventana.
// La "pantalla" para OBS se abre como otra ventana (Captura de ventana).
const { app, BrowserWindow, Menu, shell, ipcMain, net } = require("electron");

// Solo se permite traer planillas de Google Drive / Google Sheets
const HOSTS = /^(docs\.google\.com|drive\.google\.com|drive\.usercontent\.google\.com|[\w-]+\.googleusercontent\.com)$/;
ipcMain.handle("traer", async (_e, url) => {
  const u = new URL(url);
  if (u.protocol !== "https:" || !HOSTS.test(u.hostname)) return { ok: false, status: 0 };
  const r = await net.fetch(url, { redirect: "follow" });
  return { ok: r.ok, status: r.status, datos: new Uint8Array(await r.arrayBuffer()) };
});
const path = require("path");

function crearVentana() {
  const win = new BrowserWindow({
    width: 1400, height: 900, title: "Carga de Canchas",
    autoHideMenuBar: true, backgroundColor: "#0f1720",
    webPreferences: { contextIsolation: true, preload: path.join(__dirname, "preload.js") }
  });
  win.loadFile(path.join(__dirname, "index.html"));

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("file:") && url.includes("#pantalla")) {
      return {
        action: "allow",
        overrideBrowserWindowOptions: {
          width: 1280, height: 720, title: "PANTALLA - Carga de Canchas",
          autoHideMenuBar: true, backgroundColor: "#000000"
        }
      };
    }
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  // La pantalla mantiene su título fijo para encontrarla fácil en OBS
  win.webContents.on("did-create-window", w => w.on("page-title-updated", e => e.preventDefault()));
}

// Servidor local para OBS (fuente "Navegador", con transparencia real): http://localhost:7878/pantalla
const http = require("http"), fs = require("fs");
let estado = "", puerto = 0;
ipcMain.on("estado", (_e, json) => { if (typeof json === "string") estado = json });
ipcMain.handle("urlPantalla", () => puerto ? `http://localhost:${puerto}/pantalla` : "");
function iniciarServidor(p) {
  const srv = http.createServer((req, res) => {
    const ruta = (req.url || "").split("?")[0];
    if (ruta === "/estado") { res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }); return res.end(estado || "{}") }
    if (ruta === "/" || ruta === "/pantalla") {
      fs.readFile(path.join(__dirname, "index.html"), (err, data) => {
        if (err) { res.writeHead(500); return res.end() }
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }); res.end(data);
      });
      return;
    }
    res.writeHead(404); res.end();
  });
  srv.on("error", () => { if (p < 7890) iniciarServidor(p + 1) });
  srv.listen(p, "127.0.0.1", () => { puerto = p });   // solo esta computadora
}
iniciarServidor(7878);

Menu.setApplicationMenu(null);
app.whenReady().then(crearVentana);
app.on("window-all-closed", () => app.quit());
