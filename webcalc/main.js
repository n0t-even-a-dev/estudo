const { app, BrowserWindow } = require("electron");

app.whenReady().then(() => {
  const janela = new BrowserWindow({ width: 600, height: 300 });
  janela.loadFile("index.html");
});

app.on("window-all-closed", () => app.quit());