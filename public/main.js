const http = require("http")
const { app, BrowserWindow, Menu } = require('electron/main')
const mdns = require("multicast-dns")()

const path = require('node:path')


// const hostname = "0.0.0.0"
// const port = 5000;

// const server = http.createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader("Content-Type", "text/plain")
//   res.end("Hello World")
// })

// mdns.on('response', function(response) {
//   console.log('got a response packet:', response)
// })

// mdns.on('query', function(query) {
//   console.log('got a query packet:', query)
// })

// // lets query for an A record for 'brunhilde.local'
// mdns.query({
//   questions:[{
//     name: 'DESKTOP-BDG0K7P.local',
//     type: 'A'
//   }]
// })

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

// function createWindow () {
//   const win = new BrowserWindow({
//     width: 800,
//     height: 600,
//     webPreferences: {
//       preload: path.join(__dirname, 'preload.js')
//     }
//   })

//   Menu.setApplicationMenu(null)
  
//   win.loadURL('http://localhost:3000')
//   // win.webContents.openDevTools()
// }

// app.whenReady().then(() => {
//   createWindow()

//   app.on('activate', () => {
//     if (BrowserWindow.getAllWindows().length === 0) {
//       createWindow()
//     }
//   })
// })

// app.on('window-all-closed', () => {
//   if (process.platform !== 'darwin') {
//     app.quit()
//   }
// })

const Bonjour = require('bonjour')
const { ipcMain } = require("electron");
const bonjour = Bonjour({ interface: "192.168.43.38" });
const net = require("net")
const os = require("os")

let win;
let browser = null;
let service = null;
const TCP_PORT = 4000
let clients = [];
let clientsID = []

function createWindow () {
   win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

  Menu.setApplicationMenu(null)
  
  win.loadURL('http://localhost:3000')
  win.webContents.openDevTools()
}

app.whenReady().then(() => {
  createWindow()

  ipcMain.handle("create-server", async () => {
    service = bonjour.publish({
        name: `${os.hostname()}`,
        type: 'http',
        port: TCP_PORT,
        txt: {
        version: '1.0',
        features: 'files,printers'
      }
    });

    console.log("SErvice: ", service)

    server.listen(TCP_PORT)
  })

  ipcMain.handle("find-servers", async (event) => {
    const results = new Map();
    browser = bonjour.find({ type: 'http' });

    browser.on('up', service => {
      if (!results.has(service.fqdn)) {
        console.log(service.fqdn, service)
        results.set(service.fqdn, service)
        event.sender.send("server-found", service)
      }
    });
    
    browser.on("down", service => {
      event.sender.send("server-down", service.fqdn)
    })
  });

  ipcMain.handle("stop-server", () => {
    // clientsID = []
    // clients = []
    service.stop()
    server.close()
    server.removeAllListeners()
  })

  ipcMain.handle("stop-browsing", () => {
    browser.stop()
  })

  ipcMain.handle("join-server", (event, service) => {
    connectToServer(service)
  })

  ipcMain.handle("disconnect-server", (ip) => {
    disconnectClients(ip)
  })

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on("before-quit", () => {
  if(service) service.stop()
  if (browser) browser.stop();
});


// CONNECTING TO AVAILABLE SERVER
const connectToServer = (service) => {
  const socket = net.createConnection(
    { host: service.addresses[0], port: service.port },
    () => {
      console.log("Connected to ", service)
      socket.write("Hello from client :)")
    }
  )

  socket.on("data", data => {
    console.log("Received: ", data.toString())
  })
}

// CREATING SOCKET SERVER 
const server = net.createServer(socket => {
  const clientId = os.hostname()
  console.log('Client connected: ', clientId);
  console.log("Remote Address: ", socket.remoteAddress)

  clients.push(socket);
  clientsID.push({name:clientId, ip:socket.remoteAddress})

  socket.write(`Welcome to the server! There are ${clients.length} users active.\r\n`)
  
  function broadcast(message, sender) {
    clients.forEach((client) => {
      if (client !== sender) {
        client.write(message)
      }
    })
  }

  socket.on("data", (data) => {
    broadcast(`${clientId}:${data}`, socket)
  })

  socket.on("end", () => {
    console.log(`Client disconnected: ${clientId}`)

    const index = clients.indexOf(socket)
    if (index !== -1) {
      clients.splice(index,1)
    }

    broadcast(`User ${clientId} left the chat.\r\bn`, null)
  })

  socket.on('error', (err) => {
    console.error(`Socket error from ${clientId}:`, err);
  });

  notifyClients();
});

// DISCONNECT CLIENT(s)
const disconnectClients = (address) => {
  console.log("COnnected clients: ", clientsID)

  const connectedClients = clients.filter((socket) => socket.remoteAddress === address)
  
  connectedClients.forEach((socket) => {
    socket.destroy()
    notifyClients()
  })
}

const notifyClients = () => {
  if (win) {
    win.webContents.send("clients-update", clientsID)
  }
}