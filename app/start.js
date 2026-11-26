const { spawn } = require('child_process');
const path = require('path');
const net = require('net');
const electron = require('electron');

const env = { ...process.env };
for (const k of Object.keys(env)) {
  if (k.toUpperCase() === 'ELECTRON_RUN_AS_NODE') {
    delete env[k];
  }
}

function checkPort(port, host = '127.0.0.1') {
  return new Promise(resolve => {
    const socket = new net.Socket();
    socket.setTimeout(400);
    socket.once('connect', () => { socket.destroy(); resolve(true); });
    socket.once('timeout', () => { socket.destroy(); resolve(false); });
    socket.once('error', () => { socket.destroy(); resolve(false); });
    socket.connect(port, host);
  });
}

async function start() {
  let serverProcess = null;
  const isServerRunning = await checkPort(8787);

  if (!isServerRunning) {
    console.log('[start.js] 8787 portunda sunucu bulunamadı, arka planda başlatılıyor...');
    serverProcess = spawn(process.execPath, [path.join(__dirname, 'server', 'index.js')], {
      cwd: __dirname,
      stdio: 'inherit',
      env
    });
    // Sunucunun ayağa kalkması için kısa bir bekleme
    await new Promise(r => setTimeout(r, 600));
  } else {
    console.log('[start.js] 8787 portunda çalışan sunucu algılandı.');
  }

  const child = spawn(electron, ['.'], {
    cwd: __dirname,
    stdio: 'inherit',
    env
  });

  const cleanup = () => {
    if (serverProcess) {
      try { serverProcess.kill(); } catch (_) {}
    }
  };

  child.on('close', code => {
    cleanup();
    process.exit(code || 0);
  });

  process.on('exit', cleanup);
  process.on('SIGINT', () => { cleanup(); process.exit(0); });
  process.on('SIGTERM', () => { cleanup(); process.exit(0); });
}

start();
