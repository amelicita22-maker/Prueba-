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

Menu.setApplicationMenu(null);
app.whenReady().then(crearVentana);
app.on("window-all-closed", () => app.quit());
