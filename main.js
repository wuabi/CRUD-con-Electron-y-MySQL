const {app, BrowserWindow} = require('electron');

function crearVentana() {
  
  const ventana = new BrowserWindow({
    width: 1100,
    height: 700,
    webPreferences:{
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  ventana.loadFile('index.html');
}

app.whenReady().then(crearVentana);