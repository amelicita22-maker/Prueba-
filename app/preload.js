// Puente seguro entre la página y el programa de Windows
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("nativo", {
  traer: url => ipcRenderer.invoke("traer", url),          // planillas de Google Drive/Sheets
  estado: json => ipcRenderer.send("estado", json),         // estado actual, para la fuente Navegador de OBS
  urlPantalla: () => ipcRenderer.invoke("urlPantalla")
});
