// Puente seguro: la página puede pedir una planilla de Google Drive/Sheets (sin bloqueos del navegador)
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("nativo", { traer: url => ipcRenderer.invoke("traer", url) });
