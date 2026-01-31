const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  createServer: () => ipcRenderer.invoke("create-server"),
  findServer: async () => ipcRenderer.invoke("find-servers"),
  onServerFound: (cb) => ipcRenderer.on("server-found", (_, s) => cb(s)),
  onServerLost: (cb) => ipcRenderer.on("server-down", (_, id) => cb(id)),
  joinServer: (id) => ipcRenderer.invoke("join-server",id),
  stopServer: () => ipcRenderer.invoke("stop-server"),
  stopBrowsing: () => ipcRenderer.invoke("stop-browsing"),
});