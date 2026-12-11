const http = require('http');

const PORT = process.env.PORT || 3000;
const SECRET_KEY = process.env.SECRET_KEY || '';
const TARGET_URL = process.env.TARGET_URL || '';

async function jalankanTugas() {
  const waktu = new Date().toISOString();
  console.log(`[${waktu}] Menjalankan tugas otomatis...`);

  if (TARGET_URL) {
    try {
      const res = await fetch(TARGET_URL, {
        method: 'GET',
        headers: {
          ...(SECRET_KEY ? { Authorization: `Bearer ${SECRET_KEY}` } : {}),
        },
      });
      console.log(`Status target: ${res.status}`);
    } catch (err) {
      console.error('Gagal request:', err.message);
    }
  } else {
    console.log('Tugas jalan normal tanpa TARGET_URL.');
  }
}

const server = http.createServer(async (req, res) => {
  if (req.url === '/run') {
    await jalankanTugas();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', time: new Date().toISOString() }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Node auto-run active. Hit /run to trigger.');
});

server.listen(PORT, () => {
  console.log(`Server aktif di port ${PORT}`);
});
