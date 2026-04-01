const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  createServer: () => ipcRenderer.invoke("create-server"),
  findServer: async () => ipcRenderer.invoke("find-servers"),
  onServerFound: (cb) => ipcRenderer.on("server-found", (_, s) => cb(s)),
  onServerLost: (cb) => ipcRenderer.on("server-down", (_, id) => cb(id)),
  joinServer: (id,clientsID) => ipcRenderer.invoke("join-server",id,clientsID),
  stopServer: () => ipcRenderer.invoke("stop-server"),
  stopBrowsing: () => ipcRenderer.invoke("stop-browsing"),
  onClientNotify: (callback) => ipcRenderer.on("clients-update", (_, data) => callback(data)),
  disconnectServer: (ip) => ipcRenderer.invoke("disconnect-server", ip)
});