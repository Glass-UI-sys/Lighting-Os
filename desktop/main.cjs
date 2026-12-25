'use strict';

const { app, BrowserWindow, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

function createMainWindow() {
  const indexFile = path.resolve(__dirname, '..', 'index.html');
  const localAppUrl = pathToFileURL(indexFile).href;

  const mainWindow = new BrowserWindow({
    width: 1360,
    height: 900,
    minWidth: 360,
    minHeight: 580,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#070b16',
    title: 'Lighting OS',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true
    }
  });

  // Keep the app on its bundled local interface. Open trusted HTTPS links
  // in the user's normal browser instead of inside the desktop app.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) {
      void shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (url !== localAppUrl) {
      event.preventDefault();
      if (url.startsWith('https://')) {
        void shell.openExternal(url);
      }
    }
  });

  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.loadURL(localAppUrl).catch((error) => {
    console.error('Could not load the Lighting OS interface:', error);
    app.quit();
  });

  return mainWindow;
}

app.whenReady().then(() => {
  app.setAppUserModelId('com.glassuisys.lightingos');
  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
